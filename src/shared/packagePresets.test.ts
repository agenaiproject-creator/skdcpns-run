import { describe, expect, it } from 'vitest';
import {
  PACKAGE_PRESETS,
  effectiveQuestionsCount,
  parseQuestionBlueprint,
  pickQuestionsPreferringUnseen,
  resolvePresetBlueprint,
  totalBlueprintQuestions,
  type CategoryStock,
} from './packagePresets';

const SAMPLE_CATEGORIES: CategoryStock[] = [
  { id: 1, name: 'Quantitative Reasoning', questions_count: 125 },
  { id: 2, name: 'Lexical Knowledge', questions_count: 125 },
  { id: 3, name: 'Penalaran Figural', questions_count: 120 },
  { id: 4, name: 'Silogisme & Penalaran Analitis', questions_count: 100 },
  { id: 5, name: 'Tes Karakteristik Pribadi (TKP)', questions_count: 140 },
  { id: 6, name: 'Tes Wawasan Kebangsaan (TWK)', questions_count: 130 },
];

describe('packagePresets', () => {
  it('memiliki default durasi & passing grade sesuai standar SKD', () => {
    expect(PACKAGE_PRESETS.skd_full.defaultDurationMinutes).toBe(100);
    expect(PACKAGE_PRESETS.skd_full.defaultPassingScore).toBe(311);
    expect(PACKAGE_PRESETS.twk_only.defaultDurationMinutes).toBe(30);
    expect(PACKAGE_PRESETS.twk_only.defaultPassingScore).toBe(65);
    expect(PACKAGE_PRESETS.tiu_only.defaultDurationMinutes).toBe(35);
    expect(PACKAGE_PRESETS.tiu_only.defaultPassingScore).toBe(80);
    expect(PACKAGE_PRESETS.tkp_only.defaultDurationMinutes).toBe(40);
    expect(PACKAGE_PRESETS.tkp_only.defaultPassingScore).toBe(166);
  });

  it('membangun blueprint Full SKD tepat 110 soal (30 TWK, 35 TIU merata, 45 TKP)', () => {
    const bp = resolvePresetBlueprint('skd_full', SAMPLE_CATEGORIES);
    expect(bp).toEqual({
      6: 30,
      1: 9,
      2: 9,
      3: 9,
      4: 8,
      5: 45,
    });
    expect(totalBlueprintQuestions(bp)).toBe(110);
  });

  it('membangun blueprint masing-masing subtes tunggal dengan tepat', () => {
    expect(resolvePresetBlueprint('twk_only', SAMPLE_CATEGORIES)).toEqual({ 6: 30 });
    expect(resolvePresetBlueprint('tiu_only', SAMPLE_CATEGORIES)).toEqual({ 1: 9, 2: 9, 3: 9, 4: 8 });
    expect(resolvePresetBlueprint('tkp_only', SAMPLE_CATEGORIES)).toEqual({ 5: 45 });
  });

  it('melimpahkan sisa jatah TIU bila salah satu kategori stoknya terbatas', () => {
    const scarce: CategoryStock[] = [
      { id: 1, name: 'Quantitative Reasoning', questions_count: 5 },
      { id: 2, name: 'Lexical Knowledge', questions_count: 20 },
      { id: 3, name: 'Penalaran Figural', questions_count: 20 },
      { id: 4, name: 'Silogisme & Penalaran Analitis', questions_count: 20 },
    ];
    const bp = resolvePresetBlueprint('tiu_only', scarce);
    expect(bp[1]).toBe(5);
    expect(totalBlueprintQuestions(bp)).toBe(35);
  });

  it('memprioritaskan soal belum pernah dikerjakan dan melengkapi dari soal lama bila kurang', () => {
    const identity = <T,>(arr: T[]) => [...arr];
    const pool = [1, 2, 3, 4, 5, 6];
    const seen = new Set([1, 2, 3, 4]);

    // Hanya 2 belum dilihat (5, 6), butuh 4 -> ambil 5, 6 dulu lalu 1, 2
    const picked = pickQuestionsPreferringUnseen(pool, seen, 4, identity);
    expect(picked).toEqual([5, 6, 1, 2]);
    expect(new Set(picked).size).toBe(4);
  });

  it('memprioritaskan ~70% soal terbaru (ID terbesar) ketika preferNewestRatio diaktifkan', () => {
    const identity = <T,>(arr: T[]) => [...arr];
    const pool = Array.from({ length: 100 }, (_, i) => i + 1);

    // 40% terbaru = ID 61..100. Target 10 soal dengan preferNewestRatio 0.7 -> 7 dari 61..100, 3 dari 1..60
    const picked = pickQuestionsPreferringUnseen(pool, new Set(), 10, identity, {
      preferNewestRatio: 0.7,
      newestPoolFraction: 0.4,
    });
    expect(picked).toHaveLength(10);
    expect(new Set(picked).size).toBe(10);
    const newestCount = picked.filter((id) => id >= 61).length;
    expect(newestCount).toBe(7);

    // Bila 30 soal paling baru (71..100) sudah dikerjakan, tetap prioritaskan soal belum dikerjakan berikutnya
    const seenTop30 = new Set(Array.from({ length: 30 }, (_, i) => 71 + i));
    const pickedNext = pickQuestionsPreferringUnseen(pool, seenTop30, 10, identity, {
      preferNewestRatio: 0.7,
      newestPoolFraction: 0.4,
    });
    expect(pickedNext).toHaveLength(10);
    expect(pickedNext.every((id) => !seenTop30.has(id))).toBe(true);
    // 40% terbaru dari 70 unseen (1..70) = 28 soal (43..70) -> harus ambil 7 soal dari 43..70
    expect(pickedNext.filter((id) => id >= 43).length).toBe(7);
  });

  it('menghitung jumlah soal efektif dengan benar untuk mode dinamis vs tetap', () => {
    const bpStr = JSON.stringify({ 6: 30 });
    expect(effectiveQuestionsCount(0, 'per_participant', bpStr)).toBe(30);
    expect(effectiveQuestionsCount(110, 'fixed', null)).toBe(110);
    expect(parseQuestionBlueprint('{"6":30,"bad":-1}')).toEqual({ 6: 30 });
  });
});
