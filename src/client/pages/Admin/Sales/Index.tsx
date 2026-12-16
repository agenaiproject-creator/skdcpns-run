import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import AuthenticatedLayout from '../../../layouts/AuthenticatedLayout';
import { apiFetch, ApiError } from '../../../lib/api';
import { formatRupiah } from '../../../../shared/event';
import { formatWib } from '../../../../shared/datetime';

interface Breakdown {
  label: string;
  revenue: number;
  transactions: number;
}
interface Summary {
  revenue: number;
  transactions: number;
  buyers: number;
}
interface Transaction {
  id: number;
  at: string;
  at_iso: string | null;
  simulation_title: string;
  variant_name: string | null;
  source: 'code' | 'admin' | 'midtrans';
  channel: string | null;
  amount: number;
  attempts: number | null;
  note: string | null;
  buyer_name: string | null;
  buyer_email: string | null;
  code: string | null;
}
interface SalesReport {
  range: { from: string | null; to: string | null };
  previous_range: { from: string; to: string } | null;
  granularity: 'day' | 'month';
  summary: Summary;
  previous: Summary | null;
  all_time: { revenue: number; transactions: number };
  trend: { period: string; revenue: number; transactions: number }[];
  by_package: Breakdown[];
  by_variant: Breakdown[];
  by_channel: Breakdown[];
  transactions: Transaction[];
  transactions_truncated: boolean;
  packages: { id: number; title: string }[];
}

type Preset = 'today' | '7d' | '30d' | 'month' | 'last_month' | 'all' | 'custom';

/** Warna grafik: satu seri = satu hue (sama dengan grafik analisis hasil). */
const C = {
  series: '#257de0',
  seriesActive: '#1a5fb0',
  grid: '#e7e7e7',
  axis: '#c2c2c2',
  ink: '#191919',
  inkSecondary: '#666666',
};

const DAY_MS = 86_400_000;
/** Tanggal hari ini menurut WIB (laporan dihitung dalam WIB). */
const todayWib = () => new Date(Date.now() + 7 * 3_600_000).toISOString().slice(0, 10);
const addDays = (date: string, n: number) =>
  new Date(new Date(`${date}T00:00:00Z`).getTime() + n * DAY_MS).toISOString().slice(0, 10);

function rangeFor(preset: Preset): { from: string; to: string } | null {
  const today = todayWib();
  const [y, m] = today.split('-').map(Number);
  switch (preset) {
    case 'today':
      return { from: today, to: today };
    case '7d':
      return { from: addDays(today, -6), to: today };
    case '30d':
      return { from: addDays(today, -29), to: today };
    case 'month':
      return { from: `${today.slice(0, 7)}-01`, to: today };
    case 'last_month': {
      const first = new Date(Date.UTC(y, m - 2, 1)).toISOString().slice(0, 10);
      const last = new Date(Date.UTC(y, m - 1, 0)).toISOString().slice(0, 10);
      return { from: first, to: last };
    }
    default:
      return null;
  }
}

const PRESETS: [Preset, string][] = [
  ['today', 'Hari ini'],
  ['7d', '7 hari'],
  ['30d', '30 hari'],
  ['month', 'Bulan ini'],
  ['last_month', 'Bulan lalu'],
  ['all', 'Semua'],
];

const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const periodLabel = (p: string, g: 'day' | 'month') => {
  const [y, m, d] = p.split('-');
  return g === 'day' ? `${Number(d)} ${BULAN[Number(m) - 1]}` : `${BULAN[Number(m) - 1]} ${y}`;
};
const dateLabel = (d: string) => {
  const [y, m, dd] = d.split('-');
  return `${Number(dd)} ${BULAN[Number(m) - 1]} ${y}`;
};

