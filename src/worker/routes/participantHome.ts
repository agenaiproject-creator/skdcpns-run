import { Hono } from 'hono';
import type { AppHonoEnv } from '../env';
import { requireAuth } from '../middleware/auth';
import { formatDateId } from '../lib/json';
import { computeParticipantProgressStats, type ExamSessionTimingRow } from '../../shared/participantStats';
import { effectiveQuestionsCount } from '../../shared/packagePresets';
import { buildGlobalLeaderboard, type LeaderboardUserRow } from '../../shared/leaderboard';

const participantHomeRoutes = new Hono<AppHonoEnv>();
participantHomeRoutes.use('/participant/*', requireAuth);

// Ringkasan Home Peserta: Spotlight, Paket Saya, Progres, Riwayat Pembelian, & Leaderboard 30 Hari
participantHomeRoutes.get('/participant/home', async (c) => {
  const user = c.get('user');
  const now = new Date();
  const nowIso = now.toISOString();
  const since30dIso = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString();

  const [
    ownedRes,
    availableRes,
    salesRes,
    sessionsRes,
    featuredRes,
    bankCountRow,
    lbSessionsRes,
    lbAnswersRes,
    lbPaidRes,
  ] = await Promise.all([
    // Paket berbayar/teraktivasi yang dimiliki peserta dan masih aktif
    c.env.DB.prepare(
      `SELECT up.simulation_id AS id, s.title, s.badge, s.duration_minutes, up.expires_at,
              s.draw_mode, s.question_blueprint,
              (SELECT COUNT(*) FROM simulation_questions sq WHERE sq.simulation_id = s.id) AS questions_count
       FROM user_packages up
       JOIN simulations s ON s.id = up.simulation_id
       WHERE up.user_id = ?
         AND s.is_active = 1
         AND (up.expires_at IS NULL OR up.expires_at > ?)
       ORDER BY up.updated_at DESC`
    )
      .bind(user.id, nowIso)
      .all<{
        id: number;
        title: string;
        badge: string | null;
        duration_minutes: number;
        expires_at: string | null;
        draw_mode: string | null;
        question_blueprint: string | null;
        questions_count: number;
      }>(),

    // Total paket try out aktif yang tersedia
    c.env.DB.prepare('SELECT COUNT(*) AS cnt FROM simulations WHERE is_active = 1').first<{ cnt: number }>(),

    // Riwayat pembelian / aktivasi kode milik peserta
    c.env.DB.prepare(
      `SELECT id, simulation_id, simulation_title, variant_name, source, amount, attempts, created_at
       FROM sales
       WHERE user_id = ?
       ORDER BY created_at DESC
       LIMIT 20`
    )
      .bind(user.id)
      .all<{
        id: number;
        simulation_id: number | null;
        simulation_title: string;
        variant_name: string | null;
        source: string;
        amount: number;
        attempts: number | null;
        created_at: string;
      }>(),

    // Seluruh sesi simulasi peserta untuk menghitung Total Tryout, Streak, dan Aktivitas Belajar 7 hari
    c.env.DB.prepare(
      `SELECT started_at, finished_at, duration_minutes, status
       FROM exam_sessions
       WHERE user_id = ? AND simulation_id IS NOT NULL
       ORDER BY id DESC`
    )
      .bind(user.id)
      .all<ExamSessionTimingRow>(),

    // 3 paket unggulan untuk slider Spotlight & promosi
    c.env.DB.prepare(
      `SELECT s.id, s.title, s.description, s.badge, s.price_label, s.duration_minutes, s.access_type,
              s.draw_mode, s.question_blueprint,
              (SELECT COUNT(*) FROM simulation_questions sq WHERE sq.simulation_id = s.id) AS questions_count
       FROM simulations s
       WHERE s.is_active = 1
       ORDER BY s.display_order ASC, s.id DESC
       LIMIT 3`
    ).all<{
      id: number;
      title: string;
      description: string | null;
      badge: string | null;
      price_label: string | null;
      duration_minutes: number;
      access_type: string;
      draw_mode: string | null;
      question_blueprint: string | null;
      questions_count: number;
    }>(),

    // Total soal bank soal saat ini
    c.env.DB.prepare('SELECT COUNT(*) AS cnt FROM questions').first<{ cnt: number }>(),

    // Data sesi 30 hari terakhir (peserta non-admin) untuk Leaderboard CPNS
    c.env.DB.prepare(
      `SELECT es.user_id, u.name, es.started_at, es.finished_at, es.duration_minutes, es.status,
              es.score, es.total_questions
       FROM exam_sessions es
       JOIN users u ON u.id = es.user_id AND u.role != 'admin'
       WHERE es.simulation_id IS NOT NULL
         AND es.started_at >= ?
       ORDER BY es.id DESC`
    )
      .bind(since30dIso)
      .all<{
        user_id: number;
        name: string;
        started_at: string;
        finished_at: string | null;
        duration_minutes: number;
        status: string;
        score: number;
        total_questions: number;
      }>(),

    // Total soal dijawab per peserta dalam 30 hari terakhir
    c.env.DB.prepare(
      `SELECT es.user_id, COUNT(ea.id) AS answered_count
       FROM exam_answers ea
       JOIN exam_sessions es ON es.id = ea.exam_session_id
       JOIN users u ON u.id = es.user_id AND u.role != 'admin'
       WHERE es.simulation_id IS NOT NULL
         AND es.started_at >= ?
         AND ea.selected_answers IS NOT NULL
         AND TRIM(ea.selected_answers) != ''
         AND TRIM(ea.selected_answers) != '[]'
       GROUP BY es.user_id`
    )
      .bind(since30dIso)
      .all<{ user_id: number; answered_count: number }>(),

    // Peserta yang punya paket aktif (untuk badge PREMIUM di leaderboard)
    c.env.DB.prepare(
      `SELECT DISTINCT user_id FROM user_packages WHERE expires_at IS NULL OR expires_at > ?`
    )
      .bind(nowIso)
      .all<{ user_id: number }>(),
  ]);

  const ownedPackages = (ownedRes.results || []).map((p) => ({
    id: p.id,
    title: p.title,
    badge: p.badge,
    duration_minutes: p.duration_minutes,
    questions_count: effectiveQuestionsCount(p.questions_count, p.draw_mode, p.question_blueprint),
    expires_at: p.expires_at ? formatDateId(p.expires_at) : null,
  }));

  const purchases = (salesRes.results || []).map((row) => ({
    id: row.id,
    simulation_id: row.simulation_id,
    simulation_title: row.simulation_title,
    variant_name: row.variant_name,
    source: row.source,
    amount: row.amount,
    attempts: row.attempts,
    created_at: formatDateId(row.created_at),
  }));

  const progress = computeParticipantProgressStats(sessionsRes.results || []);

  // Agregasi Leaderboard 30 Hari
  const paidUserSet = new Set((lbPaidRes.results || []).map((r) => Number(r.user_id)));
  const answeredMap = new Map(
    (lbAnswersRes.results || []).map((r) => [Number(r.user_id), Number(r.answered_count) || 0])
  );
  const lbUserMap = new Map<number, LeaderboardUserRow>();

  for (const s of lbSessionsRes.results || []) {
    const uid = Number(s.user_id);
    let entry = lbUserMap.get(uid);
    if (!entry) {
      entry = {
        user_id: uid,
        name: s.name,
        has_paid_package: paidUserSet.has(uid),
        answered_count: answeredMap.get(uid) ?? 0,
        completed_sessions: 0,
        total_earned_points: 0,
        total_max_points: 0,
        sessions: [],
      };
      lbUserMap.set(uid, entry);
    }
    entry.sessions.push({
      started_at: s.started_at,
      finished_at: s.finished_at,
      duration_minutes: Number(s.duration_minutes) || 0,
      status: s.status,
    });
    if (s.status === 'completed') {
      entry.completed_sessions += 1;
      entry.total_earned_points += Math.max(0, Number(s.score) || 0);
      entry.total_max_points += Math.max(0, (Number(s.total_questions) || 0) * 5);
    }
  }

  const leaderboard = buildGlobalLeaderboard(
    Array.from(lbUserMap.values()),
    user.id,
    formatDateId(nowIso),
    now
  );

  return c.json({
    counts: {
      owned_packages: ownedPackages.length,
      available_packages: availableRes?.cnt || 0,
      purchase_history: purchases.length,
      bank_questions: bankCountRow?.cnt || 0,
    },
    my_packages: ownedPackages,
    purchases,
    featured_packages: (featuredRes.results || []).map((f) => ({
      id: f.id,
      title: f.title,
      description: f.description,
      badge: f.badge,
      price_label: f.price_label || (f.access_type === 'free' ? 'Gratis' : 'Berbayar'),
      duration_minutes: f.duration_minutes,
      questions_count: effectiveQuestionsCount(f.questions_count, f.draw_mode, f.question_blueprint),
    })),
    leaderboard,
    ...progress,
  });
});

export default participantHomeRoutes;
