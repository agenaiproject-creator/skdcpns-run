import type { QuestionOption } from './types';
import { SKD_SUBTEST_RULES, detectSkdSubtest, hasWeightedOptionPoints, type SkdSubtest } from './skd';

/**
 * Nilai ambang batas (passing grade) SKD CPNS per subtes.
 * Sesuai ketentuan seleksi CPNS 2023–2024 (KepmenPANRB). Perbarui di sini bila pemerintah
 * menetapkan nilai baru: semua halaman hasil ikut memakai angka ini.
 */
export const SKD_PASSING_GRADE: Record<SkdSubtest, number> = {
  TWK: 65,
  TIU: 80,
  TKP: 166,
};

export const SKD_SUBTEST_ORDER: SkdSubtest[] = ['TWK', 'TIU', 'TKP'];

/** Satu jawaban peserta beserta data soal & kategorinya. */
export interface AnalysisAnswerRow {
  categoryId: number | null;
  categoryName: string | null;
  isCorrect: boolean;
  pointsEarned: number;
  questionPoints: number | null;
  options: QuestionOption[];
  answered: boolean;
}

export interface SubtestAnalysis {
  subtest: SkdSubtest;
  label: string;
  questions: number;
  answered: number;
  correct: number;
  score: number;
  maxScore: number;
  /** Ambang batas yang berlaku untuk paket ini. */
  passingGrade: number;
  /** true jika jumlah soal berbeda dari format resmi sehingga ambang batas disesuaikan proporsional. */
  passingGradeAdjusted: boolean;
  passed: boolean;
}

export interface TopicAnalysis {
  categoryId: number | null;
  name: string;
  subtest: SkdSubtest;
  questions: number;
  correct: number;
  score: number;
  maxScore: number;
  /** Persentase skor terhadap skor maksimal (0–100). */
  percent: number;
}

export interface SessionAnalysis {
  subtests: SubtestAnalysis[];
  topics: TopicAnalysis[];
  /** Lulus semua ambang batas subtes yang ada di paket ini. */
  skdPassed: boolean;
  /** Topik dengan persentase terendah (maks 2), untuk saran latihan. */
  weakestTopics: TopicAnalysis[];
}

/** Skor maksimal yang bisa diraih dari satu soal. */
export function maxPointsForQuestion(options: QuestionOption[], questionPoints: number | null): number {
  if (hasWeightedOptionPoints(options)) {
    const pts = options
      .map((o) => (typeof o === 'object' && o !== null && typeof o.points === 'number' ? o.points : 0))
      .reduce((m, p) => Math.max(m, p), 0);
    return Math.max(0, Math.min(5, Math.round(pts))) || 5;
  }
  return questionPoints && questionPoints > 0 ? questionPoints : 5;
}

/**
 * Ambang batas untuk subtes dengan skor maksimal tertentu. Bila paket memakai format resmi
 * (mis. TWK 30 soal = 150 poin) ambang batas resmi dipakai apa adanya; bila tidak, ambang batas
 * diskalakan proporsional dan dibulatkan ke atas.
 */
export function passingGradeFor(subtest: SkdSubtest, maxScore: number): { value: number; adjusted: boolean } {
  const official = SKD_PASSING_GRADE[subtest];
  const officialMax = SKD_SUBTEST_RULES[subtest].maxSubtestScore;
  if (maxScore === officialMax || maxScore <= 0) {
    return { value: official, adjusted: false };
  }
  return { value: Math.ceil((official * maxScore) / officialMax), adjusted: true };
}

const percentOf = (score: number, max: number) => (max > 0 ? Math.round((score / max) * 100) : 0);

export function buildSessionAnalysis(rows: AnalysisAnswerRow[]): SessionAnalysis {
  const topicMap = new Map<string, TopicAnalysis>();

  for (const row of rows) {
    const key = row.categoryId === null ? 'none' : String(row.categoryId);
    let topic = topicMap.get(key);
    if (!topic) {
      topic = {
        categoryId: row.categoryId,
        name: row.categoryName || 'Tanpa Kategori',
        subtest: detectSkdSubtest(row.categoryName),
        questions: 0,
        correct: 0,
        score: 0,
        maxScore: 0,
        percent: 0,
      };
      topicMap.set(key, topic);
    }
    topic.questions += 1;
    topic.correct += row.isCorrect ? 1 : 0;
    topic.score += Math.max(0, row.pointsEarned);
    topic.maxScore += maxPointsForQuestion(row.options, row.questionPoints);
  }

  const topics = [...topicMap.values()].map((t) => ({ ...t, percent: percentOf(t.score, t.maxScore) }));

  const subtests: SubtestAnalysis[] = [];
  for (const subtest of SKD_SUBTEST_ORDER) {
    const subRows = rows.filter((r) => detectSkdSubtest(r.categoryName) === subtest);
    if (subRows.length === 0) continue;
    const score = subRows.reduce((s, r) => s + Math.max(0, r.pointsEarned), 0);
    const maxScore = subRows.reduce((s, r) => s + maxPointsForQuestion(r.options, r.questionPoints), 0);
    const grade = passingGradeFor(subtest, maxScore);
    subtests.push({
      subtest,
      label: SKD_SUBTEST_RULES[subtest].label,
      questions: subRows.length,
      answered: subRows.filter((r) => r.answered).length,
      correct: subRows.filter((r) => r.isCorrect).length,
      score,
      maxScore,
      passingGrade: grade.value,
      passingGradeAdjusted: grade.adjusted,
      passed: score >= grade.value,
    });
  }

  // Terlemah dulu; bila persentase sama, topik dengan soal lebih banyak (dampak lebih besar) di atas.
  topics.sort((a, b) => a.percent - b.percent || b.questions - a.questions || a.name.localeCompare(b.name));
  const weakestTopics = topics.filter((t) => t.questions > 0 && t.percent < 100).slice(0, 2);

  return {
    subtests,
    topics,
    skdPassed: subtests.length > 0 && subtests.every((s) => s.passed),
    weakestTopics,
  };
}

export interface RankingInfo {
  /** Peringkat (1 = terbaik) dibanding skor terbaik peserta lain di paket yang sama. */
  rank: number;
  participants: number;
  /** Persentase peserta lain yang skornya di bawah peserta ini (0–100), null bila belum ada pembanding. */
  betterThanPercent: number | null;
}

export function buildRanking(others: { above: number; below: number; total: number }): RankingInfo {
  return {
    rank: others.above + 1,
    participants: others.total + 1,
    betterThanPercent: others.total > 0 ? Math.round((others.below / others.total) * 100) : null,
  };
}
