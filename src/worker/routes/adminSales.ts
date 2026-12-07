import { Hono } from 'hono';
import type { AppHonoEnv } from '../env';
import { requireAdmin } from '../middleware/auth';
import { formatDateId, sqliteUtcToIso } from '../lib/json';

const adminSalesRoutes = new Hono<AppHonoEnv>();
adminSalesRoutes.use('*', requireAdmin);

/** Tanggal laporan memakai WIB (UTC+7); created_at tersimpan UTC. */
const WIB_DATE = "date(sa.created_at, '+7 hours')";
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const MAX_TRANSACTIONS = 500;
const DAY_MS = 86_400_000;

const isoDate = (d: Date) => d.toISOString().slice(0, 10);
/** Tanggal kalender yang benar-benar ada (menolak mis. 2026-13-01 atau 2026-02-30). */
const isValidDate = (v: string) => {
  if (!DATE_RE.test(v)) return false;
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && isoDate(d) === v;
};
const shiftDays = (date: string, days: number) => isoDate(new Date(new Date(`${date}T00:00:00Z`).getTime() + days * DAY_MS));
const daysBetween = (from: string, to: string) =>
  Math.round((new Date(`${to}T00:00:00Z`).getTime() - new Date(`${from}T00:00:00Z`).getTime()) / DAY_MS) + 1;

interface Summary {
  revenue: number;
  transactions: number;
  buyers: number;
}

