import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AuthenticatedLayout from '../../layouts/AuthenticatedLayout';
import { useAuth } from '../../context/AuthContext';
import { apiFetch } from '../../lib/api';
import { formatRupiah } from '../../../shared/event';
import type { ParticipantProgressStats } from '../../../shared/participantStats';

interface ParticipantHomeResponse extends ParticipantProgressStats {
  counts: {
    owned_packages: number;
    available_packages: number;
    purchase_history: number;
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
}

export default function ParticipantHome() {
  const { user } = useAuth();
  const [data, setData] = useState<ParticipantHomeResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [showPurchases, setShowPurchases] = useState(false);

  useEffect(() => {
    apiFetch<ParticipantHomeResponse>('/api/participant/home')
      .then((res) => setData(res))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);

  const counts = data?.counts ?? { owned_packages: 0, available_packages: 0, purchase_history: 0 };
  const tryout = data?.tryout ?? { total_completed: 0, completed_this_week: 0, target: 50, progress_percent: 0 };
  const streak = data?.streak ?? { days: 0, target: 14, consistency_percent: 0, on_fire: false };
  const study = data?.study_activity ?? { days: [], total_minutes_week: 0, avg_minutes_per_day: 0 };

  const maxMinutes = Math.max(20, ...study.days.map((d) => d.minutes));
  const yAxisMax = Math.ceil(maxMinutes / 20) * 20;
  const yTicks = [yAxisMax, Math.round((yAxisMax * 3) / 4), Math.round(yAxisMax / 2), Math.round(yAxisMax / 4), 0];

  const featuredMain = data?.featured_packages?.[0] ?? null;
  const featuredSecond = data?.featured_packages?.[1] ?? null;

  return (
    <AuthenticatedLayout>
      <div className="py-6 sm:py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Banner Sambutan Ringkas */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 p-6 text-white shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-100">
                Selamat datang kembali
              </p>
              <h1 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight">
                Halo, {user?.name || 'Peserta'}! Siap latihan SKD hari ini?
              </h1>
              <p className="mt-1 text-sm text-blue-100">
                Pantau progres try out, konsistensi belajar, dan akses paket ujian Anda dari satu tempat.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link
                to="/simulasi"
                className="px-4 py-2.5 rounded-xl bg-white text-blue-700 hover:bg-blue-50 font-semibold text-sm shadow-sm transition"
              >
                Mulai Try Out →
              </Link>
              <Link
                to="/resources"
                className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-semibold text-sm transition"
              >
                Panduan SKD
              </Link>
            </div>
          </div>
        </div>

        {/* 3 Kartu Ringkasan Atas: Paket Saya, Paket Tersedia, Riwayat Pembelian */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          <Link
            to="/simulasi"
            className="group bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm hover:border-emerald-300 hover:shadow transition"
          >
            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.7} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
              </svg>
            </div>
            <div className="mt-4 text-3xl font-bold text-slate-900 tabular-nums">
              {loading ? '–' : counts.owned_packages}
            </div>
            <div className="mt-1 flex items-center justify-between text-sm text-slate-500">
              <span>Paket Saya</span>
              <span className="text-xs font-medium text-emerald-600 opacity-0 group-hover:opacity-100 transition">
                Lihat →
              </span>
            </div>
          </Link>

          <Link
            to="/simulasi"
            className="group bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm hover:border-blue-300 hover:shadow transition"
          >
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.7} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
              </svg>
            </div>
            <div className="mt-4 text-3xl font-bold text-slate-900 tabular-nums">
              {loading ? '–' : counts.available_packages}
            </div>
            <div className="mt-1 flex items-center justify-between text-sm text-slate-500">
              <span>Paket Tersedia</span>
              <span className="text-xs font-medium text-blue-600 opacity-0 group-hover:opacity-100 transition">
                Jelajahi →
              </span>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setShowPurchases(true)}
            className="group text-left bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm hover:border-amber-300 hover:shadow transition"
          >
            <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.7} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
              </svg>
            </div>
            <div className="mt-4 text-3xl font-bold text-slate-900 tabular-nums">
              {loading ? '–' : counts.purchase_history}
            </div>
            <div className="mt-1 flex items-center justify-between text-sm text-slate-500">
              <span>Riwayat Pembelian</span>
              <span className="text-xs font-medium text-amber-600 opacity-0 group-hover:opacity-100 transition">
                Detail →
              </span>
            </div>
          </button>
        </div>