/** Lengkapi periode tanpa penjualan dengan 0 agar sumbu waktu tidak melompat. */
function fillTrend(report: SalesReport) {
  const map = new Map(report.trend.map((t) => [t.period, t]));
  const out: { period: string; revenue: number; transactions: number }[] = [];
  if (report.granularity === 'day') {
    const first = report.range.from ?? report.trend[0]?.period;
    const last = report.range.to ?? report.trend[report.trend.length - 1]?.period;
    if (!first || !last) return [];
    for (let d = first; d <= last; d = addDays(d, 1)) out.push(map.get(d) ?? { period: d, revenue: 0, transactions: 0 });
    return out;
  }
  const first = (report.range.from ?? report.trend[0]?.period ?? '').slice(0, 7);
  const last = (report.range.to ?? report.trend[report.trend.length - 1]?.period ?? '').slice(0, 7);
  if (!first || !last) return [];
  let [y, m] = first.split('-').map(Number);
  for (let guard = 0; guard < 240; guard++) {
    const key = `${y}-${String(m).padStart(2, '0')}`;
    out.push(map.get(key) ?? { period: key, revenue: 0, transactions: 0 });
    if (key >= last) break;
    m += 1;
    if (m > 12) {
      m = 1;
      y += 1;
    }
  }
  return out;
}

function niceMax(v: number): { max: number; ticks: number[] } {
  if (v <= 0) return { max: 10_000, ticks: [0, 2_500, 5_000, 7_500, 10_000] };
  const raw = v / 4;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = ([1, 2, 2.5, 5, 10].find((s) => s * mag >= raw) ?? 10) * mag;
  return { max: step * 4, ticks: [0, 1, 2, 3, 4].map((k) => k * step) };
}

const compactRp = (n: number) =>
  n >= 1_000_000 ? `${(n / 1_000_000).toLocaleString('id-ID', { maximumFractionDigits: 1 })} jt` : n >= 1000 ? `${n / 1000} rb` : String(n);

function Delta({ current, previous }: { current: number; previous: number | undefined }) {
  if (previous === undefined) return null;
  if (previous === 0) {
    return current > 0 ? <span className="text-xs font-bold text-gray-600">baru (sebelumnya 0)</span> : null;
  }
  const pct = Math.round(((current - previous) / previous) * 100);
  if (pct === 0) return <span className="text-xs font-bold text-gray-600">= sama dengan periode lalu</span>;
  const up = pct > 0;
  return (
    <span className={`text-xs font-bold ${up ? 'text-emerald-700' : 'text-rose-700'}`}>
      {up ? '▲' : '▼'} {Math.abs(pct)}% vs periode lalu
    </span>
  );
}

