import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { LEGAL } from '../../../shared/legal';
import AuthenticatedLayout from '../../layouts/AuthenticatedLayout';
import { useAuth } from '../../context/AuthContext';
import { apiFetch } from '../../lib/api';
import { usePwaInstall } from '../../lib/pwa';
import { formatRupiah } from '../../../shared/event';
import type { ParticipantProgressStats } from '../../../shared/participantStats';
import type { GlobalLeaderboardPayload, LeaderboardCategory, LeaderboardEntry } from '../../../shared/leaderboard';
import {
  FREE_MODULES,
  STUDY_ARTICLES,
  type StudyArticleItem,
  type StudyModuleItem,
} from '../../data/participantContent';

interface ParticipantHomeResponse extends ParticipantProgressStats {
  counts: {
    owned_packages: number;
    available_packages: number;
    purchase_history: number;
    bank_questions?: number;
  };
  my_packages: {
    id: number;
    title: string;
    badge: string | null;
    duration_minutes: number;
    questions_count: number;
    expires_at: string | null;
  }[];
  purchases: {
    id: number;
    simulation_id: number | null;
    simulation_title: string;
    variant_name: string | null;
    source: string;
    amount: number;
    attempts: number | null;
    created_at: string;
  }[];
  featured_packages: {
    id: number;
    title: string;
    description: string | null;
    badge: string | null;
    price_label: string;
    duration_minutes: number;
    questions_count: number;
  }[];
  leaderboard?: GlobalLeaderboardPayload;
}

interface SpotlightSlide {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  highlights: string[];
  ctaLabel: string;
  ctaTo: string;
  gradient: string;
  previewTitle: string;
  previewRows: { label: string; value: string; accent: string }[];
}

type MainMenuTab = 'menu' | 'layanan';
type ContentTab = 'leaderboard' | 'modul' | 'artikel';

const LEADERBOARD_TABS: { key: LeaderboardCategory; label: string; subtitle: string }[] = [
  { key: 'most_active', label: 'Paling Rajin', subtitle: 'Soal terbanyak yang dijawab dalam 30 hari terakhir.' },
  { key: 'streak', label: 'Streak', subtitle: 'Hari latihan berturut-turut terpanjang.' },
  { key: 'most_sessions', label: 'Paling Ambis', subtitle: 'Sesi Try Out terbanyak yang diselesaikan.' },
  { key: 'accuracy', label: 'Akurasi', subtitle: 'Persentase skor rata-rata tertinggi.' },
];

