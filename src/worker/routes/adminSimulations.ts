import { Hono } from 'hono';
import type { AppHonoEnv } from '../env';
import { requireAdmin } from '../middleware/auth';
import { formatDateId, formatDurationMinutes } from '../lib/json';
import { normalizeDurationRule, type AccessType, type DurationMode } from '../../shared/access';
import { normalizeMaxAttempts } from '../../shared/event';
import {
  effectiveQuestionsCount,
  isStandardPreset,
  normalizeDrawMode,
  parseQuestionBlueprint,
  resolvePresetBlueprint,
  totalBlueprintQuestions,
  type PackagePresetValue,
  type QuestionDrawMode,
} from '../../shared/packagePresets';
import { drawQuestionIdsFromBlueprint, loadCategoryStock } from '../lib/questionDraw';

interface AccessSettingsInput {
  access_type?: string;
  access_duration_mode?: string;
  access_duration_days?: number | string | null;
  access_until?: string | null;
  purchase_url?: string | null;
  max_attempts?: number | string | null;
  review_after_end?: boolean;
  end_time?: string | null;
}

type AccessValues = [AccessType, DurationMode, number | null, string | null, string | null, number | null, number];

/** Validasi pengaturan akses paket dari form admin. */
function parseAccessSettings(body: AccessSettingsInput): { values: AccessValues } | { error: string } {
  const accessType: AccessType = body.access_type === 'paid' ? 'paid' : 'free';
  const parsed = normalizeDurationRule({
    mode: body.access_duration_mode,
    days: body.access_duration_days,
    until: body.access_until,
  });
  if ('error' in parsed) return { error: parsed.error };
  const url = (body.purchase_url || '').trim();
  if (url && !/^https?:\/\/\S+$/i.test(url)) {
    return { error: 'Link pembelian harus diawali http:// atau https://' };
  }
  const attempts = normalizeMaxAttempts(body.max_attempts);
  if ('error' in attempts) return { error: attempts.error };
  const reviewAfterEnd = body.review_after_end === true ? 1 : 0;
  if (reviewAfterEnd && !body.end_time) {
    return { error: 'Isi "Jadwal Selesai" bila pembahasan ditahan sampai event selesai.' };
  }
  return {
    values: [
      accessType,
      parsed.rule.mode,
      parsed.rule.days ?? null,
      parsed.rule.until ?? null,
      url ? url.slice(0, 300) : null,
      attempts.value,
      reviewAfterEnd,
    ],
  };
}

const adminSimulationsRoutes = new Hono<AppHonoEnv>();
adminSimulationsRoutes.use('*', requireAdmin);

adminSimulationsRoutes.get('/admin/simulations', async (c) => {
  const simsRes = await c.env.DB.prepare(
    `SELECT s.*, u.name AS creator_name,
            (SELECT COUNT(*) FROM simulation_questions sq WHERE sq.simulation_id = s.id) AS questions_count,
            (SELECT COUNT(*) FROM exam_sessions es WHERE es.simulation_id = s.id) AS participants_count,
            (SELECT COUNT(*) FROM user_packages up WHERE up.simulation_id = s.id) AS members_count,
            (SELECT COUNT(*) FROM activation_codes ac
               WHERE ac.simulation_id = s.id AND ac.used_by IS NULL AND ac.is_active = 1) AS codes_unused
     FROM simulations s
     LEFT JOIN users u ON u.id = s.created_by
     ORDER BY s.display_order ASC, s.id DESC`
  ).all<{
    id: number;
    title: string;
    description: string | null;
    badge: string | null;
    price_label: string | null;
    show_on_landing: number;
    display_order: number;
    duration_minutes: number;
    token: string | null;
    passing_score: number;
    start_time: string | null;
    end_time: string | null;
    is_active: number;
    randomize_questions: number;
    package_preset: string | null;
    draw_mode: string | null;
    question_blueprint: string | null;
    questions_count: number;
    participants_count: number;
    creator_name: string | null;
    created_at: string;
    access_type: AccessType;
    members_count: number;
    codes_unused: number;
  }>();

  return c.json({
    simulations: (simsRes.results || []).map((s) => ({
      id: s.id,
      title: s.title,
      description: s.description,
      badge: s.badge,
      price_label: s.price_label || 'Gratis',
      show_on_landing: Boolean(s.show_on_landing),
      display_order: s.display_order ?? 0,
      duration_minutes: s.duration_minutes,
      token: null,
      has_token: false,
      passing_score: s.passing_score,
      start_time: s.start_time ? formatDateId(s.start_time) : null,
      end_time: s.end_time ? formatDateId(s.end_time) : null,
      is_active: Boolean(s.is_active),
      is_open: Boolean(s.is_active),
      randomize_questions: Boolean(s.randomize_questions),
      package_preset: (s.package_preset as PackagePresetValue | null) ?? null,
      draw_mode: normalizeDrawMode(s.draw_mode),
      questions_count: effectiveQuestionsCount(s.questions_count, s.draw_mode, s.question_blueprint),
      participants_count: s.participants_count,
      access_type: s.access_type,
      members_count: s.members_count,
      codes_unused: s.codes_unused,
      creator_name: s.creator_name || 'Admin',
      created_at: formatDateId(s.created_at),
    })),
  });
});

