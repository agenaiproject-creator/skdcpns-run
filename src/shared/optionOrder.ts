/**
 * Pengacakan urutan pilihan jawaban per peserta.
 * Urutan dihitung dari (id sesi, id soal), jadi selalu sama saat halaman dimuat ulang dan saat pembahasan,
 * tetapi berbeda antar peserta/percobaan. Jawaban disimpan sebagai teks opsi, sehingga penilaian tidak terpengaruh.
 */

/** Opsi yang hanya berupa label (mis. "A", "Pilihan B", "Gambar C") merujuk ke gambar soal: urutannya harus tetap. */
const LABEL_ONLY = /^\s*(?:(?:pilihan|opsi|gambar|jawaban)\s*)?\(?[A-E]\)?\.?\s*$/i;
/** Opsi yang merujuk ke opsi lain: harus tetap di posisinya. */
const REFERS_TO_OTHERS =
  /\b(?:semua|seluruh)\s+(?:jawaban|pilihan|opsi)\b|\b(?:jawaban|pilihan|opsi)\s+(?:di\s+atas|tersebut)\b|\btidak\s+ada\s+(?:jawaban|pilihan|opsi)\b|^\s*(?:[A-E]|\d)\s*(?:,\s*[A-E]\s*)*(?:dan|&)\s*[A-E]\b|\bsemua\s+benar\b|\bsemua\s+salah\b/i;

const optionText = (o: unknown): string =>
  typeof o === 'string' ? o : o && typeof o === 'object' ? String((o as { text?: unknown }).text ?? (o as { value?: unknown }).value ?? '') : '';

export function canShuffleOptions(options: readonly unknown[]): boolean {
  if (!Array.isArray(options) || options.length < 2) return false;
  return !options.some((o) => {
    const t = optionText(o);
    return LABEL_ONLY.test(t) || REFERS_TO_OTHERS.test(t);
  });
}

/** FNV-1a 32-bit. */
function hash(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** PRNG mulberry32 (deterministik dari seed). */
function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Urutan opsi untuk satu soal dalam satu sesi ujian.
 * Mengembalikan salinan; urutan asli dipakai bila `enabled` false atau opsi tidak aman diacak.
 */
export function orderOptionsForSession<T>(options: T[], sessionId: number, questionId: number, enabled = true): T[] {
  if (!enabled || !canShuffleOptions(options)) return [...options];
  const rand = mulberry32(hash(`opt:${sessionId}:${questionId}`));
  const arr = [...options];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
