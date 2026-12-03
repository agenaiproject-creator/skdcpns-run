import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { apiFetch, buildWsUrl } from '../../../lib/api';
import type { LiveQuizHostState, QuestionOption } from '../../../../shared/types';

const KAHOOT_STYLES = [
  { bg: 'bg-rose-600', border: 'border-rose-800', bar: 'bg-rose-500', shape: '▲' },
  { bg: 'bg-blue-600', border: 'border-blue-800', bar: 'bg-blue-500', shape: '◆' },
  { bg: 'bg-amber-500', border: 'border-amber-700', bar: 'bg-amber-400', shape: '●' },
  { bg: 'bg-emerald-600', border: 'border-emerald-800', bar: 'bg-emerald-500', shape: '■' },
  { bg: 'bg-purple-600', border: 'border-purple-800', bar: 'bg-purple-500', shape: '★' },
];

const playHostSound = (type: 'join' | 'start' | 'tick' | 'reveal' | 'podium', enabled: boolean) => {
  if (!enabled) return;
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
    if (type === 'join') {
      tone(523.25, now, 0.12, 'triangle');
      tone(659.25, now + 0.1, 0.18, 'triangle');
    } else if (type === 'start') {
      tone(440, now, 0.12, 'square', 0.08);
      tone(659.25, now + 0.14, 0.22, 'square', 0.1);
    } else if (type === 'tick') {
      tone(880, now, 0.06, 'sine', 0.06);
    } else if (type === 'reveal') {
      tone(587.33, now, 0.15, 'triangle', 0.15);
      tone(880, now + 0.15, 0.35, 'triangle', 0.15);
    } else {
      tone(523.25, now, 0.15, 'triangle', 0.12);
      tone(783.99, now + 0.16, 0.15, 'triangle', 0.12);
      tone(1046.5, now + 0.32, 0.45, 'triangle', 0.16);
    }
  } catch {
    // ignore
  }
};

