import { describe, expect, it } from 'vitest';
import { calculateCbtPoints, calculateKahootScore, isAnswerCorrect } from './scoring';

describe('CBT & Simulation Scoring', () => {
  it('evaluates single-choice answers accurately', () => {
    expect(isAnswerCorrect(['24'], ['24'])).toBe(true);
    expect(isAnswerCorrect(['16'], ['24'])).toBe(false);
    expect(isAnswerCorrect([], ['24'])).toBe(false);
  });

  it('evaluates multiple-choice answers regardless of order', () => {
    expect(isAnswerCorrect(['Setia', 'Patuh'], ['Patuh', 'Setia'])).toBe(true);
    expect(isAnswerCorrect(['Patuh'], ['Patuh', 'Setia'])).toBe(false);
  });

  it('awards question points when correct and 0 when wrong (TWK/TIU scale 5/0)', () => {
    expect(calculateCbtPoints(['B'], ['B'], 5)).toEqual({ isCorrect: true, pointsEarned: 5 });
    expect(calculateCbtPoints(['A'], ['B'], 5)).toEqual({ isCorrect: false, pointsEarned: 0 });
    expect(calculateCbtPoints([], ['B'], 5)).toEqual({ isCorrect: false, pointsEarned: 0 });
  });

  it('awards 1-5 weighted points per option for TKP and 0 when unanswered', () => {
    const tkpOptions = [
      { text: 'Opsi A', points: 5 },
      { text: 'Opsi B', points: 4 },
      { text: 'Opsi C', points: 3 },
      { text: 'Opsi D', points: 2 },
      { text: 'Opsi E', points: 1 },
    ];
    expect(calculateCbtPoints(['Opsi A'], ['Opsi A'], 5, tkpOptions)).toEqual({ isCorrect: true, pointsEarned: 5 });
    expect(calculateCbtPoints(['Opsi B'], ['Opsi A'], 5, tkpOptions)).toEqual({ isCorrect: false, pointsEarned: 4 });
    expect(calculateCbtPoints(['Opsi E'], ['Opsi A'], 5, tkpOptions)).toEqual({ isCorrect: false, pointsEarned: 1 });
    expect(calculateCbtPoints([], ['Opsi A'], 5, tkpOptions)).toEqual({ isCorrect: false, pointsEarned: 0 });
  });
});

describe('Live Quiz (Kahoot) Scoring', () => {
  it('awards near 1000 points for instant correct answer and 500 at deadline', () => {
    const fast = calculateKahootScore({
      selected: ['B'],
      correct: ['B'],
      responseTimeMs: 100,
      timeLimitSeconds: 20,
      previousStreak: 0,
    });
    expect(fast.isCorrect).toBe(true);
    expect(fast.basePoints).toBeGreaterThanOrEqual(995);
    expect(fast.streakBonus).toBe(0);
    expect(fast.newStreak).toBe(1);

    const slow = calculateKahootScore({
      selected: ['B'],
      correct: ['B'],
      responseTimeMs: 20000,
      timeLimitSeconds: 20,
      previousStreak: 0,
    });
    expect(slow.basePoints).toBe(500);
  });

  it('calculates streak bonus tiers correctly and resets on wrong answer', () => {
    const s2 = calculateKahootScore({
      selected: ['A'],
      correct: ['A'],
      responseTimeMs: 10000,
      timeLimitSeconds: 20,
      previousStreak: 1,
    });
    expect(s2.streakBonus).toBe(100);
    expect(s2.newStreak).toBe(2);

    const s5 = calculateKahootScore({
      selected: ['A'],
      correct: ['A'],
      responseTimeMs: 10000,
      timeLimitSeconds: 20,
      previousStreak: 4,
    });
    expect(s5.streakBonus).toBe(500);
    expect(s5.newStreak).toBe(5);

    const wrong = calculateKahootScore({
      selected: ['C'],
      correct: ['A'],
      responseTimeMs: 1000,
      timeLimitSeconds: 20,
      previousStreak: 4,
    });
    expect(wrong).toEqual({
      isCorrect: false,
      basePoints: 0,
      streakBonus: 0,
      pointsEarned: 0,
      newStreak: 0,
    });
  });
});
