import { detectSkdSubtest, type SkdSubtest } from './skd';

export type PackagePresetKey = 'skd_full' | 'twk_only' | 'tiu_only' | 'tkp_only';
export type PackagePresetValue = PackagePresetKey | 'custom';
export type QuestionDrawMode = 'per_participant' | 'fixed';

export interface PackagePresetMeta {
  key: PackagePresetKey;
  label: string;
  shortLabel: string;
  badgeText: string;
  description: string;
  defaultDurationMinutes: number;
  defaultPassingScore: number;
  targetQuestions: number;
  subtests: SkdSubtest[];
  compositionSummary: string;
}

export const PACKAGE_PRESET_ORDER: PackagePresetKey[] = [
  'skd_full',
  'twk_only',
  'tiu_only',
  'tkp_only',
];

export const PACKAGE_PRESETS: Record<PackagePresetKey, PackagePresetMeta> = {
  skd_full: {
    key: 'skd_full',
    label: 'Paket Full SKD',
    shortLabel: 'Full SKD',
    badgeText: 'FULL SKD',
    description: 'Simulasi lengkap sesuai standar resmi CAT BKN.',
    defaultDurationMinutes: 100,
    defaultPassingScore: 311,
    targetQuestions: 110,
    subtests: ['TWK', 'TIU', 'TKP'],
    compositionSummary: '30 TWK · 35 TIU · 45 TKP',
  },
  twk_only: {
    key: 'twk_only',
    label: 'Paket TWK Saja',
    shortLabel: 'TWK Saja',
    badgeText: 'TWK',
    description: 'Fokus Tes Wawasan Kebangsaan (Pilar Negara, Bahasa Negara, Nasionalisme, Integritas, Bela Negara).',
    defaultDurationMinutes: 30,
    defaultPassingScore: 65,
    targetQuestions: 30,
    subtests: ['TWK'],
    compositionSummary: '30 TWK',
  },
  tiu_only: {
    key: 'tiu_only',
    label: 'Paket TIU Saja',
    shortLabel: 'TIU Saja',
    badgeText: 'TIU',
    description: 'Fokus Tes Intelegensi Umum (Verbal, Numerik, Figural, Silogisme & Analitis).',
    defaultDurationMinutes: 35,
    defaultPassingScore: 80,
    targetQuestions: 35,
    subtests: ['TIU'],
    compositionSummary: '35 TIU (Numerik, Verbal, Figural, Silogisme)',
  },
  tkp_only: {
    key: 'tkp_only',
    label: 'Paket TKP Saja',
    shortLabel: 'TKP Saja',
    badgeText: 'TKP',
    description: 'Fokus Tes Karakteristik Pribadi berbobot 1–5 poin termasuk Anti-Radikalisme.',
    defaultDurationMinutes: 40,
    defaultPassingScore: 166,
    targetQuestions: 45,
    subtests: ['TKP'],
    compositionSummary: '45 TKP (bobot 1–5 poin)',
  },
};

export interface CategoryStock {
  id: number;
  name: string;
  questions_count: number;
}

export function isStandardPreset(value: unknown): value is PackagePresetKey {
  return typeof value === 'string' && value in PACKAGE_PRESETS;
}

export function normalizeDrawMode(value: unknown): QuestionDrawMode {
  return value === 'per_participant' ? 'per_participant' : 'fixed';
}

export function getPresetLabel(preset: string | null | undefined): string | null {
  if (!preset) return null;
  if (isStandardPreset(preset)) return PACKAGE_PRESETS[preset].shortLabel;
  if (preset === 'custom') return 'Custom';
  return null;
}

/**
 * Bagikan `target` soal secara merata ke kategori-kategori yang cocok (diurutkan `id ASC`),
 * dengan batas maksimum masing-masing `questions_count`. Bila ada kategori yang stoknya
 * kurang dari jatah rata-rata, sisanya dilimpahkan ke kategori lain dalam subtes yang sama.
 */
