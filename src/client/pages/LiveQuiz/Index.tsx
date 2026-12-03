import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthenticatedLayout from '../../layouts/AuthenticatedLayout';
import { apiFetch, ApiError } from '../../lib/api';
import type { LiveQuizRoomSummary } from '../../../shared/types';

const AVATAR_OPTIONS = ['🚀', '🦊', '🐼', '🦁', '⚡', '🐯', '🦄', '🐉', '🦉', '👑', '🤖', '🔥'];

interface MyQuizHistory {
  id: number;
  room_id: number;
  room_title: string;
  nickname: string;
  avatar: string;
  total_score: number;
  correct_count: number;
  total_questions: number;
  max_streak: number;
  rank: number;
  total_players: number;
  played_at: string;
}

export default function LiveQuizIndex() {
  const navigate = useNavigate();
  const [activeRooms, setActiveRooms] = useState<LiveQuizRoomSummary[]>([]);
  const [history, setHistory] = useState<MyQuizHistory[]>([]);
  const [pinCode, setPinCode] = useState('');
  const [nickname, setNickname] = useState('');
  const [avatar, setAvatar] = useState('🚀');
  const [error, setError] = useState('');
  const [joining, setJoining] = useState(false);

  useEffect(() => {
    apiFetch<{ activeRooms: LiveQuizRoomSummary[]; myHistory: MyQuizHistory[]; defaultNickname: string }>('/api/live-quiz')
      .then((res) => {
        setActiveRooms(res.activeRooms);
        setHistory(res.myHistory);
        setNickname(res.defaultNickname || '');
      })
      .catch(() => {});
  }, []);

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setJoining(true);
    try {
      const res = await apiFetch<{ room_id: number }>('/api/live-quiz/join', {
        method: 'POST',
        body: JSON.stringify({ pin_code: pinCode, nickname, avatar }),
      });
      navigate(`/live-quiz/${res.room_id}/play`);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Gagal bergabung ke room.');
      setJoining(false);
    }
  };

  return (
    <AuthenticatedLayout
      header={
        <div>
          <h2 className="font-extrabold text-2xl text-gray-900">⚡ Live Quiz Interaktif (Mode Kahoot)</h2>
          <p className="text-sm text-gray-500">
            Masukkan 6 digit PIN Game dari layar Host — tersinkronisasi real-time lewat Cloudflare WebSocket!
          </p>
        </div>
      }
    >
      <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="bg-gradient-to-br from-indigo-950 via-purple-900 to-fuchsia-900 rounded-3xl shadow-2xl p-6 sm:p-10 text-white">
          <div className="max-w-xl mx-auto text-center space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/20 text-xs font-extrabold uppercase tracking-widest text-amber-300">
              🎮 Masukkan Kode PIN Permainan
            </span>
            <h3 className="text-3xl sm:text-4xl font-black">Siap Adu Cepat & Tepat?</h3>

            <form
              onSubmit={handleJoin}
              className="bg-white text-slate-900 p-6 sm:p-8 rounded-3xl shadow-2xl space-y-5 text-left border-4 border-amber-400"
            >
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-gray-500 text-center mb-2">
                  6 DIGIT GAME PIN
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={8}
                  value={pinCode}
                  onChange={(e) => setPinCode(e.target.value)}
                  placeholder="Contoh: 778899"
                  className="w-full text-center text-3xl sm:text-4xl font-black tracking-widest font-mono py-3.5 rounded-2xl border-2 border-indigo-200 focus:border-fuchsia-600 focus:ring-fuchsia-600 text-indigo-950"
                  required
                />
                {error && <p className="text-rose-600 text-xs font-bold text-center mt-2">⚠️ {error}</p>}
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-gray-500 mb-1.5">
                  Nama Panggilan (Nickname)
                </label>
                <input
                  type="text"
                  maxLength={35}
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  className="w-full font-bold rounded-xl border-gray-300"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-gray-500 mb-2">
                  Pilih Avatar Karaktermu
                </label>
                <div className="grid grid-cols-6 gap-2">
                  {AVATAR_OPTIONS.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setAvatar(emoji)}
                      className={`py-2.5 text-2xl rounded-xl border-2 transition ${
                        avatar === emoji ? 'border-fuchsia-600 bg-fuchsia-50 scale-110 shadow' : 'border-gray-200'
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={joining}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-fuchsia-600 to-indigo-600 hover:from-fuchsia-700 hover:to-indigo-700 text-white font-black text-lg shadow-xl disabled:opacity-50"
              >
                {joining ? 'Bergabung...' : '🚀 Masuk ke Room Sekarang!'}
              </button>
            </form>
          </div>
        </div>

        {activeRooms.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-lg font-extrabold text-gray-900 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
              Room Live Quiz yang Sedang Terbuka
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {activeRooms.map((room) => (
                <div key={room.id} className="bg-white rounded-2xl border-2 border-fuchsia-100 p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      {room.already_joined && room.pin_code ? (
                        <span className="px-3 py-1 rounded-lg bg-indigo-50 text-indigo-800 font-mono font-black text-sm">
                          PIN: {room.pin_code}
                        </span>
                      ) : (
                        <span className="px-3 py-1 rounded-lg bg-amber-50 text-amber-800 font-bold text-xs">
                          🔒 Butuh PIN Host
                        </span>
                      )}
                      <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                        👥 {room.participants_count} Peserta
                      </span>
                    </div>
                    <h4 className="font-extrabold text-gray-900 text-lg">{room.title}</h4>
                    <p className="text-xs text-gray-500 mt-1">
                      Host: {room.host_name} • {room.questions_count} Soal • {room.time_per_question} dtk/soal
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t">
                    {room.already_joined ? (
                      <Link
                        to={`/live-quiz/${room.id}/play`}
                        className="block w-full py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-sm text-center"
                      >
                        ▶️ Lanjutkan di Room Ini
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="w-full py-2.5 rounded-xl bg-fuchsia-50 hover:bg-fuchsia-100 text-fuchsia-800 font-bold text-sm"
                      >
                        🔑 Masukkan PIN dari Host di Atas
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {history.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-extrabold text-gray-900 mb-4">🏆 Riwayat Permainan Live Quiz Saya</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b text-xs uppercase text-gray-500">
                    <th className="py-2.5 px-3">Judul Room</th>
                    <th className="py-2.5 px-3">Nickname</th>
                    <th className="py-2.5 px-3 text-center">Peringkat</th>
                    <th className="py-2.5 px-3 text-center">Benar</th>
                    <th className="py-2.5 px-3 text-center">Max Streak</th>
                    <th className="py-2.5 px-3 text-right">Skor</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {history.map((item) => (
                    <tr key={item.id}>
                      <td className="py-3 px-3">
                        <div className="font-bold text-gray-900">{item.room_title}</div>
                        <div className="text-xs text-gray-400">{item.played_at}</div>
                      </td>
                      <td className="py-3 px-3 font-semibold">{item.avatar} {item.nickname}</td>
                      <td className="py-3 px-3 text-center font-bold text-amber-700">#{item.rank}/{item.total_players}</td>
                      <td className="py-3 px-3 text-center font-bold text-emerald-600">{item.correct_count}/{item.total_questions}</td>
                      <td className="py-3 px-3 text-center font-bold text-orange-600">🔥 {item.max_streak}x</td>
                      <td className="py-3 px-3 text-right font-mono font-black text-indigo-700">
                        {item.total_score.toLocaleString('id-ID')} pts
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </AuthenticatedLayout>
  );
}
