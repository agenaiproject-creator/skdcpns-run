import { Hono } from 'hono';
import type { AppHonoEnv } from '../env';
import { requireAuth } from '../middleware/auth';
import { finalizeExamSession } from './practice';
import { stripOptionPoints } from '../../shared/skd';
import { buildRanking, buildSessionAnalysis } from '../../shared/analysis';
import type { QuestionOption } from '../../shared/types';
import { formatDateId, formatDurationMinutes, safeJsonParse, shuffleArray } from '../lib/json';
import { checkRateLimit, constantTimeEqual, resetRateLimit, sanitizeSelectedAnswers } from '../lib/security';
import { daysRemaining, resolveAccessStatus, type AccessType } from '../../shared/access';
import { getUserPackage, getUserPackages } from '../lib/access';

const simulationRoutes = new Hono<AppHonoEnv>();
simulationRoutes.use('*', requireAuth);

function isSimulationOpen(sim: {
  is_active: number;
  start_time: string | null;
  end_time: string | null;
}): boolean {
  if (!sim.is_active) return false;
  const now = Date.now();
  if (sim.start_time && now < new Date(sim.start_time).getTime()) return false;
  if (sim.end_time && now > new Date(sim.end_time).getTime()) return false;
  return true;
}

// Katalog ujian simulasi peserta + riwayat
simulationRoutes.get('/simulations', async (c) => {
  const user = c.get('user');

  const simsRes = await c.env.DB.prepare(
    `SELECT s.*, COUNT(sq.id) AS questions_count
     FROM simulations s
     LEFT JOIN simulation_questions sq ON sq.simulation_id = s.id
     WHERE s.is_active = 1
     GROUP BY s.id
     ORDER BY s.display_order ASC, s.id DESC`
  ).all<{
    id: number;
    title: string;
    description: string | null;
    badge: string | null;
    price_label: string | null;
    duration_minutes: number;
    token: string | null;
    passing_score: number;
    start_time: string | null;
    end_time: string | null;
    is_active: number;
    questions_count: number;
    access_type: AccessType;
    purchase_url: string | null;
  }>();

  const owned = await getUserPackages(c.env.DB, user.id);
  const now = new Date();

  const simulations = [];
  for (const sim of simsRes.results || []) {
    const ownedRow = { exists: owned.has(sim.id), expiresAt: owned.get(sim.id) ?? null };
    const accessStatus = resolveAccessStatus(sim.access_type, ownedRow, now);
    let active = await c.env.DB.prepare(
      `SELECT id, started_at, duration_minutes
       FROM exam_sessions
       WHERE user_id = ? AND simulation_id = ? AND status = 'in_progress'
       ORDER BY id DESC LIMIT 1`
    )
      .bind(user.id, sim.id)
      .first<{ id: number; started_at: string; duration_minutes: number }>();

    if (active) {
      const expiresAt = new Date(active.started_at).getTime() + active.duration_minutes * 60_000;
      if (Date.now() >= expiresAt) {
        await finalizeExamSession(c.env.DB, active.id);
        active = null;
      }
    }

    const completed = await c.env.DB.prepare(
      `SELECT id, score, finished_at
       FROM exam_sessions
       WHERE user_id = ? AND simulation_id = ? AND status = 'completed'
       ORDER BY finished_at DESC LIMIT 1`
    )
      .bind(user.id, sim.id)
      .first<{ id: number; score: number; finished_at: string | null }>();

    simulations.push({
      id: sim.id,
      title: sim.title,
      description: sim.description,
      badge: sim.badge,
      price_label: sim.price_label || 'Gratis',
      duration_minutes: sim.duration_minutes,
      has_token: Boolean(sim.token),
      passing_score: sim.passing_score,
      start_time: sim.start_time ? formatDateId(sim.start_time) : null,
      end_time: sim.end_time ? formatDateId(sim.end_time) : null,
      is_open: isSimulationOpen(sim),
      questions_count: sim.questions_count,
      access_type: sim.access_type,
      access_status: accessStatus,
      access_expires_at: ownedRow.exists && ownedRow.expiresAt ? formatDateId(ownedRow.expiresAt) : null,
      access_days_left: ownedRow.exists ? daysRemaining(ownedRow.expiresAt, now) : null,
      purchase_url: sim.purchase_url,
      active_session_id: active?.id ?? null,
      completed_session: completed
        ? {
            id: completed.id,
            score: Number(completed.score),
            is_passed: Number(completed.score) >= sim.passing_score,
            finished_at: formatDateId(completed.finished_at),
          }
        : null,
    });
  }

  const historyRes = await c.env.DB.prepare(
    `SELECT es.id, es.finished_at, es.total_questions, es.correct_answers_count, es.score,
            s.title AS simulation_title, s.passing_score
     FROM exam_sessions es
     LEFT JOIN simulations s ON s.id = es.simulation_id
     WHERE es.user_id = ? AND es.simulation_id IS NOT NULL AND es.status = 'completed'
     ORDER BY es.finished_at DESC LIMIT 10`
  )
    .bind(user.id)
    .all<{
      id: number;
      finished_at: string | null;
      total_questions: number;
      correct_answers_count: number;
      score: number;
      simulation_title: string | null;
      passing_score: number | null;
    }>();

  return c.json({
    simulations,
    myHistory: (historyRes.results || []).map((h) => ({
      id: h.id,
      simulation_title: h.simulation_title || 'Ujian Simulasi',
      finished_at: formatDateId(h.finished_at),
      total_questions: h.total_questions,
      correct_answers_count: h.correct_answers_count,
      score: Number(h.score),
      passing_score: h.passing_score ?? 0,
      is_passed: Number(h.score) >= (h.passing_score ?? 0),
    })),
  });
});

