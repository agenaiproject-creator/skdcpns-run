import { Hono } from 'hono';
import type { AppHonoEnv } from '../env';
import { requireAdmin } from '../middleware/auth';
import { formatDateId, sqliteUtcToIso } from '../lib/json';
import { daysRemaining, isAccessActive } from '../../shared/access';
import { generateTemporaryPassword, hashPassword } from '../lib/password';
import { logAccountEvent } from '../lib/accountLog';
import { accountRiskSignals, MAX_ACTIVE_DEVICES } from '../../shared/accountSecurity';

const adminUsersRoutes = new Hono<AppHonoEnv>();
adminUsersRoutes.use('*', requireAdmin);

const PAGE_SIZE = 50;
const EXPORT_LIMIT = 10000;
const DAY_MS = 24 * 60 * 60 * 1000;

const FILTERS = ['all', 'new7', 'new30', 'active30', 'no_exam', 'has_package', 'google'] as const;
const SORTS = ['newest', 'oldest', 'name', 'most_exams', 'last_active'] as const;
type Filter = (typeof FILTERS)[number];
type Sort = (typeof SORTS)[number];

/** Tanggal pembanding dalam dua format: SQLite (created_at default) dan ISO (started_at/expires_at). */
function since(days: number) {
  const iso = new Date(Date.now() - days * DAY_MS).toISOString();
  return { iso, sqlite: iso.slice(0, 19).replace('T', ' ') };
}

function latest(...values: (string | null)[]): string | null {
  const times = values.filter((v): v is string => Boolean(v)).map((v) => new Date(v).getTime());
  const valid = times.filter((t) => Number.isFinite(t));
  return valid.length ? new Date(Math.max(...valid)).toISOString() : null;
}

interface UserRow {
  id: number;
  name: string;
  email: string;
  google_id: string | null;
  has_password: number;
  created_at: string;
  exams_completed: number;
  tryouts_completed: number;
  best_tryout_score: number | null;
  last_exam_at: string | null;
  last_login_at: string | null;
  active_packages: number;
  suspended: number;
}

