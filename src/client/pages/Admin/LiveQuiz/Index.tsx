import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AuthenticatedLayout from '../../../layouts/AuthenticatedLayout';
import { apiFetch } from '../../../lib/api';
import type { LiveQuizRoomSummary } from '../../../../shared/types';

export default function AdminLiveQuizIndex() {
  const [rooms, setRooms] = useState<LiveQuizRoomSummary[]>([]);
  const [totalBank, setTotalBank] = useState(0);

  const load = () => {
    apiFetch<{ rooms: LiveQuizRoomSummary[]; totalBankQuestions: number }>('/api/admin/live-quiz').then((res) => {
      setRooms(res.rooms);
      setTotalBank(res.totalBankQuestions);
    });
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (room: LiveQuizRoomSummary) => {
    if (!confirm(`Hapus Room Live Quiz "${room.title}"?`)) return;
    await apiFetch(`/api/admin/live-quiz/${room.id}`, { method: 'DELETE' });
    load();
  };

  return (
    <AuthenticatedLayout
      header={
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-extrabold text-2xl text-gray-900">⚡ Manajemen Event Live Quiz (Mode Kahoot)</h2>
            <p className="text-sm text-gray-500">Real-time WebSocket via Cloudflare Durable Objects — siap ratusan peserta serentak.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/admin/live-quiz-questions"
              className="px-4 py-2.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 font-bold text-sm rounded-xl"
            >
              🎨 Bank Soal Kahoot ({totalBank} Soal)
            </Link>
            <Link
              to="/admin/live-quiz/create"
              className="px-5 py-2.5 bg-gradient-to-r from-fuchsia-600 to-indigo-600 text-white font-bold text-sm rounded-xl shadow"
            >
              ➕ Buat Event Live Quiz Baru
            </Link>
          </div>
        </div>
      }
    >
      <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {rooms.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border">
            <div className="text-5xl mb-3">🎯</div>
            <h3 className="font-extrabold text-lg">Belum Ada Event Live Quiz</h3>
            <Link to="/admin/live-quiz/create" className="inline-block mt-4 px-5 py-2.5 bg-fuchsia-600 text-white font-bold rounded-xl text-sm">
              ➕ Buat Event Pertama
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rooms.map((room) => (
              <div key={room.id} className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="bg-gradient-to-r from-indigo-600 to-fuchsia-600 px-5 py-4 text-white flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-indigo-100 block">GAME PIN</span>
                      <span className="text-2xl font-black tracking-widest font-mono">{room.pin_code}</span>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase">{room.status}</span>
                  </div>
                  <div className="p-5">
                    <h4 className="font-extrabold text-lg text-gray-900">{room.title}</h4>
                    <p className="text-xs text-gray-400 mt-0.5">{room.created_at}</p>
                    <div className="grid grid-cols-3 gap-2 mt-4 bg-gray-50 p-3 rounded-xl text-center text-xs">
                      <div><span className="text-gray-500 block">Soal</span><strong>{room.questions_count}</strong></div>
                      <div><span className="text-gray-500 block">Timer</span><strong className="text-indigo-600">{room.time_per_question}s</strong></div>
                      <div><span className="text-gray-500 block">Peserta</span><strong className="text-fuchsia-600">{room.participants_count}</strong></div>
                    </div>
                  </div>
                </div>
                <div className="px-5 py-3.5 bg-gray-50 border-t flex items-center gap-2">
                  <Link
                    to={`/admin/live-quiz/${room.id}/host`}
                    className="flex-1 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold text-center"
                  >
                    🖥️ Buka Layar Host
                  </Link>
                  <button type="button" onClick={() => handleDelete(room)} className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl">
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AuthenticatedLayout>
  );
}
