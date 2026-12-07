import { Hono } from 'hono';
import type { AppHonoEnv } from '../env';
import { requireAdmin } from '../middleware/auth';
import { formatDateId, sqliteUtcToIso } from '../lib/json';
import { recordManualSale } from '../lib/sales';
import { createActivationCodes, grantAccess, ruleFromSimulation, type SimulationAccessConfig } from '../lib/access';
import {
  daysRemaining,
  isAccessActive,
  MAX_DURATION_DAYS,
  normalizeDurationRule,
  type DurationMode,
  type DurationRule,
} from '../../shared/access';
import { MAX_ATTEMPTS_QUOTA, normalizeMaxAttempts, normalizePrice } from '../../shared/event';

const adminPackageAccessRoutes = new Hono<AppHonoEnv>();
adminPackageAccessRoutes.use('*', requireAdmin);

const MAX_CODES_PER_BATCH = 500;
const sqliteUtc = sqliteUtcToIso;

type SimRow = SimulationAccessConfig & {
  id: number;
  title: string;
  purchase_url: string | null;
  start_time: string | null;
  end_time: string | null;
  max_attempts: number | null;
};

interface VariantRow {
  id: number;
  simulation_id: number;
  name: string;
  attempts: number | null;
  price: number;
  duration_mode: DurationMode;
  duration_days: number | null;
  duration_until: string | null;
  is_active: number;
}

async function loadSimulation(db: D1Database, id: number): Promise<SimRow | null> {
  return db
    .prepare(
      `SELECT id, title, access_type, access_duration_mode, access_duration_days, access_until, purchase_url,
              start_time, end_time, max_attempts
       FROM simulations WHERE id = ?`
    )
    .bind(id)
    .first<SimRow>();
}

async function loadVariant(db: D1Database, id: number): Promise<VariantRow | null> {
  return db.prepare('SELECT * FROM voucher_variants WHERE id = ?').bind(id).first<VariantRow>();
}

/** Masa aktif dari body: 'default' (ikut paket) atau aturan khusus. */
function resolveRule(
  sim: SimRow,
  body: { duration_mode?: string; duration_days?: unknown; duration_until?: unknown }
): { rule: DurationRule } | { error: string } {
  if (!body.duration_mode || body.duration_mode === 'default') {
    return { rule: ruleFromSimulation(sim) };
  }
  return normalizeDurationRule({ mode: body.duration_mode, days: body.duration_days, until: body.duration_until });
}

const serializeRule = (rule: DurationRule) => ({
  mode: rule.mode,
  days: rule.days ?? null,
  until: rule.until ?? null,
  until_label: rule.until ? formatDateId(rule.until) : null,
});

type VariantBody = {
  name?: string;
  attempts?: unknown;
  price?: unknown;
  duration_mode?: string;
  duration_days?: unknown;
  duration_until?: unknown;
};

/** Validasi isian varian voucher dari admin. */
function parseVariant(
  sim: SimRow,
  body: VariantBody
): { name: string; attempts: number | null; price: number; rule: DurationRule } | { error: string } {
  const name = (body.name || '').trim().slice(0, 60);
  if (!name) return { error: 'Nama varian wajib diisi, mis. "Hemat 1x".' };
  const attempts = normalizeMaxAttempts(body.attempts);
  if ('error' in attempts) return { error: attempts.error.replace('Batas kesempatan', 'Jumlah kesempatan') };
  const price = normalizePrice(body.price);
  if ('error' in price) return { error: price.error };
  const rule = resolveRule(sim, body);
  if ('error' in rule) return { error: rule.error };
  return { name, attempts: attempts.value, price: price.value, rule: rule.rule };
}