// Mulai ujian simulasi (dengan validasi token & jadwal)
simulationRoutes.post('/simulations/start/:simulationId', async (c) => {
  const user = c.get('user');
  const simulationId = Number(c.req.param('simulationId'));
  const body = await c.req.json<{ token?: string }>().catch(() => ({ token: '' }));

  const sim = await c.env.DB.prepare('SELECT * FROM simulations WHERE id = ?')
    .bind(simulationId)
    .first<{
      id: number;
      title: string;
      duration_minutes: number;
      token: string | null;
      is_active: number;
      randomize_questions: number;
      start_time: string | null;
      end_time: string | null;
      access_type: AccessType;
    }>();

  if (!sim || !isSimulationOpen(sim)) {
    return c.json({ error: 'Ujian simulasi ini sedang tidak aktif atau di luar jadwal pelaksanaan.' }, 422);
  }

  // Ujian yang sedang berjalan selalu boleh dilanjutkan, walau akses paket habis di tengah ujian.
  const active = await c.env.DB.prepare(
    `SELECT id, started_at, duration_minutes
     FROM exam_sessions
     WHERE user_id = ? AND simulation_id = ? AND status = 'in_progress'
     ORDER BY id DESC LIMIT 1`
  )
    .bind(user.id, sim.id)
    .first<{ id: number; started_at: string; duration_minutes: number }>();

  if (active) {
    const expiresAt = new Date(active.started_at).getTime() + active.duration_minutes * 60_000;
    if (Date.now() < expiresAt) {
      return c.json({ session_id: active.id });
    }
    await finalizeExamSession(c.env.DB, active.id);
  }

  // Paket berbayar: wajib punya akses aktif (admin selalu boleh untuk uji coba).
  if (sim.access_type === 'paid' && user.role !== 'admin') {
    const status = resolveAccessStatus('paid', await getUserPackage(c.env.DB, user.id, sim.id), new Date());
    if (status !== 'active') {
      return c.json(
        {
          error:
            status === 'expired'
              ? 'Masa aktif paket ini sudah habis. Masukkan kode aktivasi baru untuk memperpanjang.'
              : 'Paket ini berbayar. Masukkan kode aktivasi untuk membuka paket.',
          access_status: status,
        },
        403
      );
    }
  }

  if (sim.token) {
    const tokenRlKey = `sim_token:${user.id}:${sim.id}`;
    const rl = await checkRateLimit(c.env.DB, tokenRlKey, 10, 600);
    if (!rl.allowed) {
      c.header('Retry-After', String(rl.retryAfterSeconds));
      return c.json({ error: 'Terlalu banyak percobaan token ujian. Coba lagi beberapa menit lagi.' }, 429);
    }

    const submitted = (body.token || '').trim().toUpperCase();
    if (!submitted) {
      return c.json({ error: 'Token ujian wajib diisi untuk memulai simulasi ini.' }, 422);
    }
    if (!constantTimeEqual(submitted, sim.token.toUpperCase())) {
      return c.json({ error: 'Token ujian tidak valid. Pastikan token yang Anda masukkan benar.' }, 422);
    }
    await resetRateLimit(c.env.DB, tokenRlKey);
  }

  const sqRes = await c.env.DB.prepare(
    'SELECT question_id FROM simulation_questions WHERE simulation_id = ? ORDER BY sort_order ASC'
  )
    .bind(sim.id)
    .all<{ question_id: number }>();

  let qIds = (sqRes.results || []).map((r) => r.question_id);
  if (qIds.length === 0) {
    return c.json({ error: 'Ujian simulasi ini belum memiliki soal.' }, 422);
  }
  if (sim.randomize_questions) {
    qIds = shuffleArray(qIds);
  }

  const session = await c.env.DB.prepare(
    `INSERT INTO exam_sessions (user_id, category_id, simulation_id, started_at, duration_minutes, total_questions, correct_answers_count, score, status)
     VALUES (?, NULL, ?, ?, ?, ?, 0, 0, 'in_progress') RETURNING id`
  )
    .bind(user.id, sim.id, new Date().toISOString(), sim.duration_minutes, qIds.length)
    .first<{ id: number }>();

  if (!session) {
    return c.json({ error: 'Gagal memulai simulasi.' }, 500);
  }

  const stmts = qIds.map((qId, idx) =>
    c.env.DB.prepare(
      `INSERT INTO exam_answers (exam_session_id, question_id, question_order, selected_answers, is_doubtful, is_correct, points_earned)
       VALUES (?, ?, ?, NULL, 0, 0, 0)`
    ).bind(session.id, qId, idx + 1)
  );
  for (let i = 0; i < stmts.length; i += 80) {
    await c.env.DB.batch(stmts.slice(i, i + 80));
  }

  return c.json({ session_id: session.id }, 201);
});

