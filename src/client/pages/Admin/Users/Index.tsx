import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import AuthenticatedLayout from '../../../layouts/AuthenticatedLayout';
import { apiFetch, ApiError } from '../../../lib/api';

interface UserListItem {
  id: number;
  name: string;
  email: string;
  signup_method: string;
  registered_at: string;
  last_active_at: string | null;
  exams_completed: number;
  tryouts_completed: number;
  best_tryout_score: number | null;
  active_packages: number;
  suspended?: boolean;
}
interface UsersResponse {
  stats: { total: number; new_7d: number; new_30d: number; active_30d: number; with_package: number };
  total: number;
  page: number;
  page_count: number;
  users: UserListItem[];
}

const FILTERS: [string, string][] = [
  ['all', 'Semua peserta'],
  ['new7', 'Daftar 7 hari terakhir'],
  ['new30', 'Daftar 30 hari terakhir'],
  ['active30', 'Aktif ujian 30 hari terakhir'],
  ['no_exam', 'Belum pernah ujian'],
  ['has_package', 'Punya paket aktif'],
  ['google', 'Daftar lewat Google'],
];
const SORTS: [string, string][] = [
  ['newest', 'Terbaru daftar'],
  ['oldest', 'Terlama daftar'],
  ['name', 'Nama A–Z'],
  ['most_exams', 'Paling banyak ujian'],
  ['last_active', 'Terakhir aktif'],
];

