import { describe, expect, it } from 'vitest';
import { computeParticipantProgressStats, computeSessionMinutes } from './participantStats';

describe('participantStats', () => {
  const nowMs = Date.parse('2026-12-08T08:00:00Z'); // 15:00 WIB

  it('returns zeros when participant has no completed sessions', () => {
    const stats = computeParticipantProgressStats([], nowMs);
    expect(stats.tryout.total_completed).toBe(0);
    expect(stats.tryout.completed_this_week).toBe(0);
    expect(stats.tryout.progress_percent).toBe(0);
    expect(stats.streak.days).toBe(0);
    expect(stats.streak.on_fire).toBe(false);
    expect(stats.study_activity.days).toHaveLength(7);
    expect(stats.study_activity.total_minutes_week).toBe(0);
    expect(stats.study_activity.avg_minutes_per_day).toBe(0);
  });

  it('computes consecutive streak, weekly count, and study minutes accurately', () => {
    const stats = computeParticipantProgressStats(
      [
        {
          started_at: '2026-12-08T03:00:00Z',
          finished_at: '2026-12-08T03:45:00Z',
          duration_minutes: 100,
          status: 'completed',
        },
        {
          started_at: '2026-12-07T04:00:00Z',
          finished_at: '2026-12-07T04:25:00Z',
          duration_minutes: 100,
          status: 'completed',
        },
        {
          started_at: '2026-12-06T05:00:00Z',
          finished_at: '2026-12-06T05:30:00Z',
          duration_minutes: 100,
          status: 'completed',
        },
        {
          // Older session outside 7 days
          started_at: '2026-11-20T05:00:00Z',
          finished_at: '2026-11-20T06:00:00Z',
          duration_minutes: 100,
          status: 'completed',
        },
      ],
      nowMs
    );

    expect(stats.tryout.total_completed).toBe(4);
    expect(stats.tryout.completed_this_week).toBe(3);
    expect(stats.tryout.progress_percent).toBe(8);
    expect(stats.streak.days).toBe(3);
    expect(stats.streak.on_fire).toBe(true);
    expect(stats.study_activity.total_minutes_week).toBe(100);
    expect(stats.study_activity.avg_minutes_per_day).toBe(14);
  });

  it('caps session minutes to duration_minutes', () => {
    const mins = computeSessionMinutes({
      started_at: '2026-12-08T01:00:00Z',
      finished_at: '2026-12-08T05:00:00Z',
      duration_minutes: 100,
      status: 'completed',
    });
    expect(mins).toBe(100);
  });
});
