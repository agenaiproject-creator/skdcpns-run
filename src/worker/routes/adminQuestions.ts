import { Hono } from 'hono';
import type { AppHonoEnv } from '../env';
import { requireAdmin } from '../middleware/auth';
import { safeJsonParse } from '../lib/json';

const adminQuestionsRoutes = new Hono<AppHonoEnv>();
adminQuestionsRoutes.use('*', requireAdmin);

adminQuestionsRoutes.get('/admin/questions', async (c) => {
  const [qRes, catRes] = await Promise.all([
    c.env.DB.prepare(
      `SELECT q.*, c.name AS category_name
       FROM questions q
       LEFT JOIN categories c ON c.id = q.category_id
       ORDER BY q.id DESC`
    ).all<{
      id: number;
      category_id: number;
      category_name: string | null;
      question_text: string;
      image_url: string | null;
      question_type: 'single' | 'multiple';
      options: string;
      correct_answers: string;
      points: number;
      explanation: string | null;
      created_at: string;
    }>(),
    c.env.DB.prepare('SELECT id, name, description, duration_minutes FROM categories ORDER BY id ASC').all(),
  ]);

  return c.json({
    questions: (qRes.results || []).map((q) => ({
      id: q.id,
      category_id: q.category_id,
      category_name: q.category_name || 'Umum',
      question_text: q.question_text,
      image_url: q.image_url,
      question_type: q.question_type,
      options: safeJsonParse(q.options, []),
      correct_answers: safeJsonParse<string[]>(q.correct_answers, []),
      points: q.points,
      explanation: q.explanation,
      created_at: q.created_at,
    })),
    categories: catRes.results || [],
  });
});

adminQuestionsRoutes.get('/admin/questions/:id', async (c) => {
  const id = Number(c.req.param('id'));
  const [q, catRes] = await Promise.all([
    c.env.DB.prepare('SELECT * FROM questions WHERE id = ?').bind(id).first<{
      id: number;
      category_id: number;
      question_text: string;
      image_url: string | null;
      question_type: 'single' | 'multiple';
      options: string;
      correct_answers: string;
      points: number;
      explanation: string | null;
    }>(),
    c.env.DB.prepare('SELECT id, name FROM categories ORDER BY id ASC').all(),
  ]);

  if (!q) return c.json({ error: 'Soal tidak ditemukan.' }, 404);

  return c.json({
    question: {
      ...q,
      options: safeJsonParse(q.options, []),
      correct_answers: safeJsonParse<string[]>(q.correct_answers, []),
    },
    categories: catRes.results || [],
  });
});

adminQuestionsRoutes.post('/admin/questions', async (c) => {
  const body = await c.req.json<{
    category_id?: number;
    question_text?: string;
    image_url?: string | null;
    question_type?: 'single' | 'multiple';
    options?: unknown[];
    correct_answers?: string[];
    points?: number;
    explanation?: string | null;
  }>();

  if (!body.category_id || !body.question_text?.trim() || !Array.isArray(body.options) || body.options.length < 2) {
    return c.json({ error: 'Kategori, teks soal, dan minimal 2 opsi jawaban wajib diisi.' }, 422);
  }
  if (!Array.isArray(body.correct_answers) || body.correct_answers.length < 1) {
    return c.json({ error: 'Pilih minimal 1 kunci jawaban yang benar.' }, 422);
  }

  const inserted = await c.env.DB.prepare(
    `INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?) RETURNING id`
  )
    .bind(
      Number(body.category_id),
      body.question_text.trim(),
      body.image_url || null,
      body.question_type || 'single',
      JSON.stringify(body.options),
      JSON.stringify(body.correct_answers),
      Number(body.points) || 10,
      body.explanation || null
    )
    .first<{ id: number }>();

  return c.json({ success: true, id: inserted?.id }, 201);
});

adminQuestionsRoutes.put('/admin/questions/:id', async (c) => {
  const id = Number(c.req.param('id'));
  const body = await c.req.json<{
    category_id?: number;
    question_text?: string;
    image_url?: string | null;
    question_type?: 'single' | 'multiple';
    options?: unknown[];
    correct_answers?: string[];
    points?: number;
    explanation?: string | null;
  }>();

  if (!body.category_id || !body.question_text?.trim() || !Array.isArray(body.options) || body.options.length < 2) {
    return c.json({ error: 'Data soal tidak lengkap.' }, 422);
  }

  await c.env.DB.prepare(
    `UPDATE questions
     SET category_id = ?, question_text = ?, image_url = ?, question_type = ?, options = ?, correct_answers = ?, points = ?, explanation = ?, updated_at = datetime('now')
     WHERE id = ?`
  )
    .bind(
      Number(body.category_id),
      body.question_text.trim(),
      body.image_url || null,
      body.question_type || 'single',
      JSON.stringify(body.options),
      JSON.stringify(body.correct_answers || []),
      Number(body.points) || 10,
      body.explanation || null,
      id
    )
    .run();

  return c.json({ success: true });
});

adminQuestionsRoutes.delete('/admin/questions/:id', async (c) => {
  const id = Number(c.req.param('id'));
  await c.env.DB.prepare('DELETE FROM questions WHERE id = ?').bind(id).run();
  return c.json({ success: true });
});

export default adminQuestionsRoutes;