// Metadata untuk form Create/Edit simulasi
adminSimulationsRoutes.get('/admin/simulations-meta', async (c) => {
  const [catRes, qRes] = await Promise.all([
    c.env.DB.prepare(
      `SELECT c.id, c.name, COUNT(q.id) AS questions_count
       FROM categories c
       LEFT JOIN questions q ON q.category_id = c.id
       GROUP BY c.id ORDER BY c.id ASC`
    ).all(),
    c.env.DB.prepare(
      `SELECT q.id, q.category_id, c.name AS category_name, substr(q.question_text, 1, 120) AS question_text, q.question_type, q.points
       FROM questions q
       LEFT JOIN categories c ON c.id = q.category_id
       ORDER BY q.category_id ASC, q.id ASC`
    ).all(),
  ]);

  return c.json({
    categories: catRes.results || [],
    questions: qRes.results || [],
  });
});

adminSimulationsRoutes.post('/admin/simulations', async (c) => {
  const user = c.get('user');
  const body = await c.req.json<AccessSettingsInput & {
    title?: string;
    description?: string;
    badge?: string | null;
    price_label?: string | null;
    show_on_landing?: boolean;
    display_order?: number;
    duration_minutes?: number;
    token?: string;
    passing_score?: number;
    start_time?: string | null;
    end_time?: string | null;
    is_active?: boolean;
    randomize_questions?: boolean;
    package_preset?: string | null;
    draw_mode?: QuestionDrawMode;
    selection_mode?: 'preset' | 'composition' | 'manual';
    composition?: Record<string, number>;
    question_ids?: number[];
  }>();

  if (!body.title?.trim()) {
    return c.json({ error: 'Judul paket try out wajib diisi.' }, 422);
  }

  let packagePreset: PackagePresetValue | null = null;
  let drawMode: QuestionDrawMode = normalizeDrawMode(body.draw_mode);
  let blueprint: Record<number, number> = {};
  let selectedIds: number[] = [];

  if (body.selection_mode === 'preset' || isStandardPreset(body.package_preset)) {
    if (!isStandardPreset(body.package_preset)) {
      return c.json({ error: 'Pilih salah satu jenis paket (Full SKD, TWK, TIU, atau TKP).' }, 422);
    }
    packagePreset = body.package_preset;
    const stock = await loadCategoryStock(c.env.DB);
    blueprint = resolvePresetBlueprint(body.package_preset, stock);
    if (totalBlueprintQuestions(blueprint) === 0) {
      return c.json({ error: 'Bank soal untuk preset yang dipilih masih kosong.' }, 422);
    }
    if (drawMode === 'fixed') {
      selectedIds = await drawQuestionIdsFromBlueprint(c.env.DB, blueprint);
    }
  } else if (body.selection_mode === 'composition' && body.composition) {
    packagePreset = 'custom';
    blueprint = parseQuestionBlueprint(body.composition);
    if (totalBlueprintQuestions(blueprint) === 0) {
      return c.json({ error: 'Pilih minimal satu soal pada komposisi kategori.' }, 422);
    }
    if (drawMode === 'fixed') {
      selectedIds = await drawQuestionIdsFromBlueprint(c.env.DB, blueprint);
    }
  } else if (Array.isArray(body.question_ids)) {
    packagePreset = 'custom';
    drawMode = 'fixed';
    selectedIds = Array.from(new Set(body.question_ids.map(Number).filter(Boolean)));
  }

  const effectiveCount =
    drawMode === 'per_participant' ? totalBlueprintQuestions(blueprint) : selectedIds.length;
  if (effectiveCount === 0) {
    return c.json({ error: 'Pilih minimal satu soal untuk paket try out.' }, 422);
  }

  const access = parseAccessSettings(body);
  if ('error' in access) return c.json({ error: access.error }, 422);

  const badge = body.badge?.trim() ? body.badge.trim().slice(0, 30) : null;
  const priceLabel = body.price_label?.trim() ? body.price_label.trim().slice(0, 40) : 'Gratis';
  const showOnLanding = body.show_on_landing === false ? 0 : 1;
  const displayOrder = Number.isFinite(Number(body.display_order)) ? Number(body.display_order) : 0;
  const blueprintJson = totalBlueprintQuestions(blueprint) > 0 ? JSON.stringify(blueprint) : null;

  const inserted = await c.env.DB.prepare(
    `INSERT INTO simulations (title, description, badge, price_label, show_on_landing, display_order, duration_minutes, token, passing_score, start_time, end_time, is_active, randomize_questions, created_by,
       access_type, access_duration_mode, access_duration_days, access_until, purchase_url,
       max_attempts, review_after_end, package_preset, draw_mode, question_blueprint)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING id`
  )
    .bind(
      body.title.trim().slice(0, 160),
      body.description?.trim() || null,
      badge,
      priceLabel,
      showOnLanding,
      displayOrder,
      Number(body.duration_minutes) || 90,
      null,
      Number(body.passing_score) || 0,
      body.start_time || null,
      body.end_time || null,
      body.is_active === false ? 0 : 1,
      body.randomize_questions === false ? 0 : 1,
      user.id,
      ...access.values,
      packagePreset,
      drawMode,
      blueprintJson
    )
    .first<{ id: number }>();

  if (!inserted) return c.json({ error: 'Gagal membuat simulasi.' }, 500);

  if (drawMode === 'fixed' && selectedIds.length > 0) {
    const stmts = selectedIds.map((qId, idx) =>
      c.env.DB.prepare(
        'INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (?, ?, ?)'
      ).bind(inserted.id, qId, idx + 1)
    );
    for (let i = 0; i < stmts.length; i += 80) {
      await c.env.DB.batch(stmts.slice(i, i + 80));
    }
  }

  return c.json({ success: true, id: inserted.id, questions_count: effectiveCount }, 201);
});

