import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import AuthenticatedLayout from '../../../layouts/AuthenticatedLayout';
import { apiFetch, ApiError } from '../../../lib/api';
import { MAX_DURATION_DAYS } from '../../../../shared/access';
import { formatRupiah, voucherOptionLabel } from '../../../../shared/event';
import { formatWib } from '../../../../shared/datetime';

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
  attempts_quota: number | null;
  attempts_used: number;
  granted_at: string;
}
interface CodeItem {
  id: number;
  code: string;
  batch_label: string | null;
  variant_id: number | null;
  variant_name: string | null;
  attempts: number | null;
  price: number | null;
  rule: RuleInfo;
  is_active: boolean;
  used: boolean;
  used_by_name: string | null;
  used_by_email: string | null;
  used_at: string | null;
  created_at: string;
}
interface AccessData {
  simulation: {
    id: number;
    title: string;
    access_type: 'free' | 'paid';
    purchase_url: string | null;
    start_time: string | null;
    end_time: string | null;
    max_attempts: number | null;
    default_rule: RuleInfo;
  };
  stats: {
    members: number;
    members_active: number;
    codes_total: number;
    codes_used: number;
    codes_available: number;
    revenue: number;
  };
  variants: Variant[];
  members: Member[];
  codes: CodeItem[];
}

interface Variant {
  id: number;
  name: string;
  attempts: number | null;
  price: number;
  rule: RuleInfo;
  is_active: boolean;
  codes_total: number;
  codes_used: number;
  codes_available: number;
  revenue: number;
}

type DurationChoice = 'default' | 'forever' | 'days' | 'until';

const attemptsLabel = (n: number | null, packageMax: number | null) =>
  n ? `${n}x` : packageMax ? `ikut paket (${packageMax}x)` : 'tanpa batas';

function ruleLabel(rule: RuleInfo): string {
  if (rule.mode === 'days') return `${rule.days} hari sejak diaktifkan`;
  if (rule.mode === 'until') return `sampai ${rule.until_label ?? '-'}`;
  return 'tanpa batas waktu';
}

