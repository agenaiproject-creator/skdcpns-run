import { Hono } from 'hono';
import type { AppHonoEnv } from '../env';
import { requireAdmin } from '../middleware/auth';
import { formatDateId, sqliteUtcToIso } from '../lib/json';
import { createActivationCodes, grantAccess, ruleFromSimulation, type SimulationAccessConfig } from '../lib/access';
import {
  daysRemaining,
  isAccessActive,
  MAX_DURATION_DAYS,
  normalizeDurationRule,
  type DurationMode,
  type DurationRule,
} from '../../shared/access';

const adminPackageAccessRoutes = new Hono<AppHonoEnv>();
adminPackageAccessRoutes.use('*', requireAdmin);

const MAX_CODES_PER_BATCH = 500;
const sqliteUtc = sqliteUtcToIso;

type SimRow = SimulationAccessConfig & { id: number; title: string; purchase_url: string | null };

async function loadSimulation(db: D1Database, id: number): Promise<SimRow | null> {
  return db
    .prepare(
      `SELECT id, title, access_type, access_duration_mode, access_duration_days, access_until, purchase_url
       FROM simulations WHERE id = ?`
    )
    .bind(id)
    .first<SimRow>();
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

// Ringkasan akses paket: pengaturan, pemegang akses, dan kode aktivasi
adminPackageAccessRoutes.get('/admin/simulations/:id/access', async (c) => {
  const id = Number(c.req.param('id'));
  const sim = await loadSimulation(c.env.DB, id);
  if (!sim) return c.json({ error: 'Paket tidak ditemukan.' }, 404);

  const [membersRes, codesRes] = await Promise.all([
    c.env.DB.prepare(
      `SELECT up.user_id, up.expires_at, up.source, up.created_at, up.updated_at, u.name, u.email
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
        created_at: string;
        updated_at: string;
        name: string;
        email: string;
      }>(),
    c.env.DB.prepare(
      `SELECT ac.id, ac.code, ac.batch_label, ac.duration_mode, ac.duration_days, ac.duration_until, ac.is_active,
              ac.used_at, ac.created_at, u.name AS used_by_name, u.email AS used_by_email
       FROM activation_codes ac
       LEFT JOIN users u ON u.id = ac.used_by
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
        used_at: string | null;
        created_at: string;
        used_by_name: string | null;
        used_by_email: string | null;
      }>(),
  ]);

  const now = new Date();
  const codes = codesRes.results || [];

  return c.json({
    simulation: {
      id: sim.id,
      title: sim.title,
      access_type: sim.access_type,
      purchase_url: sim.purchase_url,
      default_rule: serializeRule(ruleFromSimulation(sim)),
    },
    stats: {
      members: (membersRes.results || []).length,
      members_active: (membersRes.results || []).filter((m) => isAccessActive(m.expires_at, true, now)).length,
      codes_total: codes.length,
      codes_used: codes.filter((k) => k.used_at).length,
      codes_available: codes.filter((k) => !k.used_at && k.is_active).length,
    },
    members: (membersRes.results || []).map((m) => ({
      user_id: m.user_id,
      name: m.name,
      email: m.email,
      source: m.source,
      is_active: isAccessActive(m.expires_at, true, now),
      expires_at: m.expires_at ? formatDateId(m.expires_at) : null,
      days_left: daysRemaining(m.expires_at, now),
      granted_at: formatDateId(sqliteUtc(m.created_at)),
    })),
    codes: codes.map((k) => ({
      id: k.id,
      code: k.code,
      batch_label: k.batch_label,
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

// Buat kumpulan kode aktivasi
adminPackageAccessRoutes.post('/admin/simulations/:id/codes', async (c) => {
  const admin = c.get('user');
  const id = Number(c.req.param('id'));
  const sim = await loadSimulation(c.env.DB, id);
  if (!sim) return c.json({ error: 'Paket tidak ditemukan.' }, 404);

  const body = await c.req
    .json<{ count?: number; batch_label?: string; duration_mode?: string; duration_days?: unknown; duration_until?: unknown }>()
    .catch(() => ({}) as Record<string, never>);
  const count = Math.floor(Number(body.count));
  if (!Number.isFinite(count) || count < 1 || count > MAX_CODES_PER_BATCH) {
    return c.json({ error: `Jumlah kode harus 1–${MAX_CODES_PER_BATCH}.` }, 422);
  }
  const resolved = resolveRule(sim, body);
  if ('error' in resolved) return c.json({ error: resolved.error }, 422);

  const codes = await createActivationCodes(c.env.DB, {
    simulationId: id,
    count,
    rule: resolved.rule,
    batchLabel: body.batch_label?.trim() ? body.batch_label.trim().slice(0, 60) : null,
    createdBy: admin.id,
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

// Beri akses manual ke peserta berdasarkan email
adminPackageAccessRoutes.post('/admin/simulations/:id/members', async (c) => {
  const admin = c.get('user');
  const id = Number(c.req.param('id'));
  const sim = await loadSimulation(c.env.DB, id);
  if (!sim) return c.json({ error: 'Paket tidak ditemukan.' }, 404);

  const body = await c.req
    .json<{ email?: string; duration_mode?: string; duration_days?: unknown; duration_until?: unknown }>()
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

  const expiresAt = await grantAccess(c.env.DB, {
    userId: target.id,
    simulationId: id,
    rule: resolved.rule,
    source: 'admin',
    grantedBy: admin.id,
  });
  return c.json({ success: true, name: target.name, expires_at: expiresAt ? formatDateId(expiresAt) : null });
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

  const expiresAt = await grantAccess(c.env.DB, {
    userId,
    simulationId: id,
    rule: { mode: 'days', days },
    source: 'admin',
    grantedBy: admin.id,
  });
  return c.json({ success: true, expires_at: expiresAt ? formatDateId(expiresAt) : null });
});

// Cabut akses peserta
adminPackageAccessRoutes.delete('/admin/simulations/:id/members/:userId', async (c) => {
  const id = Number(c.req.param('id'));
  const userId = Number(c.req.param('userId'));
  await c.env.DB.prepare('DELETE FROM user_packages WHERE user_id = ? AND simulation_id = ?').bind(userId, id).run();
  return c.json({ success: true });
});

export default adminPackageAccessRoutes;
