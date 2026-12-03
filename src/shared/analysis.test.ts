import { describe, expect, it } from 'vitest';
import { buildRanking, buildSessionAnalysis, passingGradeFor, type AnalysisAnswerRow } from './analysis';

const tkpOptions = [
  { key: 'A', text: 'a', points: 1 },
  { key: 'B', text: 'b', points: 5 },
  { key: 'C', text: 'c', points: 3 },
];

function rows(
  count: number,
  base: Partial<AnalysisAnswerRow>,
  correctCount: number
): AnalysisAnswerRow[] {
  return Array.from({ length: count }, (_, i) => ({
    categoryId: 1,
    categoryName: 'Kategori',
    isCorrect: i < correctCount,
    pointsEarned: i < correctCount ? 5 : 0,
    questionPoints: 5,
    options: ['A', 'B', 'C', 'D'],
    answered: true,
    ...base,
  }));
}

describe('passingGradeFor', () => {
  it('uses the official passing grade for the official format', () => {
    expect(passingGradeFor('TWK', 150)).toEqual({ value: 65, adjusted: false });
    expect(passingGradeFor('TIU', 175)).toEqual({ value: 80, adjusted: false });
    expect(passingGradeFor('TKP', 225)).toEqual({ value: 166, adjusted: false });
  });

  it('scales the passing grade proportionally (rounded up) for shorter packages', () => {
    // TWK 10 soal = 50 poin -> 65 * 50 / 150 = 21.67 -> 22
    expect(passingGradeFor('TWK', 50)).toEqual({ value: 22, adjusted: true });
  });
});

describe('buildSessionAnalysis', () => {
  it('groups answers into SKD subtests and checks each passing grade', () => {
    const data = [
      ...rows(30, { categoryId: 6, categoryName: 'Tes Wawasan Kebangsaan (TWK)' }, 14), // 70 >= 65
      ...rows(35, { categoryId: 1, categoryName: 'Quantitative Reasoning' }, 15), // 75 < 80
    ];
    const result = buildSessionAnalysis(data);

    expect(result.subtests.map((s) => s.subtest)).toEqual(['TWK', 'TIU']);
    const [twk, tiu] = result.subtests;
    expect(twk).toMatchObject({ score: 70, maxScore: 150, passingGrade: 65, passed: true, correct: 14 });
    expect(tiu).toMatchObject({ score: 75, maxScore: 175, passingGrade: 80, passed: false });
    expect(result.skdPassed).toBe(false);
  });

  it('uses the highest option weight as the TKP maximum per question', () => {
    const data = rows(
      2,
      { categoryId: 5, categoryName: 'Tes Karakteristik Pribadi (TKP)', options: tkpOptions, questionPoints: 5 },
      0
    ).map((r, i) => ({ ...r, pointsEarned: i === 0 ? 3 : 5, isCorrect: i === 1 }));
    const result = buildSessionAnalysis(data);

    expect(result.subtests[0]).toMatchObject({ subtest: 'TKP', score: 8, maxScore: 10 });
    expect(result.topics[0].percent).toBe(80);
  });

  it('lists the weakest topics first and skips perfect topics', () => {
    const data = [
      ...rows(4, { categoryId: 1, categoryName: 'Quantitative Reasoning' }, 1), // 25%
      ...rows(4, { categoryId: 3, categoryName: 'Penalaran Figural' }, 3), // 75%
      ...rows(2, { categoryId: 4, categoryName: 'Silogisme' }, 2), // 100%
    ];
    const result = buildSessionAnalysis(data);

    expect(result.topics.map((t) => t.percent)).toEqual([25, 75, 100]);
    expect(result.weakestTopics.map((t) => t.name)).toEqual(['Quantitative Reasoning', 'Penalaran Figural']);
  });

  it('reports no SKD pass when there are no answers', () => {
    expect(buildSessionAnalysis([])).toMatchObject({ subtests: [], topics: [], skdPassed: false });
  });
});

describe('buildRanking', () => {
  it('ranks against other participants', () => {
    expect(buildRanking({ above: 2, below: 7, total: 10 })).toEqual({
      rank: 3,
      participants: 11,
      betterThanPercent: 70,
    });
  });

  it('has no percentile when the user is the only participant', () => {
    expect(buildRanking({ above: 0, below: 0, total: 0 })).toEqual({
      rank: 1,
      participants: 1,
      betterThanPercent: null,
    });
  });
});