// Ruang ujian simulasi (TANPA kunci jawaban!)
simulationRoutes.get('/simulations/:sessionId', async (c) => {
  const user = c.get('user');
  const sessionId = Number(c.req.param('sessionId'));

  const session = await c.env.DB.prepare(
    `SELECT es.*, s.title AS simulation_title
     FROM exam_sessions es
     LEFT JOIN simulations s ON s.id = es.simulation_id
     WHERE es.id = ?`
  )
    .bind(sessionId)
    .first<{
      id: number;
      user_id: number;
      simulation_title: string | null;
      started_at: string;
      duration_minutes: number;
      total_questions: number;
      status: string;
    }>();

  if (!session || session.user_id !== user.id) {
    return c.json({ error: 'Akses tidak diizinkan.' }, 403);
  }

  if (session.status === 'completed') {
    return c.json({ redirect_review: true, session_id: session.id });
  }

  const expiresAt = new Date(session.started_at).getTime() + session.duration_minutes * 60_000;
  const remainingSeconds = Math.max(0, Math.floor((expiresAt - Date.now()) / 1000));

  if (remainingSeconds <= 0) {
    await finalizeExamSession(c.env.DB, session.id);
    return c.json({ redirect_review: true, session_id: session.id, expired: true });
  }

  const answersRes = await c.env.DB.prepare(
    `SELECT ea.id, ea.question_order, ea.is_doubtful, ea.selected_answers,
            q.id AS q_id, q.question_text, q.image_url, q.question_type, q.options, q.points
     FROM exam_answers ea
     JOIN questions q ON q.id = ea.question_id
     WHERE ea.exam_session_id = ?
     ORDER BY ea.question_order ASC`
  )
    .bind(session.id)
    .all<{
      id: number;
      question_order: number;
      is_doubtful: number;
      selected_answers: string | null;
      q_id: number;
      question_text: string;
      image_url: string | null;
      question_type: 'single' | 'multiple';
      options: string;
      points: number;
    }>();

  return c.json({
    session: {
      id: session.id,
      simulation_title: session.simulation_title || 'Ujian Simulasi',
      duration_minutes: session.duration_minutes,
      remaining_seconds: remainingSeconds,
      total_questions: session.total_questions,
    },
    answers: (answersRes.results || []).map((a) => ({
      id: a.id,
      question_order: a.question_order,
      selected_answers: safeJsonParse<string[]>(a.selected_answers, []),
      is_doubtful: Boolean(a.is_doubtful),
      question: {
        id: a.q_id,
        question_text: a.question_text,
        image_url: a.image_url,
        question_type: a.question_type,
        options: stripOptionPoints(safeJsonParse<QuestionOption[]>(a.options, [])),
        points: a.points,
      },
    })),
  });
});

