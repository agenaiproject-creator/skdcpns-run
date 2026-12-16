import { useEffect, useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import AuthenticatedLayout from '../../../layouts/AuthenticatedLayout';
import { apiFetch, ApiError } from '../../../lib/api';
import AccountSecurityCard from './AccountSecurity';

interface UserDetail {
  user: {
    id: number;
    name: string;
    email: string;
    role: string;
    avatar_url: string | null;
    signup_method: string;
    registered_at: string;
    last_login_at: string | null;
  };
  summary: {
    exams_completed: number;
    tryouts_completed: number;
    best_tryout_score: number | null;
    average_tryout_score: number | null;
  };
  packages: {
    simulation_id: number;
    title: string;
    source: string;
    is_active: boolean;
    expires_at: string | null;
    days_left: number | null;
    granted_at: string;
  }[];
  exams: {
    id: number;
    type: 'tryout' | 'latihan';
    title: string;
    status: string;
    score: number;
    correct: number;
    total: number;
    is_passed: boolean | null;
    started_at: string;
    finished_at: string | null;
  }[];
  paid_packages: { id: number; title: string }[];
}

/** Pesan siap tempel (chat Shopee/WhatsApp) setelah reset password. */
function resetMessage(user: { name: string; email: string }, password: string): string {
  return [
    `Halo ${user.name}, password akun try out Anda sudah direset.`,
    '',
    `Login: ${window.location.origin}/login`,
    `Email: ${user.email}`,
    `Password sementara: ${password}`,
    '',
    'Setelah login, segera ganti password di menu Profil. Paket dan riwayat ujian Anda tetap aman.',
  ].join('\n');
}

export default function AdminUserShow() {
  const { id } = useParams();
  const [data, setData] = useState<UserDetail | null>(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [grantSimId, setGrantSimId] = useState('');
  const [granting, setGranting] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [tempPassword, setTempPassword] = useState('');
  const [copied, setCopied] = useState<'' | 'password' | 'message'>('');

  const load = () =>
    apiFetch<UserDetail>(`/api/admin/users/${id}`)
      .then((res) => {
        setData(res);
        setGrantSimId((cur) => cur || String(res.paid_packages[0]?.id ?? ''));
      })
      .catch((err) => setError(err instanceof ApiError ? err.message : 'Gagal memuat data peserta.'));

  useEffect(() => {
    setTempPassword('');
    setCopied('');
    load();
  }, [id]);

  const grant = async (e: FormEvent) => {
    e.preventDefault();
    if (!data || !grantSimId) return;
    setGranting(true);
    setMessage('');
    setError('');
    try {
      const res = await apiFetch<{ expires_at: string | null }>(`/api/admin/simulations/${grantSimId}/members`, {
        method: 'POST',
        body: JSON.stringify({ email: data.user.email, duration_mode: 'default' }),
      });
      setMessage(`Akses diberikan${res.expires_at ? `, berlaku sampai ${res.expires_at}` : ''}.`);
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Gagal memberi akses.');
    } finally {
      setGranting(false);
    }
  };

  const resetPassword = async () => {
    if (!data) return;
    const ok = window.confirm(
      `Reset password ${data.user.name} (${data.user.email})?\n\nPassword lama tidak berlaku lagi dan peserta akan keluar dari semua perangkat.`
    );
    if (!ok) return;
    setResetting(true);
    setMessage('');
    setError('');
    setCopied('');
    try {
      const res = await apiFetch<{ temporary_password: string }>(`/api/admin/users/${data.user.id}/reset-password`, {
        method: 'POST',
      });
      setTempPassword(res.temporary_password);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Gagal mereset password.');
    } finally {
      setResetting(false);
    }
  };

  const copy = async (text: string, which: 'password' | 'message') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(which);
      window.setTimeout(() => setCopied((cur) => (cur === which ? '' : cur)), 2000);
    } catch {
      setError('Gagal menyalin otomatis. Blok teksnya lalu salin manual.');
    }
  };

  if (!data) {
    return (
      <AuthenticatedLayout header={<h2 className="font-extrabold text-xl text-gray-900">Detail Peserta</h2>}>
        <div className="p-10 text-center text-gray-500 font-semibold">{error || 'Memuat data peserta...'}</div>
      </AuthenticatedLayout>
    );
  }

  const { user, summary } = data;

  return (
    <AuthenticatedLayout
      header={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {user.avatar_url ? (
              <img src={user.avatar_url} alt="" className="h-12 w-12 rounded-full object-cover" referrerPolicy="no-referrer" />
            ) : (
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-lg font-black text-purple-700">
                {user.name.charAt(0).toUpperCase()}
              </span>
            )}
            <div>
              <h2 className="font-extrabold text-xl text-gray-900">{user.name}</h2>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>
          </div>
          <Link to="/admin/peserta" className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-sm font-bold text-gray-700">
            Data Peserta
          </Link>
        </div>
      }
    >
      <div className="py-8 max-w-6xl mx-auto px-4 space-y-6">
        {message && (
          <div role="status" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-900">
            ✅ {message}
          </div>
        )}
        {error && <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4 text-sm font-bold text-rose-700">⚠️ {error}</div>}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {(
            [
              ['Terdaftar', user.registered_at, `via ${user.signup_method}`],
              ['Login terakhir', user.last_login_at || '-', null],
              ['Ujian selesai', String(summary.exams_completed), `${summary.tryouts_completed} try out`],
              [
                'Skor try out terbaik',
                summary.best_tryout_score === null ? '-' : String(summary.best_tryout_score),
                summary.average_tryout_score === null ? null : `rata-rata ${summary.average_tryout_score}`,
              ],
            ] as const
          ).map(([label, value, sub]) => (
            <div key={label} className="bg-white rounded-2xl border border-gray-200 p-4">
              <div className="text-xs font-bold text-gray-500">{label}</div>
              <div className="mt-1 text-lg font-black text-gray-900">{value}</div>
              {sub && <div className="text-xs text-gray-500">{sub}</div>}
            </div>
          ))}
        </div>

        {user.role === 'user' && (
          <div className="bg-white rounded-2xl border border-gray-200 p-5 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-extrabold text-gray-900">Akun &amp; login</h3>
                <p className="text-sm text-gray-500 max-w-xl">
                  Peserta lupa password? Buat password sementara, lalu kirimkan ke peserta. Peserta otomatis keluar dari
                  semua perangkat dan bisa menggantinya sendiri di menu Profil.
                </p>
              </div>
              <button
                type="button"
                onClick={resetPassword}
                disabled={resetting}
                className="px-4 py-2 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 text-sm font-black text-gray-800 disabled:opacity-40"
              >
                {resetting ? 'Mereset...' : 'Reset password'}
              </button>
            </div>

            {tempPassword && (
              <div role="status" className="rounded-xl border border-amber-200 bg-amber-50 p-4 space-y-3">
                <div className="text-sm text-amber-900">
                  <span className="font-bold">Password sementara</span> (hanya ditampilkan sekali, salin sekarang):
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <code className="rounded-lg bg-white border border-amber-200 px-3 py-1.5 text-lg font-black tracking-wider text-gray-900 select-all">
                    {tempPassword}
                  </code>
                  <button
                    type="button"
                    onClick={() => copy(tempPassword, 'password')}
                    className="px-3 py-1.5 rounded-lg bg-white border border-gray-300 hover:bg-gray-50 text-xs font-bold text-gray-800"
                  >
                    {copied === 'password' ? '✓ Tersalin' : 'Salin password'}
                  </button>
                  <button
                    type="button"
                    onClick={() => copy(resetMessage(user, tempPassword), 'message')}
                    className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-xs font-black text-white"
                  >
                    {copied === 'message' ? '✓ Tersalin' : 'Salin pesan untuk peserta'}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap rounded-lg bg-white/70 border border-amber-100 p-3 text-xs text-gray-700 font-sans">
                  {resetMessage(user, tempPassword)}
                </pre>
              </div>
            )}
          </div>
        )}

        {user.role === 'user' && <AccountSecurityCard userId={user.id} />}

        <div className="bg-white rounded-2xl border border-gray-200 p-5 space-y-4">
          <h3 className="font-extrabold text-gray-900">Paket yang dimiliki</h3>
          {data.packages.length === 0 ? (
            <p className="text-sm text-gray-500">Belum punya paket berbayar.</p>
          ) : (
            <ul className="divide-y">
              {data.packages.map((p) => (
                <li key={p.simulation_id} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm">
                  <div>
                    <Link to={`/admin/simulations/${p.simulation_id}/akses`} className="font-bold text-gray-900 hover:text-purple-700">
                      {p.title}
                    </Link>
                    <span className="block text-xs text-gray-500">
                      Lewat {p.source === 'code' ? 'kode aktivasi' : p.source === 'payment' ? 'pembayaran online' : 'admin'} · sejak {p.granted_at}
                    </span>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-extrabold ${
                      p.is_active ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {p.is_active
                      ? p.expires_at
                        ? `✓ Aktif sampai ${p.expires_at} (${p.days_left} hari lagi)`
                        : '✓ Akses aktif'
                      : `Habis ${p.expires_at}`}
                  </span>
                </li>
              ))}
            </ul>
          )}

          {data.paid_packages.length > 0 && (
            <form onSubmit={grant} className="flex flex-wrap items-center gap-2 border-t pt-4">
              <label htmlFor="grant-sim" className="text-sm font-bold text-gray-700">
                Beri akses paket:
              </label>
              <select
                id="grant-sim"
                value={grantSimId}
                onChange={(e) => setGrantSimId(e.target.value)}
                className="flex-1 min-w-[220px] rounded-xl border-gray-300 text-sm"
              >
                {data.paid_packages.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                disabled={granting}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-sm font-black disabled:opacity-40"
              >
                {granting ? 'Menyimpan...' : 'Beri akses (masa aktif default)'}
              </button>
            </form>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-gray-200">
          <h3 className="font-extrabold text-gray-900 p-5 pb-3">Riwayat ujian</h3>
          {data.exams.length === 0 ? (
            <p className="px-5 pb-5 text-sm text-gray-500">Peserta ini belum pernah mengerjakan ujian.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-y text-xs uppercase text-gray-500">
                    <th className="py-2.5 px-5">Ujian</th>
                    <th className="py-2.5 px-5">Mulai</th>
                    <th className="py-2.5 px-5 text-center">Benar</th>
                    <th className="py-2.5 px-5 text-center">Skor</th>
                    <th className="py-2.5 px-5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {data.exams.map((e) => (
                    <tr key={e.id}>
                      <td className="py-2.5 px-5">
                        <span className="text-xs font-bold text-gray-500 mr-1.5">{e.type === 'tryout' ? 'TRY OUT' : 'LATIHAN'}</span>
                        <span className="font-semibold text-gray-900">{e.title}</span>
                      </td>
                      <td className="py-2.5 px-5 text-xs text-gray-700 whitespace-nowrap">{e.started_at}</td>
                      <td className="py-2.5 px-5 text-center tabular-nums">
                        {e.correct}/{e.total}
                      </td>
                      <td className="py-2.5 px-5 text-center font-bold tabular-nums">{e.score}</td>
                      <td className="py-2.5 px-5 text-xs">
                        {e.status !== 'completed' ? (
                          <span className="text-amber-700 font-bold">Sedang berjalan</span>
                        ) : e.is_passed === null ? (
                          <span className="text-gray-600">Selesai</span>
                        ) : e.is_passed ? (
                          <span className="text-emerald-700 font-bold">✓ Lulus PG</span>
                        ) : (
                          <span className="text-gray-600">Belum lulus PG</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