        {/* Grid Utama: Kiri (Progres & Grafik Aktivitas) + Kanan (Info / Promo Paket) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
          {/* Kolom Kiri (2/3) */}
          <div className="lg:col-span-2 space-y-5">
            {/* Total Tryout & Tryout Streak */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Total Tryout */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.7} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-slate-500">Total Tryout</div>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <span className="text-2xl font-bold text-slate-900 tabular-nums">
                        {tryout.total_completed}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
                        +{tryout.completed_this_week} minggu ini
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-slate-500">Progress Target</span>
                    <span className="font-bold text-slate-800 tabular-nums">{tryout.progress_percent}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                      style={{ width: `${tryout.progress_percent}%` }}
                    />
                  </div>
                  <div className="mt-1.5 text-[11px] text-slate-400">Target: {tryout.target} tryout</div>
                </div>
              </div>

              {/* Tryout Streak */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.7} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-slate-500">Tryout Streak</div>
                      <div className="mt-1 flex items-baseline gap-1.5">
                        <span className="text-2xl font-bold text-slate-900 tabular-nums">{streak.days}</span>
                        <span className="text-sm font-semibold text-rose-600">Hari</span>
                      </div>
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold shrink-0 ${
                      streak.on_fire
                        ? 'bg-orange-100 text-orange-700'
                        : 'bg-rose-50 text-rose-500'
                    }`}
                  >
                    🔥 {streak.on_fire ? 'On Fire!' : 'Mulai Streak'}
                  </span>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-slate-500">Konsistensi</span>
                    <span className="font-bold text-slate-800 tabular-nums">{streak.consistency_percent}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-rose-500 to-orange-400 transition-all duration-500"
                      style={{ width: `${streak.consistency_percent}%` }}
                    />
                  </div>
                  <div className="mt-1.5 text-[11px] text-slate-400">
                    Target: {streak.target} hari berturut-turut
                  </div>
                </div>
              </div>
            </div>

            {/* Aktivitas Belajar (Monitoring waktu belajar mingguan) */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span className="w-1 h-10 rounded-full bg-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <h2 className="text-base font-bold text-slate-900">Aktivitas Belajar</h2>
                    <p className="text-xs text-slate-500">Monitoring waktu belajar mingguan (7 hari terakhir)</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5">
                  <div>
                    <div className="text-[11px] text-slate-500">Total Minggu Ini</div>
                    <div className="text-sm font-bold text-slate-900 tabular-nums">
                      {study.total_minutes_week} <span className="font-normal text-slate-500">menit</span>
                    </div>
                  </div>
                  <div className="h-7 w-px bg-slate-200" />
                  <div>
                    <div className="text-[11px] text-slate-500">Rata-rata/Hari</div>
                    <div className="text-sm font-bold text-blue-600 tabular-nums">
                      {study.avg_minutes_per_day} <span className="font-normal text-slate-500">menit</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Grafik Batang 7 Hari */}
              <div className="pt-2">
                <div className="flex gap-3">
                  {/* Sumbu Y */}
                  <div className="flex flex-col justify-between text-[11px] text-slate-400 tabular-nums h-44 pb-6 text-right w-8 shrink-0">
                    {yTicks.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>

                  {/* Area Batang */}
                  <div className="flex-1">
                    <div className="relative h-44 flex items-end justify-between gap-2 sm:gap-4 border-b border-l border-slate-200 px-2 sm:px-4 pt-2">
                      {/* Garis bantu horizontal */}
                      <div className="pointer-events-none absolute inset-x-0 top-0 bottom-0 flex flex-col justify-between">
                        {yTicks.slice(0, -1).map((t) => (
                          <div key={t} className="border-t border-dashed border-slate-100 w-full" />
                        ))}
                      </div>

                      {study.days.map((day) => {
                        const heightPct = yAxisMax > 0 ? Math.round((day.minutes / yAxisMax) * 100) : 0;
                        return (
                          <div
                            key={day.date}
                            className="relative z-10 flex-1 flex flex-col items-center justify-end h-full group"
                            title={`${day.label} (${day.date}): ${day.minutes} menit • ${day.sessions} tryout`}
                          >
                            {day.minutes > 0 && (
                              <span className="mb-1 text-[10px] font-semibold text-blue-700 tabular-nums">
                                {day.minutes}m
                              </span>
                            )}
                            <div
                              className={`w-full max-w-[36px] rounded-t-lg transition-all duration-300 ${
                                day.minutes > 0
                                  ? 'bg-gradient-to-t from-blue-600 to-blue-400 group-hover:from-blue-700 group-hover:to-blue-500'
                                  : 'bg-slate-100 h-1.5'
                              }`}
                              style={day.minutes > 0 ? { height: `${Math.max(8, heightPct)}%` } : undefined}
                            />
                          </div>
                        );
                      })}
                    </div>

                    {/* Label Hari */}
                    <div className="flex items-center justify-between gap-2 sm:gap-4 px-2 sm:px-4 pt-2">
                      {study.days.map((day) => (
                        <div key={day.date} className="flex-1 text-center text-xs font-medium text-slate-500">
                          {day.label}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {study.total_minutes_week === 0 && !loading && (
                  <p className="mt-4 text-center text-xs text-slate-400">
                    Belum ada aktivitas try out minggu ini. Selesaikan 1 paket try out untuk mulai mencatat grafik belajar Anda!
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Kolom Kanan (1/3): Kartu Informasi & Paket Rekomendasi */}
          <div className="space-y-5">
            <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 space-y-3">
              <div className="text-base font-bold text-slate-900">
                🚀 Siap Hadapi SKD CPNS 2026
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {featuredMain
                  ? `Coba "${featuredMain.title}" (${featuredMain.questions_count} soal, ${featuredMain.duration_minutes} menit) lengkap dengan analisis skor per subtes TWK, TIU, dan TKP.`
                  : 'Latih ketepatan dan kecepatan menjawab soal TWK, TIU, dan TKP dengan sistem CAT real-time beserta pembahasan rinci.'}
              </p>
              <Link
                to="/simulasi"
                className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 hover:underline"
              >
                Lihat Paket Sekarang →
              </Link>
            </div>

            <div className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5 space-y-3">
              <div className="text-base font-bold text-slate-900">
                ✨ Try Out SKD CPNS Terbaru
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {featuredSecond
                  ? `Ikuti "${featuredSecond.title}" (${featuredSecond.price_label}) untuk mengukur kesiapan Anda dibandingkan peserta lain di peringkat paket.`
                  : 'Punya kode aktivasi paket premium? Tukarkan kode Anda di menu Paket Pembelian untuk langsung membuka akses soal.'}
              </p>
              <Link
                to="/simulasi"
                className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
              >
                Buka Paket Try Out →
              </Link>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-sm">
              <div className="text-sm font-bold text-slate-900">📏 Ambang Batas (Passing Grade) SKD</div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-slate-50 p-2.5">
                  <div className="text-[11px] font-semibold text-slate-500">TWK</div>
                  <div className="text-base font-bold text-slate-900">65</div>
                  <div className="text-[10px] text-slate-400">30 soal</div>
                </div>
                <div className="rounded-xl bg-slate-50 p-2.5">
                  <div className="text-[11px] font-semibold text-slate-500">TIU</div>
                  <div className="text-base font-bold text-slate-900">80</div>
                  <div className="text-[10px] text-slate-400">35 soal</div>
                </div>
                <div className="rounded-xl bg-slate-50 p-2.5">
                  <div className="text-[11px] font-semibold text-slate-500">TKP</div>
                  <div className="text-base font-bold text-slate-900">166</div>
                  <div className="text-[10px] text-slate-400">45 soal</div>
                </div>
              </div>
              <Link
                to="/resources"
                className="block text-center text-xs font-semibold text-blue-600 hover:underline pt-1"
              >
                Pelajari kisi-kisi & strategi 100 menit →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Riwayat Pembelian / Aktivasi */}
      {showPurchases && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-4 max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">Riwayat Pembelian &amp; Aktivasi</h3>
              <button
                type="button"
                onClick={() => setShowPurchases(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Tutup"
              >
                ✕
              </button>
            </div>

            {data && data.purchases.length > 0 ? (
              <div className="overflow-y-auto divide-y divide-slate-100 -mx-2 px-2">
                {data.purchases.map((p) => (
                  <div key={p.id} className="py-3 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-900 truncate">{p.simulation_title}</div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {p.variant_name ? `${p.variant_name} • ` : ''}
                        {p.source === 'code' ? 'Kode Aktivasi' : 'Akses Admin'} • {p.created_at}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-sm font-bold text-slate-900 tabular-nums">
                        {p.amount > 0 ? formatRupiah(p.amount) : 'Gratis'}
                      </div>
                      {p.attempts && (
                        <div className="text-[11px] text-emerald-600 font-medium">+{p.attempts}x kesempatan</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center space-y-2">
                <p className="text-sm text-slate-500">Belum ada riwayat pembelian atau aktivasi kode.</p>
                <Link
                  to="/simulasi"
                  onClick={() => setShowPurchases(false)}
                  className="inline-block text-sm font-semibold text-blue-600 hover:underline"
                >
                  Lihat Paket Try Out →
                </Link>
              </div>
            )}

            <div className="pt-2 border-t border-slate-100 flex justify-end">
              <button
                type="button"
                onClick={() => setShowPurchases(false)}
                className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </AuthenticatedLayout>
  );
}
