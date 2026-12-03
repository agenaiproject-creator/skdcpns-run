import type {
  LiveQuizHostState,
  LiveQuizPlayerState,
  LiveQuizStatus,
  QuestionOption,
} from '../../shared/types';
import { safeJsonParse } from './json';

export interface RoomRow {
  id: number;
  title: string;
  pin_code: string;
  host_id: number;
  time_per_question: number;
  status: LiveQuizStatus;
  current_question_index: number;
  question_started_at: string | null;
  question_ids: string;
}

export interface LqQuestionRow {
  id: number;
  topic: string;
  question_text: string;
  image_url: string | null;
  question_type: 'single' | 'multiple' | 'true_false';
  options: string;
  correct_answers: string;
  time_limit: number;
  explanation: string | null;
}

export interface ParticipantRow {
  id: number;
  live_quiz_room_id: number;
  user_id: number | null;
  nickname: string;
  avatar: string;
  total_score: number;
  current_streak: number;
  max_streak: number;
  correct_count: number;
}

export interface AnswerRow {
  id: number;
  live_quiz_participant_id: number;
  selected_answers: string | null;
  is_correct: number;
  response_time_ms: number;
  base_points: number;
  streak_bonus: number;
  points_earned: number;
}

export function computeRemainingSeconds(room: RoomRow): number {
  if (room.status !== 'question' || !room.question_started_at) return 0;
  const elapsedSec = Math.floor((Date.now() - new Date(room.question_started_at).getTime()) / 1000);
  return Math.max(0, room.time_per_question - Math.max(0, elapsedSec));
}

export async function getRoomRow(db: D1Database, roomId: number): Promise<RoomRow | null> {
  return db.prepare('SELECT * FROM live_quiz_rooms WHERE id = ?').bind(roomId).first<RoomRow>();
}

export async function getCurrentQuestion(db: D1Database, room: RoomRow): Promise<LqQuestionRow | null> {
  const ids = safeJsonParse<number[]>(room.question_ids, []);
  const currentId = ids[room.current_question_index];
  if (!currentId) return null;
  return db.prepare('SELECT * FROM live_quiz_questions WHERE id = ?').bind(currentId).first<LqQuestionRow>();
}

export async function finalizeQuestionRound(db: D1Database, room: RoomRow): Promise<boolean> {
  if (room.status !== 'question') return false;

  const answeredRes = await db
    .prepare(
      'SELECT live_quiz_participant_id FROM live_quiz_answers WHERE live_quiz_room_id = ? AND question_index = ?'
    )
    .bind(room.id, room.current_question_index)
    .all<{ live_quiz_participant_id: number }>();

  const answeredIds = (answeredRes.results || []).map((r) => r.live_quiz_participant_id);

  if (answeredIds.length === 0) {
    await db
      .prepare('UPDATE live_quiz_participants SET current_streak = 0 WHERE live_quiz_room_id = ?')
      .bind(room.id)
      .run();
  } else {
    const placeholders = answeredIds.map(() => '?').join(',');
    await db
      .prepare(
        `UPDATE live_quiz_participants SET current_streak = 0 WHERE live_quiz_room_id = ? AND id NOT IN (${placeholders})`
      )
      .bind(room.id, ...answeredIds)
      .run();
  }

  await db
    .prepare(`UPDATE live_quiz_rooms SET status = 'reveal', updated_at = datetime('now') WHERE id = ?`)
    .bind(room.id)
    .run();

  return true;
}