// Ringkasan akses paket: pengaturan, varian voucher, pemegang akses, dan kode aktivasi
adminPackageAccessRoutes.get('/admin/simulations/:id/access', async (c) => {
  const id = Number(c.req.param('id'));
  const sim = await loadSimulation(c.env.DB, id);
  if (!sim) return c.json({ error: 'Paket tidak ditemukan.' }, 404);

  const [membersRes, codesRes, variantsRes, revenueRow] = await Promise.all([
    c.env.DB.prepare(
      `SELECT up.user_id, up.expires_at, up.source, up.attempts_quota, up.created_at, up.updated_at, u.name, u.email,
              (SELECT COUNT(*) FROM exam_sessions es WHERE es.user_id = up.user_id AND es.simulation_id = up.simulation_id)
                AS attempts_used
       FROM user_packages up
       JOIN users u ON u.id = up.user_id
       WHERE up.simulation_id = ?
       ORDER BY up.updated_at DESC`
    )
      .bind(id)
      .all<{
        user_id: number;
        expires_at: string | null;
        source: string;
        attempts_quota: number | null;
        attempts_used: number;
        created_at: string;
        updated_at: string;
        name: string;
        email: string;
      }>(),
    c.env.DB.prepare(
      `SELECT ac.id, ac.code, ac.batch_label, ac.duration_mode, ac.duration_days, ac.duration_until, ac.is_active,
              ac.attempts, ac.price, ac.variant_id, vv.name AS variant_name,
              ac.used_at, ac.created_at, u.name AS used_by_name, u.email AS used_by_email
       FROM activation_codes ac
       LEFT JOIN users u ON u.id = ac.used_by
       LEFT JOIN voucher_variants vv ON vv.id = ac.variant_id
       WHERE ac.simulation_id = ?
       ORDER BY ac.id DESC
       LIMIT 2000`
    )
      .bind(id)
      .all<{
        id: number;
        code: string;
        batch_label: string | null;
        duration_mode: DurationMode;
        duration_days: number | null;
        duration_until: string | null;
        is_active: number;
        attempts: number | null;
        price: number | null;
        variant_id: number | null;
        variant_name: string | null;
        used_at: string | null;
        created_at: string;
        used_by_name: string | null;
        used_by_email: string | null;
      }>(),
    c.env.DB.prepare(
      `SELECT vv.*,
              (SELECT COUNT(*) FROM activation_codes ac WHERE ac.variant_id = vv.id) AS codes_total,
              (SELECT COUNT(*) FROM activation_codes ac WHERE ac.variant_id = vv.id AND ac.used_by IS NOT NULL) AS codes_used,
              (SELECT COUNT(*) FROM activation_codes ac
                 WHERE ac.variant_id = vv.id AND ac.used_by IS NULL AND ac.is_active = 1) AS codes_available,
              (SELECT COALESCE(SUM(ac.price), 0) FROM activation_codes ac
                 WHERE ac.variant_id = vv.id AND ac.used_by IS NOT NULL) AS revenue
       FROM voucher_variants vv
       WHERE vv.simulation_id = ?
       ORDER BY vv.is_active DESC, vv.price ASC, vv.id ASC`
    )
      .bind(id)
      .all<VariantRow & { codes_total: number; codes_used: number; codes_available: number; revenue: number }>(),
    c.env.DB.prepare('SELECT COALESCE(SUM(amount), 0) AS total FROM sales WHERE simulation_id = ?')
      .bind(id)
      .first<{ total: number }>(),
  ]);

  const now = new Date();
  const codes = codesRes.results || [];
  const usedCodes = codes.filter((k) => k.used_at);

  return c.json({
    simulation: {
      id: sim.id,
      title: sim.title,
      access_type: sim.access_type,
      purchase_url: sim.purchase_url,
      start_time: sim.start_time,
      end_time: sim.end_time,
      max_attempts: sim.max_attempts,
      default_rule: serializeRule(ruleFromSimulation(sim)),
    },
    stats: {
      members: (membersRes.results || []).length,
      members_active: (membersRes.results || []).filter((m) => isAccessActive(m.expires_at, true, now)).length,
      codes_total: codes.length,
      codes_used: usedCodes.length,
      codes_available: codes.filter((k) => !k.used_at && k.is_active).length,
      // Pendapatan tercatat = buku penjualan paket ini (kode terpakai + pembayaran manual)
      revenue: Number(revenueRow?.total ?? 0),
    },
    variants: (variantsRes.results || []).map((v) => ({
      id: v.id,
      name: v.name,
      attempts: v.attempts,
      price: Number(v.price),
      rule: serializeRule({ mode: v.duration_mode, days: v.duration_days, until: v.duration_until }),
      is_active: Boolean(v.is_active),
      codes_total: Number(v.codes_total),
      codes_used: Number(v.codes_used),
      codes_available: Number(v.codes_available),
      revenue: Number(v.revenue),
    })),
    members: (membersRes.results || []).map((m) => ({
      user_id: m.user_id,
      name: m.name,
      email: m.email,
      source: m.source,
      is_active: isAccessActive(m.expires_at, true, now),
      expires_at: m.expires_at ? formatDateId(m.expires_at) : null,
      days_left: daysRemaining(m.expires_at, now),
      attempts_quota: m.attempts_quota,
      attempts_used: Number(m.attempts_used),
      granted_at: formatDateId(sqliteUtc(m.created_at)),
    })),
    codes: codes.map((k) => ({
      id: k.id,
      code: k.code,
      batch_label: k.batch_label,
      variant_id: k.variant_id,
      variant_name: k.variant_name,
      attempts: k.attempts,
      price: k.price,
      rule: serializeRule({ mode: k.duration_mode, days: k.duration_days, until: k.duration_until }),
      is_active: Boolean(k.is_active),
      used: Boolean(k.used_at),
      used_by_name: k.used_by_name,
      used_by_email: k.used_by_email,
      used_at: k.used_at ? formatDateId(sqliteUtc(k.used_at)) : null,
      created_at: formatDateId(sqliteUtc(k.created_at)),
    })),
  });
});

