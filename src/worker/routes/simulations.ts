import { Hono, type Context } from 'hono';
import type { AppHonoEnv } from '../env';
import { logAccountEvent } from '../lib/accountLog';
import { requireAuth } from '../middleware/auth';
import { finalizeExamSession } from './practice';
import { stripOptionPoints } from '../../shared/skd';
import { orderOptionsForSession } from '../../shared/optionOrder';
import { buildRanking, buildSessionAnalysis } from '../../shared/analysis';
import type { QuestionOption } from '../../shared/types';
import { formatDateId, formatDurationMinutes, safeJsonParse, shuffleArray } from '../lib/json';
import { sanitizeSelectedAnswers } from '../lib/security';
import { daysRemaining, resolveAccessStatus, type AccessType } from '../../shared/access';
import { getUserPackage, getUserPackages } from '../lib/access';
import {
  attemptsLeft,
  effectiveAttemptLimit,
  isReviewLocked,
  maskName,
  displayBadge,
  displayPriceLabel,
  rankBestSessions,
} from '../../shared/event';
import { detectSkdSubtest, type SkdSubtest } from '../../shared/skd';
import { SKD_SUBTEST_ORDER, maxPointsForQuestion, passingGradeFor } from '../../shared/analysis';
import {
  effectiveQuestionsCount,
  normalizeDrawMode,
  parseQuestionBlueprint,
  totalBlueprintQuestions,
  type PackagePresetValue,
} from '../../shared/packagePresets';
import { drawQuestionIdsFromBlueprint, loadUserSeenQuestionIds } from '../lib/questionDraw';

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

/* ------------------------------------------------------------------ */
/* Kunci perangkat ujian: satu ujian hanya bisa dikerjakan di satu     */
/* perangkat pada satu waktu. Perangkat lain bisa mengambil alih,      */
/* dan setiap perpindahan dicatat.                                     */
/* ------------------------------------------------------------------ */
const EXAM_OTHER_DEVICE_MESSAGE =
  'Ujian ini sedang dikerjakan di perangkat lain. Pindahkan ke perangkat ini untuk melanjutkan.';

async function examDeviceState(
  c: Context<AppHonoEnv>,
  examId: number,
  holder: string | null
): Promise<{ ok: true } | { ok: false; deviceLabel: string | null }> {
  const current = c.get('sessionId');
  if (holder === current) return { ok: true };

  if (holder) {
    const owner = await c.env.DB.prepare(
      'SELECT device_label, revoked_reason, expires_at FROM sessions WHERE id = ?'
    )
      .bind(holder)
      .first<{ device_label: string | null; revoked_reason: string | null; expires_at: string }>();
    const ownerActive = owner && !owner.revoked_reason && new Date(owner.expires_at).getTime() > Date.now();
    if (ownerActive) return { ok: false, deviceLabel: owner.device_label };
  }

  // Belum dipegang perangkat mana pun, atau perangkat lama sudah logout/dikeluarkan:
  // perangkat ini mengambil ujian tanpa dihitung sebagai perpindahan.
  await c.env.DB.prepare(
    'UPDATE exam_sessions SET device_session_id = ? WHERE id = ? AND device_session_id IS ?'
  )
    .bind(current, examId, holder)
    .run();
  return { ok: true };
}

