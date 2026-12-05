import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import AuthenticatedLayout from '../../../layouts/AuthenticatedLayout';
import { apiFetch, ApiError } from '../../../lib/api';
import { MAX_DURATION_DAYS } from '../../../../shared/access';

interface RuleInfo {
  mode: 'forever' | 'days' | 'until';
  days: number | null;
  until: string | null;
  until_label: string | null;
}
interface Member {
  user_id: number;
  name: string;
  email: string;
  source: string;
  is_active: boolean;
  expires_at: string | null;
  days_left: number | null;
  granted_at: string;
}
interface CodeItem {
  id: number;
  code: string;
  batch_label: string | null;
  rule: RuleInfo;
  is_active: boolean;
  used: boolean;
  used_by_name: string | null;
  used_by_email: string | null;
  used_at: string | null;
  created_at: string;
}
interface AccessData {
  simulation: { id: number; title: string; access_type: 'free' | 'paid'; purchase_url: string | null; default_rule: RuleInfo };
  stats: { members: number; members_active: number; codes_total: number; codes_used: number; codes_available: number };
  members: Member[];
  codes: CodeItem[];
}

type DurationChoice = 'default' | 'forever' | 'days' | 'until';

function ruleLabel(rule: RuleInfo): string {
  if (rule.mode === 'days') return `${rule.days} hari sejak diaktifkan`;
  if (rule.mode === 'until') return `sampai ${rule.until_label ?? '-'}`;
  return 'selamanya';
}

function codeStatus(k: CodeItem): 'used' | 'inactive' | 'ready' {
  if (k.used) return 'used';
  return k.is_active ? 'ready' : 'inactive';
}

function toCsv(rows: string[][]): string {
  const esc = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
  return '﻿' + rows.map((r) => r.map(esc).join(',')).join('\n');
}

