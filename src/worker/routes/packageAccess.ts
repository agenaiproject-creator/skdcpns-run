import { Hono } from 'hono';
import type { AppHonoEnv } from '../env';
import { requireAuth } from '../middleware/auth';
import { checkRateLimit } from '../lib/security';
import { formatDateId } from '../lib/json';
import { grantAccess } from '../lib/access';
import { recordCodeSale } from '../lib/sales';
import { normalizeActivationCode, type DurationMode } from '../../shared/access';

const packageAccessRoutes = new Hono<AppHonoEnv>();
packageAccessRoutes.use('*', requireAuth);

// Tukar kode aktivasi -> akses paket aktif di akun peserta
packageAccessRoutes.post('/access/redeem', async (c) => {
  const user = c.get('user');

  // Anti tebak kode: maks 10 percobaan per 15 menit per akun
  const rl = await checkRateLimit(c.env.DB, `redeem:${user.id}`, 10, 900);
  if (!rl.allowed) {
    c.header('Retry-After', String(rl.retryAfterSeconds));
    return c.json({ error: 'Terlalu banyak percobaan kode. Coba lagi beberapa menit lagi.' }, 429);
  }

  const body = await c.req.json<{ code?: string }>().catch(() => ({ code: '' }));
  const code = normalizeActivationCode(body.code);
  if (!code) {
    return c.json({ error: 'Format kode tidak valid. Contoh format: ABCD-EFGH-JKLM.' }, 422);
  }

  const row = await c.env.DB.prepare(
    `SELECT ac.id, ac.simulation_id, ac.duration_mode, ac.duration_days, ac.duration_until, ac.is_active, ac.used_by,
            ac.attempts, s.title, s.is_active AS sim_active
     FROM activation_codes ac
     JOIN simulations s ON s.id = ac.simulation_id
     WHERE ac.code = ?`
  )
    .bind(code)
    .first<{
      id: number;
      simulation_id: number;
      duration_mode: DurationMode;
      duration_days: number | null;
      duration_until: string | null;
      is_active: number;
      used_by: number | null;
      attempts: number | null;
      title: string;
      sim_active: number;
    }>();

  if (!row || !row.is_active || !row.sim_active) {
    return c.json({ error: 'Kode tidak ditemukan atau sudah tidak berlaku.' }, 422);
  }
  if (row.used_by !== null) {
    return c.json({ error: 'Kode ini sudah pernah dipakai.' }, 422);
  }

  // Tandai terpakai secara atomik: hanya satu permintaan yang menang bila kode dipakai bersamaan
  const claimed = await c.env.DB.prepare(
    `UPDATE activation_codes SET used_by = ?, used_at = datetime('now')
     WHERE id = ? AND used_by IS NULL AND is_active = 1
     RETURNING id`
  )
    .bind(user.id, row.id)
    .first<{ id: number }>();
  if (!claimed) {
    return c.json({ error: 'Kode ini sudah pernah dipakai.' }, 422);
  }

  const { expiresAt, attemptsQuota } = await grantAccess(c.env.DB, {
    userId: user.id,
    simulationId: row.simulation_id,
    rule: { mode: row.duration_mode, days: row.duration_days, until: row.duration_until },
    source: 'code',
    activationCodeId: row.id,
    addAttempts: row.attempts,
  });
  await recordCodeSale(c.env.DB, row.id);

  return c.json({
    success: true,
    simulation_id: row.simulation_id,
    simulation_title: row.title,
    expires_at: expiresAt ? formatDateId(expiresAt) : null,
    attempts_added: row.attempts,
    attempts_quota: attemptsQuota,
  });
});

export default packageAccessRoutes;
