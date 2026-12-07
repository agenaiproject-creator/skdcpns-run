import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { apiFetch } from '../lib/api';
import { LegalFooterLinks } from './Legal';
import type { PublicTryoutsResponse, SimulationCatalogItem } from '../../shared/types';

export default function Welcome() {
  const { user } = useAuth();
  const [packages, setPackages] = useState<SimulationCatalogItem[]>([]);
  const [stats, setStats] = useState<PublicTryoutsResponse['stats'] | null>(null);
  const [loadingPackages, setLoadingPackages] = useState(true);

  useEffect(() => {
    apiFetch<PublicTryoutsResponse>('/api/public/tryouts')
      .then((res) => {
        setPackages(res.packages || []);
        setStats(res.stats || null);
      })
      .catch(() => {})
      .finally(() => setLoadingPackages(false));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 text-white flex flex-col">
      <nav className="max-w-7xl w-full mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2.5 font-black text-xl tracking-tight">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-fuchsia-500 to-indigo-500 flex items-center justify-center shadow-lg">
            ⚡
          </span>
          <span>SKD CPNS & Live Quiz</span>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#paket-tryout"
            className="hidden sm:inline-flex px-3.5 py-2 rounded-xl text-sm font-bold text-slate-200 hover:text-amber-300 hover:bg-white/10 transition"
          >
            🎯 Paket Try Out
          </a>
          {user ? (
            <Link
              to={user.role === 'admin' ? '/admin/dashboard' : '/simulasi'}
              className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm shadow transition"
            >
              Masuk Dashboard →
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 font-bold text-sm transition"
              >
                Masuk
              </Link>
              <Link
                to="/register"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-fuchsia-500 to-indigo-500 hover:from-fuchsia-400 hover:to-indigo-400 font-black text-sm shadow transition"
              >
                Daftar Gratis
              </Link>
            </>
          )}
        </div>
      </nav>

      <main className="flex-1 w-full">
        {/* Hero Section */}
        <section className="max-w-5xl mx-auto px-6 pt-10 pb-14 text-center space-y-7">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-amber-300 text-xs font-extrabold uppercase tracking-wider">
            ☁️ 100% Cloudflare Edge • Real-Time WebSocket & {stats?.total_questions || 600}+ Bank Soal
          </span>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight">
            Platform{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-fuchsia-400 to-indigo-300">
              Try Out SKD, Simulasi CAT
            </span>{' '}
            & Live Quiz Mode Kahoot
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Berlatih {stats?.total_questions || 600}+ soal SKD (TWK, TIU Quantitative, Lexical, Penalaran Figural, Silogisme, TKP), ikuti paket Try Out CAT resmi dengan passing grade & pembahasan, hingga berkompetisi real-time di Mode Kahoot!
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="#paket-tryout"
              className="px-8 py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-base shadow-xl transition transform hover:-translate-y-0.5"
            >
              🎯 Lihat Paket Try Out
            </a>
            <Link
              to={user ? '/simulasi' : '/register'}
              className="px-7 py-4 rounded-2xl bg-gradient-to-r from-fuchsia-600 to-indigo-600 hover:from-fuchsia-500 hover:to-indigo-500 text-white font-black text-base shadow-xl transition"
            >
              {user ? '🚀 Buka Try Out Saya' : '🚀 Daftar Gratis'}
            </Link>
            <Link
              to={user ? '/live-quiz' : '/login'}
              className="px-7 py-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-black text-base transition"
            >
              ⚡ Gabung Live Quiz (PIN)
            </Link>
          </div>

          {stats && (
            <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <span className="font-black text-amber-300 text-lg">{stats.total_packages}</span>
                <span>Paket Try Out Aktif</span>
              </div>
              {/* Jumlah bank soal tidak ditampilkan: bank soal bawaan masih berisi soal duplikat, angkanya menyesatkan. */}
              <span className="text-white/20">•</span>
              <div className="flex items-center gap-2">
                <span className="font-black text-emerald-300 text-lg">{stats.total_participants}</span>
                <span>Peserta Terdaftar</span>
              </div>
            </div>
          )}
        </section>

        {/* Katalog Paket Try Out (Dikelola Admin) */}
        <section id="paket-tryout" className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-fuchsia-500/20 border border-fuchsia-400/30 text-fuchsia-200 text-xs font-extrabold uppercase tracking-wider">
                🎯 Katalog Resmi Try Out CAT
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white">Paket Try Out SKD Tersedia</h2>
              <p className="text-sm text-slate-300">
                Pilih paket try out di bawah untuk menguji kesiapan SKD CPNS lengkap dengan timer server-side, passing grade, dan pembahasan.
              </p>
            </div>

            {user?.role === 'admin' && (
              <Link
                to="/admin/simulations"
                className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs shadow transition"
              >
                ⚙️ Kelola / Tambah Paket Try Out →
              </Link>
            )}
          </div>

          {loadingPackages ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-72 rounded-3xl bg-white/5 border border-white/10 animate-pulse" />
              ))}
            </div>
          ) : packages.length === 0 ? (
            <div className="rounded-3xl bg-white/5 border border-white/10 p-10 text-center space-y-3">
              <div className="text-4xl">📦</div>
              <h3 className="font-black text-lg text-white">Belum Ada Paket Try Out yang Dipublikasikan</h3>
              <p className="text-sm text-slate-300 max-w-md mx-auto">
                Paket try out berikutnya sedang disiapkan. Daftar sekarang agar tidak ketinggalan saat paket dibuka.
              </p>
              <Link
                to={user ? '/simulasi' : '/register'}
                className="inline-block px-6 py-3 rounded-xl bg-amber-400 text-slate-950 font-black text-sm"
              >
                {user ? '🎯 Buka Try Out' : '🚀 Daftar Gratis'}
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {packages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="bg-white/10 backdrop-blur-md border border-white/15 hover:border-amber-300/60 rounded-3xl p-6 flex flex-col justify-between space-y-5 shadow-2xl transition transform hover:-translate-y-1"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {pkg.badge && (
                          <span className="px-3 py-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 text-[11px] font-black uppercase tracking-wider">
                            ★ {pkg.badge}
                          </span>
                        )}
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold ${
                            pkg.is_open
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                              : 'bg-slate-500/20 text-slate-300 border border-white/15'
                          }`}
                        >
                          {pkg.is_open ? '🟢 Dibuka' : '⏳ Terjadwal'}
                        </span>
                      </div>

                      <span className="px-3 py-1 rounded-xl bg-white/15 text-amber-200 font-black text-xs">
                        {pkg.price_label || 'Gratis'}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-black text-white leading-snug">{pkg.title}</h3>
                      <p className="text-sm text-slate-300 mt-1.5 line-clamp-3">
                        {pkg.description ||
                          'Paket Try Out SKD CPNS berbasis CAT lengkap dengan perhitungan skor otomatis, status kelulusan passing grade, dan pembahasan rinci.'}
                      </p>
                    </div>

                    {pkg.categories_summary && pkg.categories_summary.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {pkg.categories_summary.slice(0, 4).map((cat) => (
                          <span
                            key={cat.name}
                            className="px-2.5 py-1 rounded-lg bg-indigo-950/70 border border-indigo-400/25 text-indigo-200 text-[11px] font-bold"
                          >
                            {cat.name}: {cat.count}
                          </span>
                        ))}
                        {pkg.categories_summary.length > 4 && (
                          <span className="px-2.5 py-1 rounded-lg bg-white/10 text-slate-300 text-[11px] font-bold">
                            +{pkg.categories_summary.length - 4} materi
                          </span>
                        )}
                      </div>
                    )}

                    <div className="grid grid-cols-3 gap-2 bg-slate-950/50 border border-white/10 rounded-2xl p-3 text-center">
                      <div>
                        <span className="block text-[11px] text-slate-400">Jumlah Soal</span>
                        <strong className="text-sm font-black text-white">{pkg.questions_count} Soal</strong>
                      </div>
                      <div>
                        <span className="block text-[11px] text-slate-400">Durasi</span>
                        <strong className="text-sm font-black text-white">{pkg.duration_minutes} Menit</strong>
                      </div>
                      <div>
                        <span className="block text-[11px] text-slate-400">Passing Grade</span>
                        <strong className="text-sm font-black text-amber-300">{pkg.passing_score}</strong>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
                      <span>👥 {pkg.participants_count || 0} peserta mencoba</span>
                      {pkg.has_token && (
                        <span className="px-2 py-0.5 rounded-md bg-amber-400/15 text-amber-300 font-bold">
                          🔑 Memerlukan Token
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/10">
                    {user?.role === 'admin' ? (
                      <Link
                        to={`/admin/simulations/${pkg.id}/edit`}
                        className="block w-full py-3 rounded-xl bg-white/15 hover:bg-white/25 text-white font-black text-sm text-center transition"
                      >
                        ✏️ Edit Paket Ini
                      </Link>
                    ) : user ? (
                      <Link
                        to="/simulasi"
                        className="block w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 font-black text-sm text-center shadow-lg transition"
                      >
                        🚀 Kerjakan Try Out →
                      </Link>
                    ) : (
                      <Link
                        to="/login"
                        className="block w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 font-black text-sm text-center shadow-lg transition"
                      >
                        🚀 Ikuti Try Out Ini →
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Keunggulan Platform */}
        <section className="max-w-7xl mx-auto px-6 pb-16 pt-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-2">
              <div className="text-3xl">📝</div>
              <h3 className="font-black text-lg">Soal SKD Lengkap TWK, TIU & TKP</h3>
              <p className="text-sm text-slate-300">
                Termasuk Penalaran Figural bergambar, pilihan ganda kompleks, TKP berbobot 1–5, jawaban tersimpan otomatis, dan
                pembahasan rinci.
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-2">
              <div className="text-3xl">🎯</div>
              <h3 className="font-black text-lg">Simulasi CAT & Passing Grade</h3>
              <p className="text-sm text-slate-300">
                Paket Try Out terjadwal dengan token keamanan, timer server-side anti-cheat, status kelulusan, dan leaderboard.
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-2">
              <div className="text-3xl">⚡</div>
              <h3 className="font-black text-lg">Live Quiz Real-Time (Kahoot)</h3>
              <p className="text-sm text-slate-300">
                Didukung Cloudflare Durable Objects WebSocket — PIN 6 digit, skor kecepatan + streak bonus, grafik & podium juara!
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-6 px-6">
        <LegalFooterLinks className="text-slate-400" />
      </footer>
    </div>
  );
}
