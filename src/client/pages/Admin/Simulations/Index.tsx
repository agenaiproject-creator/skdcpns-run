import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AuthenticatedLayout from '../../../layouts/AuthenticatedLayout';
import { apiFetch } from '../../../lib/api';
import type { SimulationCatalogItem } from '../../../../shared/types';
import { getPresetLabel } from '../../../../shared/packagePresets';

export default function AdminSimulationsIndex() {
  const [simulations, setSimulations] = useState<SimulationCatalogItem[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    apiFetch<{ simulations: SimulationCatalogItem[] }>('/api/admin/simulations')
      .then((res) => setSimulations(res.simulations))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const toggleActive = async (id: number) => {
    await apiFetch(`/api/admin/simulations/${id}/toggle-active`, { method: 'POST' });
    load();
  };

  const toggleLanding = async (id: number) => {
    await apiFetch(`/api/admin/simulations/${id}/toggle-landing`, { method: 'POST' });
    load();
  };

  const handleDelete = async (sim: SimulationCatalogItem) => {
    if (!confirm(`Hapus paket try out "${sim.title}"?`)) return;
    await apiFetch(`/api/admin/simulations/${sim.id}`, { method: 'DELETE' });
    load();
  };

  return (
    <AuthenticatedLayout
      header={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-extrabold text-2xl text-gray-900">Paket Try Out</h2>
            <p className="text-sm text-gray-500">Atur paket, akses berbayar, kode aktivasi, dan leaderboard.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to="/#paket"
              className="px-4 py-2.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-bold text-sm rounded-xl shadow-sm"
            >
              Lihat Landing Page
            </Link>
            <Link
              to="/admin/simulations/create"
              className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm rounded-xl shadow"
            >
              Buat Paket Try Out
            </Link>
          </div>
        </div>
      }
    >
      <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="p-10 text-center text-gray-500 font-semibold">Memuat daftar paket try out...</div>
        ) : simulations.length === 0 ? (
          <div className="bg-white rounded-2xl border p-12 text-center space-y-4">
            <div className="text-4xl">🎯</div>
            <h3 className="text-lg font-black text-gray-900">Belum Ada Paket Try Out</h3>
            <p className="text-sm text-gray-500 max-w-md mx-auto">
              Buat paket Try Out pertama Anda dari bank soal SKD. Paket yang aktif & dicentang tampil akan langsung muncul di Landing Page.
            </p>
            <Link
              to="/admin/simulations/create"
              className="inline-block px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm rounded-xl shadow"
            >
              Buat Paket Try Out Pertama
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {simulations.map((sim) => (
              <div key={sim.id} className="bg-white rounded-2xl border p-6 flex flex-col justify-between space-y-4 shadow-sm">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-extrabold ${
                          sim.is_active ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {sim.is_active ? 'Aktif' : 'Nonaktif'}
                      </span>
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-extrabold ${
                          sim.show_on_landing && sim.is_active
                            ? 'bg-indigo-100 text-indigo-800'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {sim.show_on_landing ? 'Tampil di Landing' : 'Tersembunyi'}
                      </span>
                      {sim.badge && (
                        <span className="px-2.5 py-1 rounded-full text-xs font-black bg-fuchsia-100 text-fuchsia-800 uppercase">
                          {sim.badge}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      {sim.access_type === 'paid' ? (
                        <span className="px-2.5 py-1 rounded-lg bg-gray-100 text-gray-800 font-extrabold text-xs">
                          Berbayar · {sim.price_label || '-'}
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 font-extrabold text-xs">
                          {sim.price_label || 'Gratis'}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-lg font-black text-gray-900">{sim.title}</h3>
                  {sim.description && <p className="text-xs text-gray-500 mt-1 line-clamp-2">{sim.description}</p>}
                  <div className="flex flex-wrap items-center gap-1.5 mt-2">
                    {getPresetLabel(sim.package_preset) && (
                      <span className="px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 text-[11px] font-bold">
                        {getPresetLabel(sim.package_preset)}
                      </span>
                    )}
                    <span
                      className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
                        sim.draw_mode === 'per_participant'
                          ? 'bg-sky-50 text-sky-700'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {sim.draw_mode === 'per_participant' ? 'Soal berbeda tiap peserta' : 'Soal seragam'}
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-2 mt-4 bg-gray-50 p-3 rounded-xl text-center text-xs">
                    <div>
                      <span className="text-gray-500 block">Soal</span>
                      <strong>{sim.questions_count}</strong>
                    </div>
                    <div>
                      <span className="text-gray-500 block">Durasi</span>
                      <strong>{sim.duration_minutes}m</strong>
                    </div>
                    <div>
                      <span className="text-gray-500 block">PG</span>
                      <strong>{sim.passing_score}</strong>
                    </div>
                    <div>
                      <span className="text-gray-500 block">Peserta</span>
                      <strong>{sim.participants_count}</strong>
                    </div>
                  </div>
                  {sim.access_type === 'paid' && (
                    <p className="mt-2 text-xs text-gray-600">
                      <strong>{sim.members_count ?? 0}</strong> pemegang akses ·{' '}
                      <strong>{sim.codes_unused ?? 0}</strong> kode siap dibagikan
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t flex flex-wrap items-center gap-2">
                  <Link
                    to={`/admin/simulations/${sim.id}`}
                    className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs"
                  >
                    Leaderboard
                  </Link>
                  <Link
                    to={`/admin/simulations/${sim.id}/edit`}
                    className="px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs"
                  >
                    Edit
                  </Link>
                  <Link
                    to={`/admin/simulations/${sim.id}/akses`}
                    className="px-3.5 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold text-xs"
                  >
                    Akses &amp; Kode
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleLanding(sim.id)}
                    className={`px-3 py-2 rounded-xl font-bold text-xs ${
                      sim.show_on_landing
                        ? 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                    }`}
                  >
                    {sim.show_on_landing ? 'Sembunyikan Landing' : 'Tampilkan Landing'}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleActive(sim.id)}
                    className="px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs"
                  >
                    {sim.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(sim)}
                    className="ml-auto px-3 py-2 rounded-xl text-rose-600 hover:bg-rose-50 font-bold text-xs"
                    title="Hapus Paket"
                  >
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