function TrendChart({ report }: { report: SalesReport }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(720);
  const [active, setActive] = useState<number | null>(null);
  const [showTable, setShowTable] = useState(false);
  const data = useMemo(() => fillTrend(report), [report]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(Math.max(280, entry.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const g = report.granularity;
  const height = 240;
  const pad = { top: 16, right: 12, bottom: 28, left: 56 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;
  const { max, ticks } = niceMax(Math.max(0, ...data.map((d) => d.revenue)));
  const slot = data.length ? innerW / data.length : innerW;
  const gap = 2;
  const barW = Math.max(2, Math.min(36, slot - gap));
  const y = (v: number) => pad.top + innerH - (v / max) * innerH;
  const xCenter = (i: number) => pad.left + slot * i + slot / 2;
  const labelEvery = Math.max(1, Math.ceil(data.length / Math.max(2, Math.floor(innerW / 64))));
  const last = data.length - 1;

  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const i = Math.floor((e.clientX - rect.left - pad.left) / slot);
    setActive(i >= 0 && i <= last ? i : null);
  };
  const onKey = (e: KeyboardEvent<SVGSVGElement>) => {
    if (e.key === 'ArrowLeft') setActive((a) => Math.max(0, (a ?? last + 1) - 1));
    if (e.key === 'ArrowRight') setActive((a) => Math.min(last, (a ?? -1) + 1));
  };
  const point = active !== null ? data[active] : null;
  const peak = data.reduce((best, d, i) => (d.revenue > (data[best]?.revenue ?? -1) ? i : best), 0);

  return (
    <div ref={wrapRef} className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-extrabold text-gray-900">Pemasukan {g === 'day' ? 'harian' : 'bulanan'}</h3>
          <p className="text-xs text-gray-500">Jumlah harga voucher yang diaktifkan + pembayaran manual, per {g === 'day' ? 'hari' : 'bulan'} (WIB).</p>
        </div>
        {data.length > 0 && (
          <button
            type="button"
            onClick={() => setShowTable((v) => !v)}
            className="shrink-0 rounded-lg border border-gray-200 px-2.5 py-1 text-xs font-bold text-gray-700 hover:bg-gray-50"
          >
            {showTable ? 'Lihat grafik' : 'Lihat tabel'}
          </button>
        )}
      </div>

      {data.length === 0 ? (
        <p className="mt-6 text-sm text-gray-600">Belum ada penjualan pada periode ini.</p>
      ) : showTable ? (
        <div className="mt-4 max-h-80 overflow-y-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-gray-500">
                <th className="py-1 font-bold">{g === 'day' ? 'Tanggal' : 'Bulan'}</th>
                <th className="py-1 text-right font-bold">Transaksi</th>
                <th className="py-1 text-right font-bold">Pemasukan</th>
              </tr>
            </thead>
            <tbody>
              {data.map((d) => (
                <tr key={d.period} className="border-t border-gray-100">
                  <td className="py-1.5 text-gray-800">{periodLabel(d.period, g)}</td>
                  <td className="py-1.5 text-right tabular-nums text-gray-700">{d.transactions}</td>
                  <td className="py-1.5 text-right font-bold tabular-nums text-gray-900">{formatRupiah(d.revenue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="relative mt-3">
          <svg
            width={width}
            height={height}
            className="block max-w-full outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded"
            role="img"
            aria-label={`Grafik pemasukan ${g === 'day' ? 'harian' : 'bulanan'}. Gunakan panah kiri/kanan untuk detail.`}
            tabIndex={0}
            onPointerMove={onMove}
            onPointerLeave={() => setActive(null)}
            onKeyDown={onKey}
            onBlur={() => setActive(null)}
          >
            {ticks.map((t) => (
              <g key={t}>
                <line x1={pad.left} x2={width - pad.right} y1={y(t)} y2={y(t)} stroke={t === 0 ? C.axis : C.grid} />
                <text
                  x={pad.left - 6}
                  y={y(t)}
                  dy="0.32em"
                  textAnchor="end"
                  fontSize={11}
                  fill={C.inkSecondary}
                  style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                  {compactRp(t)}
                </text>
              </g>
            ))}
            {active !== null && (
              <rect x={pad.left + slot * active} y={pad.top} width={slot} height={innerH} fill="#000" fillOpacity={0.04} />
            )}
            {data.map((d, i) => {
              if (d.revenue <= 0) return null;
              const top = y(d.revenue);
              const h = Math.max(1, y(0) - top);
              const r = Math.min(4, barW / 2, h);
              const x0 = xCenter(i) - barW / 2;
              // Ujung atas membulat 4px, dasar rata menempel pada sumbu
              const path = `M${x0},${y(0)} V${top + r} Q${x0},${top} ${x0 + r},${top} H${x0 + barW - r} Q${x0 + barW},${top} ${x0 + barW},${top + r} V${y(0)} Z`;
              return <path key={d.period} d={path} fill={active === i ? C.seriesActive : C.series} />;
            })}
            {data.map((d, i) =>
              i % labelEvery === 0 ? (
                <text key={d.period} x={xCenter(i)} y={height - 8} textAnchor="middle" fontSize={11} fill={C.inkSecondary}>
                  {periodLabel(d.period, g)}
                </text>
              ) : null
            )}
            {active === null && data[peak]?.revenue > 0 && data.length > 1 && (
              <text
                x={Math.min(Math.max(xCenter(peak), pad.left + 40), width - pad.right - 40)}
                y={y(data[peak].revenue) - 6}
                textAnchor="middle"
                fontSize={11}
                fontWeight={700}
                fill={C.ink}
              >
                {formatRupiah(data[peak].revenue)}
              </text>
            )}
          </svg>
          {point && active !== null && (
            <div
              className="pointer-events-none absolute z-10 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs shadow-lg"
              style={{
                left: Math.min(Math.max(xCenter(active) - 80, 0), width - 170),
                top: Math.max(0, y(point.revenue) - 64),
                width: 160,
              }}
            >
              <div className="font-bold text-gray-900">{periodLabel(point.period, g)}</div>
              <div className="mt-1 flex justify-between gap-2 text-gray-600">
                <span>Pemasukan</span>
                <strong className="text-gray-900 tabular-nums">{formatRupiah(point.revenue)}</strong>
              </div>
              <div className="flex justify-between gap-2 text-gray-600">
                <span>Transaksi</span>
                <strong className="text-gray-900 tabular-nums">{point.transactions}</strong>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function BreakdownTable({ title, rows, total }: { title: string; rows: Breakdown[]; total: number }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5">
      <h3 className="font-extrabold text-gray-900">{title}</h3>
      {rows.length === 0 ? (
        <p className="mt-3 text-sm text-gray-500">Belum ada data.</p>
      ) : (
        <table className="mt-3 w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-gray-500">
              <th className="py-1 font-bold">Nama</th>
              <th className="py-1 text-right font-bold">Trx</th>
              <th className="py-1 text-right font-bold">Pemasukan</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const share = total > 0 ? Math.round((r.revenue / total) * 100) : 0;
              return (
                <tr key={r.label} className="border-t border-gray-100 align-top">
                  <td className="py-2 pr-2">
                    <div className="font-semibold text-gray-900">{r.label}</div>
                    <div className="mt-1 flex items-center gap-2">
                      <div className="h-1.5 flex-1 rounded-full bg-[#cce3fd]" aria-hidden="true">
                        <div className="h-1.5 rounded-full" style={{ width: `${share}%`, background: C.series }} />
                      </div>
                      <span className="w-9 text-right text-xs text-gray-600 tabular-nums">{share}%</span>
                    </div>
                  </td>
                  <td className="py-2 pl-3 text-right tabular-nums text-gray-700">{r.transactions}</td>
                  <td className="py-2 pl-3 text-right font-bold tabular-nums text-gray-900 whitespace-nowrap">{formatRupiah(r.revenue)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}

function toCsv(rows: (string | number)[][]): string {
  const esc = (v: string | number) => {
    const s = String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return '﻿' + rows.map((r) => r.map(esc).join(',')).join('\n');
}

const FEE_KEY = 'sales_fee_percent';
const PAGE = 25;

export default function AdminSalesIndex() {
  const [preset, setPreset] = useState<Preset>('30d');
  const [custom, setCustom] = useState(() => rangeFor('30d') as { from: string; to: string });
  const [simId, setSimId] = useState('');
  const [fee, setFee] = useState(() => localStorage.getItem(FEE_KEY) ?? '');
  const [report, setReport] = useState<SalesReport | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [shown, setShown] = useState(PAGE);

  const range = preset === 'custom' ? custom : rangeFor(preset);

  useEffect(() => {
    const qs = new URLSearchParams();
    if (range) {
      qs.set('from', range.from);
      qs.set('to', range.to);
    }
    if (simId) qs.set('simulation_id', simId);
    setLoading(true);
    setError('');
    setShown(PAGE);
    apiFetch<SalesReport>(`/api/admin/sales?${qs.toString()}`)
      .then(setReport)
      .catch((err) => setError(err instanceof ApiError ? err.message : 'Gagal memuat laporan.'))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preset, custom.from, custom.to, simId]);

  useEffect(() => {
    localStorage.setItem(FEE_KEY, fee);
  }, [fee]);

  const feePct = Math.min(100, Math.max(0, Number(fee) || 0));
  const net = (n: number) => Math.round(n * (1 - feePct / 100));

  const exportCsv = () => {
    if (!report) return;
    const rows: (string | number)[][] = [
      ['Waktu', 'Paket', 'Varian', 'Kesempatan', 'Channel', 'Kode', 'Pembeli', 'Email', 'Nominal (Rp)', 'Catatan'],
      ...report.transactions.map((t) => [
        t.at_iso
          ? formatWib(t.at_iso, { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }, false)
          : t.at,
        t.simulation_title,
        t.variant_name || '-',
        t.attempts ?? '',
        t.channel || '',
        t.code || '',
        t.buyer_name || '',
        t.buyer_email || '',
        t.amount,
        t.note || '',
      ]),
    ];
    const url = URL.createObjectURL(new Blob([toCsv(rows)], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `penjualan-${range ? `${range.from}_${range.to}` : 'semua'}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const s = report?.summary;
  const p = report?.previous ?? undefined;
  const avg = s && s.transactions ? Math.round(s.revenue / s.transactions) : 0;
  const prevAvg = p && p.transactions ? Math.round(p.revenue / p.transactions) : p ? 0 : undefined;

  return (
    <AuthenticatedLayout
      header={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-extrabold text-xl text-gray-900">Laporan Penjualan</h2>
            <p className="text-sm text-gray-500">
              Pemasukan dari voucher yang diaktifkan pembeli dan pembayaran manual. Waktu dalam WIB.
            </p>
          </div>
          {report && (
            <div className="text-right">
              <div className="text-xs font-bold text-gray-500">Total sepanjang waktu</div>
              <div className="text-lg font-black text-gray-900 tabular-nums">{formatRupiah(report.all_time.revenue)}</div>
              <div className="text-xs text-gray-500">{report.all_time.transactions.toLocaleString('id-ID')} transaksi</div>
            </div>
          )}
        </div>
      }
    >
      <div className="py-8 max-w-6xl mx-auto px-4 space-y-6">
        {/* Filter: satu baris di atas semua grafik */}
        <div className="bg-white rounded-2xl border border-gray-200 p-4 flex flex-wrap items-end gap-3">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Periode">
            {PRESETS.map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={preset === key}
                onClick={() => setPreset(key)}
                className={`px-3 py-2 rounded-xl text-sm font-bold ${
                  preset === key ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="flex items-end gap-2">
            <label className="text-xs font-bold text-gray-600 space-y-1">
              <span>Dari</span>
              <input
                type="date"
                value={range?.from ?? ''}
                max={range?.to}
                onChange={(e) => {
                  setCustom({ from: e.target.value, to: range?.to ?? e.target.value });
                  setPreset('custom');
                }}
                className="block rounded-xl border-gray-300 text-sm font-normal"
              />
            </label>
            <label className="text-xs font-bold text-gray-600 space-y-1">
              <span>Sampai</span>
              <input
                type="date"
                value={range?.to ?? ''}
                min={range?.from}
                onChange={(e) => {
                  setCustom({ from: range?.from ?? e.target.value, to: e.target.value });
                  setPreset('custom');
                }}
                className="block rounded-xl border-gray-300 text-sm font-normal"
              />
            </label>
          </div>
          <label className="text-xs font-bold text-gray-600 space-y-1 min-w-[200px] flex-1">
            <span>Paket</span>
            <select
              value={simId}
              onChange={(e) => setSimId(e.target.value)}
              className="block w-full rounded-xl border-gray-300 text-sm font-normal"
            >
              <option value="">Semua paket</option>
              {report?.packages.map((pk) => (
                <option key={pk.id} value={pk.id}>
                  {pk.title}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs font-bold text-gray-600 space-y-1" title="Perkiraan potongan Shopee/marketplace untuk menghitung pemasukan bersih">
            <span>Potongan marketplace</span>
            <div className="flex items-center gap-1">
              <input
                type="number"
                min={0}
                max={100}
                step={0.5}
                value={fee}
                onChange={(e) => setFee(e.target.value)}
                placeholder="0"
                className="w-20 rounded-xl border-gray-300 text-sm font-normal"
              />
              <span className="font-normal text-gray-500">%</span>
            </div>
          </label>
        </div>

        {error && <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4 text-sm font-semibold text-rose-800">⚠️ {error}</div>}

        {!report ? (
          <div className="p-10 text-center text-gray-500 font-semibold">Memuat laporan...</div>
        ) : (
          <div className={`space-y-6 ${loading ? 'opacity-60' : ''}`}>
            <p className="text-sm text-gray-600">
              Periode: <strong>{range ? `${dateLabel(range.from)} – ${dateLabel(range.to)}` : 'semua waktu'}</strong>
              {report.previous_range && (
                <span className="text-gray-500">
                  {' '}
                  · dibandingkan dengan {dateLabel(report.previous_range.from)} – {dateLabel(report.previous_range.to)}
                </span>
              )}
            </p>

            <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
              <div className="col-span-2 lg:col-span-1 bg-gradient-to-br from-indigo-900 to-purple-800 rounded-2xl p-4 text-white">
                <div className="text-xs font-bold text-indigo-200">Pemasukan kotor</div>
                <div className="mt-1 text-2xl font-black tabular-nums">{formatRupiah(s!.revenue)}</div>
                <div className="mt-1 [&_span]:!text-white/90">
                  <Delta current={s!.revenue} previous={p?.revenue} />
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-gray-200 p-4">
                <div className="text-xs font-bold text-gray-500">Estimasi bersih</div>
                <div className="mt-1 text-2xl font-black text-gray-900 tabular-nums">{formatRupiah(net(s!.revenue))}</div>
                <div className="text-xs text-gray-500">
                  {feePct > 0 ? `setelah potongan ${feePct}% (${formatRupiah(s!.revenue - net(s!.revenue))})` : 'isi potongan marketplace di atas'}
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-gray-200 p-4">
                <div className="text-xs font-bold text-gray-500">Transaksi</div>
                <div className="mt-1 text-2xl font-black text-gray-900 tabular-nums">{s!.transactions.toLocaleString('id-ID')}</div>
                <Delta current={s!.transactions} previous={p?.transactions} />
              </div>
              <div className="bg-white rounded-2xl border border-gray-200 p-4">
                <div className="text-xs font-bold text-gray-500">Pembeli unik</div>
                <div className="mt-1 text-2xl font-black text-gray-900 tabular-nums">{s!.buyers.toLocaleString('id-ID')}</div>
                <Delta current={s!.buyers} previous={p?.buyers} />
              </div>
              <div className="bg-white rounded-2xl border border-gray-200 p-4">
                <div className="text-xs font-bold text-gray-500">Rata-rata / transaksi</div>
                <div className="mt-1 text-2xl font-black text-gray-900 tabular-nums">{formatRupiah(avg)}</div>
                <Delta current={avg} previous={prevAvg} />
              </div>
            </div>

            <TrendChart report={report} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <BreakdownTable title="Per paket" rows={report.by_package} total={s!.revenue} />
              <BreakdownTable title="Per varian voucher" rows={report.by_variant} total={s!.revenue} />
              <BreakdownTable title="Per channel / label batch" rows={report.by_channel} total={s!.revenue} />
            </div>

            <div className="bg-white rounded-2xl border border-gray-200">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b p-4">
                <div>
                  <h3 className="font-extrabold text-gray-900">Daftar transaksi</h3>
                  <p className="text-xs text-gray-500">
                    {report.transactions_truncated
                      ? `Menampilkan ${report.transactions.length} transaksi terbaru dari ${s!.transactions}. Persempit periode untuk melihat semuanya.`
                      : `${report.transactions.length} transaksi pada periode ini.`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={exportCsv}
                  disabled={report.transactions.length === 0}
                  className="px-4 py-2 rounded-xl bg-white border text-sm font-bold text-gray-700 hover:bg-gray-50 disabled:opacity-40"
                >
                  Ekspor CSV
                </button>
              </div>
              <div className="overflow-x-auto">
                {report.transactions.length === 0 ? (
                  <p className="p-8 text-center text-sm text-gray-500">
                    Belum ada transaksi. Penjualan tercatat otomatis saat pembeli memasukkan kode voucher, atau saat admin
                    memberi akses manual dengan nominal.
                  </p>
                ) : (
                  <>
                  {/* Kartu untuk HP */}
                  <ul className="md:hidden divide-y">
                    {report.transactions.slice(0, shown).map((t) => (
                      <li key={t.id} className="p-4 space-y-1">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="font-bold text-gray-900 text-sm truncate">{t.buyer_name || 'Akun terhapus'}</div>
                            <div className="text-xs text-gray-500 truncate">{t.buyer_email}</div>
                          </div>
                          <div className="text-right shrink-0">
                            <div className="font-black tabular-nums text-gray-900 text-sm">{formatRupiah(t.amount)}</div>
                            <div className="text-[11px] text-gray-500">
                              {t.source === 'admin' ? 'Manual' : `${t.channel || 'Kode'}`}
                            </div>
                          </div>
                        </div>
                        <div className="text-xs text-gray-700">
                          <span className="font-semibold text-gray-900">{t.simulation_title}</span>
                          {' · '}
                          {t.variant_name || '-'}
                          {t.attempts ? ` · ${t.attempts}x` : ''}
                        </div>
                        <div className="flex flex-wrap gap-x-2 text-[11px] text-gray-500">
                          <span>
                            {t.at_iso
                              ? formatWib(
                                  t.at_iso,
                                  { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' },
                                  false
                                )
                              : t.at}
                          </span>
                          {t.code && <span className="font-mono">{t.code}</span>}
                        </div>
                        {t.note && <div className="text-[11px] text-gray-500">{t.note}</div>}
                      </li>
                    ))}
                  </ul>
                  <table className="hidden md:table w-full text-sm text-left">
                    <thead>
                      <tr className="border-b text-xs uppercase text-gray-500">
                        <th className="py-2.5 px-4">Waktu</th>
                        <th className="py-2.5 px-4">Pembeli</th>
                        <th className="py-2.5 px-4">Paket / varian</th>
                        <th className="py-2.5 px-4">Channel</th>
                        <th className="py-2.5 px-4 text-right">Nominal</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {report.transactions.slice(0, shown).map((t) => (
                        <tr key={t.id}>
                          <td className="py-2.5 px-4 text-xs text-gray-700 whitespace-nowrap">
                            {t.at_iso
                              ? formatWib(
                                  t.at_iso,
                                  { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' },
                                  false
                                )
                              : t.at}
                          </td>
                          <td className="py-2.5 px-4">
                            <div className="font-bold text-gray-900">{t.buyer_name || 'Akun terhapus'}</div>
                            <div className="text-xs text-gray-500">{t.buyer_email}</div>
                          </td>
                          <td className="py-2.5 px-4 text-xs text-gray-700">
                            <div className="font-semibold text-gray-900">{t.simulation_title}</div>
                            {t.variant_name || '-'}
                            {t.attempts ? ` · ${t.attempts}x` : ''}
                            {t.code && <span className="ml-1 font-mono text-gray-500">· {t.code}</span>}
                            {t.note && <div className="text-gray-500">{t.note}</div>}
                          </td>
                          <td className="py-2.5 px-4 text-xs text-gray-700">
                            {t.source === 'admin' ? 'Manual' : `${t.channel || 'Kode'}`}
                          </td>
                          <td className="py-2.5 px-4 text-right font-bold tabular-nums text-gray-900 whitespace-nowrap">
                            {formatRupiah(t.amount)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  </>
                )}
              </div>
              {report.transactions.length > shown && (
                <div className="border-t p-3 text-center">
                  <button
                    type="button"
                    onClick={() => setShown((n) => n + PAGE)}
                    className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-sm font-bold text-gray-700"
                  >
                    Tampilkan {Math.min(PAGE, report.transactions.length - shown)} lagi ({shown} dari{' '}
                    {report.transactions.length})
                  </button>
                </div>
              )}
            </div>

            <p className="text-xs text-gray-500">
              Penjualan dihitung saat kode voucher <strong>dimasukkan pembeli</strong>. Kode yang sudah terjual di Shopee
              tapi belum dimasukkan belum masuk laporan; lihat sisa stok per varian di{' '}
              <Link to="/admin/simulations" className="font-bold text-purple-700 hover:underline">
                Paket Try Out → Akses &amp; Kode
              </Link>
              .
            </p>
          </div>
        )}
      </div>
    </AuthenticatedLayout>
  );
}
