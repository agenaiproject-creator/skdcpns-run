/** Aturan keamanan akun peserta (dipakai server & tampilan admin). */

/** Jumlah perangkat yang boleh login bersamaan untuk satu akun peserta. */
export const MAX_ACTIVE_DEVICES = 2;

/** Lama log aktivitas akun disimpan. */
export const ACCOUNT_LOG_RETENTION_DAYS = 365;

/** Label perangkat yang mudah dibaca dari User-Agent, mis. "Chrome · Android". */
export function deviceLabelFromUserAgent(ua: string | null | undefined): string {
  const s = ua || '';
  if (!s.trim()) return 'Perangkat tidak dikenal';

  let os = 'Lainnya';
  if (/Android/i.test(s)) os = 'Android';
  else if (/iPhone|iPad|iPod/i.test(s)) os = 'iOS';
  else if (/Windows/i.test(s)) os = 'Windows';
  else if (/Mac OS X|Macintosh/i.test(s)) os = 'macOS';
  else if (/CrOS/i.test(s)) os = 'ChromeOS';
  else if (/Linux/i.test(s)) os = 'Linux';

  let browser = 'Browser';
  if (/Edg\//i.test(s)) browser = 'Edge';
  else if (/OPR\/|Opera/i.test(s)) browser = 'Opera';
  else if (/SamsungBrowser/i.test(s)) browser = 'Samsung Internet';
  else if (/Firefox\//i.test(s)) browser = 'Firefox';
  else if (/Chrome\//i.test(s)) browser = 'Chrome';
  else if (/Safari\//i.test(s)) browser = 'Safari';

  return `${browser} · ${os}`;
}

export interface AccountEventLite {
  event: string;
  device_label: string | null;
  ip: string | null;
  city: string | null;
  created_at: string; // ISO
}

export interface AccountRiskSignal {
  level: 'warning' | 'info';
  message: string;
}

/**
 * Tanda-tanda akun dipakai bersama, dari log 30 hari terakhir.
 * Hanya petunjuk untuk admin — keputusan membekukan akun tetap manual.
 */
export function accountRiskSignals(
  events: AccountEventLite[],
  maxExamSwitches: number,
  now: Date = new Date()
): AccountRiskSignal[] {
  const since7 = now.getTime() - 7 * 86_400_000;
  const since30 = now.getTime() - 30 * 86_400_000;
  const logins30 = events.filter((e) => e.event === 'login' && new Date(e.created_at).getTime() >= since30);
  const logins7 = logins30.filter((e) => new Date(e.created_at).getTime() >= since7);

  const distinct = (list: AccountEventLite[], key: 'city' | 'device_label' | 'ip') =>
    new Set(list.map((e) => (e[key] || '').trim()).filter(Boolean)).size;

  const signals: AccountRiskSignal[] = [];
  const cities7 = distinct(logins7, 'city');
  if (cities7 >= 3) {
    signals.push({ level: 'warning', message: `Login dari ${cities7} kota berbeda dalam 7 hari terakhir.` });
  }
  const devices30 = distinct(logins30, 'device_label');
  if (devices30 >= 4) {
    signals.push({ level: 'warning', message: `${devices30} jenis perangkat berbeda dalam 30 hari terakhir.` });
  }
  const kicked30 = events.filter(
    (e) => e.event === 'device_kicked' && new Date(e.created_at).getTime() >= since30
  ).length;
  if (kicked30 >= 5) {
    signals.push({ level: 'warning', message: `Perangkat saling mengeluarkan ${kicked30} kali dalam 30 hari terakhir.` });
  }
  if (maxExamSwitches >= 3) {
    signals.push({
      level: 'warning',
      message: `Ujian dipindah antar perangkat ${maxExamSwitches} kali dalam satu sesi ujian (indikasi dikerjakan bergantian).`,
    });
  } else if (maxExamSwitches > 0) {
    signals.push({ level: 'info', message: `Ujian pernah dipindah perangkat (maks ${maxExamSwitches} kali per sesi).` });
  }
  return signals;
}