// Daftar peserta + ringkasan
adminUsersRoutes.get('/admin/users', async (c) => {
  const q = (c.req.query('q') || '').trim().toLowerCase().slice(0, 100);
  const filter: Filter = (FILTERS as readonly string[]).includes(c.req.query('filter') || '')
    ? (c.req.query('filter') as Filter)
    : 'all';
  const sort: Sort = (SORTS as readonly string[]).includes(c.req.query('sort') || '')
    ? (c.req.query('sort') as Sort)
    : 'newest';
  const exportAll = c.req.query('all') === '1';
  const page = Math.max(1, Math.floor(Number(c.req.query('page')) || 1));
  const nowIso = new Date().toISOString();
  const d7 = since(7);
  const d30 = since(30);

  const where: string[] = ["u.role = 'user'"];
  const params: (string | number)[] = [];
  if (q) {
    where.push('(instr(lower(u.name), ?) > 0 OR instr(lower(u.email), ?) > 0)');
    params.push(q, q);
  }
  if (filter === 'new7') {
    where.push('u.created_at >= ?');
    params.push(d7.sqlite);
  } else if (filter === 'new30') {
    where.push('u.created_at >= ?');
    params.push(d30.sqlite);
  } else if (filter === 'active30') {
    where.push('EXISTS (SELECT 1 FROM exam_sessions es WHERE es.user_id = u.id AND es.started_at >= ?)');
    params.push(d30.iso);
  } else if (filter === 'no_exam') {
    where.push("NOT EXISTS (SELECT 1 FROM exam_sessions es WHERE es.user_id = u.id AND es.status = 'completed')");
  } else if (filter === 'has_package') {
    where.push(
      'EXISTS (SELECT 1 FROM user_packages up WHERE up.user_id = u.id AND (up.expires_at IS NULL OR up.expires_at > ?))'
    );
    params.push(nowIso);
  } else if (filter === 'google') {
    where.push('u.google_id IS NOT NULL');
  }
  const whereSql = where.join(' AND ');

  const orderSql = {
    newest: 'u.created_at DESC, u.id DESC',
    oldest: 'u.created_at ASC, u.id ASC',
    name: 'lower(u.name) ASC',
    most_exams: 'exams_completed DESC, u.created_at DESC',
    last_active: 'COALESCE(last_exam_at, last_login_at) DESC',
  }[sort];

  const limit = exportAll ? EXPORT_LIMIT : PAGE_SIZE;
  const offset = exportAll ? 0 : (page - 1) * PAGE_SIZE;

  const [listRes, countRow, statsRow] = await Promise.all([
    c.env.DB.prepare(
      `SELECT u.id, u.name, u.email, u.google_id, (u.password_hash IS NOT NULL) AS has_password, u.created_at,
              (u.suspended_at IS NOT NULL) AS suspended,
              (SELECT COUNT(*) FROM exam_sessions es WHERE es.user_id = u.id AND es.status = 'completed') AS exams_completed,
              (SELECT COUNT(*) FROM exam_sessions es
                 WHERE es.user_id = u.id AND es.status = 'completed' AND es.simulation_id IS NOT NULL) AS tryouts_completed,
              (SELECT MAX(es.score) FROM exam_sessions es
                 WHERE es.user_id = u.id AND es.status = 'completed' AND es.simulation_id IS NOT NULL) AS best_tryout_score,
              (SELECT MAX(es.started_at) FROM exam_sessions es WHERE es.user_id = u.id) AS last_exam_at,
              COALESCE(
                (SELECT MAX(ae.created_at) FROM account_events ae WHERE ae.user_id = u.id AND ae.event = 'login'),
                (SELECT MAX(s.created_at) FROM sessions s WHERE s.user_id = u.id)
              ) AS last_login_at,
              (SELECT COUNT(*) FROM user_packages up
                 WHERE up.user_id = u.id AND (up.expires_at IS NULL OR up.expires_at > ?)) AS active_packages
       FROM users u
       WHERE ${whereSql}
       ORDER BY ${orderSql}
       LIMIT ? OFFSET ?`
    )
      .bind(nowIso, ...params, limit, offset)
      .all<UserRow>(),
    c.env.DB.prepare(`SELECT COUNT(*) AS total FROM users u WHERE ${whereSql}`)
      .bind(...params)
      .first<{ total: number }>(),
    c.env.DB.prepare(
      `SELECT COUNT(*) AS total,
              SUM(CASE WHEN u.created_at >= ? THEN 1 ELSE 0 END) AS new_7d,
              SUM(CASE WHEN u.created_at >= ? THEN 1 ELSE 0 END) AS new_30d,
              SUM(CASE WHEN EXISTS (SELECT 1 FROM exam_sessions es WHERE es.user_id = u.id AND es.started_at >= ?)
                       THEN 1 ELSE 0 END) AS active_30d,
              SUM(CASE WHEN EXISTS (SELECT 1 FROM user_packages up
                                    WHERE up.user_id = u.id AND (up.expires_at IS NULL OR up.expires_at > ?))
                       THEN 1 ELSE 0 END) AS with_package
       FROM users u WHERE u.role = 'user'`
    )
      .bind(d7.sqlite, d30.sqlite, d30.iso, nowIso)
      .first<{ total: number; new_7d: number; new_30d: number; active_30d: number; with_package: number }>(),
  ]);

  const total = Number(countRow?.total ?? 0);

  return c.json({
    stats: {
      total: Number(statsRow?.total ?? 0),
      new_7d: Number(statsRow?.new_7d ?? 0),
      new_30d: Number(statsRow?.new_30d ?? 0),
      active_30d: Number(statsRow?.active_30d ?? 0),
      with_package: Number(statsRow?.with_package ?? 0),
    },
    total,
    page: exportAll ? 1 : page,
    page_size: limit,
    page_count: exportAll ? 1 : Math.max(1, Math.ceil(total / PAGE_SIZE)),
    users: (listRes.results || []).map((u) => {
      const lastActive = latest(sqliteUtcToIso(u.last_login_at), u.last_exam_at);
      return {
        id: u.id,
        name: u.name,
        email: u.email,
        signup_method: u.google_id ? (u.has_password ? 'Google + Email' : 'Google') : 'Email',
        registered_at: formatDateId(sqliteUtcToIso(u.created_at)),
        last_active_at: lastActive ? formatDateId(lastActive) : null,
        exams_completed: u.exams_completed,
        tryouts_completed: u.tryouts_completed,
        best_tryout_score: u.best_tryout_score === null ? null : Number(u.best_tryout_score),
        active_packages: u.active_packages,
        suspended: Boolean(u.suspended),
      };
    }),
  });
});

