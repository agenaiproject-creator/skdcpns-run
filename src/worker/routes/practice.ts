import { Hono, type MiddlewareHandler } from 'hono';
import type { AppHonoEnv } from '../env';
import { requireAuth } from '../middleware/auth';
import { calculateCbtPoints } from '../../shared/scoring';
import { stripOptionPoints } from '../../shared/skd';
import { orderOptionsForSession } from '../../shared/optionOrder';
import type { QuestionOption } from '../../shared/types';
import { formatDateId, formatDurationMinutes, safeJsonParse, shuffleArray } from '../lib/json';
import { sanitizeSelectedAnswers } from '../lib/security';

const practiceRoutes = new Hono<AppHonoEnv>();
practiceRoutes.use('*', requireAuth);

// Modul latihan ditutup untuk peserta: soalnya berasal dari bank yang sama dengan paket try out berbayar
// (termasuk kunci & pembahasan). Hanya admin yang boleh memakai, mis. untuk mencoba soal.
// Dipasang per path (bukan '*') agar tidak ikut berlaku pada router lain yang dipasang sesudahnya.
const practiceAdminOnly: MiddlewareHandler<AppHonoEnv> = async (c, next) => {
  if (c.get('user')?.role !== 'admin') {
    return c.json({ error: 'Modul latihan tidak tersedia. Silakan ikuti paket Try Out.' }, 403);
  }
  await next();
};
practiceRoutes.use('/practice', practiceAdminOnly);
practiceRoutes.use('/practice/*', practiceAdminOnly);

export async function finalizeExamSession(db: D1Database, sessionId: number): Promise<void> {
  const answersRes = await db
    .prepare(
      `SELECT ea.id, ea.selected_answers, q.options, q.correct_answers, q.points
       FROM exam_answers ea
       JOIN questions q ON q.id = ea.question_id
       WHERE ea.exam_session_id = ?`
    )
    .bind(sessionId)
    .all<{
      id: number;
      selected_answers: string | null;
      options: string;
      correct_answers: string;
      points: number;
    }>();

  let totalScore = 0;
  let correctCount = 0;
  const stmts: D1PreparedStatement[] = [];

  for (const row of answersRes.results || []) {
    const selected = safeJsonParse<string[]>(row.selected_answers, []);
    const correct = safeJsonParse<string[]>(row.correct_answers, []);
    const options = safeJsonParse<QuestionOption[]>(row.options, []);
    const { isCorrect, pointsEarned } = calculateCbtPoints(selected, correct, row.points, options);
    totalScore += pointsEarned;
    if (isCorrect) {
      correctCount++;
    }
    stmts.push(
      db
        .prepare('UPDATE exam_answers SET is_correct = ?, points_earned = ?, updated_at = datetime(\'now\') WHERE id = ?')
        .bind(isCorrect ? 1 : 0, pointsEarned, row.id)
    );
  }

  stmts.push(
    db
      .prepare(
        `UPDATE exam_sessions
         SET status = 'completed', finished_at = ?, correct_answers_count = ?, score = ?, updated_at = datetime('now')
         WHERE id = ?`
      )
      .bind(new Date().toISOString(), correctCount, totalScore, sessionId)
  );

  // Batch eksekusi dalam 1 transaksi D1 (maks 100-500 statement per chunk agar aman)
  const chunkSize = 80;
  for (let i = 0; i < stmts.length; i += chunkSize) {
    await db.batch(stmts.slice(i, i + chunkSize));
  }
}

