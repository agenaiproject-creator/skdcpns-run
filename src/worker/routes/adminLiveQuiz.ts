import { Hono } from 'hono';
import type { AppHonoEnv } from '../env';
import { requireAdmin } from '../middleware/auth';
import { formatDateId, safeJsonParse, shuffleArray } from '../lib/json';
import {
  buildHostPayload,
  checkAutoReveal,
  finalizeQuestionRound,
  getRoomRow,
} from '../lib/liveQuizState';

const adminLiveQuizRoutes = new Hono<AppHonoEnv>();
adminLiveQuizRoutes.use('*', requireAdmin);

async function generateUniquePin(db: D1Database): Promise<string> {
  for (let i = 0; i < 20; i++) {
    const pin = String(Math.floor(100000 + Math.random() * 900000));
    const exists = await db.prepare('SELECT id FROM live_quiz_rooms WHERE pin_code = ?').bind(pin).first();
    if (!exists) return pin;
  }
  return String(Date.now()).slice(-6);
}

// Daftar Room / Event Live Quiz
adminLiveQuizRoutes.get('/admin/live-quiz', async (c) => {
  const [roomsRes, bankCountRow] = await Promise.all([
    c.env.DB.prepare(
      `SELECT r.*, u.name AS host_name,
              (SELECT COUNT(*) FROM live_quiz_participants p WHERE p.live_quiz_room_id = r.id) AS participants_count
       FROM live_quiz_rooms r
       LEFT JOIN users u ON u.id = r.host_id
       ORDER BY r.id DESC`
    ).all<{
      id: number;
      title: string;
      pin_code: string;
      time_per_question: number;
      status: string;
      current_question_index: number;
      question_ids: string;
      participants_count: number;
      host_name: string | null;
      created_at: string;
    }>(),
    c.env.DB.prepare('SELECT COUNT(*) AS cnt FROM live_quiz_questions').first<{ cnt: number }>(),
  ]);

  return c.json({
    rooms: (roomsRes.results || []).map((r) => ({
      id: r.id,
      title: r.title,
      pin_code: r.pin_code,
      time_per_question: r.time_per_question,
      status: r.status,
      current_question_index: r.current_question_index,
      questions_count: safeJsonParse<number[]>(r.question_ids, []).length,
      participants_count: r.participants_count,
      host_name: r.host_name || 'Admin',
      created_at: formatDateId(r.created_at),
    })),
    totalBankQuestions: bankCountRow?.cnt || 0,
  });
});

// Metadata Bank Soal Kahoot untuk Form Buat Event
adminLiveQuizRoutes.get('/admin/live-quiz-meta', async (c) => {
  const res = await c.env.DB.prepare('SELECT * FROM live_quiz_questions ORDER BY id DESC').all<{
    id: number;
    topic: string;
    question_text: string;
    question_type: string;
    time_limit: number;
    options: string;
  }>();

  const all = res.results || [];
  const topicMap = new Map<string, number>();
  for (const q of all) {
    const t = q.topic || 'Umum';
    topicMap.set(t, (topicMap.get(t) || 0) + 1);
  }

  return c.json({
    topics: Array.from(topicMap.entries()).map(([name, questions_count]) => ({ name, questions_count })),
    questions: all.map((q) => ({
      id: q.id,
      topic: q.topic || 'Umum',
      question_text: q.question_text.slice(0, 140),
      question_type: q.question_type,
      time_limit: q.time_limit,
      options_count: safeJsonParse(q.options, []).length,
    })),
  });
});

// Buat Room / Event Live Quiz baru
adminLiveQuizRoutes.post('/admin/live-quiz', async (c) => {
  const user = c.get('user');
  const body = await c.req.json<{
    title?: string;
    time_per_question?: number;
    selection_mode?: 'topic' | 'manual';
    topic_composition?: Record<string, number>;
    question_ids?: number[];
    randomize_questions?: boolean;
  }>();

  if (!body.title?.trim()) {
    return c.json({ error: 'Judul event Live Quiz wajib diisi.' }, 422);
  }

  let selectedIds: number[] = [];
  if (body.selection_mode === 'topic' && body.topic_composition) {
    for (const [topicName, rawCount] of Object.entries(body.topic_composition)) {
      const count = Number(rawCount) || 0;
      if (count > 0) {
        const res = await c.env.DB.prepare('SELECT id FROM live_quiz_questions WHERE topic = ?')
          .bind(topicName)
          .all<{ id: number }>();
        selectedIds.push(...shuffleArray((res.results || []).map((r) => r.id)).slice(0, count));
      }
    }
  } else if (Array.isArray(body.question_ids)) {
    selectedIds = body.question_ids.map(Number).filter(Boolean);
  }

  selectedIds = Array.from(new Set(selectedIds));
  if (selectedIds.length === 0) {
    return c.json({ error: 'Pilih minimal 1 soal dari Bank Soal Kahoot.' }, 422);
  }

  if (body.randomize_questions) {
    selectedIds = shuffleArray(selectedIds);
  }

  const pinCode = await generateUniquePin(c.env.DB);
  const inserted = await c.env.DB.prepare(
    `INSERT INTO live_quiz_rooms (title, pin_code, host_id, time_per_question, status, current_question_index, question_started_at, question_ids)
     VALUES (?, ?, ?, ?, 'lobby', 0, NULL, ?) RETURNING id`
  )
    .bind(body.title.trim(), pinCode, user.id, Number(body.time_per_question) || 20, JSON.stringify(selectedIds))
    .first<{ id: number }>();

  return c.json({ success: true, room_id: inserted?.id, pin_code: pinCode }, 201);
});