// Tambah varian voucher (mis. "Hemat 1x" Rp 5.000, "Paket Latihan 5x" Rp 19.000)
adminPackageAccessRoutes.post('/admin/simulations/:id/variants', async (c) => {
  const admin = c.get('user');
  const id = Number(c.req.param('id'));
  const sim = await loadSimulation(c.env.DB, id);
  if (!sim) return c.json({ error: 'Paket tidak ditemukan.' }, 404);
  const body = await c.req.json<VariantBody>().catch(() => ({}) as VariantBody);
  const parsed = parseVariant(sim, body);
  if ('error' in parsed) return c.json({ error: parsed.error }, 422);

  const row = await c.env.DB.prepare(
    `INSERT INTO voucher_variants (simulation_id, name, attempts, price, duration_mode, duration_days, duration_until, created_by)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?) RETURNING id`
  )
    .bind(
      id,
      parsed.name,
      parsed.attempts,
      parsed.price,
      parsed.rule.mode,
      parsed.rule.days ?? null,
      parsed.rule.until ?? null,
      admin.id
    )
    .first<{ id: number }>();
  return c.json({ success: true, id: row?.id }, 201);
});

// Ubah varian. Kode yang sudah dibuat tetap memakai aturan lama (disalin saat kode dibuat).
adminPackageAccessRoutes.put('/admin/voucher-variants/:variantId', async (c) => {
  const variant = await loadVariant(c.env.DB, Number(c.req.param('variantId')));
  if (!variant) return c.json({ error: 'Varian tidak ditemukan.' }, 404);
  const sim = await loadSimulation(c.env.DB, variant.simulation_id);
  if (!sim) return c.json({ error: 'Paket tidak ditemukan.' }, 404);
  const body = await c.req.json<VariantBody>().catch(() => ({}) as VariantBody);
  const parsed = parseVariant(sim, body);
  if ('error' in parsed) return c.json({ error: parsed.error }, 422);

  await c.env.DB.prepare(
    `UPDATE voucher_variants
     SET name = ?, attempts = ?, price = ?, duration_mode = ?, duration_days = ?, duration_until = ?
     WHERE id = ?`
  )
    .bind(
      parsed.name,
      parsed.attempts,
      parsed.price,
      parsed.rule.mode,
      parsed.rule.days ?? null,
      parsed.rule.until ?? null,
      variant.id
    )
    .run();
  return c.json({ success: true });
});

// Sembunyikan / tampilkan varian (varian nonaktif tidak bisa dipakai membuat kode baru)
adminPackageAccessRoutes.post('/admin/voucher-variants/:variantId/toggle', async (c) => {
  const res = await c.env.DB.prepare(
    `UPDATE voucher_variants SET is_active = CASE WHEN is_active = 1 THEN 0 ELSE 1 END
     WHERE id = ? RETURNING is_active`
  )
    .bind(Number(c.req.param('variantId')))
    .first<{ is_active: number }>();
  if (!res) return c.json({ error: 'Varian tidak ditemukan.' }, 404);
  return c.json({ success: true, is_active: Boolean(res.is_active) });
});

