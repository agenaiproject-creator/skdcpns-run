import type { MiddlewareHandler } from 'hono';
import type { AppHonoEnv } from '../env';
import { getSessionFromRequest } from '../lib/session';

export const requireAuth: MiddlewareHandler<AppHonoEnv> = async (c, next) => {
  const session = await getSessionFromRequest(c);
  if (!session) {
    return c.json({ error: 'Silakan login terlebih dahulu.' }, 401);
  }
  c.set('user', session.user);
  c.set('sessionId', session.sessionId);
  await next();
};

export const requireAdmin: MiddlewareHandler<AppHonoEnv> = async (c, next) => {
  const session = await getSessionFromRequest(c);
  if (!session) {
    return c.json({ error: 'Silakan login terlebih dahulu.' }, 401);
  }
  if (session.user.role !== 'admin') {
    return c.json({ error: 'Akses khusus Administrator.' }, 403);
  }
  c.set('user', session.user);
  c.set('sessionId', session.sessionId);
  await next();
};
