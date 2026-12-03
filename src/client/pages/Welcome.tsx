import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Welcome() {
  const { user } = useAuth();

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
          {user ? (
            <Link
              to={user.role === 'admin' ? '/admin/dashboard' : '/latihan'}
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

      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-amber-300 text-xs font-extrabold uppercase tracking-wider">
            ☁️ 100% Cloudflare Edge • Real-Time WebSocket & 600+ Bank Soal
          </span>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight">
            Platform <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-fuchsia-400 to-indigo-300">Latihan CBT, Simulasi CAT</span> & Live Quiz Mode Kahoot
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Berlatih 600 soal SKD (TWK, TIU Quantitative, Lexical, Penalaran Figural, Silogisme, TKP), ikuti Ujian Simulasi resmi ber-token dengan passing grade, hingga berkompetisi cepat-tepat secara real-time di Mode Kahoot!
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to={user ? '/latihan' : '/login'}
              className="px-8 py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-base shadow-xl transition transform hover:-translate-y-0.5"
            >
              🚀 Mulai Latihan Sekarang
            </Link>
            <Link
              to={user ? '/live-quiz' : '/login'}
              className="px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-black text-base transition"
            >
              ⚡ Gabung Live Quiz (PIN)
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-8 text-left">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-2">
              <div className="text-3xl">📝</div>
              <h3 className="font-black text-lg">600+ Soal CBT & Figural</h3>
              <p className="text-sm text-slate-300">
                Lengkap dengan 100 gambar SVG Penalaran Figural, pilihan ganda kompleks, autosave, dan pembahasan rinci.
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-2">
              <div className="text-3xl">🎯</div>
              <h3 className="font-black text-lg">Simulasi CAT & Passing Grade</h3>
              <p className="text-sm text-slate-300">
                Ujian terjadwal dengan token keamanan, timer server-side anti-cheat, status kelulusan, dan leaderboard.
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
        </div>
      </main>
    </div>
  );
}
