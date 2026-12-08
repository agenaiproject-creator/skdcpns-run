/**
 * Fungsi murni untuk menghitung statistik Home Peserta:
 * - Total Tryout & progres target
 * - Tryout Streak (hari berturut-turut di zona waktu WIB / UTC+7)
 * - Aktivitas Belajar 7 hari terakhir (menit per hari, total minggu ini, rata-rata/hari)
 */

const WIB_OFFSET_MS = 7 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
const DAY_LABELS_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

export interface ExamSessionTimingRow {
  started_at: string;
  finished_at: string | null;
  duration_minutes: number;
  status: string;
}

export interface DailyStudyPoint {
  date: string; // YYYY-MM-DD (WIB)
  label: string; // Sen, Sel, ...
  minutes: number;
  sessions: number;
}

export interface ParticipantProgressStats {
  tryout: {
    total_completed: number;
    completed_this_week: number;
    target: number;
    progress_percent: number;
  };
  streak: {
    days: number;
    target: number;
    consistency_percent: number;
    on_fire: boolean;
  };
  study_activity: {
    days: DailyStudyPoint[];
    total_minutes_week: number;
    avg_minutes_per_day: number;
  };
}

export function toWibDateKey(ms: number): string {
  const shifted = new Date(ms + WIB_OFFSET_MS);
  const y = shifted.getUTCFullYear();
  const m = String(shifted.getUTCMonth() + 1).padStart(2, '0');
  const d = String(shifted.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function wibDayLabel(ms: number): string {
  const shifted = new Date(ms + WIB_OFFSET_MS);
  return DAY_LABELS_ID[shifted.getUTCDay()];
}

export function computeSessionMinutes(row: ExamSessionTimingRow): number {
  const startMs = Date.parse(row.started_at);
  if (Number.isNaN(startMs)) return 0;
  if (!row.finished_at) return 0;
  const endMs = Date.parse(row.finished_at);
  if (Number.isNaN(endMs) || endMs <= startMs) return 0;

  const rawMinutes = Math.round((endMs - startMs) / 60_000);
  const maxAllowed = Math.max(1, row.duration_minutes || 100);
  return Math.max(1, Math.min(maxAllowed, rawMinutes));
}

export function computeParticipantProgressStats(
  sessions: ExamSessionTimingRow[],
  nowMs: number = Date.now(),
  tryoutTarget = 50,
  streakTarget = 14
): ParticipantProgressStats {
  const completed = sessions.filter((s) => s.status === 'completed');

  // Siapkan 7 hari terakhir (kronologis, berakhir hari ini WIB)
  const dayPoints: DailyStudyPoint[] = [];
  const dayMap = new Map<string, DailyStudyPoint>();
  for (let offset = 6; offset >= 0; offset--) {
    const dayMs = nowMs - offset * DAY_MS;
    const key = toWibDateKey(dayMs);
    const point: DailyStudyPoint = {
      date: key,
      label: wibDayLabel(dayMs),
      minutes: 0,
      sessions: 0,
    };
    dayPoints.push(point);
    dayMap.set(key, point);
  }

  const activeDayKeys = new Set<string>();
  let completedThisWeek = 0;

  for (const s of completed) {
    const refIso = s.finished_at || s.started_at;
    const refMs = Date.parse(refIso);
    if (Number.isNaN(refMs)) continue;
    const key = toWibDateKey(refMs);
    activeDayKeys.add(key);

    const bucket = dayMap.get(key);
    if (bucket) {
      completedThisWeek += 1;
      bucket.sessions += 1;
      bucket.minutes += computeSessionMinutes(s);
    }
  }

  // Hitung streak: mulai dari hari ini; jika hari ini belum ada ujian, cek mulai kemarin
  const todayKey = toWibDateKey(nowMs);
  const yesterdayKey = toWibDateKey(nowMs - DAY_MS);
  let streakDays = 0;
  let cursorMs = activeDayKeys.has(todayKey) ? nowMs : activeDayKeys.has(yesterdayKey) ? nowMs - DAY_MS : null;

  while (cursorMs !== null) {
    const key = toWibDateKey(cursorMs);
    if (!activeDayKeys.has(key)) break;
    streakDays += 1;
    cursorMs -= DAY_MS;
  }

  const totalMinutesWeek = dayPoints.reduce((acc, p) => acc + p.minutes, 0);
  const avgMinutesPerDay = Math.round(totalMinutesWeek / 7);

  return {
    tryout: {
      total_completed: completed.length,
      completed_this_week: completedThisWeek,
      target: tryoutTarget,
      progress_percent: Math.min(100, Math.round((completed.length / tryoutTarget) * 100)),
    },
    streak: {
      days: streakDays,
      target: streakTarget,
      consistency_percent: Math.min(100, Math.round((streakDays / streakTarget) * 100)),
      on_fire: streakDays >= 3,
    },
    study_activity: {
      days: dayPoints,
      total_minutes_week: totalMinutesWeek,
      avg_minutes_per_day: avgMinutesPerDay,
    },
  };
}
