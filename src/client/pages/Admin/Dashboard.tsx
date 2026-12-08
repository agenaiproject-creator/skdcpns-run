import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AuthenticatedLayout from '../../layouts/AuthenticatedLayout';
import { apiFetch } from '../../lib/api';
import { formatRupiah } from '../../../shared/event';
import { LIVE_QUIZ_ENABLED } from '../../../shared/features';

interface UsersStats {
  stats: { total: number; new_7d: number; new_30d: number; active_30d: number; with_package: number };
}
interface SalesSummary {
  all_time: { revenue: number; transactions: number };
}

const SHORTCUTS = [
  { to: '/admin/simulations', title: 'Paket Try Out', desc: 'Buat paket, atur jadwal, harga, dan kode aktivasi.' },
  { to: '/admin/questions', title: 'Bank Soal', desc: 'Kelola soal TWK, TIU, TKP beserta pembahasan.' },
  { to: '/admin/questions/import', title: 'Impor Soal', desc: 'Tambah banyak soal sekaligus dari Excel.' },
  { to: '/admin/peserta', title: 'Peserta', desc: 'Data peserta, riwayat ujian, dan reset password.' },
  { to: '/admin/penjualan', title: 'Laporan Penjualan', desc: 'Pemasukan, transaksi, dan ekspor CSV.' },
  ...(LIVE_QUIZ_ENABLED
    ? [{ to: '/admin/live-quiz', title: 'Event Live Quiz', desc: 'Buka room kuis real-time dengan PIN.' }]
    : []),
];

function StatCard({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <div className="text-sm text-slate-500">{label}</div>
      <div className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">{value}</div>
      {hint && <div className="mt-1 text-xs text-slate-500">{hint}</div>}
    </div>
  );
}

export default function AdminDashboard() {
  const [users, setUsers] = useState<UsersStats['stats'] | null>(null);
  const [sales, setSales] = useState<SalesSummary['all_time'] | null>(null);

  useEffect(() => {
    apiFetch<UsersStats>('/api/admin/users?page=1')
      .then((r) => setUsers(r.stats))
      .catch(() => setUsers(null));
    apiFetch<SalesSummary>('/api/admin/sales')
      .then((r) => setSales(r.all_time))
      .catch(() => setSales(null));
  }, []);

  const num = (v: number | undefined) => (v === undefined ? '–' : v.toLocaleString('id-ID'));

  return (
    <AuthenticatedLayout
      header={
        <div>
          <h2>Dashboard</h2>
          <p className="mt-1">Ringkasan aktivitas dan pintasan pengelolaan Try Out.</p>
        </div>
      }
    >
      <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Total peserta" value={num(users?.total)} hint={users ? `+${num(users.new_7d)} dalam 7 hari` : undefined} />
          <StatCard label="Aktif 30 hari" value={num(users?.active_30d)} />
          <StatCard label="Punya akses paket" value={num(users?.with_package)} />
          <StatCard
            label="Total pemasukan"
            value={sales ? formatRupiah(sales.revenue) : '–'}
            hint={sales ? `${num(sales.transactions)} transaksi` : undefined}
          />
        </section>

        <section>
          <h3 className="text-sm font-semibold text-slate-900 mb-3">Pintasan</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SHORTCUTS.map((s) => (
              <Link
                key={s.to}
                to={s.to}
                className="group bg-white rounded-xl border border-slate-200 p-5 hover:border-blue-300 hover:shadow-sm transition"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-slate-900">{s.title}</span>
                  <span className="text-slate-300 group-hover:text-blue-600 transition">→</span>
                </div>
                <p className="mt-1 text-sm text-slate-500">{s.desc}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </AuthenticatedLayout>
  );
}
