import type { QuestionOption } from './types';
import { getOptionIdentifier, hasWeightedOptionPoints } from './skd';

/**
 * Pure scoring functions — mendukung skala resmi SKD CPNS:
 * - TWK / TIU: Benar = 5 poin, Salah / Kosong = 0 poin
 * - TKP: Setiap opsi bernilai 1–5 poin, Kosong = 0 poin
 * serta Live Quiz (Kahoot).
 */

export function normalizeAnswers(answers: unknown): string[] {
  if (!Array.isArray(answers)) return [];
  return answers.map((a) => String(a)).sort();
}

export function isAnswerCorrect(selected: unknown, correct: unknown): boolean {
  const s = normalizeAnswers(selected);
  const c = normalizeAnswers(correct);
  if (s.length === 0 || s.length !== c.length) return false;
  return s.every((val, idx) => val === c[idx]);
}

export function calculateCbtPoints(
  selected: unknown,
  correct: unknown,
  questionPoints: number | null | undefined,
  options?: QuestionOption[] | null
): { isCorrect: boolean; pointsEarned: number } {
  const selectedArr = Array.isArray(selected) ? selected.map((v) => String(v)) : [];

  // Mode TKP berbobot 1–5 poin per opsi
  if (hasWeightedOptionPoints(options)) {
    if (selectedArr.length === 0) {
      return { isCorrect: false, pointsEarned: 0 };
    }
    const chosenVal = selectedArr[0];
    const weightedOpts = (options || []).filter(
      (opt): opt is { key?: string; value?: string; text?: string; points: number } =>
        typeof opt === 'object' && opt !== null && typeof opt.points === 'number'
    );
    const maxPts = weightedOpts.reduce((m, o) => Math.max(m, o.points), 5);
    const matched = weightedOpts.find((o) => getOptionIdentifier(o) === chosenVal);
    const pts = matched ? Math.max(0, Math.min(5, Math.round(matched.points))) : 0;
    return {
      isCorrect: pts > 0 && pts >= maxPts,
      pointsEarned: pts,
    };
  }

  // Mode TWK / TIU standar (Benar = 5 poin, Salah/Kosong = 0 poin)
  const ok = isAnswerCorrect(selectedArr, correct);
  const pts = questionPoints && questionPoints > 0 ? questionPoints : 5;
  return {
    isCorrect: ok,
    pointsEarned: ok ? pts : 0,
  };
}

export interface KahootScoreResult {
  isCorrect: boolean;
  basePoints: number;
  streakBonus: number;
  pointsEarned: number;
  newStreak: number;
}

/**
 * Rumus skor ala Kahoot:
 * - Benar: 500–1000 base points berdasarkan kecepatan respons
 * - Streak bonus: 2x (+100), 3x (+200), 4x (+300), 5x+ (+500)
 * - Salah: 0 poin & streak direset ke 0
 */
export function calculateKahootScore(params: {
  selected: unknown;
  correct: unknown;
  responseTimeMs: number;
  timeLimitSeconds: number;
  previousStreak: number;
}): KahootScoreResult {
  const ok = isAnswerCorrect(params.selected, params.correct);
  if (!ok) {
    return {
      isCorrect: false,
      basePoints: 0,
      streakBonus: 0,
      pointsEarned: 0,
      newStreak: 0,
    };
  }

  const timeLimitMs = Math.max(1, params.timeLimitSeconds) * 1000;
  const clampedMs = Math.max(100, Math.min(timeLimitMs, params.responseTimeMs));
  const speedRatio = 1 - clampedMs / (2 * timeLimitMs);
  const basePoints = Math.round(1000 * Math.max(0.5, Math.min(1.0, speedRatio)));

  const newStreak = params.previousStreak + 1;
  let streakBonus = 0;
  if (newStreak === 2) streakBonus = 100;
  else if (newStreak === 3) streakBonus = 200;
  else if (newStreak === 4) streakBonus = 300;
  else if (newStreak >= 5) streakBonus = 500;

  return {
    isCorrect: true,
    basePoints,
    streakBonus,
    pointsEarned: basePoints + streakBonus,
    newStreak,
  };
}