export async function checkAutoReveal(db: D1Database, roomId: number): Promise<boolean> {
  const room = await getRoomRow(db, roomId);
  if (!room || room.status !== 'question') return false;

  const remaining = computeRemainingSeconds(room);
  const [pCountRow, aCountRow] = await Promise.all([
    db
      .prepare('SELECT COUNT(*) AS cnt FROM live_quiz_participants WHERE live_quiz_room_id = ?')
      .bind(room.id)
      .first<{ cnt: number }>(),
    db
      .prepare(
        'SELECT COUNT(*) AS cnt FROM live_quiz_answers WHERE live_quiz_room_id = ? AND question_index = ?'
      )
      .bind(room.id, room.current_question_index)
      .first<{ cnt: number }>(),
  ]);

  const pCount = pCountRow?.cnt || 0;
  const aCount = aCountRow?.cnt || 0;

  if (remaining <= 0 || (pCount > 0 && aCount >= pCount)) {
    return finalizeQuestionRound(db, room);
  }
  return false;
}

export async function buildHostPayload(db: D1Database, roomId: number): Promise<LiveQuizHostState | null> {
  const room = await getRoomRow(db, roomId);
  if (!room) return null;

  const questionIds = safeJsonParse<number[]>(room.question_ids, []);
  const totalQuestions = questionIds.length;
  const currentQuestion = await getCurrentQuestion(db, room);

  const [participantsRes, answersRes] = await Promise.all([
    db
      .prepare(
        `SELECT * FROM live_quiz_participants
         WHERE live_quiz_room_id = ?
         ORDER BY total_score DESC, correct_count DESC, id ASC`
      )
      .bind(room.id)
      .all<ParticipantRow>(),
    db
      .prepare(
        'SELECT * FROM live_quiz_answers WHERE live_quiz_room_id = ? AND question_index = ?'
      )
      .bind(room.id, room.current_question_index)
      .all<AnswerRow>(),
  ]);

  const participants = (participantsRes.results || []).map((p, idx) => ({
    id: p.id,
    rank: idx + 1,
    nickname: p.nickname,
    avatar: p.avatar,
    total_score: p.total_score,
    current_streak: p.current_streak,
    max_streak: p.max_streak,
    correct_count: p.correct_count,
  }));

  const currentRoundAnswers = answersRes.results || [];
  const options = currentQuestion ? safeJsonParse<QuestionOption[]>(currentQuestion.options, []) : [];
  const optionDistribution: Record<string, number> = {};

  options.forEach((opt, idx) => {
    const key =
      typeof opt === 'object' && opt !== null
        ? opt.key || opt.value || opt.text || String(idx)
        : String(opt);
    optionDistribution[key] = 0;
  });

  for (const ans of currentRoundAnswers) {
    const selected = safeJsonParse<string[]>(ans.selected_answers, []);
    for (const selKey of selected) {
      optionDistribution[selKey] = (optionDistribution[selKey] || 0) + 1;
    }
  }

  const correctAnswers = currentRoundAnswers
    .filter((a) => Boolean(a.is_correct))
    .sort((a, b) => a.response_time_ms - b.response_time_ms);

  let fastestPlayer: LiveQuizHostState['fastest_player'] = null;
  if (correctAnswers.length > 0) {
    const fastest = correctAnswers[0];
    const p = participants.find((item) => item.id === fastest.live_quiz_participant_id);
    if (p) {
      fastestPlayer = {
        nickname: p.nickname,
        avatar: p.avatar,
        response_time_sec: Math.round((fastest.response_time_ms / 1000) * 100) / 100,
        points_earned: fastest.points_earned,
      };
    }
  }

  const isRevealed = ['reveal', 'leaderboard', 'finished'].includes(room.status);

  return {
    room: {
      id: room.id,
      title: room.title,
      pin_code: room.pin_code,
      status: room.status,
      time_per_question: room.time_per_question,
      remaining_seconds: computeRemainingSeconds(room),
      current_question_index: room.current_question_index,
      total_questions: totalQuestions,
      has_next_question: room.current_question_index + 1 < totalQuestions,
    },
    participants,
    participants_count: participants.length,
    answered_count: currentRoundAnswers.length,
    correct_this_round: correctAnswers.length,
    fastest_player: fastestPlayer,
    option_distribution: optionDistribution,
    current_question: currentQuestion
      ? {
          id: currentQuestion.id,
          category_name: currentQuestion.topic || 'Umum',
          question_text: currentQuestion.question_text,
          image_url: currentQuestion.image_url,
          question_type: currentQuestion.question_type,
          options,
          correct_answers: isRevealed ? safeJsonParse<string[]>(currentQuestion.correct_answers, []) : [],
          explanation: isRevealed ? currentQuestion.explanation : null,
        }
      : null,
  };
}

