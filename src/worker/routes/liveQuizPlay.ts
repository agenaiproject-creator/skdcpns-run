import { Hono } from 'hono';
import type { AppHonoEnv } from '../env';
import { requireAuth } from '../middleware/auth';
import { calculateKahootScore } from '../../shared/scoring';
import { formatDateId, safeJsonParse } from '../lib/json';
import { checkRateLimit, resetRateLimit, sanitizeSelectedAnswers } from '../lib/security';
import {
  buildPlayerPayload,
  checkAutoReveal,
  getCurrentQuestion,
  getRoomRow,
  type ParticipantRow,
} from '../lib/liveQuizState';

const liveQuizPlayRoutes = new Hono<AppHonoEnv>();
liveQuizPlayRoutes.use('*', requireAuth);

// Halaman utama Live Quiz peserta (daftar Room aktif + riwayat)
liveQuizPlayRoutes.get('/live-quiz', async (c) => {
  const user = c.get('user');

  const [roomsRes, historyRes] = await Promise.all([
    c.env.DB.prepare(
      `SELECT r.*, u.name AS host_name,
              (SELECT COUNT(*) FROM live_quiz_participants p WHERE p.live_quiz_room_id = r.id) AS participants_count,
              (SELECT id FROM live_quiz_participants p2 WHERE p2.live_quiz_room_id = r.id AND p2.user_id = ? LIMIT 1) AS my_participant_id
       FROM live_quiz_rooms r
       LEFT JOIN users u ON u.id = r.host_id
       WHERE r.status IN ('lobby', 'question', 'reveal', 'leaderboard')
       ORDER BY r.id DESC`
    )
      .bind(user.id)
      .all<{
        id: number;
        title: string;
        pin_code: string;
        status: string;
        time_per_question: number;
        question_ids: string;
        participants_count: number;
        host_name: string | null;
        my_participant_id: number | null;
      }>(),
    c.env.DB.prepare(
      `SELECT p.*, r.title AS room_title, r.status AS room_status, r.question_ids,
              (SELECT COUNT(*) FROM live_quiz_participants p2 WHERE p2.live_quiz_room_id = p.live_quiz_room_id AND p2.total_score > p.total_score) + 1 AS rank_pos,
              (SELECT COUNT(*) FROM live_quiz_participants p3 WHERE p3.live_quiz_room_id = p.live_quiz_room_id) AS total_players
       FROM live_quiz_participants p
       LEFT JOIN live_quiz_rooms r ON r.id = p.live_quiz_room_id
       WHERE p.user_id = ?
       ORDER BY p.id DESC LIMIT 10`
    )
      .bind(user.id)
      .all<{
        id: number;
        live_quiz_room_id: number;
        room_title: string | null;
        room_status: string | null;
        question_ids: string | null;
        nickname: string;
        avatar: string;
        total_score: number;
        correct_count: number;
        max_streak: number;
        rank_pos: number;
        total_players: number;
        created_at: string;
      }>(),
  ]);

  return c.json({
    activeRooms: (roomsRes.results || []).map((r) => ({
      id: r.id,
      title: r.title,
      // Jangan bocorkan PIN ke peserta yang belum bergabung via PIN Host
      pin_code: r.my_participant_id ? r.pin_code : '',
      status: r.status,
      time_per_question: r.time_per_question,
      questions_count: safeJsonParse<number[]>(r.question_ids, []).length,
      participants_count: r.participants_count,
      host_name: r.host_name || 'Host',
      already_joined: Boolean(r.my_participant_id),
    })),
    myHistory: (historyRes.results || []).map((h) => ({
      id: h.id,
      room_id: h.live_quiz_room_id,
      room_title: h.room_title || 'Live Quiz',
      room_status: h.room_status || 'finished',
      nickname: h.nickname,
      avatar: h.avatar,
      total_score: h.total_score,
      correct_count: h.correct_count,
      total_questions: safeJsonParse<number[]>(h.question_ids, []).length,
      max_streak: h.max_streak,
      rank: h.rank_pos,
      total_players: h.total_players,
      played_at: formatDateId(h.created_at),
    })),
    defaultNickname: user.name,
  });
});