function distributeAcrossCategories(
  cats: CategoryStock[],
  target: number
): Record<number, number> {
  const result: Record<number, number> = {};
  const sorted = [...cats]
    .filter((c) => c.questions_count > 0)
    .sort((a, b) => a.id - b.id);
  if (sorted.length === 0 || target <= 0) return result;

  let remaining = Math.min(
    target,
    sorted.reduce((sum, c) => sum + c.questions_count, 0)
  );
  for (const c of sorted) result[c.id] = 0;

  while (remaining > 0) {
    const eligible = sorted.filter((c) => result[c.id] < c.questions_count);
    if (eligible.length === 0) break;

    const baseShare = Math.floor(remaining / eligible.length);
    if (baseShare > 0) {
      let distributed = 0;
      for (const c of eligible) {
        const take = Math.min(baseShare, c.questions_count - result[c.id]);
        result[c.id] += take;
        distributed += take;
      }
      remaining -= distributed;
      if (distributed === 0) break;
    } else {
      for (const c of eligible) {
        if (remaining <= 0) break;
        if (result[c.id] < c.questions_count) {
          result[c.id] += 1;
          remaining -= 1;
        }
      }
    }
  }

  for (const key of Object.keys(result)) {
    if (result[Number(key)] <= 0) delete result[Number(key)];
  }
  return result;
}

/**
 * Bangun blueprint komposisi `{ [category_id]: jumlah_soal }` berdasarkan preset
 * dan stok kategori bank soal yang tersedia.
 */
export function resolvePresetBlueprint(
  preset: PackagePresetKey,
  categories: CategoryStock[]
): Record<number, number> {
  const bySubtest: Record<SkdSubtest, CategoryStock[]> = {
    TWK: [],
    TIU: [],
    TKP: [],
  };
  for (const cat of categories) {
    bySubtest[detectSkdSubtest(cat.name)].push(cat);
  }

  const subtestTargets: Partial<Record<SkdSubtest, number>> =
    preset === 'skd_full'
      ? { TWK: 30, TIU: 35, TKP: 45 }
      : preset === 'twk_only'
        ? { TWK: 30 }
        : preset === 'tiu_only'
          ? { TIU: 35 }
          : { TKP: 45 };

  const blueprint: Record<number, number> = {};
  for (const subtest of ['TWK', 'TIU', 'TKP'] as const) {
    const target = subtestTargets[subtest] ?? 0;
    if (target <= 0) continue;
    const partial = distributeAcrossCategories(bySubtest[subtest], target);
    for (const [catId, count] of Object.entries(partial)) {
      blueprint[Number(catId)] = (blueprint[Number(catId)] ?? 0) + count;
    }
  }
  return blueprint;
}

export function parseQuestionBlueprint(raw: string | Record<string, unknown> | null | undefined): Record<number, number> {
  if (!raw) return {};
  let obj: unknown = raw;
  if (typeof raw === 'string') {
    try {
      obj = JSON.parse(raw);
    } catch {
      return {};
    }
  }
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return {};
  const clean: Record<number, number> = {};
  for (const [k, v] of Object.entries(obj as Record<string, unknown>)) {
    const catId = Number(k);
    const count = Math.floor(Number(v));
    if (Number.isInteger(catId) && catId > 0 && Number.isFinite(count) && count > 0) {
      clean[catId] = count;
    }
  }
  return clean;
}

export function totalBlueprintQuestions(blueprint: Record<number, number>): number {
  return Object.values(blueprint).reduce((sum, n) => sum + (Number(n) > 0 ? Math.floor(Number(n)) : 0), 0);
}

/**
 * Jumlah soal efektif sebuah paket:
 * - Mode `per_participant` memakai total blueprint (karena soal ditarik dinamis saat peserta mulai).
 * - Mode `fixed` memakai jumlah soal di `simulation_questions` (fallback ke blueprint bila ada).
 */
