/**
 * Aturan event try out (kuota kesempatan, penahanan pembahasan, ranking).
 */

export const MAX_ATTEMPTS_LIMIT = 100;

/** Normalisasi input admin: kosong/0 = tanpa batas (null). */
export function normalizeMaxAttempts(input: unknown): { value: number | null } | { error: string } {
  if (input === null || input === undefined || input === '' || Number(input) === 0) return { value: null };
  const n = Math.floor(Number(input));
  if (!Number.isFinite(n) || n < 1 || n > MAX_ATTEMPTS_LIMIT) {
    return { error: `Batas kesempatan harus 1–${MAX_ATTEMPTS_LIMIT}, atau kosong untuk tanpa batas.` };
  }
  return { value: n };
}

export function attemptsLeft(maxAttempts: number | null, used: number): number | null {
  if (maxAttempts === null) return null;
  return Math.max(0, maxAttempts - used);
}

/** Pembahasan masih ditahan? (hanya bila diaktifkan & jadwal selesai belum lewat) */
export function isReviewLocked(reviewAfterEnd: boolean, endTime: string | null, now: Date): boolean {
  if (!reviewAfterEnd || !endTime) return false;
  return now.getTime() < new Date(endTime).getTime();
}

/**
 * Samarkan nama untuk ranking publik: "Budi Santoso" -> "Budi S.",
 * "Siti" -> "Sit***", nama kosong -> "Peserta".
 */
export function maskName(name: string | null | undefined): string {
  const parts = String(name ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'Peserta';
  const first = parts[0].slice(0, 20);
  if (parts.length === 1) {
    return first.length <= 3 ? `${first.charAt(0)}***` : `${first.slice(0, 3)}***`;
  }
  return `${first} ${parts[parts.length - 1].charAt(0).toUpperCase()}.`;
}

export interface RankableSession {
  userId: number;
  score: number;
  /** Lama pengerjaan (ms); lebih cepat menang bila skor sama. */
  durationMs: number;
  finishedAt: string;
}

/**
 * Urutkan peserta: skor tertinggi, lalu waktu pengerjaan tercepat, lalu yang selesai lebih dulu.
 * Hanya sesi terbaik tiap peserta yang dihitung.
 */
export function rankBestSessions<T extends RankableSession>(sessions: T[]): (T & { rank: number })[] {
  const cmp = (a: T, b: T) =>
    b.score - a.score || a.durationMs - b.durationMs || a.finishedAt.localeCompare(b.finishedAt);
  const best = new Map<number, T>();
  for (const s of sessions) {
    const cur = best.get(s.userId);
    if (!cur || cmp(s, cur) < 0) best.set(s.userId, s);
  }
  return [...best.values()].sort(cmp).map((s, i) => ({ ...s, rank: i + 1 }));
}

/** Batas kesempatan yang berlaku untuk peserta: kuota dari voucher bila ada, selain itu batas paket. */
export function effectiveAttemptLimit(packageMax: number | null, userQuota: number | null | undefined): number | null {
  return userQuota === null || userQuota === undefined ? packageMax : userQuota;
}

export const MAX_ATTEMPTS_QUOTA = 1000;

export const MAX_PRICE = 100_000_000;

/** Harga varian dari input admin (rupiah, bilangan bulat ≥ 0). Menerima "19.000" atau "Rp 19.000". */
export function normalizePrice(input: unknown): { value: number } | { error: string } {
  const raw = typeof input === 'number' ? String(input) : String(input ?? '').replace(/[^\d]/g, '');
  if (raw === '') return { value: 0 };
  const n = Math.floor(Number(raw));
  if (!Number.isFinite(n) || n < 0 || n > MAX_PRICE) return { error: 'Harga tidak valid.' };
  return { value: n };
}

export function formatRupiah(n: number | null | undefined): string {
  if (!n) return 'Rp 0';
  return `Rp ${Math.round(n).toLocaleString('id-ID')}`;
}

export interface VoucherOption {
  name: string;
  attempts: number | null;
  price: number;
}

/** Label harga paket dari varian voucher aktif: "Rp 5.000" atau "mulai Rp 5.000". */
export function priceLabelFromVariants(variants: VoucherOption[]): string | null {
  if (variants.length === 0) return null;
  const min = Math.min(...variants.map((v) => v.price));
  return variants.length > 1 ? `mulai ${formatRupiah(min)}` : formatRupiah(min);
}

const SAYS_FREE = /\b(gratis|free)\b/i;

/**
 * Rapikan label harga manual yang hanya berisi angka: "5000", "Rp5000", "Rp. 7.000", "rp 25,000" -> "Rp 5.000".
 * Label berisi teks lain (mis. "Mulai 10rb", "Gratis") dibiarkan apa adanya.
 */
export function normalizePriceLabel(label: string): string {
  const m = label.trim().match(/^(?:rp\.?\s*)?(\d{1,3}(?:[.,]\d{3})+|\d+)(?:,-|,00|\.-)?$/i);
  if (!m) return label.trim();
  const n = Number(m[1].replace(/[.,]/g, ''));
  return n > 0 ? formatRupiah(n) : label.trim();
}

/**
 * Label harga yang ditampilkan ke pengunjung.
 * Paket berbayar: dari varian voucher; tanpa varian memakai label manual, kecuali label itu bertuliskan "gratis"
 * (sisa saat paket masih gratis) — maka "Berbayar", agar pembeli tidak tertipu.
 */
export function displayPriceLabel(
  accessType: string | null | undefined,
  variants: VoucherOption[],
  manualLabel: string | null | undefined
): string {
  const manual = normalizePriceLabel(manualLabel || '');
  if (accessType !== 'paid') return manual || 'Gratis';
  return priceLabelFromVariants(variants) || (manual && !SAYS_FREE.test(manual) ? manual : 'Berbayar');
}

/** Badge paket; badge bertuliskan "gratis" disembunyikan pada paket berbayar. */
export function displayBadge(accessType: string | null | undefined, badge: string | null | undefined): string | null {
  const b = badge?.trim() || '';
  if (!b) return null;
  return accessType === 'paid' && SAYS_FREE.test(b) ? null : b;
}

/** Peringatan untuk admin bila teks paket berbayar masih menyebut "gratis". */
export function paidLabelWarnings(
  accessType: string | null | undefined,
  badge: string | null | undefined,
  priceLabel: string | null | undefined
): string[] {
  if (accessType !== 'paid') return [];
  const out: string[] = [];
  if (badge && SAYS_FREE.test(badge)) out.push(`Badge "${badge.trim()}" menyebut gratis, padahal paket ini berbayar (badge tidak akan ditampilkan).`);
  if (priceLabel && SAYS_FREE.test(priceLabel)) {
    out.push(`Label harga "${priceLabel.trim()}" menyebut gratis. Harga diambil dari varian voucher; bila belum ada varian, ditampilkan "Berbayar".`);
  }
  return out;
}

/** "Hemat 1x · Rp 5.000"; jumlah kesempatan ditambahkan bila belum tertulis di nama varian. */
export function voucherOptionLabel(v: VoucherOption): string {
  const named = (v.name.match(/\b(\d+)\s*x\b/i) || [])[1];
  const showAttempts = v.attempts && Number(named) !== v.attempts;
  return `${v.name}${showAttempts ? ` · ${v.attempts}x` : ''} · ${formatRupiah(v.price)}`;
}