// Detail & Leaderboard simulasi
adminSimulationsRoutes.get('/admin/simulations/:id', async (c) => {
  const id = Number(c.req.param('id'));
  const sim = await c.env.DB.prepare(
    `SELECT s.*, u.name AS creator_name,
            (SELECT COUNT(*) FROM simulation_questions sq WHERE sq.simulation_id = s.id) AS questions_count
     FROM simulations s
     LEFT JOIN users u ON u.id = s.created_by
     WHERE s.id = ?`
  )
    .bind(id)
    .first<{
      id: number;
      title: string;
      description: string | null;
      badge: string | null;
      price_label: string | null;
      show_on_landing: number;
      display_order: number;
      duration_minutes: number;
      token: string | null;
      passing_score: number;
      start_time: string | null;
      end_time: string | null;
      is_active: number;
      randomize_questions: number;
      package_preset: string | null;
      draw_mode: string | null;
      question_blueprint: string | null;
      questions_count: number;
      creator_name: string | null;
    }>();

  if (!sim) return c.json({ error: 'Simulasi tidak ditemukan.' }, 404);

  const [sessionsRes, sqRes] = await Promise.all([
    c.env.DB.prepare(
      `SELECT es.*, u.name AS user_name, u.email AS user_email
       FROM exam_sessions es
       JOIN users u ON u.id = es.user_id
       WHERE es.simulation_id = ? AND es.status = 'completed'
       ORDER BY es.score DESC, es.started_at ASC`
    )
      .bind(id)
      .all<{
        id: number;
        user_id: number;
        user_name: string;
        user_email: string;
        score: number;
        correct_answers_count: number;
        total_questions: number;
        started_at: string;
        finished_at: string | null;
      }>(),
    c.env.DB.prepare('SELECT question_id FROM simulation_questions WHERE simulation_id = ? ORDER BY sort_order ASC')
      .bind(id)
      .all<{ question_id: number }>(),
  ]);

  return c.json({
    simulation: {
      ...sim,
      badge: sim.badge,
      price_label: sim.price_label || 'Gratis',
      show_on_landing: Boolean(sim.show_on_landing),
      display_order: sim.display_order ?? 0,
      start_time_raw: sim.start_time,
      end_time_raw: sim.end_time,
      is_active: Boolean(sim.is_active),
      randomize_questions: Boolean(sim.randomize_questions),
      package_preset: (sim.package_preset as PackagePresetValue | null) ?? null,
      draw_mode: normalizeDrawMode(sim.draw_mode),
      question_blueprint: parseQuestionBlueprint(sim.question_blueprint),
      questions_count: effectiveQuestionsCount(sim.questions_count, sim.draw_mode, sim.question_blueprint),
      creator_name: sim.creator_name || 'Admin',
      selected_question_ids: (sqRes.results || []).map((r) => r.question_id),
    },
    sessions: (sessionsRes.results || []).map((sess, idx) => ({
      rank: idx + 1,
      user_id: sess.user_id,
      user_name: sess.user_name,
      user_email: sess.user_email,
      score: Number(sess.score),
      is_passed: Number(sess.score) >= sim.passing_score,
      correct_answers_count: sess.correct_answers_count,
      total_questions: sess.total_questions,
      duration_taken: formatDurationMinutes(sess.started_at, sess.finished_at),
      finished_at: formatDateId(sess.finished_at),
    })),
  });
});