// Daftar kategori latihan, sesi aktif, & riwayat selesai
practiceRoutes.get('/practice', async (c) => {
  const user = c.get('user');

  const categoriesRes = await c.env.DB.prepare(
    `SELECT c.id, c.name, c.description, c.duration_minutes, COUNT(q.id) AS questions_count
     FROM categories c
     LEFT JOIN questions q ON q.category_id = c.id
     GROUP BY c.id
     ORDER BY c.id ASC`
  ).all<{
    id: number;
    name: string;
    description: string | null;
    duration_minutes: number;
    questions_count: number;
  }>();

  let activeSession = await c.env.DB.prepare(
    `SELECT es.*, c.name AS category_name
     FROM exam_sessions es
     JOIN categories c ON c.id = es.category_id
     WHERE es.user_id = ? AND es.simulation_id IS NULL AND es.status = 'in_progress'
     ORDER BY es.id DESC LIMIT 1`
  )
    .bind(user.id)
    .first<{
      id: number;
      category_id: number;
      category_name: string;
      started_at: string;
      duration_minutes: number;
      total_questions: number;
    }>();

  if (activeSession) {
    const expiresAt = new Date(activeSession.started_at).getTime() + activeSession.duration_minutes * 60_000;
    if (Date.now() >= expiresAt) {
      await finalizeExamSession(c.env.DB, activeSession.id);
      activeSession = null;
    }
  }

  const completedRes = await c.env.DB.prepare(
    `SELECT es.id, es.started_at, es.finished_at, es.total_questions, es.correct_answers_count, es.score, c.name AS category_name
     FROM exam_sessions es
     JOIN categories c ON c.id = es.category_id
     WHERE es.user_id = ? AND es.simulation_id IS NULL AND es.status = 'completed'
     ORDER BY es.finished_at DESC LIMIT 10`
  )
    .bind(user.id)
    .all<{
      id: number;
      started_at: string;
      finished_at: string | null;
      total_questions: number;
      correct_answers_count: number;
      score: number;
      category_name: string;
    }>();

  return c.json({
    categories: categoriesRes.results || [],
    activeSession: activeSession
      ? {
          id: activeSession.id,
          duration_minutes: activeSession.duration_minutes,
          category: { id: activeSession.category_id, name: activeSession.category_name },
        }
      : null,
    completedSessions: (completedRes.results || []).map((s) => ({
      id: s.id,
      category: { name: s.category_name },
      total_questions: s.total_questions,
      correct_answers_count: s.correct_answers_count,
      score: Number(s.score),
      finished_at: formatDateId(s.finished_at),
    })),
  });
});

// Mulai sesi latihan baru
practiceRoutes.post('/practice/start/:categoryId', async (c) => {
  const user = c.get('user');
  const categoryId = Number(c.req.param('categoryId'));

  const category = await c.env.DB.prepare('SELECT * FROM categories WHERE id = ?')
    .bind(categoryId)
    .first<{ id: number; name: string; duration_minutes: number }>();

  if (!category) {
    return c.json({ error: 'Kategori tidak ditemukan.' }, 404);
  }

  // Cek sesi aktif
  const active = await c.env.DB.prepare(
    `SELECT es.id, es.category_id, es.started_at, es.duration_minutes, cat.name AS category_name
     FROM exam_sessions es
     LEFT JOIN categories cat ON cat.id = es.category_id
     WHERE es.user_id = ? AND es.simulation_id IS NULL AND es.status = 'in_progress'
     ORDER BY es.id DESC LIMIT 1`
  )
    .bind(user.id)
    .first<{ id: number; category_id: number; started_at: string; duration_minutes: number; category_name: string | null }>();

  if (active) {
    const expiresAt = new Date(active.started_at).getTime() + active.duration_minutes * 60_000;
    if (Date.now() < expiresAt) {
      // Kategori sama: lanjutkan. Kategori lain: wajib selesaikan latihan yang berjalan dulu.
      if (active.category_id === category.id) {
        return c.json({ session_id: active.id, resumed: true });
      }
      return c.json(
        {
          error: `Selesaikan dulu latihan ${active.category_name || 'yang sedang berjalan'} sebelum memulai latihan lain.`,
          active_session_id: active.id,
          active_category_name: active.category_name,
        },
        409
      );
    }
    await finalizeExamSession(c.env.DB, active.id);
  }

  const questionsRes = await c.env.DB.prepare('SELECT id FROM questions WHERE category_id = ?')
    .bind(categoryId)
    .all<{ id: number }>();

  const questionIds = shuffleArray((questionsRes.results || []).map((q) => q.id));
  if (questionIds.length === 0) {
    return c.json({ error: 'Kategori ini belum memiliki bank soal.' }, 422);
  }

  const startedAt = new Date().toISOString();
  const durationMinutes = category.duration_minutes || 60;

  const session = await c.env.DB.prepare(
    `INSERT INTO exam_sessions (user_id, category_id, simulation_id, started_at, duration_minutes, total_questions, correct_answers_count, score, status)
     VALUES (?, ?, NULL, ?, ?, ?, 0, 0, 'in_progress') RETURNING id`
  )
    .bind(user.id, category.id, startedAt, durationMinutes, questionIds.length)
    .first<{ id: number }>();

  if (!session) {
    return c.json({ error: 'Gagal membuat sesi latihan.' }, 500);
  }

  // Bulk insert semua lembar jawaban menggunakan D1 batch (sangat cepat untuk 100+ soal)
  const insertStmts = questionIds.map((qId, idx) =>
    c.env.DB.prepare(
      `INSERT INTO exam_answers (exam_session_id, question_id, question_order, selected_answers, is_doubtful, is_correct, points_earned)
       VALUES (?, ?, ?, NULL, 0, 0, 0)`
    ).bind(session.id, qId, idx + 1)
  );

  for (let i = 0; i < insertStmts.length; i += 80) {
    await c.env.DB.batch(insertStmts.slice(i, i + 80));
  }

  return c.json({ session_id: session.id }, 201);
});

