import type { QuestionOption } from './types';

export type SkdSubtest = 'TWK' | 'TIU' | 'TKP';

export interface SkdSubtestRule {
  subtest: SkdSubtest;
  label: string;
  targetQuestions: number;
  maxPointsPerQuestion: number;
  maxSubtestScore: number;
  scoringSummary: string;
  isWeightedOptions: boolean;
}

export const SKD_SUBTEST_RULES: Record<SkdSubtest, SkdSubtestRule> = {
  TWK: {
    subtest: 'TWK',
    label: 'TWK — Tes Wawasan Kebangsaan',
    targetQuestions: 30,
    maxPointsPerQuestion: 5,
    maxSubtestScore: 150,
    scoringSummary: 'Benar = 5 poin, Salah/Kosong = 0 poin (30 soal, maks 150 poin)',
    isWeightedOptions: false,
  },
  TIU: {
    subtest: 'TIU',
    label: 'TIU — Tes Intelegensi Umum',
    targetQuestions: 35,
    maxPointsPerQuestion: 5,
    maxSubtestScore: 175,
    scoringSummary: 'Benar = 5 poin, Salah/Kosong = 0 poin (35 soal, maks 175 poin)',
    isWeightedOptions: false,
  },
  TKP: {
    subtest: 'TKP',
    label: 'TKP — Tes Karakteristik Pribadi',
    targetQuestions: 45,
    maxPointsPerQuestion: 5,
    maxSubtestScore: 225,
    scoringSummary: 'Setiap opsi A–E bernilai 1–5 poin, Kosong = 0 poin (45 soal, maks 225 poin)',
    isWeightedOptions: true,
  },
};

/**
 * Deteksi subtes SKD (TWK / TIU / TKP) berdasarkan nama kategori bank soal.
 */
export function detectSkdSubtest(categoryName: string | null | undefined): SkdSubtest {
  const name = (categoryName || '').toLowerCase();
  if (name.includes('tkp') || name.includes('karakteristik pribadi')) return 'TKP';
  if (name.includes('twk') || name.includes('wawasan kebangsaan')) return 'TWK';
  return 'TIU';
}

export function getSkdSubtestRule(categoryName: string | null | undefined): SkdSubtestRule {
  return SKD_SUBTEST_RULES[detectSkdSubtest(categoryName)];
}

/**
 * Cek apakah opsi soal memiliki bobot poin per opsi (format TKP skala 1-5).
 */
export function hasWeightedOptionPoints(options: QuestionOption[] | null | undefined): boolean {
  if (!Array.isArray(options) || options.length === 0) return false;
  return options.some(
    (opt) => typeof opt === 'object' && opt !== null && typeof opt.points === 'number' && Number.isFinite(opt.points)
  );
}

/**
 * Hapus properti `points` dari opsi sebelum dikirim ke peserta yang sedang ujian (anti-cheat!).
 */
export function stripOptionPoints(options: QuestionOption[]): QuestionOption[] {
  return options.map((opt) => {
    if (typeof opt === 'object' && opt !== null) {
      const { points: _removed, ...rest } = opt;
      return rest;
    }
    return opt;
  });
}

export function getOptionIdentifier(opt: QuestionOption): string {
  if (typeof opt === 'object' && opt !== null) {
    return opt.key || opt.value || opt.text || '';
  }
  return String(opt);
}

export function getOptionLabelText(opt: QuestionOption): string {
  if (typeof opt === 'object' && opt !== null) {
    return opt.text || opt.value || '';
  }
  return String(opt);
}