function toCsv(rows: (string | number)[][]): string {
  const esc = (v: string | number) => {
    const s = String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return '﻿' + rows.map((r) => r.map(esc).join(',')).join('\n');
}

export default function AdminUsersIndex() {
  const [params, setParams] = useSearchParams();
  const filter = params.get('filter') || 'all';
  const sort = params.get('sort') || 'newest';
  const q = params.get('q') || '';
  const page = Number(params.get('page')) || 1;

  const [search, setSearch] = useState(q);
  const [data, setData] = useState<UsersResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [exporting, setExporting] = useState(false);

  const query = (extra: Record<string, string> = {}) => {
    const p = new URLSearchParams({ filter, sort, q, page: String(page), ...extra });
    return p.toString();
  };

  useEffect(() => {
    setLoading(true);
    apiFetch<UsersResponse>(`/api/admin/users?${query()}`)
      .then((res) => {
        setData(res);
        setError('');
      })
      .catch((err) => setError(err instanceof ApiError ? err.message : 'Gagal memuat data peserta.'))
      .finally(() => setLoading(false));
  }, [filter, sort, q, page]);

  // Pencarian otomatis setelah berhenti mengetik
  useEffect(() => {
    if (search === q) return;
    const t = setTimeout(() => update({ q: search, page: '1' }), 350);
    return () => clearTimeout(t);
  }, [search]);

  const update = (changes: Record<string, string>) => {
    const next = new URLSearchParams(params);
    for (const [k, v] of Object.entries(changes)) {
      if (!v || (k === 'filter' && v === 'all') || (k === 'sort' && v === 'newest') || (k === 'page' && v === '1')) {
        next.delete(k);
      } else {
        next.set(k, v);
      }
    }
    setParams(next, { replace: true });
  };

  const exportCsv = async () => {
    setExporting(true);
    try {
      const res = await apiFetch<UsersResponse>(`/api/admin/users?${query({ all: '1', page: '1' })}`);
      const csv = toCsv([
        ['Nama', 'Email', 'Daftar lewat', 'Tanggal daftar', 'Terakhir aktif', 'Ujian selesai', 'Try out selesai', 'Skor TO terbaik', 'Paket aktif'],
        ...res.users.map((u) => [
          u.name,
          u.email,
          u.signup_method,
          u.registered_at,
          u.last_active_at || '',
          u.exams_completed,
          u.tryouts_completed,
          u.best_tryout_score ?? '',
          u.active_packages,
        ]),
      ]);
      const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = `data-peserta-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Gagal mengekspor data.');
    } finally {
      setExporting(false);
    }
  };

  const stats = data?.stats;

  return (
    <AuthenticatedLayout
      header={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-extrabold text-2xl text-gray-900">Data Peserta</h2>
            <p className="text-sm text-gray-500">Semua akun peserta yang mendaftar, aktivitas ujian, dan paket aktifnya.</p>
          </div>
          <button
            type="button"
            onClick={exportCsv}
            disabled={exporting || !data || data.total === 0}
            className="px-4 py-2.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-bold text-sm rounded-xl shadow-sm disabled:opacity-40"
          >
            {exporting ? 'Menyiapkan...' : `Ekspor CSV${data ? ` (${data.total})` : ''}`}
          </button>
        </div>
      }
    >
      <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {stats && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {(
              [
                ['Total peserta', stats.total, 'all'],
                ['Daftar 7 hari', stats.new_7d, 'new7'],
                ['Daftar 30 hari', stats.new_30d, 'new30'],
                ['Aktif ujian 30 hari', stats.active_30d, 'active30'],
                ['Punya paket aktif', stats.with_package, 'has_package'],
              ] as const
            ).map(([label, value, key]) => (
              <button
                key={key}
                type="button"
                onClick={() => update({ filter: key, page: '1' })}
                className={`text-left bg-white rounded-2xl border p-4 hover:border-purple-300 ${
                  filter === key ? 'border-purple-500 ring-1 ring-purple-500' : 'border-gray-200'
                }`}
              >
                <div className="text-xs font-bold text-gray-500">{label}</div>
                <div className="mt-1 text-2xl font-black text-gray-900">{value.toLocaleString('id-ID')}</div>
              </button>
            ))}
          </div>
        )}

        <div className="bg-white rounded-2xl border border-gray-200">
          <div className="flex flex-wrap items-center gap-2 border-b p-4">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama atau email"
              aria-label="Cari peserta"
              className="w-full sm:w-auto sm:flex-1 sm:min-w-[200px] rounded-xl border-gray-300 text-sm"
            />
            <select
              value={filter}
              onChange={(e) => update({ filter: e.target.value, page: '1' })}
              aria-label="Filter peserta"
              className="flex-1 sm:flex-none rounded-xl border-gray-300 text-sm"
            >
              {FILTERS.map(([v, l]) => (
                <option key={v} value={v}>
                  {l}
                </option>
              ))}
            </select>
            <select
              value={sort}
              onChange={(e) => update({ sort: e.target.value, page: '1' })}
              aria-label="Urutkan"
              className="flex-1 sm:flex-none rounded-xl border-gray-300 text-sm"
            >
              {SORTS.map(([v, l]) => (
                <option key={v} value={v}>
                  {l}
                </option>
              ))}
            </select>
          </div>

          {error && <div className="m-4 p-3 rounded-xl bg-rose-50 text-rose-700 text-sm font-bold">⚠️ {error}</div>}

          <div className={`overflow-x-auto ${loading && data ? 'opacity-60' : ''}`}>
            {!data ? (
              <p className="p-10 text-center text-sm text-gray-500">Memuat data peserta...</p>
            ) : data.users.length === 0 ? (
              <p className="p-10 text-center text-sm text-gray-500">
                {q || filter !== 'all' ? 'Tidak ada peserta yang cocok dengan pencarian/filter ini.' : 'Belum ada peserta yang mendaftar.'}
              </p>
            ) : (
              <>
              {/* Kartu untuk HP */}
              <ul className="md:hidden divide-y">
                {data.users.map((u) => (
                  <li key={u.id}>
                    <Link to={`/admin/peserta/${u.id}`} className="flex items-start gap-3 p-4 active:bg-gray-50">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="font-bold text-gray-900 text-sm">{u.name}</span>
                          {u.suspended && (
                            <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-semibold text-rose-700">Dibekukan</span>
                          )}
                        </div>
                        <div className="text-xs text-gray-500 truncate">{u.email}</div>
                        <div className="mt-1.5 flex flex-wrap gap-1.5 text-[11px] font-bold text-gray-600">
                          <span className="px-2 py-0.5 rounded-md bg-gray-100">Daftar {u.registered_at}</span>
                          <span className="px-2 py-0.5 rounded-md bg-gray-100">{u.exams_completed} ujian</span>
                          {u.best_tryout_score != null && (
                            <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700">Skor {u.best_tryout_score}</span>
                          )}
                          {u.active_packages > 0 && (
                            <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800">✓ {u.active_packages} paket</span>
                          )}
                        </div>
                      </div>
                      <span className="text-purple-700 font-bold text-xs shrink-0 pt-0.5">Detail ›</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <table className="hidden md:table w-full text-sm text-left">
                <thead>
                  <tr className="border-b text-xs uppercase text-gray-500">
                    <th className="py-2.5 px-4">Peserta</th>
                    <th className="py-2.5 px-4">Daftar</th>
                    <th className="py-2.5 px-4">Terakhir aktif</th>
                    <th className="py-2.5 px-4 text-center">Ujian selesai</th>
                    <th className="py-2.5 px-4 text-center">Skor TO terbaik</th>
                    <th className="py-2.5 px-4 text-center">Paket aktif</th>
                    <th className="py-2.5 px-4 text-right"></th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {data.users.map((u) => (
                    <tr key={u.id} className="hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <Link to={`/admin/peserta/${u.id}`} className="font-bold text-gray-900 hover:text-purple-700">
                          {u.name}
                        </Link>
                        {u.suspended && (
                          <span className="ml-2 rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-semibold text-rose-700">
                            Dibekukan
                          </span>
                        )}
                        <div className="text-xs text-gray-500">{u.email}</div>
                      </td>
                      <td className="py-3 px-4 text-xs text-gray-700 whitespace-nowrap">
                        {u.registered_at}
                        <span className="block text-gray-500">via {u.signup_method}</span>
                      </td>
                      <td className="py-3 px-4 text-xs text-gray-700 whitespace-nowrap">{u.last_active_at || '-'}</td>
                      <td className="py-3 px-4 text-center tabular-nums">
                        <strong>{u.exams_completed}</strong>
                        {u.tryouts_completed > 0 && (
                          <span className="block text-xs text-gray-500">{u.tryouts_completed} try out</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-center font-bold tabular-nums">{u.best_tryout_score ?? '-'}</td>
                      <td className="py-3 px-4 text-center">
                        {u.active_packages > 0 ? (
                          <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
                            ✓ {u.active_packages}
                          </span>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <Link to={`/admin/peserta/${u.id}`} className="text-purple-700 font-bold text-xs hover:underline">
                          Detail →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </>
            )}
          </div>

          {data && data.page_count > 1 && (
            <div className="flex items-center justify-between gap-2 border-t p-4 text-sm">
              <span className="text-gray-500">
                Halaman {data.page} dari {data.page_count} · {data.total.toLocaleString('id-ID')} peserta
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={data.page <= 1}
                  onClick={() => update({ page: String(data.page - 1) })}
                  className="px-3 py-1.5 rounded-lg border font-bold disabled:opacity-40"
                >
                  ← Sebelumnya
                </button>
                <button
                  type="button"
                  disabled={data.page >= data.page_count}
                  onClick={() => update({ page: String(data.page + 1) })}
                  className="px-3 py-1.5 rounded-lg border font-bold disabled:opacity-40"
                >
                  Berikutnya →
                </button>
              </div>
            </div>
          )}
        </div>

        <p className="text-xs text-gray-500">
          Data ini berisi informasi pribadi peserta. Gunakan ekspor CSV seperlunya dan jangan dibagikan ke pihak lain.
        </p>
      </div>
    </AuthenticatedLayout>
  );
}