// Tampilkan ruang pengerjaan soal CBT (TANPA kunci jawaban & pembahasan!)
practiceRoutes.get('/practice/:sessionId', async (c) => {
  const user = c.get('user');
  const sessionId = Number(c.req.param('sessionId'));

  const session = await c.env.DB.prepare(
    `SELECT es.*, c.name AS category_name
     FROM exam_sessions es
     LEFT JOIN categories c ON c.id = es.category_id
     WHERE es.id = ?`
  )
    .bind(sessionId)
    .first<{
      id: number;
      user_id: number;
      category_name: string | null;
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
      category_name: session.category_name || 'Latihan CBT',
      total_questions: session.total_questions,
      duration_minutes: session.duration_minutes,
      remaining_seconds: remainingSeconds,
      started_at: session.started_at,
    },
    answers: (answersRes.results || []).map((a) => ({
      id: a.id,
      question_order: a.question_order,
      is_doubtful: Boolean(a.is_doubtful),
      selected_answers: safeJsonParse<string[]>(a.selected_answers, []),
      question: {
        id: a.q_id,
        question_text: a.question_text,
        image_url: a.image_url,
        question_type: a.question_type,
        options: orderOptionsForSession(stripOptionPoints(safeJsonParse<QuestionOption[]>(a.options, [])), session.id, a.q_id),
        points: a.points,
      },
    })),
  });
});

// Autosave jawaban atau status ragu-ragu
practiceRoutes.post('/practice/:sessionId/answer', async (c) => {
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
    return c.json({ error: 'Waktu ujian telah habis. Jawaban tidak dapat diubah lagi.', expired: true }, 403);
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
    return c.json({ error: 'Lembar jawaban tidak ditemukan.' }, 404);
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

// Selesaikan sesi latihan
practiceRoutes.post('/practice/:sessionId/finish', async (c) => {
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

// Review hasil & pembahasan latihan
practiceRoutes.get('/practice/:sessionId/review', async (c) => {
  const user = c.get('user');
  const sessionId = Number(c.req.param('sessionId'));

  const session = await c.env.DB.prepare(
    `SELECT es.*, c.name AS category_name
     FROM exam_sessions es
     LEFT JOIN categories c ON c.id = es.category_id
     WHERE es.id = ?`
  )
    .bind(sessionId)
    .first<{
      id: number;
      user_id: number;
      category_name: string | null;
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
            q.id AS q_id, q.question_text, q.image_url, q.question_type, q.options, q.correct_answers, q.points, q.explanation
     FROM exam_answers ea
     JOIN questions q ON q.id = ea.question_id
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
    }>();

  return c.json({
    session: {
      id: session.id,
      category_name: session.category_name || 'Latihan CBT',
      total_questions: session.total_questions,
      correct_answers_count: session.correct_answers_count,
      score: Number(session.score),
      started_at: formatDateId(session.started_at),
      finished_at: formatDateId(session.finished_at),
      duration_taken: formatDurationMinutes(session.started_at, session.finished_at),
    },
    answers: (answersRes.results || []).map((a) => ({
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
        // Urutan opsi sama seperti yang dilihat peserta saat latihan
        options: orderOptionsForSession(safeJsonParse<QuestionOption[]>(a.options, []), session.id, a.q_id),
        correct_answers: safeJsonParse<string[]>(a.correct_answers, []),
        points: a.points,
        explanation: a.explanation,
      },
    })),
  });
});

export default practiceRoutes;