export default function AdminLiveQuizHost() {
  const { roomId } = useParams();
  const [gameState, setGameState] = useState<LiveQuizHostState | null>(null);
  const [localRemaining, setLocalRemaining] = useState(0);
  const [loadingAction, setLoadingAction] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [copiedPin, setCopiedPin] = useState(false);
  const [wsConnected, setWsConnected] = useState(false);

  const prevStatusRef = useRef('');
  const prevCountRef = useRef(0);

  const applyState = (next: LiveQuizHostState) => {
    setGameState(next);
    setLocalRemaining(next.room.remaining_seconds);
    if (next.room.status === 'lobby' && next.participants_count > prevCountRef.current) {
      playHostSound('join', soundEnabled);
    }
    prevCountRef.current = next.participants_count;

    if (prevStatusRef.current && next.room.status !== prevStatusRef.current) {
      if (next.room.status === 'question') playHostSound('start', soundEnabled);
      if (next.room.status === 'reveal') playHostSound('reveal', soundEnabled);
      if (next.room.status === 'finished') playHostSound('podium', soundEnabled);
    }
    prevStatusRef.current = next.room.status;
  };

  useEffect(() => {
    if (!roomId) return;
    let alive = true;
    let ws: WebSocket | null = null;
    let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
    let pingTimer: ReturnType<typeof setInterval> | null = null;

    apiFetch<LiveQuizHostState>(`/api/admin/live-quiz/${roomId}/state`).then((s) => {
      if (alive) applyState(s);
    });

    const connect = () => {
      if (!alive) return;
      ws = new WebSocket(buildWsUrl(`/api/admin/live-quiz/${roomId}/ws`));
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
          const msg = JSON.parse(ev.data) as { type: string; data: LiveQuizHostState };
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

    connect();

    return () => {
      alive = false;
      if (pingTimer) clearInterval(pingTimer);
      if (reconnectTimer) clearTimeout(reconnectTimer);
      ws?.close();
    };
  }, [roomId]);

  useEffect(() => {
    if (!gameState || gameState.room.status !== 'question') return;
    const t = setInterval(() => {
      setLocalRemaining((prev) => {
        if (prev > 1 && prev <= 6) playHostSound('tick', soundEnabled);
        return Math.max(0, prev - 1);
      });
    }, 1000);
    return () => clearInterval(t);
  }, [gameState?.room.status, gameState?.room.current_question_index, soundEnabled]);

  const sendControl = async (action: string) => {
    if (loadingAction || !roomId) return;
    if (action === 'reset_room' && !confirm('Reset kuis ini kembali ke Lobby? Semua skor sesi ini akan direset ke 0.')) {
      return;
    }
    setLoadingAction(true);
    try {
      const res = await apiFetch<LiveQuizHostState>(`/api/admin/live-quiz/${roomId}/control`, {
        method: 'POST',
        body: JSON.stringify({ action }),
      });
      applyState(res);
    } finally {
      setLoadingAction(false);
    }
  };

  if (!gameState) {
    return (
      <div className="min-h-screen bg-indigo-950 text-white flex items-center justify-center font-bold">
        Memuat Layar Host Live Quiz...
      </div>
    );
  }

  const {
    room,
    participants,
    participants_count: participantsCount,
    answered_count: answeredCount,
    correct_this_round: correctThisRound,
    fastest_player: fastestPlayer,
    option_distribution: optionDistribution,
    current_question: currentQuestion,
  } = gameState;

  const getOptionValue = (opt: QuestionOption, idx: number) =>
    typeof opt === 'object' && opt !== null ? opt.key || opt.value || opt.text || String(idx) : String(opt);
  const getOptionText = (opt: QuestionOption) =>
    typeof opt === 'object' && opt !== null ? opt.text || opt.value || '' : String(opt);
  const isOptionCorrect = (val: string) => (currentQuestion?.correct_answers || []).map(String).includes(val);

  const copyPin = () => {
    navigator.clipboard?.writeText(room.pin_code);
    setCopiedPin(true);
    setTimeout(() => setCopiedPin(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-fuchsia-950 text-white flex flex-col justify-between select-none">
      <header className="px-6 py-4 bg-black/25 backdrop-blur-md border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link to="/admin/live-quiz" className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold">
            ⬅️ Keluar Layar Host
          </Link>
          <div>
            <h1 className="font-black text-lg sm:text-xl flex items-center gap-2">
              <span>⚡</span> {room.title}
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  wsConnected ? 'bg-emerald-500/25 text-emerald-300' : 'bg-amber-500/25 text-amber-200'
                }`}
              >
                {wsConnected ? '🟢 WebSocket Live' : '🟡 Menyambung...'}
              </span>
            </h1>
            <p className="text-xs text-purple-200">
              {room.total_questions} Soal • {room.time_per_question} dtk/soal
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={copyPin}
            className="px-4 py-2 rounded-xl bg-white text-indigo-950 font-black text-sm flex items-center gap-2"
          >
            <span className="text-xs text-indigo-600">PIN:</span>
            <span className="text-lg tracking-widest font-mono">{room.pin_code}</span>
            <span>{copiedPin ? '✅' : '📋'}</span>
          </button>

          <button
            type="button"
            onClick={() => setSoundEnabled((s) => !s)}
            className="p-2.5 rounded-xl bg-white/10 font-bold"
          >
            {soundEnabled ? '🔊' : '🔇'}
          </button>

          {room.status !== 'lobby' && (
            <button
              type="button"
              onClick={() => sendControl('reset_room')}
              className="px-3.5 py-2 rounded-xl bg-rose-500/25 text-rose-200 text-xs font-bold"
            >
              🔄 Reset Lobby
            </button>
          )}
        </div>
      </header>

      <main className="flex-1 flex flex-col justify-center px-4 sm:px-8 py-6 max-w-7xl w-full mx-auto">
        {room.status === 'lobby' && (
          <div className="space-y-8 text-center">
            <div className="max-w-3xl mx-auto bg-white text-slate-900 rounded-3xl shadow-2xl p-6 sm:p-8 border-4 border-amber-400">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div className="text-left space-y-2 md:border-r border-gray-200 md:pr-6">
                  <span className="inline-block px-3 py-1 rounded-full bg-fuchsia-100 text-fuchsia-800 font-extrabold text-xs uppercase">
                    Cara Bergabung
                  </span>
                  <p className="font-bold text-gray-700">1. Buka menu <span className="text-fuchsia-600 font-black">⚡ Live Quiz</span></p>
                  <p className="font-bold text-gray-700">2. Masukkan <span className="text-indigo-600 font-black">GAME PIN</span> di samping</p>
                </div>
                <div className="text-center">
                  <span className="text-xs font-black uppercase text-gray-400 block">GAME PIN:</span>
                  <div onClick={copyPin} className="text-5xl sm:text-6xl font-black tracking-widest text-indigo-950 font-mono cursor-pointer my-1">
                    {room.pin_code}
                  </div>
                  <span className="text-xs text-gray-500">{copiedPin ? '✅ Disalin!' : 'Klik untuk salin PIN'}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-black/30 px-6 py-4 rounded-2xl border border-white/15">
              <div className="text-left">
                <div className="text-2xl font-black">👥 {participantsCount} Peserta</div>
                <div className="text-xs text-purple-200">Siap di Lobby</div>
              </div>
              <button
                type="button"
                onClick={() => sendControl('start_game')}
                disabled={loadingAction || participantsCount === 0}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-black text-lg shadow-xl disabled:opacity-40"
              >
                🚀 Mulai Kuis Sekarang!
              </button>
            </div>

            <div className="min-h-[200px] bg-white/5 rounded-3xl p-6 border border-white/10 flex items-center justify-center">
              {participantsCount === 0 ? (
                <p className="text-xl font-bold text-purple-200 animate-pulse">
                  Menunggu peserta bergabung dengan PIN {room.pin_code}...
                </p>
              ) : (
                <div className="flex flex-wrap justify-center gap-3">
                  {participants.map((p) => (
                    <div
                      key={p.id}
                      className="px-5 py-3 rounded-2xl bg-white text-indigo-950 font-black shadow-lg flex items-center gap-2 border-b-4 border-indigo-200"
                    >
                      <span className="text-2xl">{p.avatar}</span>
                      <span>{p.nickname}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {room.status === 'question' && currentQuestion && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <span className="px-4 py-1.5 rounded-full bg-white/15 font-extrabold text-sm">
                Soal {room.current_question_index + 1} dari {room.total_questions}
              </span>
              <span className="px-4 py-1.5 rounded-full bg-fuchsia-500/30 font-bold text-sm text-fuchsia-200">
                🏷️ {currentQuestion.category_name}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-2 flex justify-center">
                <div
                  className={`w-28 h-28 rounded-full flex flex-col items-center justify-center border-8 shadow-2xl ${
                    localRemaining <= 5 ? 'bg-rose-600 border-rose-300 animate-pulse' : 'bg-indigo-700 border-amber-400'
                  }`}
                >
                  <span className="text-4xl font-black font-mono">{localRemaining}</span>
                  <span className="text-[11px] uppercase font-bold text-indigo-200">Detik</span>
                </div>
              </div>

              <div className="lg:col-span-8 bg-white text-slate-900 rounded-3xl p-8 shadow-2xl border-b-8 border-indigo-200 min-h-[180px] flex flex-col items-center justify-center text-center">
                {currentQuestion.image_url && (
                  <img src={currentQuestion.image_url} alt="" className="max-h-48 object-contain rounded-xl mb-4" />
                )}
                <h2 className="text-2xl sm:text-3xl font-black leading-snug">{currentQuestion.question_text}</h2>
              </div>

              <div className="lg:col-span-2 space-y-3">
                <div className="bg-black/35 border border-white/15 rounded-3xl p-5 text-center">
                  <span className="text-4xl font-black text-amber-400 block">
                    {answeredCount} / {participantsCount}
                  </span>
                  <span className="text-xs font-bold uppercase text-purple-200">Jawaban Masuk</span>
                </div>
                <button
                  type="button"
                  onClick={() => sendControl('reveal_answer')}
                  disabled={loadingAction}
                  className="w-full py-3 rounded-2xl bg-white/15 hover:bg-white/25 text-xs font-extrabold uppercase"
                >
                  ⏭️ Tutup Jawaban
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQuestion.options.map((opt, idx) => {
                const style = KAHOOT_STYLES[idx % KAHOOT_STYLES.length];
                return (
                  <div key={idx} className={`${style.bg} ${style.border} border-b-8 rounded-2xl p-5 sm:p-6 shadow-xl flex items-center gap-4`}>
                    <div className="w-12 h-12 rounded-xl bg-black/20 flex items-center justify-center text-2xl font-black shrink-0">
                      {style.shape}
                    </div>
                    <div className="text-lg sm:text-xl font-extrabold">{getOptionText(opt)}</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {room.status === 'reveal' && currentQuestion && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="px-3.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-black uppercase">
                  ✅ Kunci Jawaban & Statistik Soal #{room.current_question_index + 1}
                </span>
                <h2 className="text-2xl font-black mt-2">{currentQuestion.question_text}</h2>
              </div>
              <button
                type="button"
                onClick={() => sendControl('show_leaderboard')}
                disabled={loadingAction}
                className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-black shadow-xl"
              >
                🏆 Lanjut ke Leaderboard ➡️
              </button>
            </div>

            <div className="bg-black/30 rounded-3xl p-6 border border-white/15">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 items-end min-h-[170px] pt-4">
                {currentQuestion.options.map((opt, idx) => {
                  const style = KAHOOT_STYLES[idx % KAHOOT_STYLES.length];
                  const val = getOptionValue(opt, idx);
                  const count = optionDistribution[val] || 0;
                  const heightPct = Math.max(18, Math.round((count / Math.max(1, answeredCount)) * 130));
                  const correct = isOptionCorrect(val);
                  return (
                    <div key={idx} className="flex flex-col items-center">
                      <div className="mb-2 font-black text-lg">
                        {count} {correct && <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-xs">✓</span>}
                      </div>
                      <div
                        style={{ height: `${heightPct}px` }}
                        className={`w-full max-w-[110px] rounded-t-2xl flex items-center justify-center ${style.bar} ${
                          correct ? 'ring-4 ring-emerald-300' : 'opacity-45'
                        }`}
                      >
                        <span className="text-2xl font-black">{style.shape}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-4 text-sm">
                <span>🎯 Benar: <strong className="text-emerald-400">{correctThisRound}/{answeredCount}</strong></span>
                {fastestPlayer && (
                  <span className="px-3 py-1 rounded-xl bg-amber-400/20 text-amber-200 font-bold">
                    ⚡ Tercepat: {fastestPlayer.avatar} {fastestPlayer.nickname} ({fastestPlayer.response_time_sec} dtk • +{fastestPlayer.points_earned} pts)
                  </span>
                )}
              </div>
            </div>

            {currentQuestion.explanation && (
              <div className="bg-indigo-900/70 border border-indigo-400/30 rounded-2xl p-5">
                <h4 className="text-xs font-black uppercase text-amber-300 mb-1">💡 Pembahasan:</h4>
                <p className="text-sm sm:text-base text-indigo-100">{currentQuestion.explanation}</p>
              </div>
            )}
          </div>
        )}

        {room.status === 'leaderboard' && (
          <div className="max-w-4xl mx-auto w-full space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs font-black uppercase text-amber-400">
                  KLASEMEN SEMENTARA • SOAL {room.current_question_index + 1} / {room.total_questions}
                </span>
                <h2 className="text-3xl font-black mt-1">🏆 Live Scoreboard</h2>
              </div>
              <button
                type="button"
                onClick={() => sendControl('next_question')}
                disabled={loadingAction}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-black text-lg shadow-xl"
              >
                {room.has_next_question ? `Soal Berikutnya (#${room.current_question_index + 2}) ➡️` : '🥇 Tampilkan Podium Akhir!'}
              </button>
            </div>

            <div className="bg-black/30 rounded-3xl p-6 border border-white/15 space-y-3">
              {participants.slice(0, 8).map((p, idx) => (
                <div
                  key={p.id}
                  className={`p-4 rounded-2xl flex items-center justify-between ${
                    idx === 0 ? 'bg-amber-500/25 border-2 border-amber-400' : 'bg-white/10'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center font-black">{idx + 1}</span>
                    <span className="text-3xl">{p.avatar}</span>
                    <span className="font-black text-lg">{p.nickname}</span>
                    {p.current_streak >= 2 && (
                      <span className="px-2.5 py-0.5 rounded-full bg-orange-500 text-xs font-black">🔥 {p.current_streak}x</span>
                    )}
                  </div>
                  <span className="text-2xl font-black font-mono text-amber-300">
                    {p.total_score.toLocaleString('id-ID')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {room.status === 'finished' && (
          <div className="max-w-5xl mx-auto w-full space-y-8 text-center">
            <div>
              <span className="px-4 py-1.5 rounded-full bg-amber-400/20 text-amber-300 text-xs font-black uppercase">
                🎉 KUIS SELESAI • PODIUM JUARA
              </span>
              <h2 className="text-4xl font-black mt-3">{room.title}</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-end pt-4 max-w-3xl mx-auto">
              {participants[1] && (
                <div className="order-2 sm:order-1 flex flex-col items-center">
                  <div className="text-5xl mb-1">{participants[1].avatar}</div>
                  <div className="font-black text-xl">{participants[1].nickname}</div>
                  <div className="text-amber-300 font-mono text-sm mb-2">{participants[1].total_score.toLocaleString('id-ID')} pts</div>
                  <div className="w-full h-36 bg-slate-300 text-slate-950 rounded-t-3xl flex flex-col items-center justify-center">
                    <span className="text-4xl">🥈</span><span className="font-black text-2xl">JUARA 2</span>
                  </div>
                </div>
              )}
              {participants[0] && (
                <div className="order-1 sm:order-2 flex flex-col items-center">
                  <div className="text-3xl animate-bounce">👑</div>
                  <div className="text-6xl mb-1">{participants[0].avatar}</div>
                  <div className="font-black text-2xl text-amber-300">{participants[0].nickname}</div>
                  <div className="font-mono font-black mb-2">{participants[0].total_score.toLocaleString('id-ID')} pts</div>
                  <div className="w-full h-48 bg-amber-400 text-slate-950 rounded-t-3xl flex flex-col items-center justify-center">
                    <span className="text-5xl">🥇</span><span className="font-black text-3xl">JUARA 1</span>
                  </div>
                </div>
              )}
              {participants[2] && (
                <div className="order-3 flex flex-col items-center">
                  <div className="text-5xl mb-1">{participants[2].avatar}</div>
                  <div className="font-black text-xl">{participants[2].nickname}</div>
                  <div className="text-amber-300 font-mono text-sm mb-2">{participants[2].total_score.toLocaleString('id-ID')} pts</div>
                  <div className="w-full h-28 bg-amber-700 text-white rounded-t-3xl flex flex-col items-center justify-center">
                    <span className="text-3xl">🥉</span><span className="font-black text-xl">JUARA 3</span>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-black/35 rounded-3xl p-6 border border-white/15 text-left">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-black text-lg">📊 Peringkat Lengkap</h3>
                <button
                  type="button"
                  onClick={() => sendControl('reset_room')}
                  className="px-5 py-2.5 rounded-xl bg-fuchsia-600 text-white font-black text-xs"
                >
                  🔄 Mainkan Ulang Room Ini
                </button>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/15 text-purple-200 text-xs uppercase">
                    <th className="py-2 px-3">Rank</th>
                    <th className="py-2 px-3">Peserta</th>
                    <th className="py-2 px-3 text-center">Benar</th>
                    <th className="py-2 px-3 text-center">Max Streak</th>
                    <th className="py-2 px-3 text-right">Skor</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {participants.map((p) => (
                    <tr key={p.id}>
                      <td className="py-2.5 px-3 font-black">#{p.rank}</td>
                      <td className="py-2.5 px-3 font-bold">{p.avatar} {p.nickname}</td>
                      <td className="py-2.5 px-3 text-center text-emerald-300 font-bold">{p.correct_count}/{room.total_questions}</td>
                      <td className="py-2.5 px-3 text-center text-orange-300 font-bold">🔥 {p.max_streak}x</td>
                      <td className="py-2.5 px-3 text-right font-mono font-black text-amber-300">{p.total_score.toLocaleString('id-ID')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
