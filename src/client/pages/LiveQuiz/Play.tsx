import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { apiFetch, ApiError, buildWsUrl } from '../../lib/api';
import type { LiveQuizPlayerState, QuestionOption } from '../../../shared/types';

const KAHOOT_STYLES = [
  { bg: 'bg-rose-600 hover:bg-rose-500 active:translate-y-1', border: 'border-rose-800', shape: '▲' },
  { bg: 'bg-blue-600 hover:bg-blue-500 active:translate-y-1', border: 'border-blue-800', shape: '◆' },
  { bg: 'bg-amber-500 hover:bg-amber-400 active:translate-y-1', border: 'border-amber-700', shape: '●' },
  { bg: 'bg-emerald-600 hover:bg-emerald-500 active:translate-y-1', border: 'border-emerald-800', shape: '■' },
  { bg: 'bg-purple-600 hover:bg-purple-500 active:translate-y-1', border: 'border-purple-800', shape: '★' },
];

const playPlayerSound = (type: 'lock' | 'correct' | 'wrong') => {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const tone = (freq: number, start: number, dur: number, wave: OscillatorType = 'sine', gainVal = 0.12) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(gainVal, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur);
    };
    if (type === 'lock') tone(587.33, now, 0.1, 'triangle');
    else if (type === 'correct') {
      tone(523.25, now, 0.12, 'triangle', 0.15);
      tone(659.25, now + 0.1, 0.12, 'triangle', 0.15);
      tone(783.99, now + 0.2, 0.28, 'triangle', 0.18);
    } else {
      tone(311.13, now, 0.18, 'sawtooth', 0.08);
      tone(261.63, now + 0.18, 0.3, 'sawtooth', 0.08);
    }
  } catch {
    // ignore autoplay restriction
  }
};

