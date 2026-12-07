import { formatWib, sqliteUtcToIso } from '../../shared/datetime';

export { sqliteUtcToIso };

export function safeJsonParse<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/**
 * Format tanggal untuk ditampilkan, selalu dalam WIB.
 * Worker Cloudflare berjalan di UTC, jadi zona waktu wajib dipaksa agar jam tidak mundur 7 jam.
 */
export function formatDateId(iso: string | null | undefined): string {
  return formatWib(iso);
}

export function formatDurationMinutes(startIso: string | null, endIso: string | null): string {
  if (!startIso || !endIso) return '-';
  const diffMs = Math.max(0, new Date(endIso).getTime() - new Date(startIso).getTime());
  const mins = Math.round(diffMs / 60000);
  return `${mins} menit`;
}

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