// Autosave jawaban simulasi
simulationRoutes.post('/simulations/:sessionId/answer', async (c) => {
  const user = c.get('user');
  const sessionId = Number(c.req.param('sessionId'));
  const body = await c.req.json<{ answer_id?: number; selected_answers?: unknown; is_doubtful?: boolean }>();

  const session = await c.env.DB.prepare(
    'SELECT id, user_id, status, started_at, duration_minutes FROM exam_sessions WHERE id = ?'
  )
    .bind(sessionId)
    .first<{ id: number; user_id: number; status: string; started_at: string; duration_minutes: number }>();

  if (!session || session.user_id !== user.id || session.status !== 'in_progress') {
    return c.json({ error: 'Sesi tidak valid.' }, 403);
  }

  const expiresAt = new Date(session.started_at).getTime() + session.duration_minutes * 60_000;
  if (Date.now() >= expiresAt) {
    await finalizeExamSession(c.env.DB, session.id);
    return c.json({ error: 'Waktu simulasi telah habis. Jawaban tidak dapat diubah lagi.', expired: true }, 403);
  }

  let sanitizedSelected: string[] | undefined;
  if (body.selected_answers !== undefined) {
    const parsed = sanitizeSelectedAnswers(body.selected_answers);
    if (parsed === null) {
      return c.json({ error: 'Format jawaban tidak valid.' }, 422);
    }
    sanitizedSelected = parsed;
  }

  const answer = await c.env.DB.prepare(
    'SELECT id, selected_answers, is_doubtful FROM exam_answers WHERE id = ? AND exam_session_id = ?'
  )
    .bind(body.answer_id, session.id)
    .first<{ id: number; selected_answers: string | null; is_doubtful: number }>();

  if (!answer) {
    return c.json({ error: 'Jawaban tidak ditemukan.' }, 404);
  }

  const nextSelected =
    sanitizedSelected !== undefined
      ? JSON.stringify(sanitizedSelected)
      : answer.selected_answers;
  const nextDoubtful = body.is_doubtful !== undefined ? (body.is_doubtful ? 1 : 0) : answer.is_doubtful;

  await c.env.DB.prepare(
    `UPDATE exam_answers SET selected_answers = ?, is_doubtful = ?, updated_at = datetime('now') WHERE id = ?`
  )
    .bind(nextSelected, nextDoubtful, answer.id)
    .run();

  return c.json({
    success: true,
    answer_id: answer.id,
    is_doubtful: Boolean(nextDoubtful),
    selected_answers: safeJsonParse<string[]>(nextSelected, []),
  });
});

// Selesaikan ujian simulasi
simulationRoutes.post('/simulations/:sessionId/finish', async (c) => {
  const user = c.get('user');
  const sessionId = Number(c.req.param('sessionId'));

  const session = await c.env.DB.prepare('SELECT id, user_id, status FROM exam_sessions WHERE id = ?')
    .bind(sessionId)
    .first<{ id: number; user_id: number; status: string }>();

  if (!session || session.user_id !== user.id) {
    return c.json({ error: 'Akses tidak diizinkan.' }, 403);
  }

  if (session.status !== 'completed') {
    await finalizeExamSession(c.env.DB, session.id);
  }

  return c.json({ success: true, session_id: session.id });
});

