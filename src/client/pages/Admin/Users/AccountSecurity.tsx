import { useCallback, useEffect, useState } from 'react';
import { apiFetch, ApiError } from '../../../lib/api';
import type { AccountRiskSignal } from '../../../../shared/accountSecurity';

interface SecurityData {
  suspended_at: string | null;
  suspended_at_label: string | null;
  suspended_reason: string | null;
  max_devices: number;
  devices: { device_label: string; ip: string | null; city: string | null; logged_in_at: string }[];
  exam_switches: { max_per_exam: number; total: number };
  signals: AccountRiskSignal[];
  events: {
    event: string;
    device_label: string | null;
    ip: string | null;
    city: string | null;
    country: string | null;
    detail: string | null;
    created_at_label: string;
  }[];
}

const EVENT_LABELS: Record<string, string> = {
  login: 'Login',
  device_kicked: 'Perangkat lama dikeluarkan',
  exam_device_switch: 'Ujian pindah perangkat',
  login_blocked: 'Login ditolak',
  suspended: 'Akun dibekukan',
  unsuspended: 'Akun dipulihkan',
};

const EVENT_TONE: Record<string, string> = {
  device_kicked: 'text-amber-700',
  exam_device_switch: 'text-amber-700',
  login_blocked: 'text-rose-700',
  suspended: 'text-rose-700',
  unsuspended: 'text-emerald-700',
};

