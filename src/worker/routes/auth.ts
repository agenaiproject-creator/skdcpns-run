import { Hono } from 'hono';
import { deleteCookie, getCookie, setCookie } from 'hono/cookie';
import type { AppHonoEnv } from '../env';
import { hashPassword, verifyPassword } from '../lib/password';
import { createSession, destroySession, getSessionFromRequest } from '../lib/session';
import {
  buildGoogleAuthUrl,
  exchangeGoogleCodeForUser,
  generateRandomUrlSafe,
} from '../lib/googleOAuth';
import { requireAuth } from '../middleware/auth';

const authRoutes = new Hono<AppHonoEnv>();

// Info status login & konfigurasi Google OAuth
authRoutes.get('/auth/me', async (c) => {
  const session = await getSessionFromRequest(c);
  const googleEnabled = Boolean(c.env.GOOGLE_CLIENT_ID && c.env.GOOGLE_CLIENT_SECRET);
  return c.json({
    user: session?.user ?? null,
    google_enabled: googleEnabled,
  });
});

// Registrasi akun Email + Password
authRoutes.post('/auth/register', async (c) => {
  const body = await c.req.json<{ name?: string; email?: string; password?: string; password_confirmation?: string }>();
  const name = (body.name || '').trim();
  const email = (body.email || '').trim().toLowerCase();
  const password = body.password || '';

  if (!name || !email || password.length < 6) {
    return c.json({ error: 'Nama, email, dan password minimal 6 karakter wajib diisi.' }, 422);
  }
  if (body.password_confirmation !== undefined && body.password_confirmation !== password) {
    return c.json({ error: 'Konfirmasi password tidak cocok.' }, 422);
  }

  const existing = await c.env.DB.prepare('SELECT id FROM users WHERE email = ?').bind(email).first();
  if (existing) {
    return c.json({ error: 'Email sudah terdaftar. Silakan login.' }, 422);
  }

  const passwordHash = await hashPassword(password);
  const inserted = await c.env.DB.prepare(
    `INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, 'user') RETURNING id, name, email, role, avatar_url`
  )
    .bind(name, email, passwordHash)
    .first<{ id: number; name: string; email: string; role: 'admin' | 'user'; avatar_url: string | null }>();

  if (!inserted) {
    return c.json({ error: 'Gagal mendaftarkan akun.' }, 500);
  }

  await createSession(c, inserted.id);
  return c.json({ user: { ...inserted, has_google: false } }, 201);
});

// Login Email + Password
authRoutes.post('/auth/login', async (c) => {
  const body = await c.req.json<{ email?: string; password?: string }>();
  const email = (body.email || '').trim().toLowerCase();
  const password = body.password || '';

  if (!email || !password) {
    return c.json({ error: 'Email dan password wajib diisi.' }, 422);
  }

  const user = await c.env.DB.prepare(
    'SELECT id, name, email, password_hash, role, avatar_url, google_id FROM users WHERE email = ?'
  )
    .bind(email)
    .first<{
      id: number;
      name: string;
      email: string;
      password_hash: string | null;
      role: 'admin' | 'user';
      avatar_url: string | null;
      google_id: string | null;
    }>();

  if (!user) {
    return c.json({ error: 'Email atau password salah.' }, 401);
  }

  if (!user.password_hash) {
    return c.json({ error: 'Akun ini terdaftar menggunakan Google. Silakan klik Masuk dengan Google.' }, 401);
  }

  const valid = await verifyPassword(password, user.password_hash);
  if (!valid) {
    return c.json({ error: 'Email atau password salah.' }, 401);
  }

  await createSession(c, user.id);
  return c.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatar_url: user.avatar_url,
      has_google: Boolean(user.google_id),
    },
  });
});

// Logout
authRoutes.post('/auth/logout', async (c) => {
  await destroySession(c);
  return c.json({ success: true });
});

// Mulai Google OAuth 2.0 (PKCE + State)
authRoutes.get('/auth/google', async (c) => {
  const clientId = c.env.GOOGLE_CLIENT_ID;
  const clientSecret = c.env.GOOGLE_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    return c.redirect('/login?error=google_not_configured');
  }

  const origin = c.env.APP_URL || new URL(c.req.url).origin;
  const redirectUri = `${origin.replace(/\/$/, '')}/api/auth/google/callback`;
  const state = generateRandomUrlSafe(24);
  const codeVerifier = generateRandomUrlSafe(32);

  const isHttps = new URL(c.req.url).protocol === 'https:';
  setCookie(c, 'oauth_state', state, { httpOnly: true, secure: isHttps, sameSite: 'Lax', path: '/', maxAge: 600 });
  setCookie(c, 'oauth_verifier', codeVerifier, {
    httpOnly: true,
    secure: isHttps,
    sameSite: 'Lax',
    path: '/',
    maxAge: 600,
  });

  const authUrl = await buildGoogleAuthUrl({ clientId, redirectUri, state, codeVerifier });
  return c.redirect(authUrl);
});

