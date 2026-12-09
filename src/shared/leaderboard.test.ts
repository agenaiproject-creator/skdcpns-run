import { describe, expect, it } from 'vitest';
import { buildGlobalLeaderboard, type LeaderboardUserRow } from './leaderboard';

describe('buildGlobalLeaderboard', () => {
  it('mengurutkan 4 kategori leaderboard dan menyamarkan nama peserta', () => {
    const now = new Date('2026-12-09T08:00:00Z');
    const users: LeaderboardUserRow[] = [
      {
        user_id: 1,
        name: 'Budi Santoso',
        has_paid_package: true,
        answered_count: 320,
        completed_sessions: 3,
        total_earned_points: 1200,
        total_max_points: 1500, // 80%
        sessions: [
          { started_at: '2026-12-09T02:00:00Z', finished_at: '2026-12-09T03:00:00Z', duration_minutes: 100, status: 'completed' },
          { started_at: '2026-12-08T02:00:00Z', finished_at: '2026-12-08T03:00:00Z', duration_minutes: 100, status: 'completed' },
        ],
      },
      {
        user_id: 2,
        name: 'Siti Rahma',
        has_paid_package: false,
        answered_count: 150,
        completed_sessions: 5,
        total_earned_points: 1350,
        total_max_points: 1500, // 90%
        sessions: [
          { started_at: '2026-12-09T01:00:00Z', finished_at: '2026-12-09T02:00:00Z', duration_minutes: 100, status: 'completed' },
        ],
      },
    ];

    const lb = buildGlobalLeaderboard(users, 1, '09 Des 2026, 15.00 WIB', now);

    expect(lb.most_active[0].is_me).toBe(true);
    expect(lb.most_active[0].value).toBe(320);
    expect(lb.most_active[0].badge).toBe('PREMIUM');
    expect(lb.most_active[0].name).toContain('(Anda)');
    expect(lb.most_active[0].name).not.toContain('Budi Santoso');

    expect(lb.streak[0].value).toBe(2);
    expect(lb.most_sessions[0].value).toBe(5);
    expect(lb.most_sessions[0].badge).toBe('AKTIF');
    expect(lb.accuracy[0].value).toBe(90);
    expect(lb.accuracy[0].value_label).toBe('90%');
  });
});
