import { shuffleArray } from './json';
import {
  pickQuestionsPreferringUnseen,
  type CategoryStock,
} from '../../shared/packagePresets';
import { detectSkdSubtest, type SkdSubtest } from '../../shared/skd';

export async function loadCategoryStock(db: D1Database): Promise<CategoryStock[]> {
  const res = await db
    .prepare(
      `SELECT c.id, c.name, COUNT(q.id) AS questions_count
       FROM categories c
       LEFT JOIN questions q ON q.category_id = c.id
       GROUP BY c.id
       ORDER BY c.id ASC`
    )
    .all<{ id: number; name: string; questions_count: number }>();

  return (res.results || []).map((r) => ({
    id: Number(r.id),
    name: r.name,
    questions_count: Number(r.questions_count) || 0,
  }));
}

/**
 * Ambil seluruh question_id yang pernah dikerjakan peserta (pada sesi simulasi maupun latihan)
 * agar penarikan soal dinamis memprioritaskan soal baru yang belum pernah ditemui.
 */
export async function loadUserSeenQuestionIds(db: D1Database, userId: number): Promise<Set<number>> {
  const res = await db
    .prepare(
      `SELECT DISTINCT ea.question_id
       FROM exam_answers ea
       JOIN exam_sessions es ON es.id = ea.exam_session_id
       WHERE es.user_id = ?`
    )
    .bind(userId)
    .all<{ question_id: number }>();

  return new Set((res.results || []).map((r) => Number(r.question_id)));
}

/**
 * Tarik daftar ID soal berdasarkan blueprint `{ [category_id]: count }`.
 * Urutan blok subtes mengikuti standar CAT BKN: TWK -> TIU -> TKP,
 * sedangkan urutan soal di dalam tiap subtes diacak (dan memprioritaskan soal
 * yang belum pernah dikerjakan peserta bila `seenIds` diberikan).
 */
export async function drawQuestionIdsFromBlueprint(
  db: D1Database,
  blueprint: Record<number, number>,
  options?: {
    seenIds?: ReadonlySet<number>;
    shuffleWithinSubtest?: boolean;
  }
): Promise<number[]> {
  const entries = Object.entries(blueprint)
    .map(([k, v]) => [Number(k), Math.floor(Number(v))] as const)
    .filter(([catId, count]) => Number.isInteger(catId) && catId > 0 && count > 0);

  if (entries.length === 0) return [];

  const catIds = entries.map(([catId]) => catId);
  const placeholders = catIds.map(() => '?').join(',');

  const [catsRes, qRes] = await Promise.all([
    db
      .prepare(`SELECT id, name FROM categories WHERE id IN (${placeholders})`)
      .bind(...catIds)
      .all<{ id: number; name: string }>(),
    db
      .prepare(`SELECT id, category_id FROM questions WHERE category_id IN (${placeholders}) ORDER BY id ASC`)
      .bind(...catIds)
      .all<{ id: number; category_id: number }>(),
  ]);

  const catSubtest = new Map<number, SkdSubtest>();
  for (const c of catsRes.results || []) {
    catSubtest.set(Number(c.id), detectSkdSubtest(c.name));
  }

  const poolByCat = new Map<number, number[]>();
  for (const q of qRes.results || []) {
    const cid = Number(q.category_id);
    const list = poolByCat.get(cid) ?? [];
    list.push(Number(q.id));
    poolByCat.set(cid, list);
  }

  const seenIds = options?.seenIds ?? new Set<number>();
  const shuffleWithin = options?.shuffleWithinSubtest !== false;

  const pickedBySubtest: Record<SkdSubtest, number[]> = {
    TWK: [],
    TIU: [],
    TKP: [],
  };

  for (const [catId, count] of entries) {
    const pool = poolByCat.get(catId) ?? [];
    const picked = pickQuestionsPreferringUnseen(pool, seenIds, count, shuffleArray, {
      preferNewestRatio: 0.7,
      newestPoolFraction: 0.4,
    });
    const st = catSubtest.get(catId) ?? 'TIU';
    pickedBySubtest[st].push(...picked);
  }

  const ordered: number[] = [];
  for (const st of ['TWK', 'TIU', 'TKP'] as const) {
    const list = pickedBySubtest[st];
    if (list.length > 0) {
      ordered.push(...(shuffleWithin ? shuffleArray(list) : list));
    }
  }

  return Array.from(new Set(ordered));
}