// Detail satu peserta: profil, paket, riwayat ujian
adminUsersRoutes.get('/admin/users/:id', async (c) => {
  const id = Number(c.req.param('id'));
  const user = await c.env.DB.prepare(
    `SELECT id, name, email, role, google_id, (password_hash IS NOT NULL) AS has_password, avatar_url, created_at,
            COALESCE((SELECT MAX(ae.created_at) FROM account_events ae WHERE ae.user_id = users.id AND ae.event = 'login'), (SELECT MAX(s.created_at) FROM sessions s WHERE s.user_id = users.id)) AS last_login_at
     FROM users WHERE id = ?`
  )
    .bind(id)
    .first<{
      id: number;
      name: string;
      email: string;
      role: string;
      google_id: string | null;
      has_password: number;
      avatar_url: string | null;
      created_at: string;
      last_login_at: string | null;
    }>();
  if (!user) return c.json({ error: 'Peserta tidak ditemukan.' }, 404);

  const [packagesRes, examsRes, paidRes] = await Promise.all([
    c.env.DB.prepare(
      `SELECT up.simulation_id, up.expires_at, up.source, up.created_at, s.title
       FROM user_packages up JOIN simulations s ON s.id = up.simulation_id
       WHERE up.user_id = ? ORDER BY up.updated_at DESC`
    )
      .bind(id)
      .all<{ simulation_id: number; expires_at: string | null; source: string; created_at: string; title: string }>(),
    c.env.DB.prepare(
      `SELECT es.id, es.simulation_id, es.status, es.score, es.correct_answers_count, es.total_questions,
              es.started_at, es.finished_at, s.title AS simulation_title, s.passing_score, cat.name AS category_name
       FROM exam_sessions es
       LEFT JOIN simulations s ON s.id = es.simulation_id
       LEFT JOIN categories cat ON cat.id = es.category_id
       WHERE es.user_id = ?
       ORDER BY es.started_at DESC
       LIMIT 100`
    )
      .bind(id)
      .all<{
        id: number;
        simulation_id: number | null;
        status: string;
        score: number;
        correct_answers_count: number;
        total_questions: number;
        started_at: string;
        finished_at: string | null;
        simulation_title: string | null;
        passing_score: number | null;
        category_name: string | null;
      }>(),
    c.env.DB.prepare(
      "SELECT id, title FROM simulations WHERE access_type = 'paid' ORDER BY display_order ASC, id DESC"
    ).all<{ id: number; title: string }>(),
  ]);

  const now = new Date();
  const exams = examsRes.results || [];
  const tryouts = exams.filter((e) => e.simulation_id !== null && e.status === 'completed');

  return c.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatar_url: user.avatar_url,
      signup_method: user.google_id ? (user.has_password ? 'Google + Email' : 'Google') : 'Email',
      registered_at: formatDateId(sqliteUtcToIso(user.created_at)),
      last_login_at: user.last_login_at ? formatDateId(sqliteUtcToIso(user.last_login_at)) : null,
    },
    summary: {
      exams_completed: exams.filter((e) => e.status === 'completed').length,
      tryouts_completed: tryouts.length,
      best_tryout_score: tryouts.length ? Math.max(...tryouts.map((e) => Number(e.score))) : null,
      average_tryout_score: tryouts.length
        ? Math.round(tryouts.reduce((s, e) => s + Number(e.score), 0) / tryouts.length)
        : null,
    },
    packages: (packagesRes.results || []).map((p) => ({
      simulation_id: p.simulation_id,
      title: p.title,
      source: p.source,
      is_active: isAccessActive(p.expires_at, true, now),
      expires_at: p.expires_at ? formatDateId(p.expires_at) : null,
      days_left: daysRemaining(p.expires_at, now),
      granted_at: formatDateId(sqliteUtcToIso(p.created_at)),
    })),
    exams: exams.map((e) => ({
      id: e.id,
      type: e.simulation_id !== null ? 'tryout' : 'latihan',
      title: e.simulation_id !== null ? e.simulation_title || 'Ujian Simulasi' : e.category_name || 'Latihan',
      status: e.status,
      score: Number(e.score),
      correct: e.correct_answers_count,
      total: e.total_questions,
      is_passed: e.simulation_id !== null && e.passing_score !== null ? Number(e.score) >= e.passing_score : null,
      started_at: formatDateId(e.started_at),
      finished_at: e.finished_at ? formatDateId(e.finished_at) : null,
    })),
    paid_packages: paidRes.results || [],
  });
});

