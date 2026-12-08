/**
 * Aturan akses paket try out (dipakai Worker & UI).
 */

export type AccessType = 'free' | 'paid';
export type DurationMode = 'forever' | 'days' | 'until';

export interface DurationRule {
  mode: DurationMode;
  /** Jumlah hari sejak diaktifkan (mode 'days'). */
  days?: number | null;
  /** Batas akhir ISO (mode 'until'). */
  until?: string | null;
}

export type AccessStatus = 'free' | 'active' | 'expired' | 'locked';

const DAY_MS = 24 * 60 * 60 * 1000;
export const MAX_DURATION_DAYS = 3650;

/** Tanggal "YYYY-MM-DD" (zona WIB) -> ISO akhir hari itu (23:59:59 WIB). */
export function untilDateToIso(date: string): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const d = new Date(`${date}T23:59:59+07:00`);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

/** ISO -> "YYYY-MM-DD" menurut WIB, untuk input tanggal di form. */
export function isoToWibDate(iso: string | null | undefined): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return new Date(d.getTime() + 7 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

/**
 * Validasi & normalisasi aturan masa aktif dari input admin.
 * Mengembalikan pesan error bila tidak valid.
 */
export function normalizeDurationRule(input: {
  mode?: unknown;
  days?: unknown;
  until?: unknown;
}): { rule: DurationRule } | { error: string } {
  const mode = input.mode;
  if (mode === 'forever' || mode === undefined || mode === null || mode === '') {
    return { rule: { mode: 'forever', days: null, until: null } };
  }
  if (mode === 'days') {
    const days = Math.floor(Number(input.days));
    if (!Number.isFinite(days) || days < 1 || days > MAX_DURATION_DAYS) {
      return { error: `Masa aktif harus 1–${MAX_DURATION_DAYS} hari.` };
    }
    return { rule: { mode: 'days', days, until: null } };
  }
  if (mode === 'until') {
    const raw = String(input.until ?? '');
    const iso = /^\d{4}-\d{2}-\d{2}$/.test(raw) ? untilDateToIso(raw) : raw;
    if (!iso || Number.isNaN(new Date(iso).getTime())) {
      return { error: 'Tanggal akhir masa aktif tidak valid.' };
    }
    return { rule: { mode: 'until', days: null, until: new Date(iso).toISOString() } };
  }
  return { error: 'Jenis masa aktif tidak dikenal.' };
}

export function isAccessActive(expiresAt: string | null, hasRow: boolean, now: Date): boolean {
  if (!hasRow) return false;
  if (expiresAt === null) return true;
  return new Date(expiresAt).getTime() > now.getTime();
}

/**
 * Hitung tanggal kedaluwarsa baru saat akses diberikan/ditambah.
 * - Belum punya akses / sudah kedaluwarsa: dihitung dari sekarang.
 * - Masih aktif: diperpanjang dari tanggal kedaluwarsa saat ini (tidak di-reset).
 * - Akses selamanya tidak pernah diperpendek.
 * Mengembalikan null untuk "selamanya".
 */
export function computeNewExpiry(
  rule: DurationRule,
  current: { exists: boolean; expiresAt: string | null },
  now: Date
): string | null {
  if (current.exists && current.expiresAt === null) return null;
  if (rule.mode === 'forever') return null;

  const currentMs =
    current.exists && current.expiresAt !== null ? new Date(current.expiresAt).getTime() : Number.NaN;
  const stillActive = Number.isFinite(currentMs) && currentMs > now.getTime();

  if (rule.mode === 'days') {
    const base = stillActive ? currentMs : now.getTime();
    return new Date(base + (rule.days ?? 0) * DAY_MS).toISOString();
  }

  const untilMs = new Date(rule.until ?? '').getTime();
  const best = stillActive ? Math.max(currentMs, untilMs) : untilMs;
  return new Date(best).toISOString();
}

/** Status akses peserta untuk satu paket. */
export function resolveAccessStatus(
  accessType: AccessType,
  row: { exists: boolean; expiresAt: string | null },
  now: Date
): AccessStatus {
  if (accessType !== 'paid') return 'free';
  if (!row.exists) return 'locked';
  return isAccessActive(row.expiresAt, true, now) ? 'active' : 'expired';
}

/** Label masa aktif yang mudah dibaca, mis. "30 hari sejak diaktifkan". */
export function describeDurationRule(rule: DurationRule, formatDate: (iso: string) => string): string {
  if (rule.mode === 'days') return `${rule.days} hari sejak diaktifkan`;
  if (rule.mode === 'until' && rule.until) return `sampai ${formatDate(rule.until)}`;
  return 'tanpa batas waktu';
}

// ---------- Kode aktivasi ----------

/** Tanpa 0/O/1/I/L agar tidak tertukar saat diketik. */
export const CODE_ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
const CODE_GROUPS = 3;
const CODE_GROUP_LEN = 4;
export const CODE_LENGTH = CODE_GROUPS * CODE_GROUP_LEN;

/** Buat kode acak format "XXXX-XXXX-XXXX" (~59 bit entropi). */
export function generateActivationCode(randomBytes: (n: number) => Uint8Array): string {
  const chars: string[] = [];
  const limit = 256 - (256 % CODE_ALPHABET.length); // rejection sampling agar distribusi merata
  while (chars.length < CODE_LENGTH) {
    for (const b of randomBytes(CODE_LENGTH * 2)) {
      if (b < limit) chars.push(CODE_ALPHABET[b % CODE_ALPHABET.length]);
      if (chars.length === CODE_LENGTH) break;
    }
  }
  return formatCode(chars.join(''));
}

function formatCode(raw: string): string {
  const parts: string[] = [];
  for (let i = 0; i < raw.length; i += CODE_GROUP_LEN) parts.push(raw.slice(i, i + CODE_GROUP_LEN));
  return parts.join('-');
}

/**
 * Rapikan kode ketikan peserta: huruf besar, buang spasi/tanda hubung.
 * Mengembalikan null bila panjang/karakter tidak sesuai format.
 */
export function normalizeActivationCode(input: unknown): string | null {
  const raw = String(input ?? '')
    .toUpperCase()
    .replace(/[\s-]/g, '');
  if (raw.length !== CODE_LENGTH) return null;
  for (const ch of raw) {
    if (!CODE_ALPHABET.includes(ch)) return null;
  }
  return formatCode(raw);
}

/** Sisa hari (dibulatkan ke atas) sampai kedaluwarsa; null bila selamanya. */
export function daysRemaining(expiresAt: string | null, now: Date): number | null {
  if (expiresAt === null) return null;
  return Math.max(0, Math.ceil((new Date(expiresAt).getTime() - now.getTime()) / DAY_MS));
}
