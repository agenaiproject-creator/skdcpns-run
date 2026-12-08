import { Hono } from 'hono';
import type { AppHonoEnv } from '../env';
import { requireAuth } from '../middleware/auth';
import { formatDateId } from '../lib/json';
import { computeParticipantProgressStats, type ExamSessionTimingRow } from '../../shared/participantStats';
import { effectiveQuestionsCount } from '../../shared/packagePresets';

const participantHomeRoutes = new Hono<AppHonoEnv>();
participantHomeRoutes.use('/participant/*', requireAuth);

// Ringkasan Home & Sidebar Peserta (Paket Saya, Paket Tersedia, Riwayat Pembelian, Streak, Aktivitas Belajar)
participantHomeRoutes.get('/participant/home', async (c) => {
  const user = c.get('user');
  const nowIso = new Date().toISOString();

  const [ownedRes, availableRes, salesRes, sessionsRes, featuredRes] = await Promise.all([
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

    // 2 paket unggulan untuk kartu info/promo di kanan Home
    c.env.DB.prepare(
      `SELECT s.id, s.title, s.description, s.badge, s.price_label, s.duration_minutes, s.access_type,
              s.draw_mode, s.question_blueprint,
              (SELECT COUNT(*) FROM simulation_questions sq WHERE sq.simulation_id = s.id) AS questions_count
       FROM simulations s
       WHERE s.is_active = 1
       ORDER BY s.display_order ASC, s.id DESC
       LIMIT 2`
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

  return c.json({
    counts: {
      owned_packages: ownedPackages.length,
      available_packages: availableRes?.cnt || 0,
      purchase_history: purchases.length,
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
    ...progress,
  });
});

export default participantHomeRoutes;