/** Jadwal tersimpan sebagai ISO (UTC); tampilkan dalam WIB, sama seperti yang dilihat peserta. */
function scheduleLabel(iso: string | null): string | null {
  if (!iso || Number.isNaN(new Date(iso).getTime())) return null;
  return formatWib(iso, { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

/** Pesan siap tempel untuk pembeli (mis. chat Shopee). */
function buyerMessage(sim: AccessData['simulation'], k: CodeItem): string {
  const origin = window.location.origin;
  const attempts = k.attempts ?? sim.max_attempts;
  const lines = [
    `Terima kasih sudah membeli "${sim.title}"${k.variant_name ? ` (${k.variant_name})` : ''} 🙏`,
    '',
    `Kode voucher Anda: ${k.code}`,
    attempts ? `Isi: ${attempts}x kesempatan mengerjakan.` : 'Isi: bebas mengerjakan berulang kali.',
    '',
    'Cara memakai:',
    `1. Buka ${origin}/simulasi lalu daftar / masuk (bisa pakai akun Google).`,
    '2. Klik "Punya kode aktivasi?" lalu masukkan kode di atas.',
    '3. Paket langsung terbuka dan siap dikerjakan.',
  ];
  const start = scheduleLabel(sim.start_time);
  const end = scheduleLabel(sim.end_time);
  if (start || end) {
    lines.push('', `Jadwal: ${start ? `mulai ${start}` : ''}${start && end ? ', ' : ''}${end ? `selesai ${end}` : ''}.`);
  }
  lines.push('', 'Satu kode hanya untuk satu akun. Jangan bagikan kode ini ke orang lain. Semoga sukses! 💪');
  return lines.join('\n');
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
        <option value="forever">Tanpa batas masa aktif (ikuti jadwal/kuota paket)</option>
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
  const setFromRule = (rule: RuleInfo) => {
    setChoice(rule.mode);
    if (rule.days) setDays(rule.days);
    setUntil(rule.until ? rule.until.slice(0, 10) : '');
  };
  const reset = () => {
    setChoice('default');
    setDays(30);
    setUntil('');
  };
  return { choice, setChoice, days, setDays, until, setUntil, payload, setFromRule, reset };
}

export default function AdminSimulationAccess() {
  const { id } = useParams();
  const [data, setData] = useState<AccessData | null>(null);
  const [tab, setTab] = useState<'variants' | 'codes' | 'members'>('codes');
  const [message, setMessage] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null);

  // Form beri akses
  const [email, setEmail] = useState('');
  const grantDuration = useDurationState();
  const [grantAttempts, setGrantAttempts] = useState('');
  const [grantAmount, setGrantAmount] = useState('');
  const [granting, setGranting] = useState(false);

  // Form varian voucher
  const [editingVariant, setEditingVariant] = useState<number | null>(null);
  const [variantName, setVariantName] = useState('');
  const [variantAttempts, setVariantAttempts] = useState('1');
  const [variantPrice, setVariantPrice] = useState('');
  const variantDuration = useDurationState();
  const [savingVariant, setSavingVariant] = useState(false);

  // Form buat kode
  const [count, setCount] = useState(10);
  const [batchLabel, setBatchLabel] = useState('');
  const codeDuration = useDurationState();
  const [codeVariant, setCodeVariant] = useState<string>('');
  const [codeAttempts, setCodeAttempts] = useState('');
  const [codePrice, setCodePrice] = useState('');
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

  // Pilih varian aktif pertama sebagai default form buat kode
  useEffect(() => {
    if (!data || codeVariant) return;
    const first = data.variants.find((v) => v.is_active);
    setCodeVariant(first ? String(first.id) : 'manual');
  }, [data, codeVariant]);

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
      const res = await apiFetch<{ name: string; expires_at: string | null; attempts_quota: number | null }>(
        `/api/admin/simulations/${id}/members`,
        {
          method: 'POST',
          body: JSON.stringify({
            email,
            attempts: grantAttempts.trim() || null,
            amount: grantAmount,
            ...grantDuration.payload,
          }),
        }
      );
      setEmail('');
      setGrantAttempts('');
      setGrantAmount('');
      return (
        `Akses diberikan ke ${res.name}${res.expires_at ? `, berlaku sampai ${res.expires_at}` : ''}` +
        (res.attempts_quota ? ` · kuota ${res.attempts_quota}x` : '') +
        (Number(grantAmount) > 0 ? ` · ${formatRupiah(Number(grantAmount))} dicatat di laporan penjualan.` : '.')
      );
    });
    setGranting(false);
  };

  const submitCodes = async (e: FormEvent) => {
    e.preventDefault();
    setGenerating(true);
    await run(async () => {
      const res = await apiFetch<{ codes: string[] }>(`/api/admin/simulations/${id}/codes`, {
        method: 'POST',
        body: JSON.stringify(
          codeVariant && codeVariant !== 'manual'
            ? { count, batch_label: batchLabel, variant_id: Number(codeVariant) }
            : {
                count,
                batch_label: batchLabel,
                attempts: codeAttempts.trim() || null,
                price: codePrice,
                ...codeDuration.payload,
              }
        ),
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

  const addAttempts = (m: Member) => {
    const input = prompt(`Tambah berapa kesempatan untuk ${m.name}?`, '1');
    if (!input) return;
    run(async () => {
      const res = await apiFetch<{ attempts_quota: number }>(
        `/api/admin/simulations/${id}/members/${m.user_id}/attempts`,
        { method: 'POST', body: JSON.stringify({ add: Number(input) }) }
      );
      return `Kesempatan ${m.name} sekarang ${res.attempts_quota}x.`;
    });
  };

  const resetVariantForm = () => {
    setEditingVariant(null);
    setVariantName('');
    setVariantAttempts('1');
    setVariantPrice('');
    variantDuration.reset();
  };

  const editVariant = (v: Variant) => {
    setEditingVariant(v.id);
    setVariantName(v.name);
    setVariantAttempts(v.attempts ? String(v.attempts) : '');
    setVariantPrice(String(v.price));
    variantDuration.setFromRule(v.rule);
  };

  const submitVariant = async (e: FormEvent) => {
    e.preventDefault();
    setSavingVariant(true);
    await run(async () => {
      const body = JSON.stringify({
        name: variantName,
        attempts: variantAttempts.trim() || null,
        price: variantPrice,
        ...variantDuration.payload,
      });
      if (editingVariant) {
        await apiFetch(`/api/admin/voucher-variants/${editingVariant}`, { method: 'PUT', body });
      } else {
        await apiFetch(`/api/admin/simulations/${id}/variants`, { method: 'POST', body });
      }
      const label = variantName;
      resetVariantForm();
      return editingVariant
        ? `Varian "${label}" diperbarui. Kode yang sudah dibuat tetap memakai aturan lama.`
        : `Varian "${label}" ditambahkan.`;
    });
    setSavingVariant(false);
  };

  const toggleVariant = (v: Variant) =>
    run(async () => {
      const res = await apiFetch<{ is_active: boolean }>(`/api/admin/voucher-variants/${v.id}/toggle`, { method: 'POST' });
      if (!res.is_active && codeVariant === String(v.id)) setCodeVariant('');
      return `Varian "${v.name}" ${res.is_active ? 'diaktifkan' : 'dinonaktifkan'}.`;
    });

  const makeCodesFor = (v: Variant) => {
    setCodeVariant(String(v.id));
    setTab('codes');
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
        (k.variant_name || '').toUpperCase().includes(q) ||
        (k.used_by_email || '').toUpperCase().includes(q)
      );
    });
  }, [data, codeFilter, codeSearch]);

  const exportCodes = () => {
    if (!data) return;
    downloadCsv(`kode-aktivasi-paket-${data.simulation.id}.csv`, [
      ['Kode', 'Varian', 'Kesempatan', 'Harga', 'Label', 'Masa aktif', 'Status', 'Dipakai oleh', 'Email', 'Dipakai pada', 'Dibuat'],
      ...filteredCodes.map((k) => [
        k.code,
        k.variant_name || 'Manual',
        attemptsLabel(k.attempts, data.simulation.max_attempts),
        String(k.price ?? 0),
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

  const copyBuyerMessage = async (k: CodeItem) => {
    if (!data) return;
    await navigator.clipboard.writeText(buyerMessage(data.simulation, k));
    setMessage({ kind: 'ok', text: `Pesan untuk pembeli kode ${k.code} disalin. Tempel di chat Shopee.` });
  };

  const copyNewCodes = async () => {
    await navigator.clipboard.writeText(newCodes.join('\n'));
    setMessage({ kind: 'ok', text: `${newCodes.length} kode disalin ke clipboard.` });
  };

  if (!data) {
    return (
      <AuthenticatedLayout header={<h2 className="font-extrabold text-xl text-gray-900">Akses &amp; Kode</h2>}>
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
            <h2 className="font-extrabold text-xl text-gray-900">Akses &amp; Kode: {sim.title}</h2>
            <p className="text-sm text-gray-500">
              {sim.access_type === 'paid' ? 'Paket berbayar' : 'Paket gratis'} · Masa aktif default: {defaultLabel}
            </p>
          </div>
          <div className="flex gap-2">
            <Link
              to={`/admin/simulations/${sim.id}/edit`}
              className="px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl text-sm font-bold text-gray-700"
            >
              Ubah pengaturan
            </Link>
            <Link to="/admin/simulations" className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-sm font-bold text-gray-700">
              Kembali
            </Link>
          </div>
        </div>
      }
    >
      <div className="py-8 max-w-6xl mx-auto px-4 space-y-6">
        {sim.access_type === 'free' && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            Paket ini masih <strong>Gratis</strong>, jadi semua peserta bisa mengerjakannya tanpa kode. Ubah ke{' '}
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

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {[
            ['Pendapatan tercatat', formatRupiah(data.stats.revenue)],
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
              ['variants', `Varian & Harga (${data.variants.length})`],
              ['codes', `Kode aktivasi (${data.stats.codes_total})`],
              ['members', `Peserta (${data.stats.members})`],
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

        {tab === 'variants' ? (
          <div className="space-y-4">
            <form onSubmit={submitVariant} className="bg-white rounded-2xl border border-gray-200 p-5 space-y-3">
              <h3 className="font-extrabold text-gray-900">{editingVariant ? 'Ubah varian voucher' : 'Tambah varian voucher'}</h3>
              <p className="text-xs text-gray-500">
                Varian = jenis voucher yang Anda jual, mis. <strong>Hemat 1x Rp 5.000</strong> atau{' '}
                <strong>Paket Latihan 5x Rp 19.000</strong>. Kesempatan dari voucher menggantikan batas paket dan bisa
                ditumpuk (2 kode 1x = 2 kesempatan). Harga hanya untuk catatan &amp; laporan pendapatan; pembayaran
                tetap di Shopee.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-[1.3fr_0.7fr_0.8fr_1.4fr] gap-3 items-start">
                <label className="text-xs font-bold text-gray-600 space-y-1">
                  <span>Nama varian</span>
                  <input
                    type="text"
                    value={variantName}
                    onChange={(e) => setVariantName(e.target.value)}
                    placeholder="mis. Hemat 1x"
                    maxLength={60}
                    className="w-full rounded-xl border-gray-300 text-sm font-normal"
                    required
                  />
                </label>
                <label className="text-xs font-bold text-gray-600 space-y-1">
                  <span>Kesempatan</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={1}
                      max={100}
                      value={variantAttempts}
                      onChange={(e) => setVariantAttempts(e.target.value)}
                      placeholder="∞"
                      className="w-full rounded-xl border-gray-300 text-sm font-normal"
                    />
                    <span className="font-normal text-gray-500">kali</span>
                  </div>
                </label>
                <label className="text-xs font-bold text-gray-600 space-y-1">
                  <span>Harga (Rp)</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={variantPrice}
                    onChange={(e) => setVariantPrice(e.target.value.replace(/[^\d]/g, ''))}
                    placeholder="5000"
                    className="w-full rounded-xl border-gray-300 text-sm font-normal"
                  />
                </label>
                <div className="text-xs font-bold text-gray-600 space-y-1">
                  <span>Masa aktif</span>
                  <DurationPicker defaultLabel={defaultLabel} {...variantDuration} />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                {editingVariant && (
                  <button type="button" onClick={resetVariantForm} className="px-4 py-2 rounded-xl border text-sm font-bold">
                    Batal
                  </button>
                )}
                <button
                  type="submit"
                  disabled={savingVariant}
                  className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-sm font-black disabled:opacity-40"
                >
                  {savingVariant ? 'Menyimpan...' : editingVariant ? 'Simpan perubahan' : 'Tambah varian'}
                </button>
              </div>
            </form>

            <div className="bg-white rounded-2xl border border-gray-200 overflow-x-auto">
              {data.variants.length === 0 ? (
                <p className="p-8 text-center text-sm text-gray-500">
                  Belum ada varian. Tambahkan mis. &quot;Hemat 1x&quot; Rp 5.000 dan &quot;Paket Latihan 5x&quot; Rp 19.000.
                </p>
              ) : (
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="border-b text-xs uppercase text-gray-500">
                      <th className="py-2.5 px-4">Varian</th>
                      <th className="py-2.5 px-4 text-center">Kesempatan</th>
                      <th className="py-2.5 px-4 text-right">Harga</th>
                      <th className="py-2.5 px-4">Masa aktif</th>
                      <th className="py-2.5 px-4 text-center">Terjual / stok</th>
                      <th className="py-2.5 px-4 text-right">Pendapatan</th>
                      <th className="py-2.5 px-4 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {data.variants.map((v) => (
                      <tr key={v.id} className={v.is_active ? undefined : 'text-gray-400'}>
                        <td className="py-3 px-4 font-bold text-gray-900">
                          {v.name}
                          {!v.is_active && <span className="ml-2 text-xs font-bold text-gray-500">(nonaktif)</span>}
                        </td>
                        <td className="py-3 px-4 text-center">{attemptsLabel(v.attempts, sim.max_attempts)}</td>
                        <td className="py-3 px-4 text-right font-bold tabular-nums">{formatRupiah(v.price)}</td>
                        <td className="py-3 px-4 text-xs text-gray-700">{ruleLabel(v.rule)}</td>
                        <td className="py-3 px-4 text-center tabular-nums">
                          {v.codes_used} / {v.codes_available}
                        </td>
                        <td className="py-3 px-4 text-right font-bold tabular-nums">{formatRupiah(v.revenue)}</td>
                        <td className="py-3 px-4 text-right whitespace-nowrap space-x-1.5">
                          {v.is_active && (
                            <button
                              type="button"
                              onClick={() => makeCodesFor(v)}
                              className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs"
                            >
                              + Buat kode
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => editVariant(v)}
                            className="px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs"
                          >
                            Ubah
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleVariant(v)}
                            className="px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs"
                          >
                            {v.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              <p className="px-5 py-3 text-xs text-gray-500 border-t">
                Terjual = kode yang sudah dimasukkan pembeli. Stok = kode siap dibagikan. Pendapatan = jumlah harga kode
                terjual.
              </p>
            </div>
          </div>
        ) : tab === 'members' ? (
          <div className="space-y-4">
            <form onSubmit={submitGrant} className="bg-white rounded-2xl border border-gray-200 p-5 space-y-3">
              <h3 className="font-extrabold text-gray-900">Beri akses manual</h3>
              <p className="text-xs text-gray-500">
                Untuk konfirmasi transfer manual, hadiah, atau peserta bimbel. Peserta harus sudah punya akun. Bila akses
                masih berjalan, masa aktifnya ditambahkan. Isi nominal bila peserta membayar, agar tercatat di laporan
                penjualan.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-[1fr_130px_150px_1fr_auto] gap-3 items-start">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email peserta"
                  aria-label="Email peserta"
                  className="w-full rounded-xl border-gray-300 text-sm"
                  required
                />
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={grantAttempts}
                  onChange={(e) => setGrantAttempts(e.target.value)}
                  placeholder="+ kesempatan"
                  aria-label="Tambah kesempatan (opsional)"
                  title="Opsional: tambah kuota kesempatan, mis. 5"
                  className="w-full rounded-xl border-gray-300 text-sm"
                />
                <input
                  type="text"
                  inputMode="numeric"
                  value={grantAmount}
                  onChange={(e) => setGrantAmount(e.target.value.replace(/[^\d]/g, ''))}
                  placeholder="Nominal Rp (opsional)"
                  aria-label="Nominal dibayar (opsional)"
                  title="Isi bila peserta membayar manual (mis. transfer). Nominal masuk ke laporan penjualan."
                  className="w-full rounded-xl border-gray-300 text-sm"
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
                      <th className="py-2.5 px-4 text-center">Kesempatan</th>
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
                        <td className="py-3 px-4 text-xs text-gray-700">{m.source === 'code' ? 'Kode' : m.source === 'payment' ? 'Bayar online' : 'Admin'}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-extrabold ${
                              m.is_active ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {m.is_active ? '✓ Aktif' : 'Habis'}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-xs text-gray-700">
                          {m.expires_at ? (
                            <>
                              {m.expires_at}
                              {m.is_active && <span className="block text-gray-500">{m.days_left} hari lagi</span>}
                            </>
                          ) : (
                            'Tanpa batas waktu'
                          )}
                        </td>
                        <td className="py-3 px-4 text-center text-xs tabular-nums">
                          {(() => {
                            const limit = m.attempts_quota ?? sim.max_attempts;
                            return limit ? (
                              <span className={m.attempts_used >= limit ? 'font-bold text-rose-700' : 'text-gray-800'}>
                                {m.attempts_used} / {limit}
                              </span>
                            ) : (
                              <span className="text-gray-600">{m.attempts_used} / ∞</span>
                            );
                          })()}
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => addAttempts(m)}
                            className="mr-2 px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold text-xs"
                          >
                            + Kesempatan
                          </button>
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
              <div className="grid grid-cols-1 md:grid-cols-[110px_1.2fr_1fr_auto] gap-3 items-end">
                <label className="text-xs font-bold text-gray-600 space-y-1">
                  <span>Jumlah kode</span>
                  <input
                    type="number"
                    min={1}
                    max={500}
                    value={count}
                    onChange={(e) => setCount(Number(e.target.value))}
                    className="w-full rounded-xl border-gray-300 text-sm font-normal"
                    required
                  />
                </label>
                <label className="text-xs font-bold text-gray-600 space-y-1">
                  <span>Varian voucher</span>
                  <select
                    value={codeVariant}
                    onChange={(e) => setCodeVariant(e.target.value)}
                    className="w-full rounded-xl border-gray-300 text-sm font-normal"
                  >
                    {data.variants
                      .filter((v) => v.is_active)
                      .map((v) => (
                        <option key={v.id} value={v.id}>
                          {voucherOptionLabel(v)}
                        </option>
                      ))}
                    <option value="manual">Atur manual (tanpa varian)</option>
                  </select>
                </label>
                <label className="text-xs font-bold text-gray-600 space-y-1">
                  <span>Label (opsional)</span>
                  <input
                    type="text"
                    value={batchLabel}
                    onChange={(e) => setBatchLabel(e.target.value)}
                    placeholder="mis. Shopee Desember"
                    maxLength={60}
                    className="w-full rounded-xl border-gray-300 text-sm font-normal"
                  />
                </label>
                <button
                  type="submit"
                  disabled={generating}
                  className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-sm font-black disabled:opacity-40"
                >
                  {generating ? 'Membuat...' : 'Buat kode'}
                </button>
              </div>
              {codeVariant === 'manual' && (
                <div className="grid grid-cols-1 md:grid-cols-[140px_160px_1fr] gap-3 items-start rounded-xl bg-gray-50 p-3">
                  <label className="text-xs font-bold text-gray-600 space-y-1">
                    <span>Kesempatan</span>
                    <input
                      type="number"
                      min={1}
                      max={100}
                      value={codeAttempts}
                      onChange={(e) => setCodeAttempts(e.target.value)}
                      placeholder={sim.max_attempts ? `ikut paket (${sim.max_attempts})` : '∞'}
                      className="w-full rounded-xl border-gray-300 text-sm font-normal"
                    />
                  </label>
                  <label className="text-xs font-bold text-gray-600 space-y-1">
                    <span>Harga (Rp)</span>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={codePrice}
                      onChange={(e) => setCodePrice(e.target.value.replace(/[^\d]/g, ''))}
                      placeholder="0"
                      className="w-full rounded-xl border-gray-300 text-sm font-normal"
                    />
                  </label>
                  <div className="text-xs font-bold text-gray-600 space-y-1">
                    <span>Masa aktif</span>
                    <DurationPicker defaultLabel={defaultLabel} {...codeDuration} />
                  </div>
                </div>
              )}
              {data.variants.length === 0 && (
                <p className="text-xs text-amber-800">
                  Tip: buat varian dulu di tab <strong>Varian &amp; Harga</strong> (mis. 1x Rp 5.000, 5x Rp 19.000) agar
                  harga &amp; kesempatan terisi otomatis dan laporan pendapatan tercatat.
                </p>
              )}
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
                      Salin semua
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        downloadCsv(`kode-baru-paket-${sim.id}.csv`, [['Kode'], ...newCodes.map((c) => [c])])
                      }
                      className="px-3 py-1.5 rounded-lg bg-white border text-xs font-bold text-gray-700 hover:bg-gray-50"
                    >
                      Unduh CSV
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
                  Ekspor CSV ({filteredCodes.length})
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
                        <th className="py-2.5 px-4">Varian</th>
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
                            <td className="py-2.5 px-4 text-xs text-gray-700 whitespace-nowrap">
                              <span className="font-bold text-gray-900">{k.variant_name || 'Manual'}</span>
                              <span className="block text-gray-500">
                                {attemptsLabel(k.attempts, sim.max_attempts)} · {formatRupiah(k.price)}
                              </span>
                            </td>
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
                            <td className="py-2.5 px-4 text-right whitespace-nowrap space-x-1.5">
                              {status === 'ready' && (
                                <button
                                  type="button"
                                  onClick={() => copyBuyerMessage(k)}
                                  className="px-3 py-1.5 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold text-xs"
                                  title="Salin kode + cara pakai, siap ditempel di chat pembeli"
                                >
                                  Pesan pembeli
                                </button>
                              )}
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