export default function LiveQuizPlay() {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const [gameState, setGameState] = useState<LiveQuizPlayerState | null>(null);
  const [localRemaining, setLocalRemaining] = useState(0);
  const [multiSelected, setMultiSelected] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [wsConnected, setWsConnected] = useState(false);

  const prevStatusRef = useRef<string>('');
  const prevQIdxRef = useRef<number>(-1);

  const applyState = (next: LiveQuizPlayerState) => {
    setGameState(next);
    setLocalRemaining(next.room.remaining_seconds);
    if (next.room.current_question_index !== prevQIdxRef.current) {
      setMultiSelected([]);
      prevQIdxRef.current = next.room.current_question_index;
    }
    if (next.room.status === 'reveal' && prevStatusRef.current && prevStatusRef.current !== 'reveal') {
      playPlayerSound(next.my_answer?.is_correct ? 'correct' : 'wrong');
    }
    prevStatusRef.current = next.room.status;
  };

  // Koneksi WebSocket Real-Time ke Cloudflare Durable Object (+ auto-reconnect + fallback initial REST)
  useEffect(() => {
    if (!roomId) return;
    let alive = true;
    let ws: WebSocket | null = null;
    let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
    let pingTimer: ReturnType<typeof setInterval> | null = null;

    apiFetch<LiveQuizPlayerState>(`/api/live-quiz/${roomId}/state`)
      .then((s) => {
        if (alive) {
          applyState(s);
          connect();
        }
      })
      .catch((err) => {
        if (!alive) return;
        if (err instanceof ApiError && (err.status === 403 || err.status === 404)) {
          navigate('/live-quiz', { replace: true });
        }
      });

    const connect = () => {
      if (!alive) return;
      ws = new WebSocket(buildWsUrl(`/api/live-quiz/${roomId}/ws`));
      ws.onopen = () => {
        if (!alive) return;
        setWsConnected(true);
        pingTimer = setInterval(() => {
          if (ws?.readyState === WebSocket.OPEN) ws.send('ping');
        }, 25000);
      };
      ws.onmessage = (ev) => {
        if (ev.data === 'pong') return;
        try {
          const msg = JSON.parse(ev.data) as { type: string; data: LiveQuizPlayerState };
          if (msg.type === 'state' && msg.data) applyState(msg.data);
        } catch {
          // ignore
        }
      };
      ws.onclose = () => {
        setWsConnected(false);
        if (pingTimer) clearInterval(pingTimer);
        if (alive) reconnectTimer = setTimeout(connect, 2000);
      };
    };

    return () => {
      alive = false;
      if (pingTimer) clearInterval(pingTimer);
      if (reconnectTimer) clearTimeout(reconnectTimer);
      ws?.close();
    };
  }, [roomId, navigate]);

  // Countdown lokal mulus tiap 1 detik
  useEffect(() => {
    if (!gameState || gameState.room.status !== 'question') return;
    const t = setInterval(() => setLocalRemaining((p) => Math.max(0, p - 1)), 1000);
    return () => clearInterval(t);
  }, [gameState?.room.status, gameState?.room.current_question_index]);

  if (!gameState) {
    return (
      <div className="min-h-screen bg-indigo-950 text-white flex items-center justify-center font-bold">
        Menghubungkan ke Room Live Quiz...
      </div>
    );
  }

  const { room, me, my_answer: myAnswer, leaderboard, current_question: currentQuestion } = gameState;

  const getOptionValue = (opt: QuestionOption, idx: number) =>
    typeof opt === 'object' && opt !== null ? opt.key || opt.value || opt.text || String(idx) : String(opt);
  const getOptionText = (opt: QuestionOption) =>
    typeof opt === 'object' && opt !== null ? opt.text || opt.value || '' : String(opt);

  const submitAnswer = async (selected: string[]) => {
    if (submitting || myAnswer?.has_answered || room.status !== 'question') return;
    setSubmitting(true);
    playPlayerSound('lock');
    try {
      const res = await apiFetch<LiveQuizPlayerState>(`/api/live-quiz/${room.id}/answer`, {
        method: 'POST',
        body: JSON.stringify({ selected_answers: selected }),
      });
      applyState(res);
    } finally {
      setSubmitting(false);
    }
  };

  const timerPct =
    room.time_per_question > 0
      ? Math.max(0, Math.min(100, Math.round((localRemaining / room.time_per_question) * 100)))
      : 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-950 via-purple-950 to-slate-950 text-white flex flex-col justify-between select-none">
      <header className="px-4 sm:px-6 py-3.5 bg-black/30 backdrop-blur-md border-b border-white/10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link to="/live-quiz" className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold">
            ⬅️
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-2xl">{me.avatar}</span>
            <div>
              <div className="font-black text-sm sm:text-base leading-tight">{me.nickname}</div>
              <div className="text-[11px] text-purple-300 font-mono flex items-center gap-2">
                <span>PIN: {room.pin_code}</span>
                <span className={wsConnected ? 'text-emerald-400' : 'text-amber-300'}>
                  {wsConnected ? '● Live' : '○ Sync'}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {me.current_streak >= 2 && (
            <div className="px-3 py-1 rounded-full bg-orange-500 text-white font-black text-xs">
              🔥 {me.current_streak}x
            </div>
          )}
          <div className="px-3 py-1 rounded-xl bg-white/10 text-xs font-bold">
            Rank <strong className="text-amber-300">#{me.rank}</strong>
          </div>
          <div className="px-3.5 py-1.5 rounded-xl bg-amber-400 text-slate-950 font-black font-mono text-sm">
            {me.total_score.toLocaleString('id-ID')} pts
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col justify-center px-4 sm:px-6 py-6 max-w-4xl w-full mx-auto">
        {room.status === 'lobby' && (
          <div className="text-center space-y-6">
            <div className="w-24 h-24 rounded-3xl bg-white/10 border-2 border-amber-400 flex items-center justify-center text-5xl mx-auto animate-bounce">
              {me.avatar}
            </div>
            <div className="space-y-2">
              <span className="px-4 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-black uppercase">
                ✅ Kamu Sudah di Dalam Room!
              </span>
              <h1 className="text-3xl font-black">{me.nickname}</h1>
              <p className="text-sm text-purple-200">
                Perhatikan layar Host! Kuis <strong>{room.title}</strong> akan segera dimulai...
              </p>
            </div>
            <div className="bg-black/30 rounded-3xl p-5 border border-white/10 max-w-xl mx-auto">
              <div className="text-xs font-bold uppercase text-purple-300 mb-3">
                👥 Peserta di Lobby ({me.total_players} Orang)
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {leaderboard.map((p) => (
                  <span
                    key={p.id}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                      p.is_me ? 'bg-amber-400 text-slate-950 font-black' : 'bg-white/10 text-white'
                    }`}
                  >
                    {p.avatar} {p.nickname}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {room.status === 'question' && currentQuestion && (
          <div className="space-y-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-extrabold">
                <span className="px-3 py-1 rounded-full bg-white/10">
                  Soal {room.current_question_index + 1} / {room.total_questions}
                </span>
                <span className={`px-3.5 py-1 rounded-full font-mono text-sm ${localRemaining <= 5 ? 'bg-rose-600 animate-pulse' : 'bg-indigo-700'}`}>
                  ⏱️ {localRemaining} dtk
                </span>
              </div>
              <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                <div
                  style={{ width: `${timerPct}%` }}
                  className={`h-full transition-all duration-700 ${localRemaining <= 5 ? 'bg-rose-500' : 'bg-amber-400'}`}
                />
              </div>
            </div>

            {myAnswer?.has_answered ? (
              <div className="bg-white/10 border-2 border-white/20 rounded-3xl p-10 text-center space-y-4">
                <div className="text-6xl animate-pulse">⚡</div>
                <h2 className="text-3xl font-black">Jawaban Terkunci!</h2>
                <p className="text-amber-300 font-bold">
                  Kecepatan menjawabmu: <strong>{myAnswer.response_time_sec} detik</strong>
                </p>
                <p className="text-xs text-purple-200">Menunggu waktu selesai atau peserta lain selesai menjawab...</p>
              </div>
            ) : (
              <>
                <div className="bg-white text-slate-900 rounded-3xl p-5 sm:p-6 shadow-xl text-center border-b-4 border-indigo-200">
                  <span className="inline-block px-2.5 py-0.5 rounded bg-indigo-100 text-indigo-800 text-[11px] font-black mb-2">
                    {currentQuestion.category_name}
                  </span>
                  {currentQuestion.image_url && (
                    <img src={currentQuestion.image_url} alt="" className="max-h-40 mx-auto object-contain rounded-xl mb-3" />
                  )}
                  <h2 className="text-base sm:text-xl font-black leading-snug">{currentQuestion.question_text}</h2>
                </div>

                {currentQuestion.question_type === 'multiple' ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {currentQuestion.options.map((opt, idx) => {
                        const style = KAHOOT_STYLES[idx % KAHOOT_STYLES.length];
                        const val = getOptionValue(opt, idx);
                        const selected = multiSelected.includes(val);
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() =>
                              setMultiSelected((prev) =>
                                prev.includes(val) ? prev.filter((v) => v !== val) : [...prev, val]
                              )
                            }
                            className={`${style.bg} ${style.border} border-b-8 rounded-2xl p-5 text-left flex items-center gap-3.5 ${
                              selected ? 'ring-4 ring-white' : 'opacity-90'
                            }`}
                          >
                            <span className="w-11 h-11 rounded-xl bg-black/25 flex items-center justify-center text-2xl font-black shrink-0">
                              {selected ? '✓' : style.shape}
                            </span>
                            <span className="font-extrabold text-base sm:text-lg">{getOptionText(opt)}</span>
                          </button>
                        );
                      })}
                    </div>
                    <button
                      type="button"
                      disabled={multiSelected.length === 0 || submitting}
                      onClick={() => submitAnswer(multiSelected)}
                      className="w-full py-4 rounded-2xl bg-amber-400 text-slate-950 font-black text-lg disabled:opacity-40"
                    >
                      🔒 Kunci Jawaban ({multiSelected.length} dipilih)
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {currentQuestion.options.map((opt, idx) => {
                      const style = KAHOOT_STYLES[idx % KAHOOT_STYLES.length];
                      const val = getOptionValue(opt, idx);
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={submitting}
                          onClick={() => submitAnswer([val])}
                          className={`${style.bg} ${style.border} border-b-8 rounded-2xl p-5 sm:p-6 text-left flex items-center gap-4 shadow-xl transition`}
                        >
                          <span className="w-12 h-12 rounded-xl bg-black/25 flex items-center justify-center text-2xl font-black shrink-0">
                            {style.shape}
                          </span>
                          <span className="font-extrabold text-base sm:text-lg">{getOptionText(opt)}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {room.status === 'reveal' && (
          <div className="space-y-6">
            {myAnswer?.has_answered && myAnswer?.is_correct ? (
              <div className="bg-gradient-to-br from-emerald-500 to-teal-700 rounded-3xl p-8 text-center border-4 border-emerald-300 space-y-3">
                <div className="text-6xl animate-bounce">🎉</div>
                <h2 className="text-3xl font-black">JAWABAN BENAR!</h2>
                <div className="inline-block px-6 py-2 rounded-2xl bg-black/25 font-mono text-2xl font-black text-amber-300">
                  +{myAnswer.points_earned} Poin
                </div>
                <div className="text-sm font-bold text-emerald-100 flex items-center justify-center gap-4">
                  <span>⚡ Skor Cepat: +{myAnswer.base_points}</span>
                  {(myAnswer.streak_bonus || 0) > 0 && (
                    <span className="px-2.5 py-0.5 rounded-full bg-orange-500 text-white">
                      🔥 Streak {me.current_streak}x: +{myAnswer.streak_bonus}
                    </span>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-gradient-to-br from-rose-600 to-red-800 rounded-3xl p-8 text-center border-4 border-rose-300 space-y-3">
                <div className="text-6xl">{myAnswer?.has_answered ? '😢' : '⏰'}</div>
                <h2 className="text-3xl font-black">
                  {myAnswer?.has_answered ? 'KURANG TEPAT!' : 'WAKTU HABIS!'}
                </h2>
              </div>
            )}

            {currentQuestion && (
              <div className="bg-white/10 rounded-2xl p-5 border border-white/15 space-y-3">
                <div className="text-xs font-black uppercase text-amber-300">✅ Kunci Jawaban Benar:</div>
                <div className="flex flex-wrap gap-2">
                  {currentQuestion.options.map((opt, idx) => {
                    const val = getOptionValue(opt, idx);
                    if (!currentQuestion.correct_answers.map(String).includes(val)) return null;
                    return (
                      <span key={idx} className="px-3.5 py-1.5 rounded-xl bg-emerald-500 text-white font-extrabold text-sm">
                        ✓ {getOptionText(opt)}
                      </span>
                    );
                  })}
                </div>
                {currentQuestion.explanation && (
                  <p className="text-sm text-purple-100 pt-2 border-t border-white/10">
                    <strong>Pembahasan: </strong>
                    {currentQuestion.explanation}
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {room.status === 'leaderboard' && (
          <div className="space-y-6">
            <div className="text-center">
              <span className="text-xs font-black uppercase text-amber-400">KLASEMEN SEMENTARA</span>
              <h2 className="text-3xl font-black mt-1">Kamu di Peringkat #{me.rank} 🏆</h2>
              {me.ahead_player && (
                <p className="text-xs text-purple-200 mt-1">
                  Selisih {me.ahead_player.score_diff} poin di belakang <strong>{me.ahead_player.nickname}</strong>!
                </p>
              )}
            </div>
            <div className="bg-black/30 rounded-3xl p-5 border border-white/15 space-y-2.5">
              {leaderboard.map((p) => (
                <div
                  key={p.id}
                  className={`p-3.5 rounded-2xl flex items-center justify-between ${
                    p.is_me ? 'bg-amber-400 text-slate-950 font-black' : 'bg-white/10 text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-black">#{p.rank}</span>
                    <span className="text-2xl">{p.avatar}</span>
                    <span>{p.nickname} {p.is_me && '(Kamu)'}</span>
                  </div>
                  <span className="font-mono font-black">{p.total_score.toLocaleString('id-ID')} pts</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {room.status === 'finished' && (
          <div className="space-y-6 text-center">
            <div className="bg-slate-950 rounded-3xl p-8 border-4 border-amber-400 space-y-4">
              <div className="text-6xl">{me.rank === 1 ? '🥇' : me.rank === 2 ? '🥈' : me.rank === 3 ? '🥉' : '🎖️'}</div>
              <h2 className="text-3xl font-black">
                Peringkat #{me.rank} dari {me.total_players} Peserta
              </h2>
              <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
                <div className="bg-white/10 p-3 rounded-2xl">
                  <span className="block text-[11px] text-purple-200">Total Skor</span>
                  <span className="font-black text-lg text-amber-300 font-mono">{me.total_score.toLocaleString('id-ID')}</span>
                </div>
                <div className="bg-white/10 p-3 rounded-2xl">
                  <span className="block text-[11px] text-purple-200">Benar</span>
                  <span className="font-black text-lg text-emerald-400">{me.correct_count}/{room.total_questions}</span>
                </div>
                <div className="bg-white/10 p-3 rounded-2xl">
                  <span className="block text-[11px] text-purple-200">Max Streak</span>
                  <span className="font-black text-lg text-orange-400">🔥 {me.max_streak}x</span>
                </div>
              </div>
              <div className="pt-3">
                <Link to="/live-quiz" className="inline-block px-6 py-3 rounded-2xl bg-fuchsia-600 text-white font-black text-sm">
                  🎮 Kembali ke Menu Live Quiz
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