adminSimulationsRoutes.put('/admin/simulations/:id', async (c) => {
  const id = Number(c.req.param('id'));
  const body = await c.req.json<AccessSettingsInput & {
    title?: string;
    description?: string;
    badge?: string | null;
    price_label?: string | null;
    show_on_landing?: boolean;
    display_order?: number;
    duration_minutes?: number;
    token?: string;
    passing_score?: number;
    start_time?: string | null;
    end_time?: string | null;
    is_active?: boolean;
    randomize_questions?: boolean;
    package_preset?: string | null;
    draw_mode?: QuestionDrawMode;
    selection_mode?: 'preset' | 'composition' | 'manual';
    composition?: Record<string, number>;
    question_ids?: number[];
    regenerate_fixed?: boolean;
  }>();

  if (!body.title?.trim()) {
    return c.json({ error: 'Judul paket try out wajib diisi.' }, 422);
  }

  const existing = await c.env.DB.prepare(
    `SELECT package_preset, draw_mode, question_blueprint,
            (SELECT COUNT(*) FROM simulation_questions sq WHERE sq.simulation_id = simulations.id) AS fixed_count
     FROM simulations WHERE id = ?`
  )
    .bind(id)
    .first<{
      package_preset: string | null;
      draw_mode: string | null;
      question_blueprint: string | null;
      fixed_count: number;
    }>();

  if (!existing) return c.json({ error: 'Simulasi tidak ditemukan.' }, 404);

  let packagePreset: PackagePresetValue | null = null;
  let drawMode: QuestionDrawMode = normalizeDrawMode(body.draw_mode);
  let blueprint: Record<number, number> = {};
  let replaceFixedQuestions = false;
  let newFixedIds: number[] = [];

  if (body.selection_mode === 'preset' || isStandardPreset(body.package_preset)) {
    if (!isStandardPreset(body.package_preset)) {
      return c.json({ error: 'Pilih salah satu jenis paket (Full SKD, TWK, TIU, atau TKP).' }, 422);
    }
    packagePreset = body.package_preset;
    const stock = await loadCategoryStock(c.env.DB);
    blueprint = resolvePresetBlueprint(body.package_preset, stock);
    if (totalBlueprintQuestions(blueprint) === 0) {
      return c.json({ error: 'Bank soal untuk preset yang dipilih masih kosong.' }, 422);
    }
    if (drawMode === 'per_participant') {
      replaceFixedQuestions = true;
      newFixedIds = [];
    } else {
      const needsDraw =
        body.regenerate_fixed === true ||
        existing.package_preset !== packagePreset ||
        normalizeDrawMode(existing.draw_mode) !== 'fixed' ||
        Number(existing.fixed_count) === 0;
      if (needsDraw) {
        replaceFixedQuestions = true;
        newFixedIds = await drawQuestionIdsFromBlueprint(c.env.DB, blueprint);
      }
    }
  } else if (body.selection_mode === 'composition' && body.composition) {
    packagePreset = 'custom';
    blueprint = parseQuestionBlueprint(body.composition);
    if (totalBlueprintQuestions(blueprint) === 0) {
      return c.json({ error: 'Pilih minimal satu soal pada komposisi kategori.' }, 422);
    }
    if (drawMode === 'per_participant') {
      replaceFixedQuestions = true;
      newFixedIds = [];
    } else {
      replaceFixedQuestions = true;
      newFixedIds = await drawQuestionIdsFromBlueprint(c.env.DB, blueprint);
    }
  } else {
    if (!Array.isArray(body.question_ids) || body.question_ids.length === 0) {
      return c.json({ error: 'Judul dan minimal 1 soal wajib diisi.' }, 422);
    }
    packagePreset = 'custom';
    drawMode = 'fixed';
    replaceFixedQuestions = true;
    newFixedIds = Array.from(new Set(body.question_ids.map(Number).filter(Boolean)));
  }

  const access = parseAccessSettings(body);
  if ('error' in access) return c.json({ error: access.error }, 422);

  const badge = body.badge?.trim() ? body.badge.trim().slice(0, 30) : null;
  const priceLabel = body.price_label?.trim() ? body.price_label.trim().slice(0, 40) : 'Gratis';
  const showOnLanding = body.show_on_landing === false ? 0 : 1;
  const displayOrder = Number.isFinite(Number(body.display_order)) ? Number(body.display_order) : 0;
  const blueprintJson = totalBlueprintQuestions(blueprint) > 0 ? JSON.stringify(blueprint) : null;

  await c.env.DB.prepare(
    `UPDATE simulations
     SET title = ?, description = ?, badge = ?, price_label = ?, show_on_landing = ?, display_order = ?, duration_minutes = ?, token = ?, passing_score = ?, start_time = ?, end_time = ?, is_active = ?, randomize_questions = ?,
         access_type = ?, access_duration_mode = ?, access_duration_days = ?, access_until = ?, purchase_url = ?,
         max_attempts = ?, review_after_end = ?, package_preset = ?, draw_mode = ?, question_blueprint = ?,
         updated_at = datetime('now')
     WHERE id = ?`
  )
    .bind(
      body.title.trim().slice(0, 160),
      body.description?.trim() || null,
      badge,
      priceLabel,
      showOnLanding,
      displayOrder,
      Number(body.duration_minutes) || 90,
      null,
      Number(body.passing_score) || 0,
      body.start_time || null,
      body.end_time || null,
      body.is_active === false ? 0 : 1,
      body.randomize_questions === false ? 0 : 1,
      ...access.values,
      packagePreset,
      drawMode,
      blueprintJson,
      id
    )
    .run();

  if (replaceFixedQuestions) {
    await c.env.DB.prepare('DELETE FROM simulation_questions WHERE simulation_id = ?').bind(id).run();
    if (newFixedIds.length > 0) {
      const stmts = newFixedIds.map((qId, idx) =>
        c.env.DB.prepare('INSERT INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (?, ?, ?)').bind(
          id,
          qId,
          idx + 1
        )
      );
      for (let i = 0; i < stmts.length; i += 80) {
        await c.env.DB.batch(stmts.slice(i, i + 80));
      }
    }
  }

  return c.json({ success: true });
});

adminSimulationsRoutes.post('/admin/simulations/:id/toggle-active', async (c) => {
  const id = Number(c.req.param('id'));
  await c.env.DB.prepare(
    `UPDATE simulations SET is_active = CASE WHEN is_active = 1 THEN 0 ELSE 1 END, updated_at = datetime('now') WHERE id = ?`
  )
    .bind(id)
    .run();
  return c.json({ success: true });
});

adminSimulationsRoutes.post('/admin/simulations/:id/toggle-landing', async (c) => {
  const id = Number(c.req.param('id'));
  await c.env.DB.prepare(
    `UPDATE simulations SET show_on_landing = CASE WHEN show_on_landing = 1 THEN 0 ELSE 1 END, updated_at = datetime('now') WHERE id = ?`
  )
    .bind(id)
    .run();
  return c.json({ success: true });
});

adminSimulationsRoutes.delete('/admin/simulations/:id', async (c) => {
  const id = Number(c.req.param('id'));
  await c.env.DB.prepare('DELETE FROM simulations WHERE id = ?').bind(id).run();
  return c.json({ success: true });
});

export default adminSimulationsRoutes;
