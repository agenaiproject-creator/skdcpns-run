import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthenticatedLayout from '../../layouts/AuthenticatedLayout';
import { apiFetch, ApiError } from '../../lib/api';
import { LIVE_QUIZ_ENABLED } from '../../../shared/features';
import type { CategoryItem } from '../../../shared/types';

interface PracticeIndexResponse {
  categories: CategoryItem[];
  activeSession: {
    id: number;
    duration_minutes: number;
    category: { id: number; name: string };
  } | null;
  completedSessions: {
    id: number;
    category: { name: string };
    total_questions: number;
    correct_answers_count: number;
    score: number;
    finished_at: string;
  }[];
}

export default function PracticeIndex() {
  const navigate = useNavigate();
  const [data, setData] = useState<PracticeIndexResponse | null>(null);
  const [startingId, setStartingId] = useState<number | null>(null);
  const [error, setError] = useState('');

  const load = () =>
    apiFetch<PracticeIndexResponse>('/api/practice')
      .then(setData)
      .catch((e) => setError(e instanceof ApiError ? e.message : 'Gagal memuat data.'));

  useEffect(() => {
    load();
  }, []);

  const active = data?.activeSession ?? null;

  const handleStart = async (categoryId: number) => {
    if (active?.category.id === categoryId) {
      navigate(`/latihan/${active.id}`);
      return;
    }
    if (!confirm('Apakah Anda siap memulai latihan ini? Waktu akan langsung berjalan.')) return;
    setStartingId(categoryId);
    setError('');
    try {
      const res = await apiFetch<{ session_id: number }>(`/api/practice/start/${categoryId}`, {
        method: 'POST',
      });
      navigate(`/latihan/${res.session_id}`);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'Gagal memulai latihan.');
      setStartingId(null);
      // Mis. latihan lain dimulai dari tab berbeda: segarkan agar banner "sedang berjalan" muncul
      if (e instanceof ApiError && e.status === 409) {
        load();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <AuthenticatedLayout header={<h2 className="font-bold text-xl text-gray-800">Modul Latihan CBT</h2>}>
      <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {error && (
          <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 font-semibold text-sm">
            ⚠️ {error}
          </div>
        )}

        {/* Banner Mode Live Quiz Interaktif (Ala Kahoot) */}
        {LIVE_QUIZ_ENABLED && (
          <div className="bg-gradient-to-r from-indigo-950 via-purple-900 to-fuchsia-900 rounded-2xl p-6 text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-4 border border-fuchsia-500/30">
            <div className="space-y-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-fuchsia-500/30 border border-fuchsia-400/40 rounded-full text-xs font-extrabold uppercase tracking-wider text-amber-300">
                ⚡ Mode Interaktif Real-Time WebSocket!
              </div>
              <h3 className="text-xl sm:text-2xl font-black">Live Quiz Cepat Tepat (Mode Kahoot)</h3>
              <p className="text-purple-200 text-sm">
                Punya 6 digit PIN dari Host/Pengajar? Gabung ke Lobby sekarang, raih Streak Bonus, dan menangkan Podium!
              </p>
            </div>
            <Link
              to="/live-quiz"
              className="px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black rounded-xl shadow-lg transition transform hover:-translate-y-0.5 text-center w-full md:w-auto shrink-0"
            >
              🎮 Masukkan PIN Live Quiz →
            </Link>
          </div>
        )}

        {/* Banner Sesi Aktif */}
        {data?.activeSession && (
          <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl p-6 text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-bold uppercase mb-1">
                ⏱️ Sesi Latihan Sedang Berjalan
              </span>
              <h3 className="text-2xl font-bold">{data.activeSession.category.name}</h3>
              <p className="text-orange-100 text-sm">
                Durasi: {data.activeSession.duration_minutes} Menit. Lanjutkan sebelum waktu habis.
              </p>
            </div>
            <Link
              to={`/latihan/${data.activeSession.id}`}
              className="px-6 py-3 bg-white text-orange-600 font-bold rounded-xl shadow-md hover:bg-orange-50 transition"
            >
              Lanjutkan Ujian →
            </Link>
          </div>
        )}

        {/* Daftar 6 Kategori Latihan */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-1">Pilih Paket Latihan</h3>
          <p className="text-gray-500 text-sm mb-5">Pilih kategori modul soal yang ingin Anda latih hari ini.</p>

          {!data ? (
            <div className="p-8 text-center text-gray-500">Memuat paket latihan...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.categories.map((cat) => (
                <div
                  key={cat.id}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-full">
                        {cat.questions_count} Soal Tersedia
                      </span>
                      <span className="text-xs font-medium text-gray-500">⏱️ {cat.duration_minutes || 60} Menit</span>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">{cat.name}</h4>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {cat.description ||
                        'Simulasi latihan soal Computer Based Test dengan standar waktu dan pembahasan lengkap.'}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-50">
                    {active && active.category.id === cat.id ? (
                      <button
                        type="button"
                        onClick={() => handleStart(cat.id)}
                        className="w-full py-2.5 px-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl text-sm transition"
                      >
                        ⏱️ Lanjutkan Latihan →
                      </button>
                    ) : active ? (
                      <div>
                        <button
                          type="button"
                          disabled
                          className="w-full py-2.5 px-4 bg-gray-100 text-gray-400 font-semibold rounded-xl text-sm cursor-not-allowed"
                        >
                          🔒 Mulai Latihan
                        </button>
                        <p className="mt-2 text-xs text-gray-500 text-center">
                          Selesaikan dulu latihan <b>{active.category.name}</b>.
                        </p>
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={startingId === cat.id || cat.questions_count === 0}
                        onClick={() => handleStart(cat.id)}
                        className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-sm transition disabled:opacity-50"
                      >
                        {startingId === cat.id ? 'Menyiapkan Soal...' : 'Mulai Latihan →'}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Riwayat Latihan */}
        {data && data.completedSessions.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-extrabold text-gray-900 mb-4">📜 Riwayat Latihan Terakhir</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b text-xs uppercase text-gray-500">
                    <th className="py-2.5 px-3">Kategori</th>
                    <th className="py-2.5 px-3">Selesai</th>
                    <th className="py-2.5 px-3 text-center">Benar</th>
                    <th className="py-2.5 px-3 text-right">Skor</th>
                    <th className="py-2.5 px-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {data.completedSessions.map((s) => (
                    <tr key={s.id} className="hover:bg-gray-50">
                      <td className="py-3 px-3 font-bold text-gray-900">{s.category.name}</td>
                      <td className="py-3 px-3 text-gray-500 text-xs">{s.finished_at}</td>
                      <td className="py-3 px-3 text-center font-bold text-emerald-600">
                        {s.correct_answers_count} / {s.total_questions}
                      </td>
                      <td className="py-3 px-3 text-right font-black text-indigo-700 font-mono">{s.score}</td>
                      <td className="py-3 px-3 text-right">
                        <Link to={`/latihan/${s.id}/review`} className="text-indigo-600 font-bold hover:underline text-xs">
                          Pembahasan →
                        </Link>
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