// Gabung ke Room dengan PIN + Avatar + Nickname
liveQuizPlayRoutes.post('/live-quiz/join', async (c) => {
  const user = c.get('user');
  const joinRlKey = `quiz_join:${user.id}`;
  const rl = await checkRateLimit(c.env.DB, joinRlKey, 15, 300);
  if (!rl.allowed) {
    c.header('Retry-After', String(rl.retryAfterSeconds));
    return c.json({ error: 'Terlalu banyak percobaan PIN. Coba lagi beberapa menit lagi.' }, 429);
  }

  const body = await c.req.json<{ pin_code?: string; nickname?: string; avatar?: string }>();

  const cleanPin = (body.pin_code || '').replace(/\s+/g, '').trim();
  const nickname = (body.nickname || '').trim();
  const avatar = (body.avatar || '🚀').trim() || '🚀';

  if (!cleanPin) return c.json({ error: 'Masukkan 6 digit PIN Game terlebih dahulu.' }, 422);
  if (!nickname) return c.json({ error: 'Nama panggilan (Nickname) wajib diisi.' }, 422);

  const room = await c.env.DB.prepare('SELECT id, status FROM live_quiz_rooms WHERE pin_code = ?')
    .bind(cleanPin)
    .first<{ id: number; status: string }>();

  if (!room) {
    return c.json({ error: 'PIN Game tidak ditemukan! Pastikan kode PIN dari layar Host sudah benar.' }, 404);
  }
  if (room.status === 'finished') {
    return c.json({ error: 'Sesi Live Quiz ini sudah berakhir.' }, 422);
  }

  await resetRateLimit(c.env.DB, joinRlKey);

  await c.env.DB.prepare(
    `INSERT INTO live_quiz_participants (live_quiz_room_id, user_id, nickname, avatar)
     VALUES (?, ?, ?, ?)
     ON CONFLICT(live_quiz_room_id, user_id)
     DO UPDATE SET nickname = excluded.nickname, avatar = excluded.avatar, updated_at = datetime('now')`
  )
    .bind(room.id, user.id, nickname.slice(0, 40), avatar.slice(0, 20))
    .run();

  // Beritahu layar Host secara instan bahwa peserta baru masuk ke Lobby!
  const stub = c.env.LIVE_QUIZ_ROOM.getByName(`room-${room.id}`);
  await stub.broadcastRoomState(room.id);

  return c.json({ success: true, room_id: room.id });
});

async function getRegisteredParticipant(
  db: D1Database,
  roomId: number,
  userId: number
): Promise<ParticipantRow | null> {
  return db
    .prepare('SELECT * FROM live_quiz_participants WHERE live_quiz_room_id = ? AND user_id = ?')
    .bind(roomId, userId)
    .first<ParticipantRow>();
}

// State Peserta (REST fallback / initial load) — wajib sudah join via PIN
liveQuizPlayRoutes.get('/live-quiz/:roomId/state', async (c) => {
  const user = c.get('user');
  const roomId = Number(c.req.param('roomId'));

  const participant = await getRegisteredParticipant(c.env.DB, roomId, user.id);
  if (!participant) {
    return c.json({ error: 'Anda belum bergabung ke room ini. Masukkan PIN dari Host terlebih dahulu.' }, 403);
  }

  await checkAutoReveal(c.env.DB, roomId);
  const payload = await buildPlayerPayload(c.env.DB, roomId, participant.id);
  if (!payload) return c.json({ error: 'Room tidak ditemukan.' }, 404);
  return c.json(payload);
});

// WebSocket Real-Time untuk Layar Peserta (via Durable Object) — wajib sudah join via PIN
liveQuizPlayRoutes.get('/live-quiz/:roomId/ws', async (c) => {
  const user = c.get('user');
  const roomId = Number(c.req.param('roomId'));
  const room = await getRoomRow(c.env.DB, roomId);
  if (!room) return c.json({ error: 'Room tidak ditemukan.' }, 404);

  const participant = await getRegisteredParticipant(c.env.DB, roomId, user.id);
  if (!participant) {
    return c.json({ error: 'Anda belum bergabung ke room ini. Masukkan PIN dari Host terlebih dahulu.' }, 403);
  }

  const stub = c.env.LIVE_QUIZ_ROOM.getByName(`room-${roomId}`);
  const doUrl = new URL(c.req.url);
  doUrl.searchParams.set('roomId', String(roomId));
  doUrl.searchParams.set('role', 'player');
  doUrl.searchParams.set('participantId', String(participant.id));

  return stub.fetch(new Request(doUrl.toString(), c.req.raw));
});