export async function buildPlayerPayload(
  db: D1Database,
  roomId: number,
  participantId: number
): Promise<LiveQuizPlayerState | null> {
  const room = await getRoomRow(db, roomId);
  if (!room) return null;

  const questionIds = safeJsonParse<number[]>(room.question_ids, []);
  const currentQuestion = await getCurrentQuestion(db, room);

  const [participantsRes, myAnswerRow] = await Promise.all([
    db
      .prepare(
        `SELECT * FROM live_quiz_participants
         WHERE live_quiz_room_id = ?
         ORDER BY total_score DESC, correct_count DESC, id ASC`
      )
      .bind(room.id)
      .all<ParticipantRow>(),
    db
      .prepare(
        'SELECT * FROM live_quiz_answers WHERE live_quiz_participant_id = ? AND question_index = ?'
      )
      .bind(participantId, room.current_question_index)
      .first<AnswerRow>(),
  ]);

  const allParticipants = participantsRes.results || [];
  const meIndex = allParticipants.findIndex((p) => p.id === participantId);
  if (meIndex === -1) return null;

  const me = allParticipants[meIndex];
  const aheadPlayer =
    meIndex > 0
      ? {
          nickname: allParticipants[meIndex - 1].nickname,
          score_diff: Math.max(0, allParticipants[meIndex - 1].total_score - me.total_score),
        }
      : null;

  const isRevealed = ['reveal', 'leaderboard', 'finished'].includes(room.status);

  return {
    room: {
      id: room.id,
      title: room.title,
      pin_code: room.pin_code,
      status: room.status,
      time_per_question: room.time_per_question,
      remaining_seconds: computeRemainingSeconds(room),
      current_question_index: room.current_question_index,
      total_questions: questionIds.length,
    },
    me: {
      id: me.id,
      nickname: me.nickname,
      avatar: me.avatar,
      total_score: me.total_score,
      current_streak: me.current_streak,
      max_streak: me.max_streak,
      correct_count: me.correct_count,
      rank: meIndex + 1,
      total_players: allParticipants.length,
      ahead_player: aheadPlayer,
    },
    my_answer: myAnswerRow
      ? {
          has_answered: true,
          selected_answers: safeJsonParse<string[]>(myAnswerRow.selected_answers, []),
          response_time_sec: Math.round((myAnswerRow.response_time_ms / 1000) * 100) / 100,
          is_correct: isRevealed ? Boolean(myAnswerRow.is_correct) : null,
          base_points: isRevealed ? myAnswerRow.base_points : null,
          streak_bonus: isRevealed ? myAnswerRow.streak_bonus : null,
          points_earned: isRevealed ? myAnswerRow.points_earned : null,
        }
      : { has_answered: false },
    leaderboard: allParticipants.slice(0, 10).map((p, idx) => ({
      id: p.id,
      rank: idx + 1,
      nickname: p.nickname,
      avatar: p.avatar,
      total_score: p.total_score,
      current_streak: p.current_streak,
      max_streak: p.max_streak,
      correct_count: p.correct_count,
      is_me: p.id === me.id,
    })),
    current_question: currentQuestion
      ? {
          id: currentQuestion.id,
          category_name: currentQuestion.topic || 'Umum',
          question_text: currentQuestion.question_text,
          image_url: currentQuestion.image_url,
          question_type: currentQuestion.question_type,
          options: safeJsonParse<QuestionOption[]>(currentQuestion.options, []),
          correct_answers: isRevealed ? safeJsonParse<string[]>(currentQuestion.correct_answers, []) : [],
          explanation: isRevealed ? currentQuestion.explanation : null,
        }
      : null,
  };
}
