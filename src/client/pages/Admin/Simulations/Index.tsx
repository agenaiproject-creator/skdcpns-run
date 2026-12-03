import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AuthenticatedLayout from '../../../layouts/AuthenticatedLayout';
import { apiFetch } from '../../../lib/api';
import type { SimulationCatalogItem } from '../../../../shared/types';

export default function AdminSimulationsIndex() {
  const [simulations, setSimulations] = useState<SimulationCatalogItem[]>([]);

  const load = () => {
    apiFetch<{ simulations: SimulationCatalogItem[] }>('/api/admin/simulations').then((res) =>
      setSimulations(res.simulations)
    );
  };

  useEffect(() => {
    load();
  }, []);

  const toggleActive = async (id: number) => {
    await apiFetch(`/api/admin/simulations/${id}/toggle-active`, { method: 'POST' });
    load();
  };

  const handleDelete = async (sim: SimulationCatalogItem) => {
    if (!confirm(`Hapus simulasi "${sim.title}"?`)) return;
    await apiFetch(`/api/admin/simulations/${sim.id}`, { method: 'DELETE' });
    load();
  };

  return (
    <AuthenticatedLayout
      header={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-extrabold text-2xl text-gray-900">🎯 Manajemen Ujian Simulasi</h2>
            <p className="text-sm text-gray-500">Buat paket tryout CAT, atur token, passing grade & pantau leaderboard.</p>
          </div>
          <Link to="/admin/simulations/create" className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm rounded-xl shadow">
            ➕ Buat Simulasi Baru
          </Link>
        </div>
      }
    >
      <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {simulations.map((sim) => (
            <div key={sim.id} className="bg-white rounded-2xl border p-6 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                      sim.is_active ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {sim.is_active ? '🟢 Aktif' : '⚪ Nonaktif'}
                  </span>
                  {sim.token && (
                    <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 font-mono font-bold text-xs">
                      🔑 {sim.token}
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-black text-gray-900">{sim.title}</h3>
                {sim.description && <p className="text-xs text-gray-500 mt-1 line-clamp-2">{sim.description}</p>}
                <div className="grid grid-cols-3 gap-2 mt-4 bg-gray-50 p-3 rounded-xl text-center text-xs">
                  <div><span className="text-gray-500 block">Soal</span><strong>{sim.questions_count}</strong></div>
                  <div><span className="text-gray-500 block">Durasi / PG</span><strong>{sim.duration_minutes}m / {sim.passing_score}</strong></div>
                  <div><span className="text-gray-500 block">Peserta</span><strong>{sim.participants_count}</strong></div>
                </div>
              </div>

              <div className="pt-3 border-t flex flex-wrap items-center gap-2">
                <Link
                  to={`/admin/simulations/${sim.id}`}
                  className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs"
                >
                  🏆 Leaderboard
                </Link>
                <Link
                  to={`/admin/simulations/${sim.id}/edit`}
                  className="px-3.5 py-2 rounded-xl bg-indigo-50 text-indigo-700 font-bold text-xs"
                >
                  ✏️ Edit
                </Link>
                <button
                  type="button"
                  onClick={() => toggleActive(sim.id)}
                  className="px-3.5 py-2 rounded-xl bg-gray-100 text-gray-700 font-bold text-xs"
                >
                  {sim.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(sim)}
                  className="ml-auto px-3 py-2 rounded-xl text-rose-600 hover:bg-rose-50 font-bold text-xs"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
