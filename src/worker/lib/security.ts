import type { Context } from 'hono';
import type { AppHonoEnv } from '../env';

/**
 * Ambil alamat IP client dari header Cloudflare atau fallback.
 */
export function getClientIp(c: Context<AppHonoEnv>): string {
  const cfIp = c.req.header('CF-Connecting-IP');
  if (cfIp) return cfIp.trim();
  const xff = c.req.header('X-Forwarded-For');
  if (xff) return xff.split(',')[0].trim();
  return 'local';
}

/**
 * Rate limiter berbasis D1 (berlaku lintas seluruh isolate Cloudflare Workers).
 * Mengembalikan status apakah request diizinkan dan sisa detik retry-after jika diblokir.
 */
export async function checkRateLimit(
  db: D1Database,
  key: string,
  maxAttempts: number,
  windowSeconds: number
): Promise<{ allowed: boolean; remaining: number; retryAfterSeconds: number }> {
  const nowSec = Math.floor(Date.now() / 1000);
  const resetAt = nowSec + windowSeconds;

  // Pembersihan oportunistik entri kedaluwarsa (hemat query)
  if (Math.random() < 0.05) {
    db.prepare('DELETE FROM rate_limits WHERE reset_at <= ?').bind(nowSec).run().catch(() => {});
  }

  const row = await db
    .prepare(
      `INSERT INTO rate_limits (key, count, reset_at)
       VALUES (?, 1, ?)
       ON CONFLICT(key) DO UPDATE SET
         count = CASE WHEN rate_limits.reset_at <= ? THEN 1 ELSE rate_limits.count + 1 END,
         reset_at = CASE WHEN rate_limits.reset_at <= ? THEN ? ELSE rate_limits.reset_at END
       RETURNING count, reset_at`
    )
    .bind(key, resetAt, nowSec, nowSec, resetAt)
    .first<{ count: number; reset_at: number }>();

  const currentCount = row?.count ?? 1;
  const effectiveReset = row?.reset_at ?? resetAt;
  const retryAfterSeconds = Math.max(1, effectiveReset - nowSec);

  return {
    allowed: currentCount <= maxAttempts,
    remaining: Math.max(0, maxAttempts - currentCount),
    retryAfterSeconds,
  };
}

/**
 * Reset counter rate limit (misal setelah login berhasil).
 */
export async function resetRateLimit(db: D1Database, key: string): Promise<void> {
  await db.prepare('DELETE FROM rate_limits WHERE key = ?').bind(key).run().catch(() => {});
}

/**
 * Perbandingan string konstan-waktu untuk token ujian / rahasia pendek.
 */
export function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

/**
 * Validasi format URL gambar agar hanya mengizinkan path lokal (/...), http(s)://, atau data:image/*.
 * Mencegah javascript:, vbscript:, atau protocol-relative (//evil.com).
 */
export function isSafeImageUrl(raw: string | null | undefined): boolean {
  if (!raw || !raw.trim()) return true;
  const url = raw.trim();
  if (url.length > 2048) return false;
  if (url.startsWith('/') && !url.startsWith('//')) return true;
  if (/^data:image\/(png|jpeg|jpg|gif|webp|svg\+xml);base64,[A-Za-z0-9+/=]+$/i.test(url)) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Validasi array jawaban peserta (mencegah payload rusak / oversized).
 */
export function sanitizeSelectedAnswers(input: unknown): string[] | null {
  if (!Array.isArray(input)) return null;
  if (input.length > 20) return null;
  const out: string[] = [];
  for (const item of input) {
    if (typeof item !== 'string' || item.length > 500) return null;
    out.push(item);
  }
  return out;
}

/**
 * Validasi format email dasar.
 */
export function isValidEmail(email: string): boolean {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
