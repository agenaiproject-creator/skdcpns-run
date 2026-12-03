import { Hono } from 'hono';
import type { AppHonoEnv } from '../env';
import { requireAdmin } from '../middleware/auth';
import { safeJsonParse } from '../lib/json';
import { isSafeImageUrl } from '../lib/security';

const adminLiveQuizQuestionsRoutes = new Hono<AppHonoEnv>();
adminLiveQuizQuestionsRoutes.use('*', requireAdmin);

adminLiveQuizQuestionsRoutes.get('/admin/live-quiz-questions', async (c) => {
  const res = await c.env.DB.prepare('SELECT * FROM live_quiz_questions ORDER BY id DESC').all<{
    id: number;
    topic: string;
    question_text: string;
    image_url: string | null;
    question_type: 'single' | 'multiple' | 'true_false';
    options: string;
    correct_answers: string;
    time_limit: number;
    explanation: string | null;
    created_at: string;
  }>();

  const questions = (res.results || []).map((q) => ({
    ...q,
    options: safeJsonParse<{ key: string; text: string }[]>(q.options, []),
    correct_answers: safeJsonParse<string[]>(q.correct_answers, []),
  }));

  const topicMap = new Map<string, number>();
  for (const q of questions) {
    const t = q.topic || 'Umum';
    topicMap.set(t, (topicMap.get(t) || 0) + 1);
  }
  const topics = Array.from(topicMap.entries()).map(([name, count]) => ({ name, count }));

  return c.json({ questions, topics });
});

adminLiveQuizQuestionsRoutes.get('/admin/live-quiz-questions/:id', async (c) => {
  const id = Number(c.req.param('id'));
  const [q, topicsRes] = await Promise.all([
    c.env.DB.prepare('SELECT * FROM live_quiz_questions WHERE id = ?').bind(id).first<{
      id: number;
      topic: string;
      question_text: string;
      image_url: string | null;
      question_type: 'single' | 'multiple' | 'true_false';
      options: string;
      correct_answers: string;
      time_limit: number;
      explanation: string | null;
    }>(),
    c.env.DB.prepare('SELECT DISTINCT topic FROM live_quiz_questions ORDER BY topic ASC').all<{ topic: string }>(),
  ]);

  if (!q) return c.json({ error: 'Soal Kahoot tidak ditemukan.' }, 404);

  return c.json({
    question: {
      ...q,
      options: safeJsonParse(q.options, []),
      correct_answers: safeJsonParse<string[]>(q.correct_answers, []),
    },
    existingTopics: (topicsRes.results || []).map((r) => r.topic).filter(Boolean),
  });
});

adminLiveQuizQuestionsRoutes.post('/admin/live-quiz-questions', async (c) => {
  const user = c.get('user');
  const body = await c.req.json<{
    topic?: string;
    question_text?: string;
    image_url?: string | null;
    question_type?: 'single' | 'multiple' | 'true_false';
    options?: { key: string; text: string }[];
    correct_answers?: string[];
    time_limit?: number;
    explanation?: string | null;
  }>();

  if (!body.topic?.trim() || !body.question_text?.trim() || !Array.isArray(body.options) || body.options.length < 2) {
    return c.json({ error: 'Topik, pertanyaan, dan minimal 2 opsi jawaban wajib diisi.' }, 422);
  }
  if (!Array.isArray(body.correct_answers) || body.correct_answers.length < 1) {
    return c.json({ error: 'Pilih minimal 1 kunci jawaban benar.' }, 422);
  }
  if (!isSafeImageUrl(body.image_url)) {
    return c.json({ error: 'URL gambar tidak valid. Gunakan https://, path /..., atau data:image/.' }, 422);
  }

  const inserted = await c.env.DB.prepare(
    `INSERT INTO live_quiz_questions (topic, question_text, image_url, question_type, options, correct_answers, time_limit, explanation, created_by)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING *`
  )
    .bind(
      body.topic.trim(),
      body.question_text.trim(),
      body.image_url || null,
      body.question_type || 'single',
      JSON.stringify(body.options),
      JSON.stringify(body.correct_answers),
      Number(body.time_limit) || 20,
      body.explanation || null,
      user.id
    )
    .first<{
      id: number;
      topic: string;
      question_text: string;
      question_type: 'single' | 'multiple' | 'true_false';
      time_limit: number;
      options: string;
    }>();

  return c.json(
    {
      success: true,
      question: inserted
        ? {
            id: inserted.id,
            topic: inserted.topic,
            question_text: inserted.question_text,
            question_type: inserted.question_type,
            time_limit: inserted.time_limit,
            options_count: safeJsonParse(inserted.options, []).length,
          }
        : null,
    },
    201
  );
});

adminLiveQuizQuestionsRoutes.put('/admin/live-quiz-questions/:id', async (c) => {
  const id = Number(c.req.param('id'));
  const body = await c.req.json<{
    topic?: string;
    question_text?: string;
    image_url?: string | null;
    question_type?: 'single' | 'multiple' | 'true_false';
    options?: { key: string; text: string }[];
    correct_answers?: string[];
    time_limit?: number;
    explanation?: string | null;
  }>();

  if (!body.topic?.trim() || !body.question_text?.trim() || !Array.isArray(body.options) || body.options.length < 2) {
    return c.json({ error: 'Data soal Kahoot tidak lengkap.' }, 422);
  }
  if (!isSafeImageUrl(body.image_url)) {
    return c.json({ error: 'URL gambar tidak valid. Gunakan https://, path /..., atau data:image/.' }, 422);
  }

  await c.env.DB.prepare(
    `UPDATE live_quiz_questions
     SET topic = ?, question_text = ?, image_url = ?, question_type = ?, options = ?, correct_answers = ?, time_limit = ?, explanation = ?, updated_at = datetime('now')
     WHERE id = ?`
  )
    .bind(
      body.topic.trim(),
      body.question_text.trim(),
      body.image_url || null,
      body.question_type || 'single',
      JSON.stringify(body.options),
      JSON.stringify(body.correct_answers || []),
      Number(body.time_limit) || 20,
      body.explanation || null,
      id
    )
    .run();

  return c.json({ success: true });
});

adminLiveQuizQuestionsRoutes.delete('/admin/live-quiz-questions/:id', async (c) => {
  const id = Number(c.req.param('id'));
  await c.env.DB.prepare('DELETE FROM live_quiz_questions WHERE id = ?').bind(id).run();
  return c.json({ success: true });
});

export default adminLiveQuizQuestionsRoutes;
