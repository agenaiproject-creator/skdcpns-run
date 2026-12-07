import { Hono } from 'hono';
import type { AppHonoEnv } from '../env';
import { requireAdmin } from '../middleware/auth';
import { safeJsonParse } from '../lib/json';
import { isSafeImageUrl } from '../lib/security';
import { detectSkdSubtest } from '../../shared/skd';
import type { QuestionOption } from '../../shared/types';
import { IMPORT_MAX_ROWS, questionFingerprint, type ImportQuestionPayload } from '../../shared/questionImport';

function validateAndNormalizeSkdQuestion(
  categoryName: string,
  body: {
    question_text?: string;
    image_url?: string | null;
    question_type?: 'single' | 'multiple';
    options?: unknown[];
    correct_answers?: string[];
  }
):
  | {
      ok: true;
      questionType: 'single' | 'multiple';
      options: QuestionOption[];
      correctAnswers: string[];
      points: number;
    }
  | { ok: false; error: string } {
  if (!body.question_text?.trim() || !Array.isArray(body.options)) {
    return { ok: false, error: 'Teks soal dan opsi jawaban wajib diisi.' };
  }
  if (!isSafeImageUrl(body.image_url)) {
    return { ok: false, error: 'URL gambar tidak valid. Gunakan https://, path /..., atau data:image/.' };
  }

  const subtest = detectSkdSubtest(categoryName);

  // TKP: 5 opsi dengan skala bobot unik 1–5 poin per opsi (kosong = 0, maks 5 poin)
  if (subtest === 'TKP') {
    const normalized: { text: string; points: number }[] = [];
    for (const rawOpt of body.options) {
      if (typeof rawOpt !== 'object' || rawOpt === null) {
        return { ok: false, error: 'Soal TKP wajib menyertakan bobot poin 1–5 untuk setiap opsi.' };
      }
      const obj = rawOpt as { text?: unknown; value?: unknown; points?: unknown };
      const text = String(obj.text ?? obj.value ?? '').trim();
      const pts = Number(obj.points);
      if (!text) continue;
      if (!Number.isInteger(pts) || pts < 1 || pts > 5) {
        return { ok: false, error: 'Setiap opsi TKP wajib memiliki bobot bilangan bulat 1 hingga 5 poin.' };
      }
      normalized.push({ text, points: pts });
    }

    if (normalized.length !== 5) {
      return { ok: false, error: 'Soal TKP wajib memiliki tepat 5 opsi jawaban (A–E) dengan skala 1–5 poin.' };
    }

    const usedPoints = new Set(normalized.map((o) => o.points));
    if (usedPoints.size !== 5 || ![1, 2, 3, 4, 5].every((p) => usedPoints.has(p))) {
      return {
        ok: false,
        error: 'Skala TKP harus menggunakan bobot 1, 2, 3, 4, dan 5 poin masing-masing tepat satu kali (tanpa duplikat).',
      };
    }

    const bestOpt = normalized.find((o) => o.points === 5)!;
    return {
      ok: true,
      questionType: 'single',
      options: normalized,
      correctAnswers: [bestOpt.text],
      points: 5,
    };
  }

  // TWK & TIU: Benar = 5 poin, Salah / Kosong = 0 poin
  const cleanedOpts = body.options
    .map((o) => (typeof o === 'object' && o !== null ? String((o as { text?: unknown; value?: unknown }).text ?? (o as { value?: unknown }).value ?? '') : String(o)))
    .map((s) => s.trim())
    .filter(Boolean);

  if (cleanedOpts.length < 2) {
    return { ok: false, error: `Soal ${subtest} wajib memiliki minimal 2 opsi jawaban.` };
  }

  const questionType: 'single' | 'multiple' = body.question_type === 'multiple' ? 'multiple' : 'single';
  const validCorrect = Array.isArray(body.correct_answers)
    ? Array.from(new Set(body.correct_answers.map((a) => String(a).trim()).filter((a) => cleanedOpts.includes(a))))
    : [];

  if (validCorrect.length < 1) {
    return { ok: false, error: 'Pilih minimal 1 kunci jawaban yang benar.' };
  }
  if (questionType === 'single' && validCorrect.length > 1) {
    return { ok: false, error: 'Tipe Single Choice hanya boleh memiliki 1 kunci jawaban benar.' };
  }

  return {
    ok: true,
    questionType,
    options: cleanedOpts,
    correctAnswers: validCorrect,
    points: 5,
  };
}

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

  if (!body.category_id) {
    return c.json({ error: 'Kategori wajib dipilih.' }, 422);
  }

  const category = await c.env.DB.prepare('SELECT id, name FROM categories WHERE id = ?')
    .bind(Number(body.category_id))
    .first<{ id: number; name: string }>();

  if (!category) {
    return c.json({ error: 'Kategori tidak ditemukan.' }, 404);
  }

  const validated = validateAndNormalizeSkdQuestion(category.name, body);
  if (!validated.ok) {
    return c.json({ error: validated.error }, 422);
  }

  const inserted = await c.env.DB.prepare(
    `INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?) RETURNING id`
  )
    .bind(
      category.id,
      body.question_text!.trim(),
      body.image_url || null,
      validated.questionType,
      JSON.stringify(validated.options),
      JSON.stringify(validated.correctAnswers),
      validated.points,
      body.explanation || null
    )
    .first<{ id: number }>();

  return c.json({ success: true, id: inserted?.id }, 201);
});

