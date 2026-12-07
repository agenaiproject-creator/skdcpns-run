import type { Context } from 'hono';
import type { AppHonoEnv } from '../env';
import { ACCOUNT_LOG_RETENTION_DAYS, deviceLabelFromUserAgent } from '../../shared/accountSecurity';

export interface ClientInfo {
  device: string;
  ip: string | null;
  city: string | null;
  country: string | null;
}

/** Perangkat, IP, dan kota dari permintaan (kota/negara disediakan Cloudflare). */
export function clientInfo(c: Context<AppHonoEnv>): ClientInfo {
  const cf = (c.req.raw as Request & { cf?: { city?: string; country?: string } }).cf;
  return {
    device: deviceLabelFromUserAgent(c.req.header('user-agent')),
    ip: c.req.header('cf-connecting-ip') || null,
    city: cf?.city || null,
    country: cf?.country || null,
  };
}

export type AccountEvent =
  | 'login'
  | 'device_kicked'
  | 'exam_device_switch'
  | 'login_blocked'
  | 'suspended'
  | 'unsuspended';

/** Catat aktivitas akun. Tidak pernah menggagalkan permintaan utama. */
export async function logAccountEvent(
  c: Context<AppHonoEnv>,
  userId: number,
  event: AccountEvent,
  detail: string | null = null,
  info: ClientInfo = clientInfo(c)
): Promise<void> {
  try {
    await c.env.DB.prepare(
      `INSERT INTO account_events (user_id, event, device_label, ip, city, country, detail)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(userId, event, info.device, info.ip, info.city, info.country, detail)
      .run();

    // Pembersihan oportunistik log yang melewati masa simpan.
    if (Math.random() < 0.02) {
      await c.env.DB.prepare(`DELETE FROM account_events WHERE created_at < datetime('now', ?)`)
        .bind(`-${ACCOUNT_LOG_RETENTION_DAYS} days`)
        .run();
    }
  } catch (err) {
    console.error('logAccountEvent gagal:', err);
  }
}