// Callback Google OAuth 2.0
authRoutes.get('/auth/google/callback', async (c) => {
  const clientId = c.env.GOOGLE_CLIENT_ID;
  const clientSecret = c.env.GOOGLE_CLIENT_SECRET;
  const code = c.req.query('code');
  const state = c.req.query('state');
  const expectedState = getCookie(c, 'oauth_state');
  const codeVerifier = getCookie(c, 'oauth_verifier');

  deleteCookie(c, 'oauth_state', { path: '/' });
  deleteCookie(c, 'oauth_verifier', { path: '/' });

  if (!clientId || !clientSecret || !code || !state || state !== expectedState || !codeVerifier) {
    return c.redirect('/login?error=google_auth_failed');
  }

  try {
    const origin = c.env.APP_URL || new URL(c.req.url).origin;
    const redirectUri = `${origin.replace(/\/$/, '')}/api/auth/google/callback`;

    const googleUser = await exchangeGoogleCodeForUser({
      code,
      clientId,
      clientSecret,
      redirectUri,
      codeVerifier,
    });

    const email = googleUser.email.toLowerCase();
    let user = await c.env.DB.prepare('SELECT id, role FROM users WHERE google_id = ? OR email = ?')
      .bind(googleUser.sub, email)
      .first<{ id: number; role: 'admin' | 'user' }>();

    if (!user) {
      user = await c.env.DB.prepare(
        `INSERT INTO users (name, email, google_id, avatar_url, role) VALUES (?, ?, ?, ?, 'user') RETURNING id, role`
      )
        .bind(googleUser.name || email.split('@')[0], email, googleUser.sub, googleUser.picture || null)
        .first<{ id: number; role: 'admin' | 'user' }>();
    } else {
      await c.env.DB.prepare(
        `UPDATE users SET google_id = ?, avatar_url = COALESCE(?, avatar_url), updated_at = datetime('now') WHERE id = ?`
      )
        .bind(googleUser.sub, googleUser.picture || null, user.id)
        .run();
    }

    if (!user) {
      return c.redirect('/login?error=google_create_failed');
    }

    await createSession(c, user.id);
    return c.redirect(user.role === 'admin' ? '/admin/dashboard' : '/latihan');
  } catch (err) {
    console.error('Google OAuth callback error:', err);
    return c.redirect('/login?error=google_exchange_failed');
  }
});

// Update Profil (Nama & Email)
authRoutes.patch('/profile', requireAuth, async (c) => {
  const user = c.get('user');
  const body = await c.req.json<{ name?: string; email?: string }>();
  const name = (body.name || '').trim();
  const email = (body.email || '').trim().toLowerCase();

  if (!name || !email) {
    return c.json({ error: 'Nama dan email wajib diisi.' }, 422);
  }

  const dup = await c.env.DB.prepare('SELECT id FROM users WHERE email = ? AND id != ?').bind(email, user.id).first();
  if (dup) {
    return c.json({ error: 'Email sudah digunakan oleh akun lain.' }, 422);
  }

  await c.env.DB.prepare(`UPDATE users SET name = ?, email = ?, updated_at = datetime('now') WHERE id = ?`)
    .bind(name, email, user.id)
    .run();

  return c.json({
    success: true,
    user: { ...user, name, email },
  });
});

// Update Password
authRoutes.put('/profile/password', requireAuth, async (c) => {
  const user = c.get('user');
  const body = await c.req.json<{ current_password?: string; password?: string; password_confirmation?: string }>();

  if (!body.password || body.password.length < 6) {
    return c.json({ error: 'Password baru minimal 6 karakter.' }, 422);
  }
  if (body.password_confirmation !== undefined && body.password !== body.password_confirmation) {
    return c.json({ error: 'Konfirmasi password tidak cocok.' }, 422);
  }

  const row = await c.env.DB.prepare('SELECT password_hash FROM users WHERE id = ?')
    .bind(user.id)
    .first<{ password_hash: string | null }>();

  if (row?.password_hash) {
    const ok = await verifyPassword(body.current_password || '', row.password_hash);
    if (!ok) {
      return c.json({ error: 'Password saat ini tidak sesuai.' }, 422);
    }
  }

  const newHash = await hashPassword(body.password);
  await c.env.DB.prepare(`UPDATE users SET password_hash = ?, updated_at = datetime('now') WHERE id = ?`)
    .bind(newHash, user.id)
    .run();

  return c.json({ success: true });
});

// Hapus Akun
authRoutes.delete('/profile', requireAuth, async (c) => {
  const user = c.get('user');
  await destroySession(c);
  await c.env.DB.prepare('DELETE FROM users WHERE id = ?').bind(user.id).run();
  return c.json({ success: true });
});

export default authRoutes;