// Buat kumpulan kode aktivasi: dari varian, atau aturan khusus
adminPackageAccessRoutes.post('/admin/simulations/:id/codes', async (c) => {
  const admin = c.get('user');
  const id = Number(c.req.param('id'));
  const sim = await loadSimulation(c.env.DB, id);
  if (!sim) return c.json({ error: 'Paket tidak ditemukan.' }, 404);

  const body = await c.req
    .json<
      VariantBody & { count?: number; batch_label?: string; variant_id?: unknown }
    >()
    .catch(() => ({}) as Record<string, never>);
  const count = Math.floor(Number(body.count));
  if (!Number.isFinite(count) || count < 1 || count > MAX_CODES_PER_BATCH) {
    return c.json({ error: `Jumlah kode harus 1–${MAX_CODES_PER_BATCH}.` }, 422);
  }

  let rule: DurationRule;
  let attempts: number | null;
  let price: number | null;
  let variantId: number | null = null;

  if (body.variant_id) {
    const variant = await loadVariant(c.env.DB, Number(body.variant_id));
    if (!variant || variant.simulation_id !== id) return c.json({ error: 'Varian tidak ditemukan.' }, 404);
    if (!variant.is_active) return c.json({ error: 'Varian ini sedang nonaktif.' }, 422);
    rule = { mode: variant.duration_mode, days: variant.duration_days, until: variant.duration_until };
    attempts = variant.attempts;
    price = Number(variant.price);
    variantId = variant.id;
  } else {
    const resolved = resolveRule(sim, body);
    if ('error' in resolved) return c.json({ error: resolved.error }, 422);
    const att = normalizeMaxAttempts(body.attempts);
    if ('error' in att) return c.json({ error: att.error.replace('Batas kesempatan', 'Jumlah kesempatan') }, 422);
    const pr = normalizePrice(body.price);
    if ('error' in pr) return c.json({ error: pr.error }, 422);
    rule = resolved.rule;
    attempts = att.value;
    price = pr.value;
  }

  const codes = await createActivationCodes(c.env.DB, {
    simulationId: id,
    count,
    rule,
    batchLabel: body.batch_label?.trim() ? body.batch_label.trim().slice(0, 60) : null,
    createdBy: admin.id,
    variantId,
    attempts,
    price,
  });
  return c.json({ success: true, codes }, 201);
});

// Nonaktifkan / aktifkan kembali kode yang belum dipakai (mis. kode bocor)
adminPackageAccessRoutes.post('/admin/activation-codes/:codeId/toggle', async (c) => {
  const codeId = Number(c.req.param('codeId'));
  const res = await c.env.DB.prepare(
    `UPDATE activation_codes SET is_active = CASE WHEN is_active = 1 THEN 0 ELSE 1 END
     WHERE id = ? AND used_by IS NULL RETURNING is_active`
  )
    .bind(codeId)
    .first<{ is_active: number }>();
  if (!res) return c.json({ error: 'Kode tidak ditemukan atau sudah dipakai.' }, 422);
  return c.json({ success: true, is_active: Boolean(res.is_active) });
});