export function effectiveQuestionsCount(
  fixedCount: number,
  drawMode: string | null | undefined,
  rawBlueprint: string | null | undefined
): number {
  if (drawMode === 'per_participant') {
    const bpTotal = totalBlueprintQuestions(parseQuestionBlueprint(rawBlueprint));
    if (bpTotal > 0) return bpTotal;
  }
  return Number(fixedCount) || 0;
}

export interface PickQuestionsOptions {
  /**
   * Proporsi (0..1) jatah soal yang diprioritaskan dari kelompok soal terbaru (ID terbesar).
   * Default `0` (acak seragam). Contoh: `0.7` berarti ~70% soal diambil dari kelompok terbaru.
   */
  preferNewestRatio?: number;
  /**
   * Persentase (0..1) ukuran kelompok soal terbaru dari pool yang tersedia.
   * Default `0.4` (40% soal dengan ID terbesar dianggap kelompok terbaru).
   */
  newestPoolFraction?: number;
}

function selectWithRecency(
  ids: number[],
  count: number,
  shuffleFn: <T>(arr: T[]) => T[],
  preferNewestRatio: number,
  newestPoolFraction: number
): number[] {
  if (count <= 0 || ids.length === 0) return [];
  if (ids.length <= count || preferNewestRatio <= 0) {
    return shuffleFn(ids).slice(0, count);
  }

  const ratio = Math.min(1, Math.max(0, preferNewestRatio));
  const fraction = Math.min(1, Math.max(0.1, newestPoolFraction));

  // ID terbesar = soal paling baru ditambahkan ke bank soal
  const sortedDesc = [...ids].sort((a, b) => b - a);
  const recentBucketSize = Math.min(
    sortedDesc.length,
    Math.max(count, Math.ceil(sortedDesc.length * fraction))
  );
  const recentBucket = sortedDesc.slice(0, recentBucketSize);
  const classicBucket = sortedDesc.slice(recentBucketSize);

  const recentTarget = Math.min(recentBucket.length, Math.ceil(count * ratio));
  const classicTarget = count - recentTarget;

  const pickedRecent = shuffleFn(recentBucket).slice(0, recentTarget);
  const pickedClassic = shuffleFn(classicBucket).slice(0, classicTarget);

  const combined = [...pickedRecent, ...pickedClassic];
  if (combined.length < count) {
    const pickedSet = new Set(combined);
    const remaining = sortedDesc.filter((id) => !pickedSet.has(id));
    combined.push(...shuffleFn(remaining).slice(0, count - combined.length));
  }

  return shuffleFn(combined);
}

/**
 * Pilih `count` ID soal dari `poolIds` dengan memprioritaskan soal yang BELUM pernah
 * dikerjakan peserta (`seenIds`). Jika `preferNewestRatio > 0`, porsi soal dari kelompok
 * ID terbaru akan diprioritaskan agar soal SKD terbaru tampil lebih sering.
 * Jika soal belum pernah dilihat tidak cukup, sisanya dilengkapi dari `seenIds`.
 */
export function pickQuestionsPreferringUnseen(
  poolIds: number[],
  seenIds: ReadonlySet<number>,
  count: number,
  shuffleFn: <T>(arr: T[]) => T[],
  options?: PickQuestionsOptions
): number[] {
  if (count <= 0 || poolIds.length === 0) return [];
  const uniquePool = Array.from(new Set(poolIds));
  const unseen = uniquePool.filter((id) => !seenIds.has(id));
  const seen = uniquePool.filter((id) => seenIds.has(id));

  const preferNewestRatio = options?.preferNewestRatio ?? 0;
  const newestPoolFraction = options?.newestPoolFraction ?? 0.4;

  const picked = selectWithRecency(unseen, count, shuffleFn, preferNewestRatio, newestPoolFraction);
  if (picked.length < count && seen.length > 0) {
    picked.push(
      ...selectWithRecency(
        seen,
        count - picked.length,
        shuffleFn,
        preferNewestRatio,
        newestPoolFraction
      )
    );
  }
  return picked;
}