/** Kartu keamanan akun di Detail Peserta: perangkat aktif, log, tanda pemakaian bersama, bekukan akun. */
export default function AccountSecurityCard({ userId }: { userId: number }) {
  const [data, setData] = useState<SecurityData | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const load = useCallback(() => {
    apiFetch<SecurityData>(`/api/admin/users/${userId}/security`)
      .then((d) => {
        setData(d);
        setError('');
      })
      .catch((err) => setError(err instanceof ApiError ? err.message : 'Gagal memuat data keamanan akun.'));
  }, [userId]);

  useEffect(() => {
    load();
  }, [load]);

  const act = async (path: string, body?: object, confirmText?: string) => {
    if (confirmText && !confirm(confirmText)) return;
    setBusy(true);
    try {
      await apiFetch(`/api/admin/users/${userId}/${path}`, {
        method: 'POST',
        body: body ? JSON.stringify(body) : undefined,
      });
      load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Aksi gagal.');
    } finally {
      setBusy(false);
    }
  };

  const suspend = () => {
    const reason = prompt(
      'Alasan pembekuan akun (dicatat di log, mis. "Akun dipakai bersama: login dari 4 kota dalam 3 hari"):'
    );
    if (reason === null) return;
    if (!reason.trim()) {
      setError('Alasan pembekuan wajib diisi.');
      return;
    }
    act('suspend', { reason });
  };

  if (!data) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 p-5 text-sm text-gray-500">
        {error || 'Memuat keamanan akun...'}
      </div>
    );
  }

  const events = showAll ? data.events : data.events.slice(0, 10);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-gray-900">Keamanan akun</h3>
          <p className="text-sm text-gray-500 max-w-xl">
            Maksimal {data.max_devices} perangkat login bersamaan. Gunakan log di bawah untuk menilai apakah akun dipakai
            bersama sebelum membekukannya.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {!data.suspended_at && (
            <button
              type="button"
              disabled={busy}
              onClick={() =>
                act('logout-all', undefined, 'Keluarkan peserta ini dari semua perangkat? Peserta perlu login ulang.')
              }
              className="px-4 py-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 text-sm font-semibold text-gray-800 disabled:opacity-40"
            >
              Keluarkan semua perangkat
            </button>
          )}
          {data.suspended_at ? (
            <button
              type="button"
              disabled={busy}
              onClick={() => act('unsuspend', undefined, 'Pulihkan akun ini? Peserta bisa login kembali.')}
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-sm font-semibold text-white disabled:opacity-40"
            >
              Pulihkan akun
            </button>
          ) : (
            <button
              type="button"
              disabled={busy}
              onClick={suspend}
              className="px-4 py-2 rounded-lg border border-rose-300 bg-white hover:bg-rose-50 text-sm font-semibold text-rose-700 disabled:opacity-40"
            >
              Bekukan akun
            </button>
          )}
        </div>
      </div>

      {error && <div className="rounded-lg bg-rose-50 border border-rose-200 p-3 text-sm text-rose-700">{error}</div>}

      {data.suspended_at && (
        <div role="status" className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">
          <b>Akun dibekukan</b> sejak {data.suspended_at_label}. Alasan: {data.suspended_reason || '-'}
        </div>
      )}

      {data.signals.length > 0 && (
        <ul className="space-y-1.5">
          {data.signals.map((s) => (
            <li
              key={s.message}
              className={`rounded-lg border p-2.5 text-sm ${
                s.level === 'warning'
                  ? 'border-amber-200 bg-amber-50 text-amber-900'
                  : 'border-slate-200 bg-slate-50 text-slate-700'
              }`}
            >
              {s.level === 'warning' ? 'Perlu dicek: ' : ''}
              {s.message}
            </li>
          ))}
        </ul>
      )}

      <div>
        <h4 className="text-sm font-semibold text-gray-900">
          Perangkat aktif ({data.devices.length}/{data.max_devices})
        </h4>
        {data.devices.length === 0 ? (
          <p className="mt-1 text-sm text-gray-500">Tidak ada perangkat yang sedang login.</p>
        ) : (
          <ul className="mt-2 divide-y rounded-lg border border-gray-200">
            {data.devices.map((d, i) => (
              <li key={i} className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-sm">
                <span className="font-medium text-gray-900">{d.device_label}</span>
                <span className="text-gray-500">
                  {[d.city, d.ip].filter(Boolean).join(' · ') || '-'} · login {d.logged_in_at}
                </span>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-2 text-xs text-gray-500">
          Perpindahan perangkat saat ujian: total {data.exam_switches.total} kali, terbanyak{' '}
          {data.exam_switches.max_per_exam} kali dalam satu ujian.
        </p>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-gray-900">Log aktivitas (disimpan 12 bulan)</h4>
        {data.events.length === 0 ? (
          <p className="mt-1 text-sm text-gray-500">Belum ada aktivitas tercatat.</p>
        ) : (
          <div className="mt-2 overflow-x-auto rounded-lg border border-gray-200">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-3 py-2 font-semibold">Waktu</th>
                  <th className="px-3 py-2 font-semibold">Aktivitas</th>
                  <th className="px-3 py-2 font-semibold">Perangkat</th>
                  <th className="px-3 py-2 font-semibold">Lokasi / IP</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {events.map((e, i) => (
                  <tr key={i}>
                    <td className="px-3 py-2 whitespace-nowrap text-gray-600">{e.created_at_label}</td>
                    <td className="px-3 py-2">
                      <span className={`font-medium ${EVENT_TONE[e.event] || 'text-gray-900'}`}>
                        {EVENT_LABELS[e.event] || e.event}
                      </span>
                      {e.detail && <div className="text-xs text-gray-500">{e.detail}</div>}
                    </td>
                    <td className="px-3 py-2 text-gray-700">{e.device_label || '-'}</td>
                    <td className="px-3 py-2 text-gray-600">
                      {[e.city, e.country].filter(Boolean).join(', ') || '-'}
                      {e.ip && <div className="text-xs text-gray-400">{e.ip}</div>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {data.events.length > 10 && (
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="mt-2 text-sm font-semibold text-blue-700 hover:underline"
          >
            {showAll ? 'Tampilkan lebih sedikit' : `Tampilkan semua (${data.events.length})`}
          </button>
        )}
      </div>
    </div>
  );
}