// Reset password peserta (untuk pembeli yang lupa password). Password sementara hanya ditampilkan sekali.
adminUsersRoutes.post('/admin/users/:id/reset-password', async (c) => {
  const id = Number(c.req.param('id'));
  if (!Number.isInteger(id) || id <= 0) return c.json({ error: 'Peserta tidak ditemukan.' }, 404);

  const user = await c.env.DB.prepare('SELECT id, name, email, role FROM users WHERE id = ?')
    .bind(id)
    .first<{ id: number; name: string; email: string; role: string }>();
  if (!user) return c.json({ error: 'Peserta tidak ditemukan.' }, 404);
  if (user.role !== 'user') {
    return c.json({ error: 'Password akun admin tidak bisa direset dari sini.' }, 422);
  }

  const temporaryPassword = generateTemporaryPassword();
  const hash = await hashPassword(temporaryPassword);
  // Ganti password & keluarkan semua sesi lama (mis. perangkat yang hilang) secara atomik
  await c.env.DB.batch([
    c.env.DB.prepare(`UPDATE users SET password_hash = ?, updated_at = datetime('now') WHERE id = ?`).bind(hash, id),
    c.env.DB.prepare('DELETE FROM sessions WHERE user_id = ?').bind(id),
  ]);

  c.header('Cache-Control', 'no-store');
  return c.json({
    success: true,
    name: user.name,
    email: user.email,
    temporary_password: temporaryPassword,
  });
});

// Keamanan akun: perangkat aktif, log aktivitas, tanda pemakaian bersama, status beku.
adminUsersRoutes.get('/admin/users/:id/security', async (c) => {
  const id = Number(c.req.param('id'));
  if (!Number.isInteger(id) || id <= 0) return c.json({ error: 'Peserta tidak ditemukan.' }, 404);

  const user = await c.env.DB.prepare('SELECT id, role, suspended_at, suspended_reason FROM users WHERE id = ?')
    .bind(id)
    .first<{ id: number; role: string; suspended_at: string | null; suspended_reason: string | null }>();
  if (!user) return c.json({ error: 'Peserta tidak ditemukan.' }, 404);

  const nowIso = new Date().toISOString();
  const [devicesRes, eventsRes, switchRow] = await Promise.all([
    c.env.DB.prepare(
      `SELECT device_label, ip, city, created_at FROM sessions
       WHERE user_id = ? AND revoked_reason IS NULL AND expires_at > ?
       ORDER BY rowid DESC`
    )
      .bind(id, nowIso)
      .all<{ device_label: string | null; ip: string | null; city: string | null; created_at: string }>(),
    c.env.DB.prepare(
      `SELECT event, device_label, ip, city, country, detail, created_at FROM account_events
       WHERE user_id = ? ORDER BY id DESC LIMIT 100`
    )
      .bind(id)
      .all<{
        event: string;
        device_label: string | null;
        ip: string | null;
        city: string | null;
        country: string | null;
        detail: string | null;
        created_at: string;
      }>(),
    c.env.DB.prepare(
      'SELECT COALESCE(MAX(device_switch_count), 0) AS max_switch, COALESCE(SUM(device_switch_count), 0) AS total_switch FROM exam_sessions WHERE user_id = ?'
    )
      .bind(id)
      .first<{ max_switch: number; total_switch: number }>(),
  ]);

  const events = (eventsRes.results || []).map((e) => ({ ...e, created_at: sqliteUtcToIso(e.created_at) || e.created_at }));
  const maxSwitch = Number(switchRow?.max_switch ?? 0);

  c.header('Cache-Control', 'no-store');
  return c.json({
    suspended_at: user.suspended_at,
    suspended_at_label: user.suspended_at ? formatDateId(user.suspended_at) : null,
    suspended_reason: user.suspended_reason,
    max_devices: MAX_ACTIVE_DEVICES,
    devices: (devicesRes.results || []).map((d) => ({
      device_label: d.device_label || 'Perangkat tidak dikenal',
      ip: d.ip,
      city: d.city,
      logged_in_at: formatDateId(sqliteUtcToIso(d.created_at) || d.created_at),
    })),
    exam_switches: { max_per_exam: maxSwitch, total: Number(switchRow?.total_switch ?? 0) },
    signals: accountRiskSignals(events, maxSwitch),
    events: events.map((e) => ({ ...e, created_at_label: formatDateId(e.created_at) })),
  });
});