// State Host (REST fallback / initial fetch)
adminLiveQuizRoutes.get('/admin/live-quiz/:roomId/state', async (c) => {
  const roomId = Number(c.req.param('roomId'));
  await checkAutoReveal(c.env.DB, roomId);
  const payload = await buildHostPayload(c.env.DB, roomId);
  if (!payload) return c.json({ error: 'Room tidak ditemukan.' }, 404);
  return c.json(payload);
});

// WebSocket Real-Time untuk Layar Host (via Durable Object)
adminLiveQuizRoutes.get('/admin/live-quiz/:roomId/ws', async (c) => {
  const roomId = Number(c.req.param('roomId'));
  const room = await getRoomRow(c.env.DB, roomId);
  if (!room) return c.json({ error: 'Room tidak ditemukan.' }, 404);

  const stub = c.env.LIVE_QUIZ_ROOM.getByName(`room-${roomId}`);
  const doUrl = new URL(c.req.url);
  doUrl.searchParams.set('roomId', String(roomId));
  doUrl.searchParams.set('role', 'host');

  return stub.fetch(new Request(doUrl.toString(), c.req.raw));
});

// Kontrol Permainan Host + Broadcast WebSocket Real-Time
adminLiveQuizRoutes.post('/admin/live-quiz/:roomId/control', async (c) => {
  const roomId = Number(c.req.param('roomId'));
  const body = await c.req.json<{
    action?: 'start_game' | 'reveal_answer' | 'show_leaderboard' | 'next_question' | 'finish_game' | 'reset_room';
  }>();

  const room = await getRoomRow(c.env.DB, roomId);
  if (!room) return c.json({ error: 'Room tidak ditemukan.' }, 404);

  const questionIds = safeJsonParse<number[]>(room.question_ids, []);
  const totalQuestions = questionIds.length;
  const stub = c.env.LIVE_QUIZ_ROOM.getByName(`room-${roomId}`);

  switch (body.action) {
    case 'start_game': {
      if (totalQuestions === 0) return c.json({ error: 'Room tidak memiliki soal.' }, 422);
      await c.env.DB.prepare(
        `UPDATE live_quiz_rooms
         SET status = 'question', current_question_index = 0, question_started_at = ?, updated_at = datetime('now')
         WHERE id = ?`
      )
        .bind(new Date().toISOString(), roomId)
        .run();
      await stub.scheduleRevealAlarm(roomId, room.time_per_question);
      break;
    }
    case 'reveal_answer': {
      await finalizeQuestionRound(c.env.DB, room);
      await stub.clearAlarm();
      break;
    }
    case 'show_leaderboard': {
      await c.env.DB.prepare(
        `UPDATE live_quiz_rooms SET status = 'leaderboard', updated_at = datetime('now') WHERE id = ?`
      )
        .bind(roomId)
        .run();
      await stub.clearAlarm();
      break;
    }
    case 'next_question': {
      const nextIndex = room.current_question_index + 1;
      if (nextIndex < totalQuestions) {
        await c.env.DB.prepare(
          `UPDATE live_quiz_rooms
           SET status = 'question', current_question_index = ?, question_started_at = ?, updated_at = datetime('now')
           WHERE id = ?`
        )
          .bind(nextIndex, new Date().toISOString(), roomId)
          .run();
        await stub.scheduleRevealAlarm(roomId, room.time_per_question);
      } else {
        await c.env.DB.prepare(
          `UPDATE live_quiz_rooms SET status = 'finished', updated_at = datetime('now') WHERE id = ?`
        )
          .bind(roomId)
          .run();
        await stub.clearAlarm();
      }
      break;
    }
    case 'finish_game': {
      await c.env.DB.prepare(
        `UPDATE live_quiz_rooms SET status = 'finished', updated_at = datetime('now') WHERE id = ?`
      )
        .bind(roomId)
        .run();
      await stub.clearAlarm();
      break;
    }
    case 'reset_room': {
      await c.env.DB.batch([
        c.env.DB.prepare('DELETE FROM live_quiz_answers WHERE live_quiz_room_id = ?').bind(roomId),
        c.env.DB.prepare(
          `UPDATE live_quiz_participants
           SET total_score = 0, current_streak = 0, max_streak = 0, correct_count = 0, updated_at = datetime('now')
           WHERE live_quiz_room_id = ?`
        ).bind(roomId),
        c.env.DB.prepare(
          `UPDATE live_quiz_rooms
           SET status = 'lobby', current_question_index = 0, question_started_at = NULL, updated_at = datetime('now')
           WHERE id = ?`
        ).bind(roomId),
      ]);
      await stub.clearAlarm();
      break;
    }
    default:
      return c.json({ error: 'Aksi tidak dikenali.' }, 422);
  }

  // Push update instan ke semua layar Host & Peserta lewat WebSocket Durable Object
  await stub.broadcastRoomState(roomId);

  const payload = await buildHostPayload(c.env.DB, roomId);
  return c.json(payload);
});

adminLiveQuizRoutes.delete('/admin/live-quiz/:roomId', async (c) => {
  const roomId = Number(c.req.param('roomId'));
  await c.env.DB.prepare('DELETE FROM live_quiz_rooms WHERE id = ?').bind(roomId).run();
  return c.json({ success: true });
});

export default adminLiveQuizRoutes;
