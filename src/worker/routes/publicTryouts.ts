import { Hono } from 'hono';
import type { AppHonoEnv } from '../env';
import { formatDateId } from '../lib/json';
import { displayBadge, displayPriceLabel, type VoucherOption } from '../../shared/event';
import {
  effectiveQuestionsCount,
  normalizeDrawMode,
  parseQuestionBlueprint,
  totalBlueprintQuestions,
} from '../../shared/packagePresets';

const publicTryoutsRoutes = new Hono<AppHonoEnv>();

function isPackageOpen(sim: {
  is_active: number;
  start_time: string | null;
  end_time: string | null;
}): boolean {
  if (!sim.is_active) return false;
  const now = Date.now();
  if (sim.start_time && now < new Date(sim.start_time).getTime()) return false;
  if (sim.end_time && now > new Date(sim.end_time).getTime()) return false;
  return true;
}

// Katalog publik Paket Try Out untuk Landing Page (tanpa membocorkan token!)
publicTryoutsRoutes.get('/public/tryouts', async (c) => {
  const [pkgsRes, breakdownRes, allCatsRes, qCountRow, pCountRow, variantsRes] = await Promise.all([
    c.env.DB.prepare(
      `SELECT s.id, s.title, s.description, s.badge, s.price_label, s.access_type, s.duration_minutes,
              s.passing_score, s.start_time, s.end_time, s.is_active, s.show_on_landing, s.display_order,
              s.package_preset, s.draw_mode, s.question_blueprint,
              CASE WHEN s.token IS NOT NULL AND TRIM(s.token) != '' THEN 1 ELSE 0 END AS has_token,
              (SELECT COUNT(*) FROM simulation_questions sq WHERE sq.simulation_id = s.id) AS questions_count,
              (SELECT COUNT(DISTINCT es.user_id) FROM exam_sessions es WHERE es.simulation_id = s.id) AS participants_count
       FROM simulations s
       WHERE s.is_active = 1 AND s.show_on_landing = 1
       ORDER BY s.display_order ASC, s.id DESC`
    ).all<{
      id: number;
      title: string;
      description: string | null;
      badge: string | null;
      price_label: string | null;
      access_type: string;
      duration_minutes: number;
      passing_score: number;
      start_time: string | null;
      end_time: string | null;
      is_active: number;
      show_on_landing: number;
      display_order: number;
      package_preset: string | null;
      draw_mode: string | null;
      question_blueprint: string | null;
      has_token: number;
      questions_count: number;
      participants_count: number;
    }>(),
    c.env.DB.prepare(
      `SELECT sq.simulation_id, cat.name AS category_name, COUNT(*) AS cnt
       FROM simulation_questions sq
       JOIN questions q ON q.id = sq.question_id
       JOIN categories cat ON cat.id = q.category_id
       JOIN simulations s ON s.id = sq.simulation_id
       WHERE s.is_active = 1 AND s.show_on_landing = 1
       GROUP BY sq.simulation_id, cat.id
       ORDER BY cat.id ASC`
    ).all<{
      simulation_id: number;
      category_name: string;
      cnt: number;
    }>(),
    c.env.DB.prepare('SELECT id, name FROM categories ORDER BY id ASC').all<{ id: number; name: string }>(),
    c.env.DB.prepare('SELECT COUNT(*) AS cnt FROM questions').first<{ cnt: number }>(),
    c.env.DB.prepare('SELECT COUNT(*) AS cnt FROM users WHERE role = ?').bind('user').first<{ cnt: number }>(),
    c.env.DB.prepare('SELECT simulation_id, name, attempts, price FROM voucher_variants WHERE is_active = 1').all<{
      simulation_id: number;
      name: string;
      attempts: number | null;
      price: number;
    }>(),
  ]);

  // Harga paket berbayar mengikuti varian voucher aktif (mis. "mulai Rp 5.000")
  const variantsBySim = new Map<number, VoucherOption[]>();
  for (const v of variantsRes.results || []) {
    const list = variantsBySim.get(v.simulation_id) ?? [];
    list.push({ name: v.name, attempts: v.attempts, price: Number(v.price) });
    variantsBySim.set(v.simulation_id, list);
  }

  const catNameById = new Map((allCatsRes.results || []).map((cat) => [Number(cat.id), cat.name]));
  const breakdownMap = new Map<number, { name: string; count: number }[]>();
  for (const row of breakdownRes.results || []) {
    const list = breakdownMap.get(row.simulation_id) || [];
    list.push({ name: row.category_name, count: row.cnt });
    breakdownMap.set(row.simulation_id, list);
  }

  const packages = (pkgsRes.results || []).map((s) => {
    const bp = parseQuestionBlueprint(s.question_blueprint);
    const dynamicBreakdown =
      normalizeDrawMode(s.draw_mode) === 'per_participant' && totalBlueprintQuestions(bp) > 0
        ? Object.entries(bp)
            .sort(([a], [b]) => Number(a) - Number(b))
            .map(([catId, cnt]) => ({ name: catNameById.get(Number(catId)) || `Kategori ${catId}`, count: cnt }))
        : breakdownMap.get(s.id) || [];
    return {
    id: s.id,
    title: s.title,
    description: s.description,
    badge: displayBadge(s.access_type, s.badge),
    price_label: displayPriceLabel(s.access_type, variantsBySim.get(s.id) ?? [], s.price_label),
    show_on_landing: Boolean(s.show_on_landing),
    display_order: s.display_order,
    duration_minutes: s.duration_minutes,
    has_token: false,
    passing_score: s.passing_score,
    start_time: s.start_time ? formatDateId(s.start_time) : null,
    end_time: s.end_time ? formatDateId(s.end_time) : null,
    is_open: isPackageOpen(s),
    questions_count: effectiveQuestionsCount(s.questions_count, s.draw_mode, s.question_blueprint),
    participants_count: s.participants_count,
    categories_summary: dynamicBreakdown,
  };
  });

  return c.json({
    packages,
    stats: {
      total_questions: qCountRow?.cnt || 0,
      total_packages: packages.length,
      total_participants: pCountRow?.cnt || 0,
    },
  });
});

export default publicTryoutsRoutes;
