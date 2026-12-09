import { maskName } from './event';
import { computeParticipantProgressStats } from './participantStats';

export type LeaderboardCategory = 'most_active' | 'streak' | 'most_sessions' | 'accuracy';

export interface LeaderboardEntry {
  rank: number;
  name: string;
  initial: string;
  is_me: boolean;
  value: number;
  value_label: string;
  badge: string;
}

export interface GlobalLeaderboardPayload {
  updated_at: string;
  most_active: LeaderboardEntry[];
  streak: LeaderboardEntry[];
  most_sessions: LeaderboardEntry[];
  accuracy: LeaderboardEntry[];
}

export interface LeaderboardUserRow {
  user_id: number;
  name: string;
  has_paid_package: boolean;
  answered_count: number;
  completed_sessions: number;
  total_earned_points: number;
  total_max_points: number;
  sessions: { started_at: string; finished_at: string | null; duration_minutes: number; status: string }[];
}

function formatNumberId(n: number): string {
  return Math.round(n).toLocaleString('id-ID');
}

function getInitial(name: string): string {
  const trimmed = (name || 'P').trim();
  return (trimmed.charAt(0) || 'P').toUpperCase();
}

function resolveTierBadge(row: LeaderboardUserRow): string {
  if (row.has_paid_package) return 'PREMIUM';
  if (row.completed_sessions >= 5) return 'AKTIF';
  return 'PESERTA';
}

function toEntries(
  rows: { row: LeaderboardUserRow; value: number; valueLabel: string }[],
  currentUserId: number,
  limit = 10
): LeaderboardEntry[] {
  return rows
    .filter((item) => item.value > 0)
    .sort((a, b) => b.value - a.value || b.row.answered_count - a.row.answered_count || a.row.user_id - b.row.user_id)
    .slice(0, limit)
    .map((item, idx) => {
      const isMe = item.row.user_id === currentUserId;
      return {
        rank: idx + 1,
        name: isMe ? `${maskName(item.row.name)} (Anda)` : maskName(item.row.name),
        initial: getInitial(item.row.name),
        is_me: isMe,
        value: item.value,
        value_label: item.valueLabel,
        badge: resolveTierBadge(item.row),
      };
    });
}

export function buildGlobalLeaderboard(
  users: LeaderboardUserRow[],
  currentUserId: number,
  updatedAtLabel: string,
  now = new Date()
): GlobalLeaderboardPayload {
  const mostActive = toEntries(
    users.map((row) => ({
      row,
      value: row.answered_count,
      valueLabel: `${formatNumberId(row.answered_count)} soal`,
    })),
    currentUserId
  );

  const streak = toEntries(
    users.map((row) => {
      const stats = computeParticipantProgressStats(row.sessions, now.getTime());
      return {
        row,
        value: stats.streak.days,
        valueLabel: `${stats.streak.days} hari`,
      };
    }),
    currentUserId
  );

  const mostSessions = toEntries(
    users.map((row) => ({
      row,
      value: row.completed_sessions,
      valueLabel: `${formatNumberId(row.completed_sessions)} try out`,
    })),
    currentUserId
  );

  const accuracy = toEntries(
    users
      .filter((row) => row.completed_sessions > 0 && row.total_max_points > 0)
      .map((row) => {
        const pct = Math.min(100, Math.round((row.total_earned_points / row.total_max_points) * 100));
        return {
          row,
          value: pct,
          valueLabel: `${pct}%`,
        };
      }),
    currentUserId
  );

  return {
    updated_at: updatedAtLabel,
    most_active: mostActive,
    streak,
    most_sessions: mostSessions,
    accuracy,
  };
}
