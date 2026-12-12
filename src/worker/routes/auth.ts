import { Hono } from 'hono';
import { deleteCookie, getCookie, setCookie } from 'hono/cookie';
import type { AppHonoEnv } from '../env';
import { hashPassword, verifyPassword } from '../lib/password';
import { createSession, destroySession, lookupSession, SESSION_COOKIE_NAME, SESSION_NOTICE_MESSAGES } from '../lib/session';
import { logAccountEvent } from '../lib/accountLog';
import {
  buildGoogleAuthUrl,
  exchangeGoogleCodeForUser,
  generateRandomUrlSafe,
} from '../lib/googleOAuth';
import { checkRateLimit, getClientIp, isValidEmail, resetRateLimit } from '../lib/security';
import { verifyTurnstileToken } from '../lib/turnstile';
import { requireAuth } from '../middleware/auth';

const authRoutes = new Hono<AppHonoEnv>();

// Info status login & konfigurasi Google OAuth
authRoutes.get('/auth/me', async (c) => {
  const session = await lookupSession(c);
  const googleEnabled = Boolean(c.env.GOOGLE_CLIENT_ID && c.env.GOOGLE_CLIENT_SECRET);
  const notice = session.ok ? null : session.notice;
  // Sesi yang sudah dikeluarkan: hapus cookie supaya pesan hanya muncul sekali.
  if (notice) deleteCookie(c, SESSION_COOKIE_NAME, { path: '/' });
  return c.json({
    user: session.ok ? session.user : null,
    google_enabled: googleEnabled,
    turnstile_site_key: c.env.TURNSTILE_SITE_KEY || null,
    session_notice: notice,
    session_notice_message: notice ? SESSION_NOTICE_MESSAGES[notice] : null,
  });
});

// Registrasi akun Email + Password
authRoutes.post('/auth/register', async (c) => {
  const ip = getClientIp(c);
  const rl = await checkRateLimit(c.env.DB, `register:${ip}`, 5, 3600);
  if (!rl.allowed) {
    c.header('Retry-After', String(rl.retryAfterSeconds));
    return c.json({ error: 'Terlalu banyak percobaan registrasi. Silakan coba lagi nanti.' }, 429);
  }

  const body = await c.req.json<{
    name?: string;
    email?: string;
    password?: string;
    password_confirmation?: string;
    'cf-turnstile-response'?: string;
  }>();

  const turnstile = await verifyTurnstileToken({
    env: c.env,
    token: body['cf-turnstile-response'],
    expectedAction: 'signup',
    remoteip: ip,
    requestHostname: new URL(c.req.url).hostname,
  });
  if (!turnstile.ok) {
    return c.json({ error: turnstile.error }, 403);
  }

  const name = (body.name || '').trim().slice(0, 100);
  const email = (body.email || '').trim().toLowerCase();
  const password = body.password || '';

  if (!name || !isValidEmail(email) || password.length < 6 || password.length > 128) {
    return c.json({ error: 'Nama, email valid, dan password (6–128 karakter) wajib diisi.' }, 422);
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

  await createSession(c, inserted.id, 'user');
  return c.json({ user: { ...inserted, has_google: false } }, 201);
});

// Helper internal untuk verifikasi login email + password berdasarkan role
async function authenticateWithRole(
  c: import('hono').Context<AppHonoEnv>,
  requiredRole: 'user' | 'admin'
) {
  const ip = getClientIp(c);
  const rlKey = requiredRole === 'admin' ? `admin_login:${ip}` : `login:${ip}`;
  const maxAttempts = requiredRole === 'admin' ? 5 : 10;
  const rl = await checkRateLimit(c.env.DB, rlKey, maxAttempts, 900);
  if (!rl.allowed) {
    c.header('Retry-After', String(rl.retryAfterSeconds));
    return c.json(
      { error: `Terlalu banyak percobaan login. Coba lagi dalam ${Math.ceil(rl.retryAfterSeconds / 60)} menit.` },
      429
    );
  }

  const body = await c.req.json<{ email?: string; password?: string; 'cf-turnstile-response'?: string }>();

  const turnstile = await verifyTurnstileToken({
    env: c.env,
    token: body['cf-turnstile-response'],
    expectedAction: requiredRole === 'admin' ? 'admin_login' : 'login',
    remoteip: ip,
    requestHostname: new URL(c.req.url).hostname,
  });
  if (!turnstile.ok) {
    return c.json({ error: turnstile.error }, 403);
  }

  const email = (body.email || '').trim().toLowerCase();
  const password = body.password || '';

  if (!email || !password || password.length > 128) {
    return c.json({ error: 'Email dan password wajib diisi.' }, 422);
  }

  const user = await c.env.DB.prepare(
    'SELECT id, name, email, password_hash, role, avatar_url, google_id, suspended_at FROM users WHERE email = ?'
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
      suspended_at: string | null;
    }>();

  if (!user) {
    return c.json({ error: 'Email atau password salah.' }, 401);
  }

  if (!user.password_hash) {
    if (requiredRole === 'admin') {
      return c.json({ error: 'Akun admin ini belum memiliki password.' }, 401);
    }
    return c.json({ error: 'Akun ini terdaftar menggunakan Google. Silakan klik Masuk dengan Google.' }, 401);
  }

  const valid = await verifyPassword(password, user.password_hash);
  if (!valid) {
    return c.json({ error: 'Email atau password salah.' }, 401);
  }

  if (user.role !== requiredRole) {
    if (requiredRole === 'admin') {
      return c.json(
        { error: 'Akun ini tidak memiliki akses ke portal ini.' },
        403
      );
    }
    return c.json(
      { error: 'Akun ini tidak dapat masuk melalui halaman peserta.' },
      403
    );
  }

  if (user.suspended_at && user.role !== 'admin') {
    await logAccountEvent(c, user.id, 'login_blocked', 'Akun dibekukan');
    return c.json({ error: SESSION_NOTICE_MESSAGES.account_suspended, code: 'account_suspended' }, 403);
  }

  await resetRateLimit(c.env.DB, rlKey);
  await createSession(c, user.id, user.role);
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
}

// Login Peserta (Email + Password)
authRoutes.post('/auth/login', async (c) => authenticateWithRole(c, 'user'));

// Login Pengelola (Email + Password, endpoint tersembunyi tanpa kata admin)
authRoutes.post('/auth/kendali-7m9q2x', async (c) => authenticateWithRole(c, 'admin'));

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
  const oauthErr = c.req.query('error');
  const code = c.req.query('code');
  const state = c.req.query('state');
  const expectedState = getCookie(c, 'oauth_state');
  const codeVerifier = getCookie(c, 'oauth_verifier');

  deleteCookie(c, 'oauth_state', { path: '/' });
  deleteCookie(c, 'oauth_verifier', { path: '/' });

  if (oauthErr) {
    return c.redirect('/login?error=google_cancelled');
  }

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

    if (!googleUser.email || googleUser.email_verified !== true) {
      return c.redirect('/login?error=google_unverified_email');
    }

    const email = googleUser.email.toLowerCase();
    let user = await c.env.DB.prepare(
      'SELECT id, role, google_id, suspended_at FROM users WHERE google_id = ? OR email = ?'
    )
      .bind(googleUser.sub, email)
      .first<{ id: number; role: 'admin' | 'user'; google_id: string | null; suspended_at?: string | null }>();

    if (!user) {
      user = await c.env.DB.prepare(
        `INSERT INTO users (name, email, google_id, avatar_url, role) VALUES (?, ?, ?, ?, 'user') RETURNING id, role, google_id`
      )
        .bind((googleUser.name || email.split('@')[0]).slice(0, 100), email, googleUser.sub, googleUser.picture || null)
        .first<{ id: number; role: 'admin' | 'user'; google_id: string | null; suspended_at?: string | null }>();
    } else {
      if (user.suspended_at) {
        await logAccountEvent(c, user.id, 'login_blocked', 'Akun dibekukan (Google)');
        return c.redirect('/login?error=account_suspended');
      }
      if (user.role === 'admin') {
        return c.redirect('/login?error=restricted_account');
      }
      if (user.google_id && user.google_id !== googleUser.sub) {
        return c.redirect('/login?error=google_account_conflict');
      }
      await c.env.DB.prepare(
        `UPDATE users SET google_id = ?, avatar_url = COALESCE(?, avatar_url), updated_at = datetime('now') WHERE id = ?`
      )
        .bind(googleUser.sub, googleUser.picture || null, user.id)
        .run();
    }

    if (!user) {
      return c.redirect('/login?error=google_create_failed');
    }

    if (user.role === 'admin') {
      return c.redirect('/login?error=restricted_account');
    }

    await createSession(c, user.id, 'user');
    return c.redirect('/home');
  } catch (err) {
    console.error('Google OAuth callback error:', err);
    return c.redirect('/login?error=google_exchange_failed');
  }
});