// Beri akses manual ke peserta berdasarkan email (opsional + kesempatan)
adminPackageAccessRoutes.post('/admin/simulations/:id/members', async (c) => {
  const admin = c.get('user');
  const id = Number(c.req.param('id'));
  const sim = await loadSimulation(c.env.DB, id);
  if (!sim) return c.json({ error: 'Paket tidak ditemukan.' }, 404);

  const body = await c.req
    .json<{
      email?: string;
      attempts?: unknown;
      amount?: unknown;
      note?: string;
      duration_mode?: string;
      duration_days?: unknown;
      duration_until?: unknown;
    }>()
    .catch(() => ({}) as Record<string, never>);
  const email = (body.email || '').trim().toLowerCase();
  if (!email) return c.json({ error: 'Email peserta wajib diisi.' }, 422);

  const target = await c.env.DB.prepare('SELECT id, name, role FROM users WHERE lower(email) = ?')
    .bind(email)
    .first<{ id: number; name: string; role: string }>();
  if (!target) {
    return c.json({ error: 'Akun dengan email tersebut belum terdaftar. Minta peserta mendaftar dulu.' }, 404);
  }

  const resolved = resolveRule(sim, body);
  if ('error' in resolved) return c.json({ error: resolved.error }, 422);
  const att = normalizeMaxAttempts(body.attempts);
  if ('error' in att) return c.json({ error: att.error.replace('Batas kesempatan', 'Jumlah kesempatan') }, 422);
  const amount = normalizePrice(body.amount);
  if ('error' in amount) return c.json({ error: amount.error }, 422);

  const { expiresAt, attemptsQuota } = await grantAccess(c.env.DB, {
    userId: target.id,
    simulationId: id,
    rule: resolved.rule,
    source: 'admin',
    grantedBy: admin.id,
    addAttempts: att.value,
  });
  // Pembayaran manual (mis. transfer) masuk ke buku penjualan bila ada nominalnya
  if (amount.value > 0) {
    await recordManualSale(c.env.DB, {
      simulationId: id,
      simulationTitle: sim.title,
      userId: target.id,
      amount: amount.value,
      attempts: att.value,
      note: body.note?.trim() ? body.note.trim().slice(0, 120) : null,
      createdBy: admin.id,
    });
  }
  return c.json({
    success: true,
    name: target.name,
    expires_at: expiresAt ? formatDateId(expiresAt) : null,
    attempts_quota: attemptsQuota,
  });
});

// Perpanjang akses peserta sekian hari
adminPackageAccessRoutes.post('/admin/simulations/:id/members/:userId/extend', async (c) => {
  const admin = c.get('user');
  const id = Number(c.req.param('id'));
  const userId = Number(c.req.param('userId'));
  const body = await c.req.json<{ days?: unknown }>().catch(() => ({ days: 0 }));
  const days = Math.floor(Number(body.days));
  if (!Number.isFinite(days) || days < 1 || days > MAX_DURATION_DAYS) {
    return c.json({ error: `Perpanjangan harus 1–${MAX_DURATION_DAYS} hari.` }, 422);
  }
  const exists = await c.env.DB.prepare('SELECT 1 AS ok FROM user_packages WHERE user_id = ? AND simulation_id = ?')
    .bind(userId, id)
    .first();
  if (!exists) return c.json({ error: 'Peserta belum punya akses paket ini.' }, 404);

  const { expiresAt } = await grantAccess(c.env.DB, {
    userId,
    simulationId: id,
    rule: { mode: 'days', days },
    source: 'admin',
    grantedBy: admin.id,
  });
  return c.json({ success: true, expires_at: expiresAt ? formatDateId(expiresAt) : null });
});

// Tambah kesempatan peserta (mis. kompensasi kendala teknis)
adminPackageAccessRoutes.post('/admin/simulations/:id/members/:userId/attempts', async (c) => {
  const id = Number(c.req.param('id'));
  const userId = Number(c.req.param('userId'));
  const body = await c.req.json<{ add?: unknown }>().catch(() => ({ add: 0 }));
  const add = Math.floor(Number(body.add));
  if (!Number.isFinite(add) || add < 1 || add > 100) {
    return c.json({ error: 'Tambahan kesempatan harus 1–100.' }, 422);
  }
  const row = await c.env.DB.prepare(
    `UPDATE user_packages
     SET attempts_quota = MIN(?1, COALESCE(attempts_quota,
           (SELECT COUNT(*) FROM exam_sessions WHERE user_id = ?2 AND simulation_id = ?3)) + ?4),
         updated_at = datetime('now')
     WHERE user_id = ?2 AND simulation_id = ?3
     RETURNING attempts_quota`
  )
    .bind(MAX_ATTEMPTS_QUOTA, userId, id, add)
    .first<{ attempts_quota: number }>();
  if (!row) return c.json({ error: 'Peserta belum punya akses paket ini.' }, 404);
  return c.json({ success: true, attempts_quota: row.attempts_quota });
});

// Cabut akses peserta
adminPackageAccessRoutes.delete('/admin/simulations/:id/members/:userId', async (c) => {
  const id = Number(c.req.param('id'));
  const userId = Number(c.req.param('userId'));
  await c.env.DB.prepare('DELETE FROM user_packages WHERE user_id = ? AND simulation_id = ?').bind(userId, id).run();
  return c.json({ success: true });
});

export default adminPackageAccessRoutes;