export default function ParticipantHome() {
  const { user } = useAuth();
  const [data, setData] = useState<ParticipantHomeResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const [menuTab, setMenuTab] = useState<MainMenuTab>('menu');
  const [contentTab, setContentTab] = useState<ContentTab>('leaderboard');
  const [lbTab, setLbTab] = useState<LeaderboardCategory>('most_active');

  const [slideIdx, setSlideIdx] = useState(0);
  const [sliderPaused, setSliderPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const [showPurchases, setShowPurchases] = useState(false);
  const [showMyPackages, setShowMyPackages] = useState(false);
  const [showPwaHelp, setShowPwaHelp] = useState(false);
  const [activeModule, setActiveModule] = useState<StudyModuleItem | null>(null);
  const [activeArticle, setActiveArticle] = useState<StudyArticleItem | null>(null);
  const pwa = usePwaInstall();

  useEffect(() => {
    apiFetch<ParticipantHomeResponse>('/api/participant/home')
      .then((res) => setData(res))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);

  const counts = data?.counts ?? { owned_packages: 0, available_packages: 0, purchase_history: 0, bank_questions: 755 };
  const tryout = data?.tryout ?? { total_completed: 0, completed_this_week: 0, target: 50, progress_percent: 0 };
  const streak = data?.streak ?? { days: 0, target: 14, consistency_percent: 0, on_fire: false };
  const study = data?.study_activity ?? { days: [], total_minutes_week: 0, avg_minutes_per_day: 0 };
  const featuredMain = data?.featured_packages?.[0] ?? null;

  const slides: SpotlightSlide[] = useMemo(() => {
    const bankTotal = counts.bank_questions || 755;
    const list: SpotlightSlide[] = [
      {
        id: 'bank-soal-2026',
        badge: 'UPDATE TERBARU',
        title: `Bank Soal SKD CPNS Kini ${bankTotal.toLocaleString('id-ID')} Butir Standar CAT BKN`,
        subtitle:
          '100% format 5 opsi A–E: TWK Bahasa Negara & HOTS, TIU Analogi Kalimat, Deret, Figural Ketidaksamaan, serta TKP Anti-Radikalisme berbobot 1–5 poin.',
        highlights: ['Gratis & Premium', 'Soal Dinamis Anti-Bocor'],
        ctaLabel: 'Mulai Try Out Sekarang',
        ctaTo: '/simulasi',
        gradient: 'from-slate-900 via-slate-800 to-blue-950',
        previewTitle: 'Komposisi Bank Soal',
        previewRows: [
          { label: 'TWK (Wawasan Kebangsaan)', value: '130 soal', accent: 'bg-rose-400' },
          { label: 'TIU (Verbal, Numerik, Figural)', value: '485 soal', accent: 'bg-amber-400' },
          { label: 'TKP (Berbobot 1–5 Poin)', value: '140 soal', accent: 'bg-emerald-400' },
        ],
      },
    ];

    if (featuredMain) {
      list.push({
        id: `featured-${featuredMain.id}`,
        badge: featuredMain.badge || 'PAKET UNGGULAN',
        title: featuredMain.title,
        subtitle:
          featuredMain.description ||
          `Latihan simulasi ${featuredMain.questions_count} soal berdurasi ${featuredMain.duration_minutes} menit lengkap dengan pembahasan & analisis ambang batas SKD.`,
        highlights: [`${featuredMain.questions_count} Soal`, `${featuredMain.duration_minutes} Menit`, featuredMain.price_label],
        ctaLabel: 'Kerjakan Paket Ini',
        ctaTo: '/simulasi',
        gradient: 'from-indigo-700 via-purple-700 to-fuchsia-700',
        previewTitle: 'Detail Simulasi',
        previewRows: [
          { label: 'Jumlah Soal', value: `${featuredMain.questions_count} butir`, accent: 'bg-sky-300' },
          { label: 'Durasi Ujian', value: `${featuredMain.duration_minutes} menit`, accent: 'bg-amber-300' },
          { label: 'Akses Paket', value: featuredMain.price_label, accent: 'bg-emerald-300' },
        ],
      });
    }

    list.push(
      {
        id: 'passing-grade',
        badge: 'INFO RESMI SKD',
        title: 'Kenali Ambang Batas Resmi CAT SKD CPNS Sebelum Mulai Latihan',
        subtitle:
          'Pastikan ketiga subtes melampaui passing grade agar status kelulusan aman: TWK 65, TIU 80, dan TKP 166 dalam 100 menit.',
        highlights: ['110 Soal Resmi', 'Analisis Subtes Otomatis'],
        ctaLabel: 'Buka Materi & Kisi-Kisi',
        ctaTo: '/resources',
        gradient: 'from-emerald-700 via-teal-700 to-cyan-700',
        previewTitle: 'Ambang Batas Umum',
        previewRows: [
          { label: 'TWK (30 soal · maks 150)', value: 'PG 65', accent: 'bg-white' },
          { label: 'TIU (35 soal · maks 175)', value: 'PG 80', accent: 'bg-amber-300' },
          { label: 'TKP (45 soal · maks 225)', value: 'PG 166', accent: 'bg-lime-300' },
        ],
      },
      {
        id: 'voucher-guide',
        badge: 'LAYANAN PESERTA',
        title: 'Punya Kode Aktivasi atau Ingin Latihan Fokus Per Subtes?',
        subtitle:
          'Tersedia paket Full SKD, TWK Saja, TIU Saja, dan TKP Saja. Masukkan kode aktivasi Anda di halaman Try Out untuk langsung membuka akses.',
        highlights: ['Aktivasi Instan', 'Pembahasan Lengkap'],
        ctaLabel: 'Masukkan Kode Aktivasi',
        ctaTo: '/simulasi',
        gradient: 'from-amber-600 via-orange-600 to-rose-600',
        previewTitle: 'Pilihan Paket Tersedia',
        previewRows: [
          { label: 'Paket Aktif Tersedia', value: `${counts.available_packages} paket`, accent: 'bg-white' },
          { label: 'Paket Saya', value: `${counts.owned_packages} aktif`, accent: 'bg-emerald-300' },
          { label: 'Butuh Bantuan?', value: 'Pusat FAQ', accent: 'bg-sky-200' },
        ],
      }
    );

    return list;
  }, [counts.available_packages, counts.bank_questions, counts.owned_packages, featuredMain]);

  useEffect(() => {
    if (sliderPaused || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [sliderPaused, slides.length]);

  const currentSlide = slides[slideIdx % slides.length] ?? slides[0];

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setSliderPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const startX = touchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    touchStartX.current = null;
    setSliderPaused(false);
    if (startX === null || endX === null) return;
    const delta = endX - startX;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) {
      setSlideIdx((prev) => (prev + 1) % slides.length);
    } else {
      setSlideIdx((prev) => (prev - 1 + slides.length) % slides.length);
    }
  };

  const handlePwaTileClick = async () => {
    const res = await pwa.triggerInstall();
    if (res === 'ios' || res === 'unavailable') {
      setShowPwaHelp(true);
    }
  };

  const scrollToProgress = () => {
    document.getElementById('perkembangan-belajar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const lbPayload = data?.leaderboard;
  const activeLbMeta = LEADERBOARD_TABS.find((t) => t.key === lbTab) ?? LEADERBOARD_TABS[0];
  const lbList: LeaderboardEntry[] = lbPayload ? lbPayload[lbTab] ?? [] : [];
  const podium1 = lbList[0] ?? null;
  const podium2 = lbList[1] ?? null;
  const podium3 = lbList[2] ?? null;
  const lbRest = lbList.slice(3, 10);

  const maxMinutes = Math.max(20, ...study.days.map((d) => d.minutes));
  const yAxisMax = Math.ceil(maxMinutes / 20) * 20;
  const yTicks = [yAxisMax, Math.round((yAxisMax * 3) / 4), Math.round(yAxisMax / 2), Math.round(yAxisMax / 4), 0];

  return (
    <AuthenticatedLayout>
      <div className="py-6 sm:py-8 max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Sapaan Ringkas */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Halo, {user?.name || 'Peserta'}!
            </h1>
            <p className="text-sm text-slate-500">
              Pilih menu latihan di bawah atau simak informasi terbaru seputar persiapan SKD CPNS.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold">
            <span className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 shadow-sm">
              🔥 Streak: <strong className="text-rose-600">{streak.days} hari</strong>
            </span>
            <span className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 shadow-sm">
              ✅ Try Out: <strong className="text-blue-600">{tryout.total_completed}x</strong>
            </span>
          </div>
        </div>

        {/* ===================== 1. SLIDER INFORMASI (SPOTLIGHT) ===================== */}
        <section
          aria-label="Spotlight Informasi"
          onMouseEnter={() => setSliderPaused(true)}
          onMouseLeave={() => setSliderPaused(false)}
          className="space-y-3"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">Spotlight</h2>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSlideIdx((prev) => (prev - 1 + slides.length) % slides.length)}
                className="w-8 h-8 rounded-full bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 flex items-center justify-center shadow-sm transition"
                aria-label="Slide sebelumnya"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => setSlideIdx((prev) => (prev + 1) % slides.length)}
                className="w-8 h-8 rounded-full bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 flex items-center justify-center shadow-sm transition"
                aria-label="Slide berikutnya"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </button>
            </div>
          </div>

          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className={`relative overflow-hidden rounded-3xl bg-gradient-to-r ${currentSlide.gradient} text-white shadow-md transition-all duration-300 select-none`}
          >
            {/* Dekorasi lingkaran lembut */}
            <div className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 rounded-full bg-white/10 blur-2xl" />
            <div className="pointer-events-none absolute -left-10 -bottom-14 w-48 h-48 rounded-full bg-white/10 blur-2xl" />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-center p-6 sm:p-8">
              <div className="lg:col-span-7 space-y-3.5">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-[11px] font-extrabold uppercase tracking-wider">
                  {currentSlide.badge}
                </span>
                <h3 className="text-xl sm:text-2xl lg:text-[26px] font-extrabold leading-snug tracking-tight">
                  {currentSlide.title}
                </h3>
                <p className="text-sm text-white/90 leading-relaxed max-w-2xl">{currentSlide.subtitle}</p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {currentSlide.highlights.map((h) => (
                    <span
                      key={h}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-300 text-slate-900 font-bold text-xs shadow-sm"
                    >
                      <span className="w-4 h-4 rounded-full bg-emerald-600 text-white inline-flex items-center justify-center text-[10px]">
                        ✓
                      </span>
                      {h}
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    to={currentSlide.ctaTo}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-slate-50 font-bold text-sm shadow-sm transition"
                  >
                    {currentSlide.ctaLabel} →
                  </Link>
                </div>
              </div>

              {/* Kartu pratinjau kanan ala banner referensi */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 p-4 sm:p-5 space-y-3 shadow-inner">
                  <div className="flex items-center justify-between text-xs font-bold text-white/90 border-b border-white/20 pb-2">
                    <span>{currentSlide.previewTitle}</span>
                    <span className="px-2 py-0.5 rounded-full bg-white/20 text-[10px]">Live</span>
                  </div>
                  <div className="space-y-2.5">
                    {currentSlide.previewRows.map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between gap-2 rounded-xl bg-white/15 px-3.5 py-2.5 text-xs sm:text-sm"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${row.accent}`} />
                          <span className="truncate font-medium text-white/95">{row.label}</span>
                        </div>
                        <span className="font-extrabold text-white shrink-0">{row.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Indikator titik slider */}
          <div className="flex items-center justify-center gap-2">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSlideIdx(idx)}
                aria-label={`Lihat slide ${idx + 1}: ${s.title}`}
                className={`h-2 rounded-full transition-all ${
                  idx === slideIdx ? 'w-7 bg-blue-600' : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
        </section>

        {/* ===================== 2. KARTU MENU & LAYANAN (PENGGANTI SIDEBAR) ===================== */}
        <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
          <div className="flex items-center gap-6 px-5 sm:px-6 border-b border-slate-100">
            <button
              type="button"
              onClick={() => setMenuTab('menu')}
              className={`py-3.5 text-sm font-bold border-b-2 transition ${
                menuTab === 'menu'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Menu
            </button>
            <button
              type="button"
              onClick={() => setMenuTab('layanan')}
              className={`py-3.5 text-sm font-bold border-b-2 transition ${
                menuTab === 'layanan'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Layanan
            </button>
          </div>

          {menuTab === 'menu' ? (
            <div className="p-4 sm:p-6 grid grid-cols-4 sm:grid-cols-4 md:grid-cols-8 gap-y-5 gap-x-2 sm:gap-x-3">
              <MenuTile
                to="/simulasi"
                label="Beli Paket"
                badge={counts.available_packages > 0 ? `${counts.available_packages} Paket` : undefined}
                badgeTone="blue"
                tileBg="bg-blue-50 border-blue-100"
                icon={
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 text-blue-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                  </svg>
                }
              />

              <MenuTile
                to="/resources"
                label="Materi SKD"
                tileBg="bg-indigo-50 border-indigo-100"
                icon={
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 text-indigo-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                  </svg>
                }
              />

              <MenuTile
                to="/simulasi"
                label="Try Out"
                tileBg="bg-emerald-50 border-emerald-100"
                icon={
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                }
              />

              <MenuTile
                to="/simulasi"
                label="Drilling Soal"
                badge={`${counts.bank_questions || 755} Soal`}
                badgeTone="rose"
                tileBg="bg-rose-50 border-rose-100"
                icon={
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 text-rose-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m9-9H3m15.364-6.364A9 9 0 115.636 18.364 9 9 0 0118.364 5.636z" />
                  </svg>
                }
              />

              <MenuTile
                to="/simulasi"
                label="Event Try Out"
                tileBg="bg-amber-50 border-amber-100"
                icon={
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 text-amber-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0" />
                  </svg>
                }
              />

              <MenuTile
                onClick={scrollToProgress}
                label="Perkembangan Belajar"
                badge="Baru"
                badgeTone="rose"
                tileBg="bg-violet-50 border-violet-100"
                icon={
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 text-violet-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
                  </svg>
                }
              />

              <MenuTile
                onClick={() => setShowMyPackages(true)}
                label="Paket Saya"
                badge={counts.owned_packages > 0 ? `${counts.owned_packages} Aktif` : undefined}
                badgeTone="emerald"
                tileBg="bg-teal-50 border-teal-100"
                icon={
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 text-teal-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                  </svg>
                }
              />

              <MenuTile
                onClick={() => setContentTab('modul')}
                label="Modul Gratis"
                badge="Gratis"
                badgeTone="emerald"
                tileBg="bg-cyan-50 border-cyan-100"
                icon={
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 text-cyan-700" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                  </svg>
                }
              />
            </div>
          ) : (
            <div className="p-4 sm:p-6 grid grid-cols-3 sm:grid-cols-6 gap-y-5 gap-x-2 sm:gap-x-3">
              <MenuTile
                to="/simulasi"
                label="Kode Aktivasi"
                tileBg="bg-blue-50 border-blue-100"
                icon={
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 text-blue-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 010 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 010-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375z" />
                  </svg>
                }
              />

              <MenuTile
                onClick={() => setShowPurchases(true)}
                label="Riwayat Pembelian"
                badge={counts.purchase_history > 0 ? `${counts.purchase_history}` : undefined}
                badgeTone="blue"
                tileBg="bg-amber-50 border-amber-100"
                icon={
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 text-amber-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
                  </svg>
                }
              />

              <MenuTile
                to="/profile"
                label="Profil & Keamanan"
                tileBg="bg-indigo-50 border-indigo-100"
                icon={
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 text-indigo-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                  </svg>
                }
              />

              <MenuTile
                onClick={handlePwaTileClick}
                label={pwa.standalone ? 'Mode Aplikasi Aktif' : 'Install Aplikasi'}
                badge={pwa.standalone ? 'Aktif' : 'PWA'}
                badgeTone={pwa.standalone ? 'emerald' : 'blue'}
                tileBg="bg-violet-50 border-violet-100"
                icon={
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 text-violet-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
                  </svg>
                }
              />

              <MenuTile
                to="/syarat-ketentuan"
                label="Syarat & Ketentuan"
                tileBg="bg-slate-100 border-slate-200"
                icon={
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 text-slate-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
                  </svg>
                }
              />

              <MenuTile
                to="/kebijakan-privasi"
                label="Kebijakan Privasi"
                tileBg="bg-teal-50 border-teal-100"
                icon={
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 text-teal-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                  </svg>
                }
              />
            </div>
          )}
        </section>

        {/* ===================== 3. TAB KONTEN: LEADERBOARD | MODUL GRATIS | ARTIKEL (TANPA YOUTUBE) ===================== */}
        <section className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/90 p-1.5 shadow-sm grid grid-cols-3 gap-1.5">
            <button
              type="button"
              onClick={() => setContentTab('leaderboard')}
              className={`flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 px-2 sm:px-3 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition ${
                contentTab === 'leaderboard'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22" />
              </svg>
              <span>Leaderboard</span>
            </button>

            <button
              type="button"
              onClick={() => setContentTab('modul')}
              className={`flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 px-2 sm:px-3 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition ${
                contentTab === 'modul'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
              <span><span className="hidden min-[400px]:inline">Modul </span>Gratis</span>
            </button>

            <button
              type="button"
              onClick={() => setContentTab('artikel')}
              className={`flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 px-2 sm:px-3 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition ${
                contentTab === 'artikel'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5" />
              </svg>
              <span>Artikel</span>
            </button>
          </div>

          {/* --- TAB 1: LEADERBOARD CPNS --- */}
          {contentTab === 'leaderboard' && (
            <div className="rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 p-5 sm:p-7 text-white shadow-lg space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-white text-blue-600 flex items-center justify-center shadow-sm shrink-0">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-sky-100">10 besar, 30 hari terakhir</div>
                    <h3 className="text-lg sm:text-xl font-extrabold tracking-tight">Leaderboard CPNS</h3>
                  </div>
                </div>
                {lbPayload?.updated_at && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-medium text-sky-50">
                    🕒 Diperbarui {lbPayload.updated_at}
                  </span>
                )}
              </div>

              {/* Sub-tab 4 metrik */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 rounded-2xl bg-blue-800/25 p-1.5">
                {LEADERBOARD_TABS.map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setLbTab(t.key)}
                    className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-bold transition ${
                      lbTab === t.key
                        ? 'bg-white text-blue-700 shadow-sm'
                        : 'text-blue-100 hover:bg-white/10'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <p className="text-center text-xs sm:text-sm font-medium text-sky-100">{activeLbMeta.subtitle}</p>

              {loading ? (
                <div className="py-12 text-center text-sm text-sky-100 font-semibold">Memuat papan peringkat...</div>
              ) : lbList.length === 0 ? (
                <div className="rounded-2xl bg-white/15 backdrop-blur-sm p-8 text-center space-y-3">
                  <div className="text-3xl">🏆</div>
                  <div className="font-bold text-base">Belum ada peringkat pada kategori ini</div>
                  <p className="text-xs sm:text-sm text-sky-100 max-w-md mx-auto">
                    Jadilah yang pertama menempati Podium #1 dengan menyelesaikan Try Out SKD hari ini!
                  </p>
                  <Link
                    to="/simulasi"
                    className="inline-block px-5 py-2.5 rounded-xl bg-white text-blue-700 hover:bg-blue-50 font-bold text-sm shadow-sm transition"
                  >
                    Mulai Try Out →
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  {/* Kiri: Podium Top 3 */}
                  <div className="lg:col-span-5 flex items-end justify-center gap-3 sm:gap-5 pt-4 pb-2">
                    <PodiumSpot entry={podium2} medal="silver" rankNum={2} />
                    <PodiumSpot entry={podium1} medal="gold" rankNum={1} />
                    <PodiumSpot entry={podium3} medal="bronze" rankNum={3} />
                  </div>

                  {/* Kanan: Peringkat #4 - #10 */}
                  <div className="lg:col-span-7 space-y-2">
                    {lbRest.length > 0 ? (
                      lbRest.map((entry) => (
                        <div
                          key={`${lbTab}-${entry.rank}`}
                          className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-3 transition ${
                            entry.is_me
                              ? 'bg-white text-slate-900 shadow-md'
                              : 'bg-white/15 backdrop-blur-sm text-white hover:bg-white/20'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`w-6 text-center font-extrabold text-sm tabular-nums ${
                                entry.is_me ? 'text-blue-600' : 'text-amber-300'
                              }`}
                            >
                              {entry.rank}
                            </span>
                            <span
                              className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${
                                entry.is_me ? 'bg-blue-100 text-blue-700' : 'bg-white/25 text-white'
                              }`}
                            >
                              {entry.initial}
                            </span>
                            <div className="min-w-0">
                              <div className="font-bold text-sm truncate">{entry.name}</div>
                              <span
                                className={`inline-block mt-0.5 px-2 py-0.5 rounded text-[10px] font-extrabold tracking-wide ${
                                  entry.is_me
                                    ? 'bg-blue-100 text-blue-700'
                                    : 'bg-slate-900/35 text-blue-50'
                                }`}
                              >
                                {entry.badge}
                              </span>
                            </div>
                          </div>
                          <div
                            className={`text-sm font-extrabold tabular-nums shrink-0 ${
                              entry.is_me ? 'text-blue-600' : 'text-amber-200'
                            }`}
                          >
                            {entry.value_label}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="rounded-2xl bg-white/15 backdrop-blur-sm p-6 text-center space-y-2">
                        <p className="text-sm font-semibold text-white">
                          Masih tersedia slot 10 Besar bulan ini!
                        </p>
                        <p className="text-xs text-sky-100">
                          Selesaikan paket Try Out secara rutin untuk menaikkan peringkat Anda di papan nasional.
                        </p>
                        <Link
                          to="/simulasi"
                          className="inline-block mt-1 px-4 py-2 rounded-xl bg-white text-blue-700 font-bold text-xs shadow-sm"
                        >
                          Kerjakan Try Out →
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* --- TAB 2: MODUL GRATIS --- */}
          {contentTab === 'modul' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {FREE_MODULES.map((mod) => (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveModule(mod)}
                  className="group text-left bg-white rounded-2xl border border-slate-200/90 p-4 shadow-sm hover:border-blue-300 hover:shadow transition flex items-start gap-4"
                >
                  <div
                    className={`w-24 h-24 shrink-0 rounded-xl bg-gradient-to-br ${mod.coverGradient} p-2.5 text-white flex flex-col justify-between shadow-sm`}
                  >
                    <span className="inline-block self-start px-1.5 py-0.5 rounded bg-white/25 text-[10px] font-extrabold">
                      {mod.tag}
                    </span>
                    <div className="text-[11px] font-extrabold leading-tight">{mod.coverLabel}</div>
                  </div>
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="text-xs text-slate-400 font-medium">{mod.date}</div>
                    <h4 className="font-bold text-sm text-slate-900 group-hover:text-blue-600 transition line-clamp-2 leading-snug">
                      {mod.title}
                    </h4>
                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-semibold">
                        {mod.edition}
                      </span>
                      {mod.isNew && (
                        <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[11px] font-bold">
                          Terbaru
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 pt-1 text-[11px] text-slate-500">
                      <span>📄 {mod.metaPrimary}</span>
                      <span>✨ {mod.metaSecondary}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* --- TAB 3: ARTIKEL --- */}
          {contentTab === 'artikel' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {STUDY_ARTICLES.map((art) => (
                <button
                  key={art.id}
                  type="button"
                  onClick={() => setActiveArticle(art)}
                  className="group text-left bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm hover:border-blue-300 hover:shadow transition space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className={`px-2.5 py-0.5 rounded-full font-bold ${art.accent}`}>{art.category}</span>
                    <span className="text-slate-400 font-medium">{art.readTime}</span>
                  </div>
                  <h4 className="font-bold text-sm sm:text-base text-slate-900 group-hover:text-blue-600 transition leading-snug">
                    {art.title}
                  </h4>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{art.excerpt}</p>
                  <div className="text-xs font-bold text-blue-600 pt-1">Baca selengkapnya →</div>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* ===================== 4. PERKEMBANGAN BELAJAR (RINGKAS & LENGKAP) ===================== */}
        <section id="perkembangan-belajar" className="space-y-4 pt-2 scroll-mt-20">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-bold text-slate-900">Perkembangan Belajar</h2>
              <p className="text-xs text-slate-500">Pantau progres try out, streak harian, dan waktu belajar 7 hari terakhir.</p>
            </div>
            <Link to="/simulasi" className="shrink-0 whitespace-nowrap pt-0.5 text-xs font-bold text-blue-600 hover:underline">
              Semua Paket →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">Total Try Out</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
                  +{tryout.completed_this_week} minggu ini
                </span>
              </div>
              <div className="text-2xl font-extrabold text-slate-900 tabular-nums">{tryout.total_completed}</div>
              <div>
                <div className="flex justify-between text-[11px] text-slate-500 mb-1">
                  <span>Target {tryout.target} try out</span>
                  <span className="font-bold text-slate-700">{tryout.progress_percent}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: `${tryout.progress_percent}%` }} />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">Try Out Streak</span>
                <span className="px-2 py-0.5 rounded-full bg-orange-50 text-orange-700 text-[11px] font-bold">
                  🔥 {streak.on_fire ? 'On Fire!' : 'Mulai Streak'}
                </span>
              </div>
              <div className="text-2xl font-extrabold text-slate-900 tabular-nums">
                {streak.days} <span className="text-sm font-semibold text-rose-600">Hari</span>
              </div>
              <div>
                <div className="flex justify-between text-[11px] text-slate-500 mb-1">
                  <span>Target {streak.target} hari beruntun</span>
                  <span className="font-bold text-slate-700">{streak.consistency_percent}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-rose-500 to-orange-400"
                    style={{ width: `${streak.consistency_percent}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">Aktivitas 7 Hari</span>
                <span className="text-[11px] font-bold text-blue-600">Rata-rata {study.avg_minutes_per_day}m/hari</span>
              </div>
              <div className="text-2xl font-extrabold text-slate-900 tabular-nums">
                {study.total_minutes_week} <span className="text-sm font-semibold text-slate-500">menit</span>
              </div>
              <div className="flex items-end gap-1.5 h-12 pt-1">
                {study.days.map((d) => {
                  const pct = yAxisMax > 0 ? Math.max(d.minutes > 0 ? 15 : 4, Math.round((d.minutes / yAxisMax) * 100)) : 4;
                  return (
                    <div key={d.date} className="flex-1 flex flex-col items-center gap-1" title={`${d.label}: ${d.minutes} menit`}>
                      <div className="w-full h-9 flex items-end">
                        <div
                          className={`w-full rounded-t ${d.minutes > 0 ? 'bg-blue-600' : 'bg-slate-200'}`}
                          style={{ height: `${pct}%` }}
                        />
                      </div>
                      <span className="text-[10px] text-slate-400">{d.label}</span>
                    </div>
                  );
                })}
              </div>
              <span className="sr-only">Skala maksimum grafik {yTicks[0]} menit</span>
            </div>
          </div>
        </section>
      </div>

      {/* ===================== MODAL: PAKET SAYA ===================== */}
      {showMyPackages && (
        <ModalShell title="Paket Saya" onClose={() => setShowMyPackages(false)}>
          {data && data.my_packages.length > 0 ? (
            <div className="space-y-3">
              {data.my_packages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3.5"
                >
                  <div className="min-w-0">
                    <div className="font-bold text-sm text-slate-900 truncate">{pkg.title}</div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {pkg.questions_count} soal · {pkg.duration_minutes} menit
                      {pkg.expires_at ? ` · Berlaku s.d. ${pkg.expires_at}` : ''}
                    </div>
                  </div>
                  <Link
                    to="/simulasi"
                    onClick={() => setShowMyPackages(false)}
                    className="shrink-0 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold"
                  >
                    Buka →
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 space-y-3">
              <div className="text-3xl">📦</div>
              <p className="text-sm font-semibold text-slate-700">Belum ada paket berbayar aktif</p>
              <p className="text-xs text-slate-500">
                Anda tetap bisa mengerjakan paket Try Out gratis atau memasukkan kode aktivasi di halaman Try Out.
              </p>
              <Link
                to="/simulasi"
                onClick={() => setShowMyPackages(false)}
                className="inline-block px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold"
              >
                Jelajahi Paket Try Out
              </Link>
            </div>
          )}
        </ModalShell>
      )}

      {/* ===================== MODAL: RIWAYAT PEMBELIAN ===================== */}
      {showPurchases && (
        <ModalShell title="Riwayat Pembelian & Aktivasi" onClose={() => setShowPurchases(false)}>
          {data && data.purchases.length > 0 ? (
            <div className="space-y-2.5">
              {data.purchases.map((p) => (
                <div
                  key={p.id}
                  className="rounded-xl border border-slate-200 p-3.5 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="font-bold text-sm text-slate-900 truncate">{p.simulation_title}</div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {p.variant_name || (p.source === 'code' ? 'Kode Aktivasi' : p.source === 'midtrans' ? 'Pembayaran Online' : 'Pemberian Admin')}
                      {p.attempts ? ` · ${p.attempts}x kesempatan` : ''} · {p.created_at}
                    </div>
                  </div>
                  <div className="text-sm font-extrabold text-slate-900 shrink-0 tabular-nums">
                    {p.amount > 0 ? formatRupiah(p.amount) : 'Aktif'}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-sm text-slate-500">Belum ada riwayat pembelian atau aktivasi kode.</div>
          )}
        </ModalShell>
      )}

      {/* ===================== MODAL: READER MODUL GRATIS ===================== */}
      {activeModule && (
        <ModalShell title={activeModule.title} subtitle={`${activeModule.edition} · ${activeModule.date}`} onClose={() => setActiveModule(null)}>
          <div className="space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">{activeModule.summary}</p>
            <div className="space-y-2.5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-blue-700">Poin Kunci Modul</div>
              {activeModule.keyPoints.map((pt, i) => (
                <div key={i} className="flex items-start gap-2.5 rounded-xl bg-slate-50 border border-slate-200/80 p-3 text-sm text-slate-700 leading-relaxed">
                  <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{pt}</span>
                </div>
              ))}
            </div>
            <div className="pt-2 flex justify-end gap-2">
              <Link
                to="/simulasi"
                onClick={() => setActiveModule(null)}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold"
              >
                Langsung Latihan Soal →
              </Link>
            </div>
          </div>
        </ModalShell>
      )}

      {/* ===================== MODAL: READER ARTIKEL ===================== */}
      {activeArticle && (
        <ModalShell title={activeArticle.title} subtitle={`${activeArticle.category} · ${activeArticle.readTime}`} onClose={() => setActiveArticle(null)}>
          <div className="space-y-3.5 text-sm text-slate-700 leading-relaxed">
            {activeArticle.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <div className="pt-2 flex justify-end">
              <Link
                to="/simulasi"
                onClick={() => setActiveArticle(null)}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold"
              >
                Praktikkan di Try Out →
              </Link>
            </div>
          </div>
        </ModalShell>
      )}

      {/* ===================== MODAL: PANDUAN INSTALL PWA ===================== */}
      {showPwaHelp && (
        <ModalShell title={`Pasang Aplikasi ${LEGAL.siteName} (Mode PWA)`} onClose={() => setShowPwaHelp(false)}>
          {pwa.standalone ? (
            <p className="text-sm text-emerald-700 font-semibold">
              Anda sudah menjalankan {LEGAL.siteName} dalam mode aplikasi penuh (PWA)!
            </p>
          ) : (
            <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
              <p>
                Pasang <strong>{LEGAL.siteName}</strong> di layar utama HP atau komputer Anda agar bisa dibuka langsung satu ketukan tanpa address bar browser:
              </p>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1.5">
                <div className="font-bold text-slate-900">Android (Chrome / Edge):</div>
                <p className="text-xs">Ketuk ikon menu <strong>⋮</strong> di kanan atas browser → pilih <strong>Tambahkan ke layar utama / Install app</strong>.</p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1.5">
                <div className="font-bold text-slate-900">iPhone / iPad (Safari):</div>
                <p className="text-xs">Ketuk tombol <strong>Bagikan (Share)</strong> di bawah layar → pilih <strong>Tambah ke Layar Utama (Add to Home Screen)</strong>.</p>
              </div>
            </div>
          )}
        </ModalShell>
      )}
    </AuthenticatedLayout>
  );
}

function MenuTile({
  to,
  onClick,
  label,
  icon,
  badge,
  badgeTone = 'rose',
  tileBg = 'bg-slate-50 border-slate-200/90',
}: {
  to?: string;
  onClick?: () => void;
  label: string;
  icon: React.ReactNode;
  badge?: string;
  badgeTone?: 'rose' | 'blue' | 'emerald';
  tileBg?: string;
}) {
  const badgeColor =
    badgeTone === 'blue'
      ? 'bg-blue-600 text-white'
      : badgeTone === 'emerald'
        ? 'bg-emerald-600 text-white'
        : 'bg-rose-500 text-white';

  const inner = (
    <div className="group flex flex-col items-center text-center gap-1.5 sm:gap-2">
      <div className="relative">
        <div
          className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border shadow-sm group-hover:shadow-md group-hover:-translate-y-0.5 transition flex items-center justify-center ${tileBg}`}
        >
          {icon}
        </div>
        {badge && (
          <span
            className={`absolute -top-2 -right-2 px-1.5 sm:px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-extrabold shadow-sm whitespace-nowrap ${badgeColor}`}
          >
            {badge}
          </span>
        )}
      </div>
      <span className="text-[11px] sm:text-xs font-semibold text-slate-700 group-hover:text-blue-600 transition leading-tight">
        {label}
      </span>
    </div>
  );

  if (to) {
    return (
      <Link to={to} className="focus:outline-none">
        {inner}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} className="focus:outline-none">
      {inner}
    </button>
  );
}

function PodiumSpot({
  entry,
  medal,
  rankNum,
}: {
  entry: LeaderboardEntry | null;
  medal: 'gold' | 'silver' | 'bronze';
  rankNum: 1 | 2 | 3;
}) {
  const isFirst = medal === 'gold';
  const ringStyle =
    medal === 'gold'
      ? 'border-amber-300 bg-amber-400/90 text-slate-900 w-20 h-20 text-2xl'
      : medal === 'silver'
        ? 'border-slate-200 bg-slate-200/90 text-slate-800 w-16 h-16 text-xl'
        : 'border-amber-600 bg-amber-600/85 text-white w-16 h-16 text-xl';

  const badgeBg =
    medal === 'gold'
      ? 'bg-amber-300 text-slate-900'
      : medal === 'silver'
        ? 'bg-slate-200 text-slate-900'
        : 'bg-amber-700 text-white';

  return (
    <div className={`flex flex-col items-center text-center w-24 sm:w-32 ${isFirst ? '-mt-6' : ''}`}>
      <div className="relative">
        <div
          className={`rounded-full border-4 flex items-center justify-center font-extrabold shadow-md ${ringStyle}`}
        >
          {entry ? entry.initial : '–'}
        </div>
        <span
          className={`absolute -top-2.5 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full text-xs font-black flex items-center justify-center shadow ${badgeBg}`}
        >
          {rankNum}
        </span>
      </div>
      <div className="mt-3 font-bold text-xs sm:text-sm text-white truncate max-w-full">
        {entry ? entry.name : 'Kosong'}
      </div>
      <div className="mt-0.5 text-sm sm:text-base font-extrabold text-amber-200 tabular-nums">
        {entry ? entry.value_label : '–'}
      </div>
      {entry && (
        <span className="mt-1 px-2 py-0.5 rounded bg-slate-900/35 text-[10px] font-extrabold tracking-wide text-sky-50">
          {entry.badge}
        </span>
      )}
    </div>
  );
}

function ModalShell({
  title,
  subtitle,
  onClose,
  children,
}: {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-900/45 backdrop-blur-xs" onClick={onClose} />
      <div className="relative z-10 w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-2xl bg-white shadow-xl border border-slate-200">
        <div className="sticky top-0 bg-white/95 backdrop-blur px-5 py-4 border-b border-slate-100 flex items-start justify-between gap-3">
          <div>
            <h3 className="font-bold text-base text-slate-900 leading-snug">{title}</h3>
            {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Tutup"
          >
            ✕
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}