// Bekukan akun: peserta tidak bisa login/memakai aplikasi sampai dipulihkan.
adminUsersRoutes.post('/admin/users/:id/suspend', async (c) => {
  const id = Number(c.req.param('id'));
  const body = await c.req.json<{ reason?: string }>().catch(() => ({ reason: '' }));
  const reason = (body.reason || '').trim().slice(0, 300);
  if (!reason) return c.json({ error: 'Tuliskan alasan pembekuan (akan dicatat).' }, 422);

  const user = await c.env.DB.prepare('SELECT id, role, suspended_at FROM users WHERE id = ?')
    .bind(id)
    .first<{ id: number; role: string; suspended_at: string | null }>();
  if (!user) return c.json({ error: 'Peserta tidak ditemukan.' }, 404);
  if (user.role !== 'user') return c.json({ error: 'Akun admin tidak bisa dibekukan.' }, 422);
  if (user.suspended_at) return c.json({ error: 'Akun ini sudah dibekukan.' }, 422);

  await c.env.DB.prepare(
    `UPDATE users SET suspended_at = ?, suspended_reason = ?, updated_at = datetime('now') WHERE id = ?`
  )
    .bind(new Date().toISOString(), reason, id)
    .run();
  await logAccountEvent(c, id, 'suspended', `Oleh admin: ${reason}`);
  return c.json({ success: true });
});

// Pulihkan akun yang dibekukan. Semua sesi lama dihapus, peserta login ulang.
adminUsersRoutes.post('/admin/users/:id/unsuspend', async (c) => {
  const id = Number(c.req.param('id'));
  const user = await c.env.DB.prepare('SELECT id, suspended_at FROM users WHERE id = ?')
    .bind(id)
    .first<{ id: number; suspended_at: string | null }>();
  if (!user) return c.json({ error: 'Peserta tidak ditemukan.' }, 404);
  if (!user.suspended_at) return c.json({ error: 'Akun ini tidak sedang dibekukan.' }, 422);

  await c.env.DB.batch([
    c.env.DB.prepare(
      `UPDATE users SET suspended_at = NULL, suspended_reason = NULL, updated_at = datetime('now') WHERE id = ?`
    ).bind(id),
    c.env.DB.prepare('DELETE FROM sessions WHERE user_id = ?').bind(id),
  ]);
  await logAccountEvent(c, id, 'unsuspended', 'Dipulihkan oleh admin');
  return c.json({ success: true });
});

// Keluarkan peserta dari semua perangkat (tanpa membekukan akun).
adminUsersRoutes.post('/admin/users/:id/logout-all', async (c) => {
  const id = Number(c.req.param('id'));
  const user = await c.env.DB.prepare('SELECT id, role FROM users WHERE id = ?')
    .bind(id)
    .first<{ id: number; role: string }>();
  if (!user || user.role !== 'user') return c.json({ error: 'Peserta tidak ditemukan.' }, 404);
  const res = await c.env.DB.prepare('DELETE FROM sessions WHERE user_id = ?').bind(id).run();
  return c.json({ success: true, removed: Number(res.meta?.changes ?? 0) });
});

export default adminUsersRoutes;
