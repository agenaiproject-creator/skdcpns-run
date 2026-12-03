import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthenticatedLayout from '../../layouts/AuthenticatedLayout';
import { apiFetch, ApiError } from '../../lib/api';
import type { SimulationCatalogItem } from '../../../shared/types';

interface SimHistoryItem {
  id: number;
  simulation_title: string;
  finished_at: string;
  total_questions: number;
  correct_answers_count: number;
  score: number;
  passing_score: number;
  is_passed: boolean;
}

export default function SimulationIndex() {
  const navigate = useNavigate();
  const [simulations, setSimulations] = useState<SimulationCatalogItem[]>([]);
  const [history, setHistory] = useState<SimHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [tokenModalSim, setTokenModalSim] = useState<SimulationCatalogItem | null>(null);
  const [tokenInput, setTokenInput] = useState('');
  const [tokenError, setTokenError] = useState('');
  const [starting, setStarting] = useState(false);

  useEffect(() => {
    apiFetch<{ simulations: SimulationCatalogItem[]; myHistory: SimHistoryItem[] }>('/api/simulations')
      .then((res) => {
        setSimulations(res.simulations);
        setHistory(res.myHistory);
      })
      .finally(() => setLoading(false));
  }, []);

  const startSimulation = async (sim: SimulationCatalogItem, token = '') => {
    setStarting(true);
    setTokenError('');
    try {
      const res = await apiFetch<{ session_id: number }>(`/api/simulations/start/${sim.id}`, {
        method: 'POST',
        body: JSON.stringify({ token }),
      });
      navigate(`/simulasi/${res.session_id}`);
    } catch (err) {
      setTokenError(err instanceof ApiError ? err.message : 'Gagal memulai simulasi.');
      setStarting(false);
    }
  };

  const handleClickStart = (sim: SimulationCatalogItem) => {
    if (sim.active_session_id) {
      navigate(`/simulasi/${sim.active_session_id}`);
      return;
    }
    if (sim.has_token) {
      setTokenInput('');
      setTokenError('');
      setTokenModalSim(sim);
    } else {
      if (confirm(`Mulai Ujian Simulasi "${sim.title}"? Waktu (${sim.duration_minutes} menit) langsung berjalan.`)) {
        startSimulation(sim);
      }
    }
  };

  return (
    <AuthenticatedLayout header={<h2 className="font-bold text-xl text-gray-800">🎯 Ujian Simulasi CAT SKD</h2>}>
      <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {loading ? (
          <div className="p-8 text-center text-gray-500">Memuat daftar ujian simulasi...</div>
        ) : simulations.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center text-gray-500">
            Belum ada paket Ujian Simulasi yang aktif saat ini.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {simulations.map((sim) => (
              <div
                key={sim.id}
                className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {sim.badge && (
                        <span className="px-2.5 py-1 rounded-full bg-fuchsia-100 text-fuchsia-800 text-xs font-black uppercase">
                          ★ {sim.badge}
                        </span>
                      )}
                      <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-extrabold">
                        📝 {sim.questions_count} Soal • ⏱️ {sim.duration_minutes} Menit
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {sim.price_label && (
                        <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
                          {sim.price_label}
                        </span>
                      )}
                      {sim.has_token && (
                        <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                          🔑 Wajib Token
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-xl font-black text-gray-900">{sim.title}</h3>
                  {sim.description && <p className="text-sm text-gray-600">{sim.description}</p>}

                  <div className="grid grid-cols-2 gap-2 text-xs bg-gray-50 p-3 rounded-xl">
                    <div>
                      <span className="text-gray-500 block">Passing Grade</span>
                      <strong className="text-indigo-700 text-sm">{sim.passing_score} Poin</strong>
                    </div>
                    <div>
                      <span className="text-gray-500 block">Status Jadwal</span>
                      <strong className={sim.is_open ? 'text-emerald-600' : 'text-rose-600'}>
                        {sim.is_open ? '🟢 Terbuka' : '🔴 Ditutup'}
                      </strong>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t flex items-center justify-between gap-3">
                  {sim.completed_session && (
                    <Link
                      to={`/simulasi/${sim.completed_session.id}/review`}
                      className="text-xs font-bold text-indigo-600 hover:underline"
                    >
                      Skor Terakhir: {sim.completed_session.score} (
                      {sim.completed_session.is_passed ? 'Lulus ✅' : 'Belum Lulus'})
                    </Link>
                  )}

                  <button
                    type="button"
                    disabled={!sim.is_open}
                    onClick={() => handleClickStart(sim)}
                    className="ml-auto px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm shadow disabled:opacity-40"
                  >
                    {sim.active_session_id ? '▶️ Lanjutkan Ujian' : '🚀 Mulai Simulasi'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {history.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-extrabold text-gray-900 mb-4">🏆 Riwayat Ujian Simulasi Saya</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b text-xs uppercase text-gray-500">
                    <th className="py-2.5 px-3">Paket Simulasi</th>
                    <th className="py-2.5 px-3 text-center">Benar</th>
                    <th className="py-2.5 px-3 text-center">Skor / PG</th>
                    <th className="py-2.5 px-3 text-center">Status</th>
                    <th className="py-2.5 px-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {history.map((h) => (
                    <tr key={h.id}>
                      <td className="py-3 px-3">
                        <div className="font-bold text-gray-900">{h.simulation_title}</div>
                        <div className="text-xs text-gray-400">{h.finished_at}</div>
                      </td>
                      <td className="py-3 px-3 text-center font-bold">
                        {h.correct_answers_count}/{h.total_questions}
                      </td>
                      <td className="py-3 px-3 text-center font-mono font-black text-indigo-700">
                        {h.score} / {h.passing_score}
                      </td>
                      <td className="py-3 px-3 text-center">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-extrabold ${
                            h.is_passed ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {h.is_passed ? '✅ LULUS' : '❌ BELUM LULUS'}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right">
                        <Link to={`/simulasi/${h.id}/review`} className="text-purple-600 font-bold text-xs hover:underline">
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

      {/* Modal Input Token */}
      {tokenModalSim && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-black text-gray-900">🔑 Masukkan Token Ujian</h3>
            <p className="text-sm text-gray-600">
              Simulasi <strong>{tokenModalSim.title}</strong> membutuhkan kode token dari pengawas/admin.
            </p>
            <input
              type="text"
              value={tokenInput}
              onChange={(e) => setTokenInput(e.target.value.toUpperCase())}
              placeholder="Contoh: SKD2026"
              className="w-full text-center font-mono font-black text-xl tracking-widest rounded-xl border-gray-300 uppercase"
            />
            {tokenError && <p className="text-xs font-bold text-rose-600">⚠️ {tokenError}</p>}
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setTokenModalSim(null)}
                className="px-4 py-2 rounded-xl border border-gray-300 text-sm font-bold"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={starting}
                onClick={() => startSimulation(tokenModalSim, tokenInput)}
                className="px-5 py-2 rounded-xl bg-purple-600 text-white text-sm font-black"
              >
                {starting ? 'Memvalidasi...' : 'Mulai Ujian →'}
              </button>
            </div>
          </div>
        </div>
      )}
    </AuthenticatedLayout>
  );
}