function downloadCsv(filename: string, rows: string[][]) {
  const url = URL.createObjectURL(new Blob([toCsv(rows)], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function DurationPicker({
  defaultLabel,
  choice,
  setChoice,
  days,
  setDays,
  until,
  setUntil,
}: {
  defaultLabel: string;
  choice: DurationChoice;
  setChoice: (v: DurationChoice) => void;
  days: number;
  setDays: (v: number) => void;
  until: string;
  setUntil: (v: string) => void;
}) {
  return (
    <div className="space-y-2">
      <select
        value={choice}
        onChange={(e) => setChoice(e.target.value as DurationChoice)}
        className="w-full rounded-xl border-gray-300 text-sm"
        aria-label="Masa aktif"
      >
        <option value="default">Ikut default paket ({defaultLabel})</option>
        <option value="forever">Selamanya</option>
        <option value="days">Sekian hari sejak diaktifkan</option>
        <option value="until">Sampai tanggal tertentu</option>
      </select>
      {choice === 'days' && (
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={1}
            max={MAX_DURATION_DAYS}
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="w-28 rounded-xl border-gray-300 text-sm"
            aria-label="Jumlah hari"
            required
          />
          <span className="text-sm text-gray-600">hari</span>
        </div>
      )}
      {choice === 'until' && (
        <input
          type="date"
          value={until}
          onChange={(e) => setUntil(e.target.value)}
          className="w-full rounded-xl border-gray-300 text-sm"
          aria-label="Berlaku sampai tanggal"
          required
        />
      )}
    </div>
  );
}

function useDurationState() {
  const [choice, setChoice] = useState<DurationChoice>('default');
  const [days, setDays] = useState(30);
  const [until, setUntil] = useState('');
  const payload = {
    duration_mode: choice,
    duration_days: choice === 'days' ? days : null,
    duration_until: choice === 'until' ? until : null,
  };
  return { choice, setChoice, days, setDays, until, setUntil, payload };
}

export default function AdminSimulationAccess() {
  const { id } = useParams();
  const [data, setData] = useState<AccessData | null>(null);
  const [tab, setTab] = useState<'members' | 'codes'>('members');
  const [message, setMessage] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null);

  // Form beri akses
  const [email, setEmail] = useState('');
  const grantDuration = useDurationState();
  const [granting, setGranting] = useState(false);

  // Form buat kode
  const [count, setCount] = useState(10);
  const [batchLabel, setBatchLabel] = useState('');
  const codeDuration = useDurationState();
  const [generating, setGenerating] = useState(false);
  const [newCodes, setNewCodes] = useState<string[]>([]);

  // Filter kode
  const [codeFilter, setCodeFilter] = useState<'all' | 'ready' | 'used' | 'inactive'>('all');
  const [codeSearch, setCodeSearch] = useState('');

  const load = () =>
    apiFetch<AccessData>(`/api/admin/simulations/${id}/access`)
      .then(setData)
      .catch((err) => setMessage({ kind: 'error', text: err instanceof ApiError ? err.message : 'Gagal memuat data.' }));

  useEffect(() => {
    load();
  }, [id]);

  const run = async (action: () => Promise<string>) => {
    setMessage(null);
    try {
      const text = await action();
      setMessage({ kind: 'ok', text });
      await load();
    } catch (err) {
      setMessage({ kind: 'error', text: err instanceof ApiError ? err.message : 'Terjadi kesalahan.' });
    }
  };

  const submitGrant = async (e: FormEvent) => {
    e.preventDefault();
    setGranting(true);
    await run(async () => {
      const res = await apiFetch<{ name: string; expires_at: string | null }>(`/api/admin/simulations/${id}/members`, {
        method: 'POST',
        body: JSON.stringify({ email, ...grantDuration.payload }),
      });
      setEmail('');
      return `Akses diberikan ke ${res.name}, berlaku ${res.expires_at ? `sampai ${res.expires_at}` : 'selamanya'}.`;
    });
    setGranting(false);
  };

  const submitCodes = async (e: FormEvent) => {
    e.preventDefault();
    setGenerating(true);
    await run(async () => {
      const res = await apiFetch<{ codes: string[] }>(`/api/admin/simulations/${id}/codes`, {
        method: 'POST',
        body: JSON.stringify({ count, batch_label: batchLabel, ...codeDuration.payload }),
      });
      setNewCodes(res.codes);
      return `${res.codes.length} kode aktivasi baru dibuat.`;
    });
    setGenerating(false);
  };

  const extend = (m: Member) => {
    const input = prompt(`Perpanjang akses ${m.name} berapa hari?`, '30');
    if (!input) return;
    run(async () => {
      const res = await apiFetch<{ expires_at: string | null }>(
        `/api/admin/simulations/${id}/members/${m.user_id}/extend`,
        { method: 'POST', body: JSON.stringify({ days: Number(input) }) }
      );
      return `Akses ${m.name} diperpanjang ${res.expires_at ? `sampai ${res.expires_at}` : ''}.`;
    });
  };

  const revoke = (m: Member) => {
    if (!confirm(`Cabut akses ${m.name} (${m.email}) dari paket ini? Ujian yang sedang berjalan tetap bisa diselesaikan.`)) {
      return;
    }
    run(async () => {
      await apiFetch(`/api/admin/simulations/${id}/members/${m.user_id}`, { method: 'DELETE' });
      return `Akses ${m.name} dicabut.`;
    });
  };

  const toggleCode = (k: CodeItem) =>
    run(async () => {
      const res = await apiFetch<{ is_active: boolean }>(`/api/admin/activation-codes/${k.id}/toggle`, { method: 'POST' });
      return `Kode ${k.code} ${res.is_active ? 'diaktifkan kembali' : 'dinonaktifkan'}.`;
    });

  const filteredCodes = useMemo(() => {
    const q = codeSearch.trim().toUpperCase();
    return (data?.codes || []).filter((k) => {
      if (codeFilter !== 'all' && codeStatus(k) !== codeFilter) return false;
      if (!q) return true;
      return (
        k.code.includes(q) ||
        (k.batch_label || '').toUpperCase().includes(q) ||
        (k.used_by_email || '').toUpperCase().includes(q)
      );
    });
  }, [data, codeFilter, codeSearch]);

  const exportCodes = () => {
    if (!data) return;
    downloadCsv(`kode-aktivasi-paket-${data.simulation.id}.csv`, [
      ['Kode', 'Label', 'Masa aktif', 'Status', 'Dipakai oleh', 'Email', 'Dipakai pada', 'Dibuat'],
      ...filteredCodes.map((k) => [
        k.code,
        k.batch_label || '',
        ruleLabel(k.rule),
        { used: 'Terpakai', inactive: 'Nonaktif', ready: 'Siap' }[codeStatus(k)],
        k.used_by_name || '',
        k.used_by_email || '',
        k.used_at || '',
        k.created_at,
      ]),
    ]);
  };

  const copyNewCodes = async () => {
    await navigator.clipboard.writeText(newCodes.join('\n'));
    setMessage({ kind: 'ok', text: `${newCodes.length} kode disalin ke clipboard.` });
  };

  if (!data) {
    return (
      <AuthenticatedLayout header={<h2 className="font-extrabold text-xl text-gray-900">🎟️ Akses &amp; Kode</h2>}>
        <div className="p-10 text-center text-gray-500 font-semibold">{message?.text || 'Memuat data akses...'}</div>
      </AuthenticatedLayout>
    );
  }

  const sim = data.simulation;
  const defaultLabel = ruleLabel(sim.default_rule);

  return (
    <AuthenticatedLayout
      header={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-extrabold text-xl text-gray-900">🎟️ Akses &amp; Kode: {sim.title}</h2>
            <p className="text-sm text-gray-500">
              {sim.access_type === 'paid' ? '🔒 Paket berbayar' : '🆓 Paket gratis'} · Masa aktif default: {defaultLabel}
            </p>
          </div>
          <div className="flex gap-2">
            <Link
              to={`/admin/simulations/${sim.id}/edit`}
              className="px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl text-sm font-bold text-gray-700"
            >
              ⚙️ Ubah pengaturan
            </Link>
            <Link to="/admin/simulations" className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-sm font-bold text-gray-700">
              ⬅️ Kembali
            </Link>
          </div>
        </div>
      }
    >
      <div className="py-8 max-w-6xl mx-auto px-4 space-y-6">
        {sim.access_type === 'free' && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            ⚠️ Paket ini masih <strong>Gratis</strong>, jadi semua peserta bisa mengerjakannya tanpa kode. Ubah ke{' '}
            <strong>Berbayar</strong> lewat &quot;Ubah pengaturan&quot; agar akses &amp; kode di bawah berlaku.
          </div>
        )}

        {message && (
          <div
            role="status"
            className={`rounded-2xl p-4 text-sm font-semibold ${
              message.kind === 'ok' ? 'bg-emerald-50 text-emerald-900 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'
            }`}
          >
            {message.kind === 'ok' ? '✅' : '⚠️'} {message.text}
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            ['Pemegang akses aktif', `${data.stats.members_active} / ${data.stats.members}`],
            ['Kode siap dibagikan', data.stats.codes_available],
            ['Kode terpakai', data.stats.codes_used],
            ['Total kode dibuat', data.stats.codes_total],
          ].map(([label, value]) => (
            <div key={String(label)} className="bg-white rounded-2xl border border-gray-200 p-4">
              <div className="text-xs font-bold text-gray-500">{label}</div>
              <div className="mt-1 text-2xl font-black text-gray-900">{value}</div>
            </div>
          ))}
        </div>

        <div role="tablist" className="flex gap-2">
          {(
            [
              ['members', `👥 Peserta (${data.stats.members})`],
              ['codes', `🎟️ Kode aktivasi (${data.stats.codes_total})`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tab === key}
              onClick={() => setTab(key)}
              className={`px-4 py-2 rounded-xl text-sm font-extrabold ${
                tab === key ? 'bg-purple-600 text-white' : 'bg-white border text-gray-700 hover:bg-gray-50'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === 'members' ? (
          <div className="space-y-4">
            <form onSubmit={submitGrant} className="bg-white rounded-2xl border border-gray-200 p-5 space-y-3">
              <h3 className="font-extrabold text-gray-900">Beri akses manual</h3>
              <p className="text-xs text-gray-500">
                Untuk konfirmasi transfer manual, hadiah, atau peserta bimbel. Peserta harus sudah punya akun. Bila akses
                masih berjalan, masa aktifnya ditambahkan.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-3 items-start">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email peserta"
                  aria-label="Email peserta"
                  className="w-full rounded-xl border-gray-300 text-sm"
                  required
                />
                <DurationPicker defaultLabel={defaultLabel} {...grantDuration} />
                <button
                  type="submit"
                  disabled={granting}
                  className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-sm font-black disabled:opacity-40"
                >
                  {granting ? 'Menyimpan...' : 'Beri akses'}
                </button>
              </div>
            </form>

            <div className="bg-white rounded-2xl border border-gray-200 overflow-x-auto">
              {data.members.length === 0 ? (
                <p className="p-8 text-center text-sm text-gray-500">
                  Belum ada peserta yang punya akses. Bagikan kode aktivasi atau beri akses manual di atas.
                </p>
              ) : (
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="border-b text-xs uppercase text-gray-500">
                      <th className="py-2.5 px-4">Peserta</th>
                      <th className="py-2.5 px-4">Lewat</th>
                      <th className="py-2.5 px-4">Status</th>
                      <th className="py-2.5 px-4">Berlaku sampai</th>
                      <th className="py-2.5 px-4 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {data.members.map((m) => (
                      <tr key={m.user_id}>
                        <td className="py-3 px-4">
                          <div className="font-bold text-gray-900">{m.name}</div>
                          <div className="text-xs text-gray-500">{m.email}</div>
                        </td>
                        <td className="py-3 px-4 text-xs text-gray-700">{m.source === 'code' ? '🎟️ Kode' : '👤 Admin'}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-extrabold ${
                              m.is_active ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {m.is_active ? '✓ Aktif' : '⌛ Habis'}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-xs text-gray-700">
                          {m.expires_at ? (
                            <>
                              {m.expires_at}
                              {m.is_active && <span className="block text-gray-500">{m.days_left} hari lagi</span>}
                            </>
                          ) : (
                            'Selamanya'
                          )}
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          {m.expires_at && (
                            <button
                              type="button"
                              onClick={() => extend(m)}
                              className="px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs"
                            >
                              + Perpanjang
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => revoke(m)}
                            className="ml-2 px-3 py-1.5 rounded-lg text-rose-600 hover:bg-rose-50 font-bold text-xs"
                          >
                            Cabut
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <form onSubmit={submitCodes} className="bg-white rounded-2xl border border-gray-200 p-5 space-y-3">
              <h3 className="font-extrabold text-gray-900">Buat kode aktivasi</h3>
              <p className="text-xs text-gray-500">
                Setiap kode hanya bisa dipakai satu kali, lalu menempel di akun pemakainya. Masa aktif dihitung sejak kode
                dimasukkan peserta.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-[120px_1fr_1fr_auto] gap-3 items-start">
                <input
                  type="number"
                  min={1}
                  max={500}
                  value={count}
                  onChange={(e) => setCount(Number(e.target.value))}
                  aria-label="Jumlah kode"
                  className="w-full rounded-xl border-gray-300 text-sm"
                  required
                />
                <input
                  type="text"
                  value={batchLabel}
                  onChange={(e) => setBatchLabel(e.target.value)}
                  placeholder="Label, mis. Promo Desember / Reseller A"
                  aria-label="Label kumpulan kode"
                  maxLength={60}
                  className="w-full rounded-xl border-gray-300 text-sm"
                />
                <DurationPicker defaultLabel={defaultLabel} {...codeDuration} />
                <button
                  type="submit"
                  disabled={generating}
                  className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-sm font-black disabled:opacity-40"
                >
                  {generating ? 'Membuat...' : 'Buat kode'}
                </button>
              </div>
            </form>

            {newCodes.length > 0 && (
              <div className="rounded-2xl border-2 border-purple-200 bg-purple-50 p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-extrabold text-gray-900">{newCodes.length} kode baru</h3>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={copyNewCodes}
                      className="px-3 py-1.5 rounded-lg bg-white border text-xs font-bold text-gray-700 hover:bg-gray-50"
                    >
                      📋 Salin semua
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        downloadCsv(`kode-baru-paket-${sim.id}.csv`, [['Kode'], ...newCodes.map((c) => [c])])
                      }
                      className="px-3 py-1.5 rounded-lg bg-white border text-xs font-bold text-gray-700 hover:bg-gray-50"
                    >
                      ⬇️ Unduh CSV
                    </button>
                    <button
                      type="button"
                      onClick={() => setNewCodes([])}
                      className="px-3 py-1.5 rounded-lg text-xs font-bold text-gray-600"
                      aria-label="Tutup daftar kode baru"
                    >
                      ✕
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-2 font-mono text-sm font-bold text-gray-900">
                  {newCodes.map((c) => (
                    <span key={c} className="rounded-lg bg-white px-2 py-1.5 text-center select-all">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-white rounded-2xl border border-gray-200">
              <div className="flex flex-wrap items-center gap-2 border-b p-4">
                <select
                  value={codeFilter}
                  onChange={(e) => setCodeFilter(e.target.value as typeof codeFilter)}
                  className="rounded-xl border-gray-300 text-sm"
                  aria-label="Filter status kode"
                >
                  <option value="all">Semua status</option>
                  <option value="ready">Siap dibagikan</option>
                  <option value="used">Terpakai</option>
                  <option value="inactive">Nonaktif</option>
                </select>
                <input
                  type="search"
                  value={codeSearch}
                  onChange={(e) => setCodeSearch(e.target.value)}
                  placeholder="Cari kode, label, atau email"
                  aria-label="Cari kode"
                  className="flex-1 min-w-[180px] rounded-xl border-gray-300 text-sm"
                />
                <button
                  type="button"
                  onClick={exportCodes}
                  disabled={filteredCodes.length === 0}
                  className="px-4 py-2 rounded-xl bg-white border text-sm font-bold text-gray-700 hover:bg-gray-50 disabled:opacity-40"
                >
                  ⬇️ Ekspor CSV ({filteredCodes.length})
                </button>
              </div>
              <div className="overflow-x-auto">
                {filteredCodes.length === 0 ? (
                  <p className="p-8 text-center text-sm text-gray-500">
                    {data.codes.length === 0 ? 'Belum ada kode. Buat kode pertama di atas.' : 'Tidak ada kode yang cocok.'}
                  </p>
                ) : (
                  <table className="w-full text-sm text-left">
                    <thead>
                      <tr className="border-b text-xs uppercase text-gray-500">
                        <th className="py-2.5 px-4">Kode</th>
                        <th className="py-2.5 px-4">Label</th>
                        <th className="py-2.5 px-4">Masa aktif</th>
                        <th className="py-2.5 px-4">Status</th>
                        <th className="py-2.5 px-4 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {filteredCodes.map((k) => {
                        const status = codeStatus(k);
                        return (
                          <tr key={k.id} className={status === 'inactive' ? 'text-gray-400' : undefined}>
                            <td className="py-2.5 px-4 font-mono font-bold text-gray-900 whitespace-nowrap select-all">{k.code}</td>
                            <td className="py-2.5 px-4 text-xs text-gray-700">{k.batch_label || '-'}</td>
                            <td className="py-2.5 px-4 text-xs text-gray-700">{ruleLabel(k.rule)}</td>
                            <td className="py-2.5 px-4 text-xs">
                              {status === 'used' ? (
                                <span className="text-gray-800">
                                  <strong>Terpakai</strong> oleh {k.used_by_name || 'akun terhapus'}
                                  <span className="block text-gray-500">
                                    {k.used_by_email} · {k.used_at}
                                  </span>
                                </span>
                              ) : status === 'ready' ? (
                                <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-extrabold">Siap</span>
                              ) : (
                                <span className="px-2.5 py-1 rounded-full bg-gray-100 text-gray-600 font-extrabold">Nonaktif</span>
                              )}
                            </td>
                            <td className="py-2.5 px-4 text-right">
                              {!k.used && (
                                <button
                                  type="button"
                                  onClick={() => toggleCode(k)}
                                  className="px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs"
                                >
                                  {k.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                                </button>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </AuthenticatedLayout>
  );
}