// Kirim jawaban soal Kahoot
liveQuizPlayRoutes.post('/live-quiz/:roomId/answer', async (c) => {
  const user = c.get('user');
  const roomId = Number(c.req.param('roomId'));

  const participant = await getRegisteredParticipant(c.env.DB, roomId, user.id);
  if (!participant) {
    return c.json({ error: 'Peserta tidak terdaftar di room ini.' }, 403);
  }

  await checkAutoReveal(c.env.DB, roomId);
  const room = await getRoomRow(c.env.DB, roomId);
  if (!room) return c.json({ error: 'Room tidak ditemukan.' }, 404);

  if (room.status !== 'question') {
    return c.json({ error: 'Waktu menjawab untuk soal ini sudah ditutup.' }, 422);
  }

  // Cek apakah sudah menjawab indeks soal ini
  const existing = await c.env.DB.prepare(
    'SELECT id FROM live_quiz_answers WHERE live_quiz_participant_id = ? AND question_index = ?'
  )
    .bind(participant.id, room.current_question_index)
    .first();

  if (existing) {
    const payload = await buildPlayerPayload(c.env.DB, roomId, participant.id);
    return c.json(payload);
  }

  const body = await c.req.json<{ selected_answers?: unknown }>();
  const selectedAnswers = sanitizeSelectedAnswers(body.selected_answers);
  if (!selectedAnswers || selectedAnswers.length === 0) {
    return c.json({ error: 'Pilih minimal 1 jawaban yang valid.' }, 422);
  }

  const currentQuestion = await getCurrentQuestion(c.env.DB, room);
  if (!currentQuestion) return c.json({ error: 'Soal tidak ditemukan.' }, 404);

  const elapsedMs = room.question_started_at
    ? Math.max(100, Date.now() - new Date(room.question_started_at).getTime())
    : 1000;
  const responseTimeMs = Math.min(Math.max(1, room.time_per_question) * 1000, elapsedMs);

  const correct = safeJsonParse<string[]>(currentQuestion.correct_answers, []);
  const result = calculateKahootScore({
    selected: selectedAnswers,
    correct,
    responseTimeMs,
    timeLimitSeconds: room.time_per_question,
    previousStreak: participant.current_streak,
  });

  // Simpan jawaban + update skor peserta dalam 1 transaksi atomik D1 batch
  const stmts: D1PreparedStatement[] = [
    c.env.DB.prepare(
      `INSERT INTO live_quiz_answers
        (live_quiz_room_id, live_quiz_participant_id, question_id, question_index, selected_answers, is_correct, response_time_ms, base_points, streak_bonus, points_earned)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(
      room.id,
      participant.id,
      currentQuestion.id,
      room.current_question_index,
      JSON.stringify(selectedAnswers),
      result.isCorrect ? 1 : 0,
      responseTimeMs,
      result.basePoints,
      result.streakBonus,
      result.pointsEarned
    ),
  ];

  if (result.isCorrect) {
    stmts.push(
      c.env.DB.prepare(
        `UPDATE live_quiz_participants
         SET total_score = total_score + ?,
             current_streak = ?,
             max_streak = MAX(max_streak, ?),
             correct_count = correct_count + 1,
             updated_at = datetime('now')
         WHERE id = ?`
      ).bind(result.pointsEarned, result.newStreak, result.newStreak, participant.id)
    );
  } else {
    stmts.push(
      c.env.DB.prepare(
        `UPDATE live_quiz_participants SET current_streak = 0, updated_at = datetime('now') WHERE id = ?`
      ).bind(participant.id)
    );
  }

  await c.env.DB.batch(stmts);

  // Cek apakah semua peserta sudah menjawab -> auto-reveal + broadcast ke semua WebSocket
  const autoRevealed = await checkAutoReveal(c.env.DB, roomId);
  const stub = c.env.LIVE_QUIZ_ROOM.getByName(`room-${roomId}`);
  if (autoRevealed) {
    await stub.clearAlarm();
  }
  await stub.broadcastRoomState(roomId);

  const payload = await buildPlayerPayload(c.env.DB, roomId, participant.id);
  return c.json(payload);
});

export default liveQuizPlayRoutes;