// Impor soal massal (dari Excel/CSV yang sudah dibaca di browser).
// dry_run = hanya periksa. Jika ada baris tidak valid, tidak ada yang disimpan; soal duplikat dilewati.
adminQuestionsRoutes.post('/admin/questions/import', async (c) => {
  const body = await c.req
    .json<{ questions?: unknown; dry_run?: boolean }>()
    .catch(() => ({}) as { questions?: unknown; dry_run?: boolean });
  const items = Array.isArray(body.questions) ? (body.questions as Partial<ImportQuestionPayload>[]) : null;
  if (!items || items.length === 0) return c.json({ error: 'Tidak ada soal untuk diimpor.' }, 422);
  if (items.length > IMPORT_MAX_ROWS) {
    return c.json({ error: `Maksimal ${IMPORT_MAX_ROWS} soal sekali impor.` }, 422);
  }

  const db = c.env.DB;
  const [catRes, existingRes] = await Promise.all([
    db.prepare('SELECT id, name FROM categories').all<{ id: number; name: string }>(),
    db.prepare('SELECT category_id, question_text FROM questions').all<{ category_id: number; question_text: string }>(),
  ]);
  const categories = new Map((catRes.results || []).map((cat) => [cat.id, cat.name]));
  const seen = new Set((existingRes.results || []).map((q) => `${q.category_id}|${questionFingerprint(q.question_text)}`));

  type RowResult = { row: number; status: 'ok' | 'duplicate' | 'error'; error?: string };
  const results: RowResult[] = [];
  const toInsert: D1PreparedStatement[] = [];

  items.forEach((item, idx) => {
    const row = Number.isInteger(item?.row) ? Number(item.row) : idx + 2;
    const fail = (error: string) => results.push({ row, status: 'error', error });
    const categoryName = categories.get(Number(item?.category_id));
    if (!categoryName) return fail('Kategori tidak ditemukan.');
    const text = typeof item.question_text === 'string' ? item.question_text.trim() : '';
    if (text.length > 10_000 || (typeof item.explanation === 'string' && item.explanation.length > 20_000)) {
      return fail('Teks soal/pembahasan terlalu panjang.');
    }
    const validated = validateAndNormalizeSkdQuestion(categoryName, {
      question_text: text,
      image_url: item.image_url ?? null,
      question_type: item.question_type,
      options: item.options as unknown[],
      correct_answers: item.correct_answers,
    });
    if (!validated.ok) return fail(validated.error);
    // Kunci & bobot dicocokkan lewat teks opsi, jadi teks opsi wajib unik
    const optionTexts = validated.options.map((o) =>
      (typeof o === 'string' ? o : String((o as { text?: string }).text ?? '')).trim().toLowerCase()
    );
    if (new Set(optionTexts).size !== optionTexts.length) return fail('Ada opsi yang isinya sama persis.');

    const fp =`${item.category_id}|${questionFingerprint(text)}`;
    if (seen.has(fp)) {
      results.push({ row, status: 'duplicate' });
      return;
    }
    seen.add(fp);
    results.push({ row, status: 'ok' });
    toInsert.push(
      db
        .prepare(
          `INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .bind(
          Number(item.category_id),
          text,
          item.image_url || null,
          validated.questionType,
          JSON.stringify(validated.options),
          JSON.stringify(validated.correctAnswers),
          validated.points,
          typeof item.explanation === 'string' && item.explanation.trim() ? item.explanation.trim() : null
        )
    );
  });

  const summary = {
    ok: results.filter((r) => r.status === 'ok').length,
    duplicates: results.filter((r) => r.status === 'duplicate').length,
    errors: results.filter((r) => r.status === 'error').length,
  };
  if (body.dry_run || summary.errors > 0) {
    return c.json({ dry_run: Boolean(body.dry_run), inserted: 0, summary, results }, body.dry_run ? 200 : 422);
  }

  // Satu batch = satu transaksi di D1: semua tersimpan atau tidak sama sekali
  if (toInsert.length) await db.batch(toInsert);
  return c.json({ dry_run: false, inserted: toInsert.length, summary, results }, 201);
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

  if (!body.category_id) {
    return c.json({ error: 'Kategori wajib dipilih.' }, 422);
  }

  const category = await c.env.DB.prepare('SELECT id, name FROM categories WHERE id = ?')
    .bind(Number(body.category_id))
    .first<{ id: number; name: string }>();

  if (!category) {
    return c.json({ error: 'Kategori tidak ditemukan.' }, 404);
  }

  const validated = validateAndNormalizeSkdQuestion(category.name, body);
  if (!validated.ok) {
    return c.json({ error: validated.error }, 422);
  }

  await c.env.DB.prepare(
    `UPDATE questions
     SET category_id = ?, question_text = ?, image_url = ?, question_type = ?, options = ?, correct_answers = ?, points = ?, explanation = ?, updated_at = datetime('now')
     WHERE id = ?`
  )
    .bind(
      category.id,
      body.question_text!.trim(),
      body.image_url || null,
      validated.questionType,
      JSON.stringify(validated.options),
      JSON.stringify(validated.correctAnswers),
      validated.points,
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
