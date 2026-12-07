import type { Context, MiddlewareHandler } from 'hono';
import type { AppHonoEnv } from '../env';
import { lookupSession, SESSION_NOTICE_MESSAGES } from '../lib/session';

function unauthenticated(c: Context<AppHonoEnv>, notice: keyof typeof SESSION_NOTICE_MESSAGES | null) {
  if (notice) {
    // `code` dipakai browser untuk mengarahkan ke halaman login dengan pesan yang jelas.
    return c.json({ error: SESSION_NOTICE_MESSAGES[notice], code: notice }, 401);
  }
  return c.json({ error: 'Silakan login terlebih dahulu.' }, 401);
}

export const requireAuth: MiddlewareHandler<AppHonoEnv> = async (c, next) => {
  const session = await lookupSession(c);
  if (!session.ok) return unauthenticated(c, session.notice);
  c.set('user', session.user);
  c.set('sessionId', session.sessionId);
  await next();
};

export const requireAdmin: MiddlewareHandler<AppHonoEnv> = async (c, next) => {
  const session = await lookupSession(c);
  if (!session.ok) return unauthenticated(c, session.notice);
  if (session.user.role !== 'admin') {
    return c.json({ error: 'Akses khusus Administrator.' }, 403);
  }
  c.set('user', session.user);
  c.set('sessionId', session.sessionId);
  await next();
};