function examOtherDeviceResponse(c: Context<AppHonoEnv>, deviceLabel: string | null) {
  return c.json(
    { error: EXAM_OTHER_DEVICE_MESSAGE, code: 'exam_other_device', device_label: deviceLabel },
    409
  );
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
    package_preset: string | null;
    draw_mode: string | null;
    question_blueprint: string | null;
    questions_count: number;
    access_type: AccessType;
    purchase_url: string | null;
    max_attempts: number | null;
    review_after_end: number;
  }>();

  const owned = await getUserPackages(c.env.DB, user.id);
  const now = new Date();
  const usedRes = await c.env.DB.prepare(
    `SELECT simulation_id, COUNT(*) AS used FROM exam_sessions
     WHERE user_id = ? AND simulation_id IS NOT NULL GROUP BY simulation_id`
  )
    .bind(user.id)
    .all<{ simulation_id: number; used: number }>();
  const attemptsUsed = new Map((usedRes.results || []).map((r) => [r.simulation_id, Number(r.used)]));

  // Varian voucher aktif (ditampilkan pada paket berbayar sebagai pilihan pembelian)
  const variantsRes = await c.env.DB.prepare(
    `SELECT id, simulation_id, name, attempts, price FROM voucher_variants
     WHERE is_active = 1 ORDER BY price ASC, id ASC`
  ).all<{ id: number; simulation_id: number; name: string; attempts: number | null; price: number }>();
  const variantsBySim = new Map<number, { id: number; name: string; attempts: number | null; price: number }[]>();
  for (const v of variantsRes.results || []) {
    const list = variantsBySim.get(v.simulation_id) ?? [];
    list.push({ id: v.id, name: v.name, attempts: v.attempts, price: Number(v.price) });
    variantsBySim.set(v.simulation_id, list);
  }

  const simulations = [];
  for (const sim of simsRes.results || []) {
    const ownedRow = owned.get(sim.id) ?? { exists: false, expiresAt: null, attemptsQuota: null };
    const attemptLimit = effectiveAttemptLimit(sim.max_attempts, ownedRow.attemptsQuota);
    const used = attemptsUsed.get(sim.id) ?? 0;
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
      badge: displayBadge(sim.access_type, sim.badge),
      price_label: displayPriceLabel(sim.access_type, variantsBySim.get(sim.id) ?? [], sim.price_label),
      duration_minutes: sim.duration_minutes,
      has_token: false,
      passing_score: sim.passing_score,
      start_time: sim.start_time ? formatDateId(sim.start_time) : null,
      end_time: sim.end_time ? formatDateId(sim.end_time) : null,
      is_open: isSimulationOpen(sim),
      package_preset: (sim.package_preset as PackagePresetValue | null) ?? null,
      draw_mode: normalizeDrawMode(sim.draw_mode),
      questions_count: effectiveQuestionsCount(sim.questions_count, sim.draw_mode, sim.question_blueprint),
      access_type: sim.access_type,
      access_status: accessStatus,
      access_expires_at: ownedRow.exists && ownedRow.expiresAt ? formatDateId(ownedRow.expiresAt) : null,
      access_days_left: ownedRow.exists ? daysRemaining(ownedRow.expiresAt, now) : null,
      purchase_url: sim.purchase_url,
      start_time_iso: sim.start_time,
      end_time_iso: sim.end_time,
      max_attempts: attemptLimit,
      attempts_from_voucher: ownedRow.attemptsQuota !== null,
      attempts_used: used,
      attempts_left: attemptsLeft(attemptLimit, used),
      voucher_variants: sim.access_type === 'paid' ? (variantsBySim.get(sim.id) ?? []) : [],
      review_locked: isReviewLocked(Boolean(sim.review_after_end), sim.end_time, now),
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

// Mulai ujian simulasi (dengan validasi akses kode aktivasi, kuota kesempatan, & jadwal)
simulationRoutes.post('/simulations/start/:simulationId', async (c) => {
  const user = c.get('user');
  const simulationId = Number(c.req.param('simulationId'));

  const sim = await c.env.DB.prepare('SELECT * FROM simulations WHERE id = ?')
    .bind(simulationId)
    .first<{
      id: number;
      title: string;
      duration_minutes: number;
      token: string | null;
      is_active: number;
      randomize_questions: number;
      package_preset: string | null;
      draw_mode: string | null;
      question_blueprint: string | null;
      start_time: string | null;
      end_time: string | null;
      access_type: AccessType;
      max_attempts: number | null;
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

  // Hanya satu ujian aktif per akun: selesaikan dulu ujian paket lain yang sedang berjalan.
  const otherActive = await c.env.DB.prepare(
    `SELECT es.id, es.started_at, es.duration_minutes, s.title
     FROM exam_sessions es
     JOIN simulations s ON s.id = es.simulation_id
     WHERE es.user_id = ? AND es.status = 'in_progress' AND es.simulation_id != ?`
  )
    .bind(user.id, sim.id)
    .all<{ id: number; started_at: string; duration_minutes: number; title: string }>();
  for (const other of otherActive.results || []) {
    const otherEnds = new Date(other.started_at).getTime() + other.duration_minutes * 60_000;
    if (Date.now() < otherEnds) {
      return c.json(
        {
          error: `Selesaikan dulu Try Out "${other.title}" yang sedang berjalan sebelum memulai paket lain.`,
          code: 'other_exam_active',
          active_session_id: other.id,
        },
        409
      );
    }
    await finalizeExamSession(c.env.DB, other.id);
  }

  const ownedPkg = await getUserPackage(c.env.DB, user.id, sim.id);

  // Paket berbayar: wajib punya akses aktif (admin selalu boleh untuk uji coba).
  if (sim.access_type === 'paid' && user.role !== 'admin') {
    const status = resolveAccessStatus('paid', ownedPkg, new Date());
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

  // Batas kesempatan: kuota dari voucher (mis. 5x), selain itu batas paket (mis. Try Out Akbar 1x).
  // Admin tidak dibatasi.
  const attemptLimit = user.role === 'admin' ? null : effectiveAttemptLimit(sim.max_attempts, ownedPkg.attemptsQuota);
  const limitMessage =
    sim.access_type === 'paid'
      ? `Kesempatan Anda untuk paket ini sudah habis (${attemptLimit}x). Masukkan kode voucher baru untuk menambah kesempatan.`
      : `Kesempatan mengerjakan paket ini sudah habis (maks ${attemptLimit}x).`;
  if (attemptLimit !== null) {
    const usedRow = await c.env.DB.prepare(
      'SELECT COUNT(*) AS used FROM exam_sessions WHERE user_id = ? AND simulation_id = ?'
    )
      .bind(user.id, sim.id)
      .first<{ used: number }>();
    if (Number(usedRow?.used ?? 0) >= attemptLimit) {
      return c.json({ error: limitMessage, attempts_left: 0 }, 403);
    }
  }

  let qIds: number[] = [];
  const drawMode = normalizeDrawMode(sim.draw_mode);
  const blueprint = parseQuestionBlueprint(sim.question_blueprint);

  if (drawMode === 'per_participant' && totalBlueprintQuestions(blueprint) > 0) {
    const seenIds = await loadUserSeenQuestionIds(c.env.DB, user.id);
    qIds = await drawQuestionIdsFromBlueprint(c.env.DB, blueprint, {
      seenIds,
      shuffleWithinSubtest: true,
    });
  } else {
    const sqRes = await c.env.DB.prepare(
      'SELECT question_id FROM simulation_questions WHERE simulation_id = ? ORDER BY sort_order ASC'
    )
      .bind(sim.id)
      .all<{ question_id: number }>();

    qIds = (sqRes.results || []).map((r) => r.question_id);
    if (sim.randomize_questions && qIds.length > 0) {
      qIds = shuffleArray(qIds);
    }
  }

  if (qIds.length === 0) {
    return c.json({ error: 'Ujian simulasi ini belum memiliki soal.' }, 422);
  }

  // INSERT bersyarat: kuota dicek ulang dalam satu pernyataan agar dua klik bersamaan tidak membuat 2 sesi.
  const session = await c.env.DB.prepare(
    `INSERT INTO exam_sessions (user_id, category_id, simulation_id, started_at, duration_minutes, total_questions, correct_answers_count, score, status, device_session_id)
     SELECT ?, NULL, ?, ?, ?, ?, 0, 0, 'in_progress', ?
     WHERE (? IS NULL
        OR (SELECT COUNT(*) FROM exam_sessions WHERE user_id = ? AND simulation_id = ?) < ?)
       AND NOT EXISTS (
         SELECT 1 FROM exam_sessions WHERE user_id = ? AND simulation_id IS NOT NULL AND status = 'in_progress'
       )
     RETURNING id`
  )
    .bind(
      user.id,
      sim.id,
      new Date().toISOString(),
      sim.duration_minutes,
      qIds.length,
      c.get('sessionId'),
      attemptLimit,
      user.id,
      sim.id,
      attemptLimit,
      user.id
    )
    .first<{ id: number }>();

  if (!session) {
    // Kalah balapan dengan klik "Mulai" dari perangkat lain: arahkan ke ujian yang sudah berjalan.
    const running = await c.env.DB.prepare(
      `SELECT id FROM exam_sessions WHERE user_id = ? AND simulation_id = ? AND status = 'in_progress' ORDER BY id DESC LIMIT 1`
    )
      .bind(user.id, sim.id)
      .first<{ id: number }>();
    if (running) return c.json({ session_id: running.id });
    if (attemptLimit !== null) return c.json({ error: limitMessage, attempts_left: 0 }, 403);
    return c.json({ error: 'Selesaikan dulu ujian yang sedang berjalan.', code: 'other_exam_active' }, 409);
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
    `SELECT es.*, s.title AS simulation_title, s.randomize_questions AS sim_randomize
     FROM exam_sessions es
     LEFT JOIN simulations s ON s.id = es.simulation_id
     WHERE es.id = ?`
  )
    .bind(sessionId)
    .first<{
      id: number;
      user_id: number;
      simulation_title: string | null;
      sim_randomize: number | null;
      started_at: string;
      duration_minutes: number;
      total_questions: number;
      status: string;
      device_session_id: string | null;
    }>();

  if (!session || session.user_id !== user.id) {
    return c.json({ error: 'Akses tidak diizinkan.' }, 403);
  }

  if (session.status === 'completed') {
    return c.json({ redirect_review: true, session_id: session.id });
  }

  const device = await examDeviceState(c, session.id, session.device_session_id);
  if (!device.ok) return examOtherDeviceResponse(c, device.deviceLabel);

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
        options: orderOptionsForSession(
          stripOptionPoints(safeJsonParse<QuestionOption[]>(a.options, [])),
          session.id,
          a.q_id,
          Boolean(session.sim_randomize)
        ),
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
    'SELECT id, user_id, status, started_at, duration_minutes, device_session_id FROM exam_sessions WHERE id = ?'
  )
    .bind(sessionId)
    .first<{
      id: number;
      user_id: number;
      status: string;
      started_at: string;
      duration_minutes: number;
      device_session_id: string | null;
    }>();

  if (!session || session.user_id !== user.id || session.status !== 'in_progress') {
    return c.json({ error: 'Sesi tidak valid.' }, 403);
  }

  const device = await examDeviceState(c, session.id, session.device_session_id);
  if (!device.ok) return examOtherDeviceResponse(c, device.deviceLabel);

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

  const session = await c.env.DB.prepare(
    'SELECT id, user_id, status, device_session_id FROM exam_sessions WHERE id = ?'
  )
    .bind(sessionId)
    .first<{ id: number; user_id: number; status: string; device_session_id: string | null }>();

  if (!session || session.user_id !== user.id) {
    return c.json({ error: 'Akses tidak diizinkan.' }, 403);
  }

  if (session.status !== 'completed') {
    const device = await examDeviceState(c, session.id, session.device_session_id);
    if (!device.ok) return examOtherDeviceResponse(c, device.deviceLabel);
    await finalizeExamSession(c.env.DB, session.id);
  }

  return c.json({ success: true, session_id: session.id });
});

// Cek berkala dari ruang ujian: apakah perangkat ini masih memegang ujian?
simulationRoutes.get('/simulations/:sessionId/device', async (c) => {
  const user = c.get('user');
  const session = await c.env.DB.prepare(
    'SELECT id, user_id, status, device_session_id FROM exam_sessions WHERE id = ?'
  )
    .bind(Number(c.req.param('sessionId')))
    .first<{ id: number; user_id: number; status: string; device_session_id: string | null }>();
  if (!session || session.user_id !== user.id) {
    return c.json({ error: 'Akses tidak diizinkan.' }, 403);
  }
  if (session.status !== 'in_progress') return c.json({ ok: true, finished: true });
  const device = await examDeviceState(c, session.id, session.device_session_id);
  if (!device.ok) return examOtherDeviceResponse(c, device.deviceLabel);
  return c.json({ ok: true });
});

// Pindahkan ujian yang sedang berjalan ke perangkat ini (perangkat lama otomatis terkunci).
simulationRoutes.post('/simulations/:sessionId/take-over', async (c) => {
  const user = c.get('user');
  const current = c.get('sessionId');
  const session = await c.env.DB.prepare(
    `SELECT es.id, es.user_id, es.status, es.started_at, es.duration_minutes, es.device_session_id,
            es.device_switch_count, s.title
     FROM exam_sessions es LEFT JOIN simulations s ON s.id = es.simulation_id
     WHERE es.id = ?`
  )
    .bind(Number(c.req.param('sessionId')))
    .first<{
      id: number;
      user_id: number;
      status: string;
      started_at: string;
      duration_minutes: number;
      device_session_id: string | null;
      device_switch_count: number;
      title: string | null;
    }>();
  if (!session || session.user_id !== user.id) {
    return c.json({ error: 'Akses tidak diizinkan.' }, 403);
  }
  if (session.status !== 'in_progress') {
    return c.json({ ok: true, finished: true });
  }
  const endsAt = new Date(session.started_at).getTime() + session.duration_minutes * 60_000;
  if (Date.now() >= endsAt) {
    await finalizeExamSession(c.env.DB, session.id);
    return c.json({ ok: true, finished: true });
  }
  if (session.device_session_id === current) return c.json({ ok: true });

  await c.env.DB.prepare(
    'UPDATE exam_sessions SET device_session_id = ?, device_switch_count = device_switch_count + 1 WHERE id = ?'
  )
    .bind(current, session.id)
    .run();
  await logAccountEvent(
    c,
    user.id,
    'exam_device_switch',
    `Ujian #${session.id}${session.title ? ` (${session.title})` : ''} dipindah ke perangkat ini (perpindahan ke-${
      session.device_switch_count + 1
    }).`
  );
  return c.json({ ok: true, switched: true });
});

// Review hasil simulasi + passing grade + pembahasan
simulationRoutes.get('/simulations/:sessionId/review', async (c) => {
  const user = c.get('user');
  const sessionId = Number(c.req.param('sessionId'));

  const session = await c.env.DB.prepare(
    `SELECT es.*, s.title AS simulation_title, s.passing_score,
            s.review_after_end AS sim_review_after_end, s.end_time AS sim_end_time,
            s.randomize_questions AS sim_randomize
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
      sim_review_after_end: number | null;
      sim_end_time: string | null;
      sim_randomize: number | null;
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
  const reviewLocked =
    user.role !== 'admin' && isReviewLocked(Boolean(session.sim_review_after_end), session.sim_end_time, new Date());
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
      simulation_id: session.simulation_id,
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
    // Pembahasan ditahan sampai jadwal event selesai: kunci jawaban & penjelasan tidak dikirim.
    review_locked: reviewLocked,
    review_available_at: reviewLocked ? session.sim_end_time : null,
    answers: (reviewLocked ? [] : answerRows).map((a) => ({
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
        // Urutan opsi sama seperti yang dilihat peserta saat ujian
        options: orderOptionsForSession(
          safeJsonParse<QuestionOption[]>(a.options, []),
          session.id,
          a.q_id,
          Boolean(session.sim_randomize)
        ),
        correct_answers: safeJsonParse<string[]>(a.correct_answers, []),
        points: a.points,
        explanation: a.explanation,
      },
    })),
  });
});

const RANKING_TOP = 50;

// Ranking Nasional satu paket: hanya untuk peserta yang sudah menyelesaikan paket ini (dan admin)
simulationRoutes.get('/simulations/paket/:simulationId/ranking', async (c) => {
  const user = c.get('user');
  const simulationId = Number(c.req.param('simulationId'));

  const sim = await c.env.DB.prepare(
    'SELECT id, title, passing_score, start_time, end_time, draw_mode, question_blueprint FROM simulations WHERE id = ?'
  )
    .bind(simulationId)
    .first<{
      id: number;
      title: string;
      passing_score: number;
      start_time: string | null;
      end_time: string | null;
      draw_mode: string | null;
      question_blueprint: string | null;
    }>();
  if (!sim) return c.json({ error: 'Paket tidak ditemukan.' }, 404);

  const sessionsRes = await c.env.DB.prepare(
    `SELECT es.id, es.user_id, es.score, es.started_at, es.finished_at, u.name
     FROM exam_sessions es
     JOIN users u ON u.id = es.user_id AND u.role != 'admin'
     WHERE es.simulation_id = ? AND es.status = 'completed'`
  )
    .bind(sim.id)
    .all<{ id: number; user_id: number; score: number; started_at: string; finished_at: string | null; name: string }>();

  const rows = (sessionsRes.results || []).map((s) => {
    const finishedAt = s.finished_at || s.started_at;
    return {
      sessionId: s.id,
      userId: s.user_id,
      name: s.name,
      score: Number(s.score),
      durationMs: Math.max(0, new Date(finishedAt).getTime() - new Date(s.started_at).getTime()),
      finishedAt,
    };
  });

  const isParticipant = rows.some((r) => r.userId === user.id);
  if (!isParticipant && user.role !== 'admin') {
    return c.json({ error: 'Ranking hanya bisa dilihat setelah Anda menyelesaikan paket ini.' }, 403);
  }

  const ranked = rankBestSessions(rows);
  // Jumlah ujian tiap peserta ditampilkan agar ranking transparan (skor terbaik dari N kali ujian)
  const attemptsByUser = new Map<number, number>();
  for (const r of rows) attemptsByUser.set(r.userId, (attemptsByUser.get(r.userId) ?? 0) + 1);
  const top = ranked.slice(0, RANKING_TOP);
  const mine = ranked.find((r) => r.userId === user.id) ?? null;
  const shown = mine && !top.includes(mine) ? [...top, mine] : top;

  // Skor maksimal & ambang batas per subtes untuk paket ini
  const maxBySubtest = new Map<SkdSubtest, number>();
  const rankBlueprint = parseQuestionBlueprint(sim.question_blueprint);
  if (normalizeDrawMode(sim.draw_mode) === 'per_participant' && totalBlueprintQuestions(rankBlueprint) > 0) {
    const catIds = Object.keys(rankBlueprint).map(Number);
    const catsRes = await c.env.DB.prepare(
      `SELECT id, name FROM categories WHERE id IN (${catIds.map(() => '?').join(',')})`
    )
      .bind(...catIds)
      .all<{ id: number; name: string }>();
    for (const cat of catsRes.results || []) {
      const cnt = rankBlueprint[Number(cat.id)] ?? 0;
      if (cnt > 0) {
        const st = detectSkdSubtest(cat.name);
        maxBySubtest.set(st, (maxBySubtest.get(st) ?? 0) + cnt * 5);
      }
    }
  } else {
    const qRes = await c.env.DB.prepare(
      `SELECT q.options, q.points, cat.name AS category_name
       FROM simulation_questions sq
       JOIN questions q ON q.id = sq.question_id
       LEFT JOIN categories cat ON cat.id = q.category_id
       WHERE sq.simulation_id = ?`
    )
      .bind(sim.id)
      .all<{ options: string; points: number; category_name: string | null }>();
    for (const q of qRes.results || []) {
      const st = detectSkdSubtest(q.category_name);
      const max = maxPointsForQuestion(safeJsonParse<QuestionOption[]>(q.options, []), q.points);
      maxBySubtest.set(st, (maxBySubtest.get(st) ?? 0) + max);
    }
  }
  const subtests = SKD_SUBTEST_ORDER.filter((st) => maxBySubtest.has(st)).map((st) => ({
    subtest: st,
    max_score: maxBySubtest.get(st) ?? 0,
    passing_grade: passingGradeFor(st, maxBySubtest.get(st) ?? 0).value,
  }));

  // Skor per subtes untuk baris yang ditampilkan
  const scoreBySession = new Map<number, Partial<Record<SkdSubtest, number>>>();
  if (shown.length > 0) {
    const ids = shown.map((r) => r.sessionId);
    const subRes = await c.env.DB.prepare(
      `SELECT ea.exam_session_id AS session_id, cat.name AS category_name, SUM(ea.points_earned) AS pts
       FROM exam_answers ea
       JOIN questions q ON q.id = ea.question_id
       LEFT JOIN categories cat ON cat.id = q.category_id
       WHERE ea.exam_session_id IN (${ids.map(() => '?').join(',')})
       GROUP BY ea.exam_session_id, q.category_id`
    )
      .bind(...ids)
      .all<{ session_id: number; category_name: string | null; pts: number }>();
    for (const r of subRes.results || []) {
      const st = detectSkdSubtest(r.category_name);
      const cur = scoreBySession.get(r.session_id) ?? {};
      cur[st] = (cur[st] ?? 0) + Number(r.pts);
      scoreBySession.set(r.session_id, cur);
    }
  }

  const toRow = (r: (typeof ranked)[number]) => {
    const scores = scoreBySession.get(r.sessionId) ?? {};
    return {
      rank: r.rank,
      name: r.userId === user.id ? `${r.name} (Anda)` : maskName(r.name),
      is_me: r.userId === user.id,
      score: r.score,
      subtest_scores: Object.fromEntries(subtests.map((s) => [s.subtest, scores[s.subtest] ?? 0])),
      passed_threshold: subtests.length > 0 && subtests.every((s) => (scores[s.subtest] ?? 0) >= s.passing_grade),
      duration_minutes: Math.round(r.durationMs / 60_000),
      attempts: attemptsByUser.get(r.userId) ?? 1,
    };
  };

  const now = Date.now();
  const participants = ranked.length;

  return c.json({
    simulation: {
      id: sim.id,
      title: sim.title,
      passing_score: sim.passing_score,
      start_time: sim.start_time,
      end_time: sim.end_time,
      // Ranking final setelah jadwal selesai; sebelum itu masih sementara
      is_final: Boolean(sim.end_time) && now > new Date(sim.end_time as string).getTime(),
    },
    subtests,
    participants,
    me: mine
      ? {
          ...toRow(mine),
          better_than_percent:
            participants > 1
              ? Math.round((ranked.filter((r) => r.rank > mine.rank).length / (participants - 1)) * 100)
              : null,
        }
      : null,
    top: top.map(toRow),
  });
});

export default simulationRoutes;