// Update Profil (Nama & Email)
authRoutes.patch('/profile', requireAuth, async (c) => {
  const user = c.get('user');
  const body = await c.req.json<{ name?: string; email?: string }>();
  const name = (body.name || '').trim().slice(0, 100);
  const email = (body.email || '').trim().toLowerCase();

  if (!name || !isValidEmail(email)) {
    return c.json({ error: 'Nama dan email yang valid wajib diisi.' }, 422);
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

// Update Password (sekaligus cabut semua session aktif di perangkat lain)
authRoutes.put('/profile/password', requireAuth, async (c) => {
  const user = c.get('user');
  const currentSessionId = c.get('sessionId');
  const body = await c.req.json<{ current_password?: string; password?: string; password_confirmation?: string }>();

  if (!body.password || body.password.length < 6 || body.password.length > 128) {
    return c.json({ error: 'Password baru harus antara 6 hingga 128 karakter.' }, 422);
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
  await c.env.DB.batch([
    c.env.DB.prepare(`UPDATE users SET password_hash = ?, updated_at = datetime('now') WHERE id = ?`).bind(
      newHash,
      user.id
    ),
    c.env.DB.prepare('DELETE FROM sessions WHERE user_id = ? AND id != ?').bind(user.id, currentSessionId),
  ]);

  return c.json({ success: true });
});

// Hapus Akun
authRoutes.delete('/profile', requireAuth, async (c) => {
  const user = c.get('user');
  // Akun admin tidak boleh menghapus dirinya sendiri: panel bisa terkunci
  // tanpa admin sama sekali.
  if (user.role === 'admin') {
    return c.json({ error: 'Akun admin tidak dapat dihapus dari panel.' }, 403);
  }
  await destroySession(c);
  await c.env.DB.prepare('DELETE FROM users WHERE id = ?').bind(user.id).run();
  return c.json({ success: true });
});

export default authRoutes;