// Laporan penjualan: ringkasan periode, perbandingan periode sebelumnya, tren, rincian, dan transaksi
adminSalesRoutes.get('/admin/sales', async (c) => {
  const from = c.req.query('from') || '';
  const to = c.req.query('to') || '';
  const simId = Number(c.req.query('simulation_id')) || null;
  if ((from && !isValidDate(from)) || (to && !isValidDate(to))) {
    return c.json({ error: 'Format tanggal harus YYYY-MM-DD.' }, 422);
  }
  if (from && to && from > to) return c.json({ error: 'Tanggal awal harus sebelum tanggal akhir.' }, 422);

  // Kondisi WHERE dinamis (selalu lewat bind, tidak pernah menyisipkan nilai ke SQL)
  const where = (range: { from: string; to: string } | null) => {
    const parts: string[] = [];
    const binds: (string | number)[] = [];
    if (range?.from) {
      parts.push(`${WIB_DATE} >= ?`);
      binds.push(range.from);
    }
    if (range?.to) {
      parts.push(`${WIB_DATE} <= ?`);
      binds.push(range.to);
    }
    if (simId) {
      parts.push('sa.simulation_id = ?');
      binds.push(simId);
    }
    return { sql: parts.length ? `WHERE ${parts.join(' AND ')}` : '', binds };
  };

  const db = c.env.DB;
  const cur = where({ from, to });
  const summaryOf = async (w: { sql: string; binds: (string | number)[] }): Promise<Summary> => {
    const row = await db
      .prepare(
        `SELECT COALESCE(SUM(sa.amount), 0) AS revenue, COUNT(*) AS transactions, COUNT(DISTINCT sa.user_id) AS buyers
         FROM sales sa ${w.sql}`
      )
      .bind(...w.binds)
      .first<Summary>();
    return {
      revenue: Number(row?.revenue ?? 0),
      transactions: Number(row?.transactions ?? 0),
      buyers: Number(row?.buyers ?? 0),
    };
  };

  // Periode pembanding = rentang yang sama panjangnya tepat sebelum periode ini
  let previousRange: { from: string; to: string } | null = null;
  if (from && to) {
    const len = daysBetween(from, to);
    previousRange = { from: shiftDays(from, -len), to: shiftDays(from, -1) };
  }

  // Tren: harian untuk ≤ 92 hari, selain itu bulanan
  const spanDays = from && to ? daysBetween(from, to) : null;
  let granularity: 'day' | 'month' = spanDays !== null && spanDays <= 92 ? 'day' : 'month';
  if (spanDays === null) {
    const bounds = await db
      .prepare(`SELECT MIN(${WIB_DATE}) AS first, MAX(${WIB_DATE}) AS last FROM sales sa ${cur.sql}`)
      .bind(...cur.binds)
      .first<{ first: string | null; last: string | null }>();
    if (bounds?.first && bounds.last && daysBetween(bounds.first, bounds.last) <= 92) granularity = 'day';
  }
  const bucket = granularity === 'day' ? WIB_DATE : `substr(${WIB_DATE}, 1, 7)`;

  const breakdown = (expr: string) =>
    db
      .prepare(
        `SELECT ${expr} AS label, COALESCE(SUM(sa.amount), 0) AS revenue, COUNT(*) AS transactions
         FROM sales sa ${cur.sql}
         GROUP BY label ORDER BY revenue DESC, transactions DESC LIMIT 50`
      )
      .bind(...cur.binds)
      .all<{ label: string | null; revenue: number; transactions: number }>();

  const [summary, previous, trendRes, byPackage, byVariant, byChannel, txRes, packagesRes, allTime] = await Promise.all([
    summaryOf(cur),
    previousRange ? summaryOf(where(previousRange)) : Promise.resolve(null),
    db
      .prepare(
        `SELECT ${bucket} AS period, COALESCE(SUM(sa.amount), 0) AS revenue, COUNT(*) AS transactions
         FROM sales sa ${cur.sql} GROUP BY period ORDER BY period`
      )
      .bind(...cur.binds)
      .all<{ period: string; revenue: number; transactions: number }>(),
    breakdown('sa.simulation_title'),
    breakdown(
      "CASE WHEN sa.source = 'admin' THEN 'Akses manual' ELSE COALESCE(sa.variant_name, 'Kode tanpa varian') END"
    ),
    breakdown("COALESCE(NULLIF(TRIM(sa.channel), ''), 'Tanpa label')"),
    db
      .prepare(
        `SELECT sa.id, sa.created_at, sa.simulation_title, sa.variant_name, sa.source, sa.channel, sa.amount,
                sa.attempts, sa.note, u.name AS buyer_name, u.email AS buyer_email, ac.code
         FROM sales sa
         LEFT JOIN users u ON u.id = sa.user_id
         LEFT JOIN activation_codes ac ON ac.id = sa.activation_code_id
         ${cur.sql}
         ORDER BY sa.created_at DESC, sa.id DESC
         LIMIT ${MAX_TRANSACTIONS}`
      )
      .bind(...cur.binds)
      .all<{
        id: number;
        created_at: string;
        simulation_title: string;
        variant_name: string | null;
        source: string;
        channel: string | null;
        amount: number;
        attempts: number | null;
        note: string | null;
        buyer_name: string | null;
        buyer_email: string | null;
        code: string | null;
      }>(),
    db.prepare("SELECT id, title FROM simulations WHERE access_type = 'paid' OR id IN (SELECT simulation_id FROM sales) ORDER BY id DESC")
      .all<{ id: number; title: string }>(),
    db.prepare('SELECT COALESCE(SUM(amount), 0) AS revenue, COUNT(*) AS transactions FROM sales')
      .first<{ revenue: number; transactions: number }>(),
  ]);

  const mapBreakdown = (res: { results?: { label: string | null; revenue: number; transactions: number }[] }) =>
    (res.results || []).map((r) => ({
      label: r.label || '-',
      revenue: Number(r.revenue),
      transactions: Number(r.transactions),
    }));

  return c.json({
    range: { from: from || null, to: to || null },
    previous_range: previousRange,
    granularity,
    summary,
    previous,
    all_time: { revenue: Number(allTime?.revenue ?? 0), transactions: Number(allTime?.transactions ?? 0) },
    trend: (trendRes.results || []).map((t) => ({
      period: t.period,
      revenue: Number(t.revenue),
      transactions: Number(t.transactions),
    })),
    by_package: mapBreakdown(byPackage),
    by_variant: mapBreakdown(byVariant),
    by_channel: mapBreakdown(byChannel),
    transactions: (txRes.results || []).map((t) => ({
      id: t.id,
      at: formatDateId(sqliteUtcToIso(t.created_at)),
      at_iso: sqliteUtcToIso(t.created_at),
      simulation_title: t.simulation_title,
      variant_name: t.source === 'admin' ? 'Akses manual' : t.variant_name,
      source: t.source,
      channel: t.channel,
      amount: Number(t.amount),
      attempts: t.attempts,
      note: t.note,
      buyer_name: t.buyer_name,
      buyer_email: t.buyer_email,
      code: t.code,
    })),
    transactions_truncated: summary.transactions > MAX_TRANSACTIONS,
    packages: packagesRes.results || [],
  });
});

export default adminSalesRoutes;