// Review hasil simulasi + passing grade + pembahasan
simulationRoutes.get('/simulations/:sessionId/review', async (c) => {
  const user = c.get('user');
  const sessionId = Number(c.req.param('sessionId'));

  const session = await c.env.DB.prepare(
    `SELECT es.*, s.title AS simulation_title, s.passing_score
     FROM exam_sessions es
     LEFT JOIN simulations s ON s.id = es.simulation_id
     WHERE es.id = ?`
  )
    .bind(sessionId)
    .first<{
      id: number;
      user_id: number;
      simulation_id: number | null;
      simulation_title: string | null;
      passing_score: number | null;
      total_questions: number;
      correct_answers_count: number;
      score: number;
      started_at: string;
      finished_at: string | null;
      status: string;
    }>();

  if (!session || session.user_id !== user.id) {
    return c.json({ error: 'Akses tidak diizinkan.' }, 403);
  }

  if (session.status !== 'completed') {
    return c.json({ redirect_show: true, session_id: session.id });
  }

  const answersRes = await c.env.DB.prepare(
    `SELECT ea.id, ea.question_order, ea.selected_answers, ea.is_correct, ea.points_earned,
            q.id AS q_id, q.question_text, q.image_url, q.question_type, q.options, q.correct_answers, q.points, q.explanation,
            q.category_id, cat.name AS category_name
     FROM exam_answers ea
     JOIN questions q ON q.id = ea.question_id
     LEFT JOIN categories cat ON cat.id = q.category_id
     WHERE ea.exam_session_id = ?
     ORDER BY ea.question_order ASC`
  )
    .bind(session.id)
    .all<{
      id: number;
      question_order: number;
      selected_answers: string | null;
      is_correct: number;
      points_earned: number;
      q_id: number;
      question_text: string;
      image_url: string | null;
      question_type: 'single' | 'multiple';
      options: string;
      correct_answers: string;
      points: number;
      explanation: string | null;
      category_id: number | null;
      category_name: string | null;
    }>();

  const passingScore = session.passing_score ?? 0;
  const answerRows = answersRes.results || [];
  const myScore = Number(session.score);

  const analysis = buildSessionAnalysis(
    answerRows.map((a) => ({
      categoryId: a.category_id,
      categoryName: a.category_name,
      isCorrect: Boolean(a.is_correct),
      pointsEarned: a.points_earned,
      questionPoints: a.points,
      options: safeJsonParse<QuestionOption[]>(a.options, []),
      answered: safeJsonParse<string[]>(a.selected_answers, []).length > 0,
    }))
  );

  // Peringkat: dibanding skor terbaik tiap peserta lain (bukan admin) di paket simulasi yang sama
  let ranking = null;
  if (session.simulation_id) {
    const others = await c.env.DB.prepare(
      `SELECT COUNT(*) AS total,
              COALESCE(SUM(CASE WHEN best > ? THEN 1 ELSE 0 END), 0) AS above,
              COALESCE(SUM(CASE WHEN best < ? THEN 1 ELSE 0 END), 0) AS below
       FROM (
         SELECT es.user_id, MAX(es.score) AS best
         FROM exam_sessions es
         JOIN users u ON u.id = es.user_id AND u.role != 'admin'
         WHERE es.simulation_id = ? AND es.status = 'completed' AND es.user_id != ?
         GROUP BY es.user_id
       )`
    )
      .bind(myScore, myScore, session.simulation_id, user.id)
      .first<{ total: number; above: number; below: number }>();
    ranking = buildRanking({
      total: Number(others?.total ?? 0),
      above: Number(others?.above ?? 0),
      below: Number(others?.below ?? 0),
    });
  }

  // Grafik perkembangan: maks 10 ujian simulasi terakhir peserta ini sampai sesi ini (urut lama -> baru)
  const historyRes = await c.env.DB.prepare(
    `SELECT es.id, es.score, es.finished_at, s.title
     FROM exam_sessions es
     LEFT JOIN simulations s ON s.id = es.simulation_id
     WHERE es.user_id = ? AND es.simulation_id IS NOT NULL AND es.status = 'completed'
       AND (es.finished_at < ? OR es.id = ?)
     ORDER BY es.finished_at DESC, es.id DESC
     LIMIT 10`
  )
    .bind(user.id, session.finished_at, session.id)
    .all<{ id: number; score: number; finished_at: string; title: string | null }>();
  const history = (historyRes.results || []).reverse().map((h) => ({
    session_id: h.id,
    title: h.title || 'Ujian Simulasi',
    score: Number(h.score),
    finished_at: formatDateId(h.finished_at),
    is_current: h.id === session.id,
  }));

  return c.json({
    session: {
      id: session.id,
      simulation_title: session.simulation_title || 'Ujian Simulasi',
      total_questions: session.total_questions,
      correct_answers_count: session.correct_answers_count,
      score: Number(session.score),
      passing_score: passingScore,
      is_passed: Number(session.score) >= passingScore,
      started_at: formatDateId(session.started_at),
      finished_at: formatDateId(session.finished_at),
      duration_taken: formatDurationMinutes(session.started_at, session.finished_at),
    },
    analysis,
    ranking,
    history,
    answers: answerRows.map((a) => ({
      id: a.id,
      question_order: a.question_order,
      selected_answers: safeJsonParse<string[]>(a.selected_answers, []),
      is_correct: Boolean(a.is_correct),
      points_earned: a.points_earned,
      question: {
        id: a.q_id,
        question_text: a.question_text,
        image_url: a.image_url,
        question_type: a.question_type,
        options: safeJsonParse(a.options, []),
        correct_answers: safeJsonParse<string[]>(a.correct_answers, []),
        points: a.points,
        explanation: a.explanation,
      },
    })),
  });
});

export default simulationRoutes;
