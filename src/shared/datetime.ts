/** Zona waktu resmi aplikasi. Semua jadwal & riwayat ditampilkan dalam WIB agar sama bagi semua peserta. */
export const APP_TIME_ZONE = 'Asia/Jakarta';

const DEFAULT_FORMAT: Intl.DateTimeFormatOptions = {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
};

/**
 * SQLite datetime('now') menyimpan UTC tanpa zona ('YYYY-MM-DD HH:MM:SS').
 * Ubah ke ISO ber-'Z' agar tidak dibaca sebagai jam lokal. Nilai lain dikembalikan apa adanya.
 */
export function sqliteUtcToIso(value: string): string;
export function sqliteUtcToIso(value: string | null | undefined): string | null;
export function sqliteUtcToIso(value: string | null | undefined): string | null {
  if (!value) return null;
  return /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(value) ? `${value.replace(' ', 'T')}Z` : value;
}

const WIB_OFFSET_MS = 7 * 3_600_000;

/** ISO (UTC) -> nilai input datetime-local dalam WIB ("YYYY-MM-DDTHH:MM"). */
export function isoToWibInput(iso: string | null | undefined): string {
  if (!iso) return '';
  const d = new Date(sqliteUtcToIso(iso));
  if (Number.isNaN(d.getTime())) return '';
  return new Date(d.getTime() + WIB_OFFSET_MS).toISOString().slice(0, 16);
}

/** Nilai input datetime-local yang diketik sebagai WIB -> ISO UTC. Kosong/tidak valid -> null. */
export function wibInputToIso(value: string | null | undefined): string | null {
  if (!value || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) return null;
  const d = new Date(`${value}:00+07:00`);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

/**
 * Format tanggal/jam dalam WIB, mis. "12 Des 2026, 10.24 WIB".
 * Tidak bergantung pada zona waktu perangkat/server (Worker Cloudflare berjalan di UTC).
 * Nilai yang tidak valid dikembalikan apa adanya; kosong menjadi '-'.
 */
export function formatWib(
  value: string | null | undefined,
  options: Intl.DateTimeFormatOptions = DEFAULT_FORMAT,
  withSuffix = true
): string {
  if (!value) return '-';
  const d = new Date(sqliteUtcToIso(value));
  if (Number.isNaN(d.getTime())) return value;
  const text = d.toLocaleString('id-ID', { ...options, timeZone: APP_TIME_ZONE });
  return withSuffix && options.hour ? `${text} WIB` : text;
}
