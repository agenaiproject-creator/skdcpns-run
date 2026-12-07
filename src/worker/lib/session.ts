import { deleteCookie, getCookie, setCookie } from 'hono/cookie';
import type { Context } from 'hono';
import type { UserProfile } from '../../shared/types';
import { MAX_ACTIVE_DEVICES } from '../../shared/accountSecurity';
import type { AppHonoEnv } from '../env';
import { clientInfo, logAccountEvent } from './accountLog';

export const SESSION_COOKIE_NAME = 'skdcpns_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 14; // 14 hari
/** Sesi yang dikeluarkan disimpan sebentar supaya perangkatnya bisa diberi tahu alasannya. */
const REVOKED_GRACE_SECONDS = 60 * 60 * 24 * 3;

/** Alasan sesi tidak lagi berlaku (dikirim ke browser sebagai `code`). */
export type SessionNotice = 'other_device' | 'account_suspended';

function generateTokenHex(byteLen = 32): string {
  const bytes = crypto.getRandomValues(new Uint8Array(byteLen));
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/**
 * Buat sesi login baru. Untuk peserta, hanya MAX_ACTIVE_DEVICES sesi terbaru yang
 * tetap aktif; sesi yang lebih lama dikeluarkan dengan alasan 'other_device'.
 */
export async function createSession(
  c: Context<AppHonoEnv>,
  userId: number,
  role: 'admin' | 'user' = 'user'
): Promise<string> {
  const rawToken = generateTokenHex(32);
  const tokenHash = await sha256Hex(rawToken);
  const expiresAt = new Date(Date.now() + SESSION_TTL_SECONDS * 1000).toISOString();
  const info = clientInfo(c);

  // Pembersihan oportunistik session yang sudah kedaluwarsa
  if (Math.random() < 0.05) {
    c.env.DB.prepare('DELETE FROM sessions WHERE expires_at <= ?').bind(new Date().toISOString()).run().catch(() => {});
  }

  await c.env.DB.prepare(
    'INSERT INTO sessions (id, user_id, expires_at, device_label, ip, city) VALUES (?, ?, ?, ?, ?, ?)'
  )
    .bind(tokenHash, userId, expiresAt, info.device, info.ip, info.city)
    .run();

  let kicked = 0;
  if (role !== 'admin') {
    const graceUntil = new Date(Date.now() + REVOKED_GRACE_SECONDS * 1000).toISOString();
    const res = await c.env.DB.prepare(
      `UPDATE sessions
       SET revoked_reason = 'other_device', expires_at = MIN(expires_at, ?)
       WHERE user_id = ? AND revoked_reason IS NULL AND expires_at > ?
         AND id NOT IN (
           SELECT id FROM sessions
           WHERE user_id = ? AND revoked_reason IS NULL AND expires_at > ?
           ORDER BY rowid DESC LIMIT ?
         )`
    )
      .bind(graceUntil, userId, new Date().toISOString(), userId, new Date().toISOString(), MAX_ACTIVE_DEVICES)
      .run();
    kicked = Number(res.meta?.changes ?? 0);
  }

  await logAccountEvent(c, userId, 'login', null, info);
  if (kicked > 0) {
    await logAccountEvent(
      c,
      userId,
      'device_kicked',
      `${kicked} perangkat lama dikeluarkan (batas ${MAX_ACTIVE_DEVICES} perangkat).`,
      info
    );
  }

  const isHttps = new URL(c.req.url).protocol === 'https:';
  setCookie(c, SESSION_COOKIE_NAME, rawToken, {
    httpOnly: true,
    secure: isHttps,
    sameSite: 'Lax',
    path: '/',
    maxAge: SESSION_TTL_SECONDS,
  });

  return tokenHash;
}

export type SessionLookup =
  | { ok: true; user: UserProfile; sessionId: string }
  | { ok: false; notice: SessionNotice | null };

/** Baca sesi dari cookie; bila tidak berlaku, sertakan alasannya (bila ada). */
export async function lookupSession(c: Context<AppHonoEnv>): Promise<SessionLookup> {
  const rawToken = getCookie(c, SESSION_COOKIE_NAME);
  if (!rawToken) return { ok: false, notice: null };

  const tokenHash = await sha256Hex(rawToken);
  const row = await c.env.DB.prepare(
    `SELECT s.id AS session_id, s.expires_at, s.revoked_reason,
            u.id, u.name, u.email, u.role, u.avatar_url, u.google_id, u.suspended_at
     FROM sessions s
     JOIN users u ON u.id = s.user_id
     WHERE s.id = ?`
  )
    .bind(tokenHash)
    .first<{
      session_id: string;
      expires_at: string;
      revoked_reason: string | null;
      id: number;
      name: string;
      email: string;
      role: 'admin' | 'user';
      avatar_url: string | null;
      google_id: string | null;
      suspended_at: string | null;
    }>();

  if (!row) return { ok: false, notice: null };

  if (new Date(row.expires_at).getTime() <= Date.now()) {
    await c.env.DB.prepare('DELETE FROM sessions WHERE id = ?').bind(tokenHash).run();
    return { ok: false, notice: null };
  }

  if (row.suspended_at && row.role !== 'admin') {
    return { ok: false, notice: 'account_suspended' };
  }
  if (row.revoked_reason) {
    return { ok: false, notice: row.revoked_reason === 'other_device' ? 'other_device' : null };
  }

  return {
    ok: true,
    sessionId: row.session_id,
    user: {
      id: row.id,
      name: row.name,
      email: row.email,
      role: row.role,
      avatar_url: row.avatar_url,
      has_google: Boolean(row.google_id),
    },
  };
}

export async function getSessionFromRequest(
  c: Context<AppHonoEnv>
): Promise<{ user: UserProfile; sessionId: string } | null> {
  const s = await lookupSession(c);
  return s.ok ? { user: s.user, sessionId: s.sessionId } : null;
}

/** Pesan untuk tiap alasan sesi berakhir. */
export const SESSION_NOTICE_MESSAGES: Record<SessionNotice, string> = {
  other_device: 'Anda keluar karena akun ini login di perangkat lain (maksimal 2 perangkat).',
  account_suspended: 'Akun Anda dibekukan. Hubungi CS untuk informasi lebih lanjut.',
};

export async function destroySession(c: Context<AppHonoEnv>): Promise<void> {
  const rawToken = getCookie(c, SESSION_COOKIE_NAME);
  if (rawToken) {
    const tokenHash = await sha256Hex(rawToken);
    await c.env.DB.prepare('DELETE FROM sessions WHERE id = ?').bind(tokenHash).run();
  }
  deleteCookie(c, SESSION_COOKIE_NAME, { path: '/' });
}
