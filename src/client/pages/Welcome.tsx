import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LIVE_QUIZ_ENABLED } from '../../shared/features';
import { apiFetch } from '../lib/api';
import { LegalFooterLinks } from './Legal';
import { LEGAL } from '../../shared/legal';
import { BrandLogo } from '../components/Brand';
import type { PublicTryoutsResponse, SimulationCatalogItem } from '../../shared/types';

const BRAND = LEGAL.siteName;

/* Ikon garis sederhana (gaya Heroicons outline). */
const ICON_PATHS = {
  clock: 'M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z',
  chart: 'M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z',
  book: 'M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25',
  scale: 'M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0012 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-2.031.352 5.988 5.988 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 01-2.031.352 5.989 5.989 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971z',
  trophy: 'M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0',
  device: 'M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3',
  check: 'M4.5 12.75l6 6 9-13.5',
};

function Icon({ name, className = 'w-5 h-5' }: { name: keyof typeof ICON_PATHS; className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d={ICON_PATHS[name]} />
    </svg>
  );
}

const FEATURES: { icon: keyof typeof ICON_PATHS; title: string; desc: string }[] = [
  {
    icon: 'clock',
    title: 'Rasakan suasana CAT sebenarnya',
    desc: '110 soal dalam 100 menit dengan timer berjalan, navigasi nomor soal, dan tanda ragu-ragu seperti di lokasi ujian.',
  },
  {
    icon: 'chart',
    title: 'Nilai keluar saat itu juga',
    desc: 'Skor TWK, TIU, dan TKP langsung dihitung dan dibandingkan dengan nilai ambang batas. Anda tahu posisi Anda tanpa menunggu.',
  },
  {
    icon: 'book',
    title: 'Pembahasan di setiap soal',
    desc: 'Pahami alasan di balik jawaban yang benar, supaya kesalahan yang sama tidak terulang di ujian sesungguhnya.',
  },
  {
    icon: 'scale',
    title: 'TKP dinilai bertingkat 1–5',
    desc: 'Setiap pilihan jawaban TKP punya bobot berbeda, sama seperti penilaian resmi. Bukan sekadar benar atau salah.',
  },
  {
    icon: 'trophy',
    title: 'Ranking nasional',
    desc: 'Bandingkan skor Anda dengan peserta lain dari seluruh Indonesia di setiap Try Out Akbar.',
  },
  {
    icon: 'device',
    title: 'Cukup dari HP',
    desc: 'Tidak perlu instal aplikasi. Buka dari browser HP atau laptop, kapan pun Anda siap.',
  },
];

const STEPS = [
  { title: 'Buat akun gratis', desc: 'Daftar dengan email atau akun Google dalam hitungan detik.' },
  { title: 'Pilih paket Try Out', desc: 'Paket gratis bisa langsung dikerjakan. Paket premium dibuka dengan kode aktivasi.' },
  { title: 'Kerjakan & evaluasi', desc: 'Lihat nilai per subtes, pembahasan, dan peringkat Anda setelah selesai.' },
];

const FAQS: { q: string; a: string; link?: { to: string; label: string } }[] = [
  {
    q: 'Apakah soalnya sesuai format SKD CPNS terbaru?',
    a: 'Ya. Setiap paket memakai komposisi standar SKD: 30 soal TWK, 35 soal TIU, dan 45 soal TKP dengan waktu 100 menit, dinilai dengan nilai ambang batas yang berlaku.',
  },
  {
    q: 'Bagaimana cara membuka paket premium?',
    a: 'Beli kode aktivasi lewat tautan pembelian di halaman paket, lalu masukkan kodenya di menu Try Out setelah Anda masuk. Paket langsung terbuka di akun Anda.',
  },
  {
    q: 'Kapan pembahasan bisa dilihat?',
    a: 'Langsung setelah Anda selesai mengerjakan. Khusus Try Out Akbar, pembahasan dibuka setelah periode event berakhir agar ranking tetap adil.',
  },
  {
    q: 'Apakah bisa dikerjakan dari HP?',
    a: 'Bisa. Tampilan menyesuaikan layar HP, dan jawaban tersimpan otomatis sehingga aman bila koneksi sempat terputus.',
  },
  {
    q: 'Bagaimana jika ada kendala pembayaran?',
    a: 'Ketentuan pengembalian dana kami jelaskan di halaman Kebijakan Refund.',
    link: { to: '/kebijakan-refund', label: 'Baca Kebijakan Refund' },
  },
];

/** Contoh tampilan hasil — ilustrasi produk di hero. */
function ResultPreview() {
  const rows = [
    { name: 'TWK', score: 95, pass: 65, max: 150 },
    { name: 'TIU', score: 110, pass: 80, max: 175 },
    { name: 'TKP', score: 172, pass: 166, max: 225 },
  ];
  return (
    <div className="relative">
      <div className="absolute -inset-4 rounded-[2rem] bg-blue-100/60 blur-2xl" aria-hidden="true" />
      <div className="relative rounded-2xl bg-white border border-slate-200 shadow-xl shadow-blue-900/5 p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs font-medium text-slate-500">Contoh hasil Try Out</div>
            <div className="mt-0.5 text-3xl font-semibold tracking-tight text-slate-900 tabular-nums">
              377<span className="text-base font-normal text-slate-400"> / 550</span>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            <Icon name="check" className="w-3.5 h-3.5" /> Lulus ambang batas
          </span>
        </div>
        <div className="mt-6 space-y-4">
          {rows.map((r) => (
            <div key={r.name}>
              <div className="flex items-baseline justify-between text-sm">
                <span className="font-medium text-slate-700">{r.name}</span>
                <span className="tabular-nums text-slate-900">
                  {r.score} <span className="text-xs text-slate-400">· min. {r.pass}</span>
                </span>
              </div>
              <div className="relative mt-1.5 h-2 rounded-full bg-slate-100">
                <div className="h-2 rounded-full bg-blue-600" style={{ width: `${(r.score / r.max) * 100}%` }} />
                <div
                  className="absolute top-[-3px] h-[14px] w-[2px] rounded bg-slate-400"
                  style={{ left: `${(r.pass / r.max) * 100}%` }}
                  title={`Ambang batas ${r.pass}`}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 text-sm">
          <div>
            <div className="text-xs text-slate-500">Peringkat nasional</div>
            <div className="font-semibold text-slate-900">#128</div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Perlu diperkuat</div>
            <div className="font-semibold text-slate-900">Deret angka</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Harga bergaya premium: "Rp" kecil + nominal besar; "mulai" sebagai keterangan kecil. */
function PriceTag({ label }: { label: string }) {
  const m = label.trim().match(/^(mulai\s+)?Rp\.?\s*([\d.]+)$/i);
  if (!m) {
    const free = /gratis|free/i.test(label);
    return (
      <div>
        <div className="text-[11px] font-medium uppercase tracking-wider text-slate-400">Harga</div>
        <div className={`text-2xl font-extrabold tracking-tight ${free ? 'text-emerald-600' : 'text-slate-900'}`}>{label}</div>
      </div>
    );
  }
  return (
    <div>
      <div className="text-[11px] font-medium uppercase tracking-wider text-slate-400">{m[1] ? 'Mulai dari' : 'Harga'}</div>
      <div className="flex items-start gap-1 leading-none">
        <span className="mt-1 text-sm font-bold text-blue-600">Rp</span>
        <span className="text-[2rem] font-extrabold tracking-tight tabular-nums bg-gradient-to-br from-slate-900 via-slate-800 to-blue-700 bg-clip-text text-transparent">
          {m[2]}
        </span>
      </div>
    </div>
  );
}

function PackageCard({ pkg, user }: { pkg: SimulationCatalogItem; user: ReturnType<typeof useAuth>['user'] }) {
  const isFree = (pkg.price_label || 'Gratis').toLowerCase().includes('gratis');
  const cta =
    user?.role === 'admin'
      ? { to: `/admin/simulations/${pkg.id}/edit`, label: 'Edit paket' }
      : user
        ? { to: '/simulasi', label: isFree ? 'Kerjakan sekarang' : 'Buka paket ini' }
        : { to: '/register', label: isFree ? 'Daftar & kerjakan' : 'Daftar & ikuti' };

  return (
    <div className="group flex flex-col rounded-2xl bg-white border border-slate-200 p-6 transition hover:border-blue-300 hover:shadow-lg hover:shadow-blue-900/5">
      <div className="flex items-center gap-2 min-h-[24px]">
        {pkg.badge && (
          <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-blue-700">
            {pkg.badge}
          </span>
        )}
        {!pkg.is_open && (
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
            {pkg.start_time ? `Mulai ${pkg.start_time}` : 'Segera dibuka'}
          </span>
        )}
      </div>

      <h3 className="mt-3 text-lg font-semibold leading-snug text-slate-900">{pkg.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600 line-clamp-3">
        {pkg.description ||
          'Simulasi SKD CPNS berbasis CAT dengan penilaian otomatis, nilai ambang batas, dan pembahasan lengkap.'}
      </p>

      <dl className="mt-5 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-3 text-center">
        <div>
          <dt className="text-[11px] text-slate-500">Soal</dt>
          <dd className="text-sm font-semibold text-slate-900 tabular-nums">{pkg.questions_count}</dd>
        </div>
        <div>
          <dt className="text-[11px] text-slate-500">Durasi</dt>
          <dd className="text-sm font-semibold text-slate-900 tabular-nums">{pkg.duration_minutes} mnt</dd>
        </div>
        <div>
          <dt className="text-[11px] text-slate-500">Passing grade</dt>
          <dd className="text-sm font-semibold text-slate-900 tabular-nums">{pkg.passing_score}</dd>
        </div>
      </dl>

      <div className="mt-auto pt-5 border-t border-slate-100 flex items-end justify-between gap-4">
        <PriceTag label={pkg.price_label || 'Gratis'} />
        <Link
          to={cta.to}
          className="shrink-0 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          {cta.label}
        </Link>
      </div>
    </div>
  );
}

export default function Welcome() {
  const { user } = useAuth();
  const [packages, setPackages] = useState<SimulationCatalogItem[]>([]);
  const [loadingPackages, setLoadingPackages] = useState(true);

  useEffect(() => {
    apiFetch<PublicTryoutsResponse>('/api/public/tryouts')
      .then((res) => setPackages(res.packages || []))
      .catch(() => {})
      .finally(() => setLoadingPackages(false));
  }, []);

  const dashboardPath = user?.role === 'admin' ? '/admin/dashboard' : '/home';

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      {/* Navigasi */}
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/85 backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center" aria-label={`${BRAND} — beranda`}>
            <BrandLogo className="h-9 sm:h-10" />
          </Link>
          <div className="hidden md:flex items-center gap-7 text-sm text-slate-600">
            <a href="#paket" className="hover:text-slate-900">Paket</a>
            <a href="#keunggulan" className="hover:text-slate-900">Keunggulan</a>
            <a href="#cara" className="hover:text-slate-900">Cara ikut</a>
            <a href="#faq" className="hover:text-slate-900">FAQ</a>
          </div>
          <div className="flex items-center gap-2">
            {user ? (
              <Link to={dashboardPath} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
                {user.role === 'admin' ? 'Panel Admin' : 'Try Out Saya'}
              </Link>
            ) : (
              <>
                <Link to="/login" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                  Masuk
                </Link>
                <Link to="/register" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
                  Daftar gratis
                </Link>
              </>
            )}
          </div>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-[520px] bg-gradient-to-b from-blue-50/80 to-white" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pt-16 pb-20 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:pt-24">
            <div>
              <span className="inline-flex items-center rounded-full border border-blue-200 bg-white px-3 py-1 text-xs font-medium text-blue-700">
                Try Out SKD CPNS 2026 · Sistem CAT
              </span>
              <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl">
                Ukur kesiapan SKD Anda
                <span className="block text-blue-600">sebelum hari ujian.</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
                Kerjakan simulasi SKD dengan format dan penilaian seperti ujian resmi. Nilai TWK, TIU, dan TKP keluar seketika,
                lengkap dengan pembahasan dan peringkat nasional.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#paket" className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700">
                  Lihat paket Try Out
                </a>
                <Link
                  to={user ? dashboardPath : '/register'}
                  className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                >
                  {user ? 'Buka Try Out saya' : 'Coba gratis'}
                </Link>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
                {['30 TWK · 35 TIU · 45 TKP', 'Nilai langsung keluar', 'Bisa dari HP'].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Icon name="check" className="h-4 w-4 text-blue-600" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <ResultPreview />
          </div>
        </section>

        {/* Paket */}
        <section id="paket" className="scroll-mt-20 border-t border-slate-100 bg-slate-50/60">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-tight text-slate-900">Pilih paket Try Out</h2>
              <p className="mt-3 text-slate-600">
                Mulai dari paket gratis untuk mengenal formatnya, lalu uji diri di Try Out Akbar bersama peserta dari seluruh Indonesia.
              </p>
            </div>

            <div className="mt-10">
              {loadingPackages ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {[1, 2, 3].map((n) => (
                    <div key={n} className="h-80 animate-pulse rounded-2xl border border-slate-200 bg-white" />
                  ))}
                </div>
              ) : packages.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
                  <h3 className="text-lg font-semibold text-slate-900">Paket berikutnya sedang disiapkan</h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                    Daftar sekarang agar Anda bisa langsung mengerjakan begitu paket dibuka.
                  </p>
                  <Link
                    to={user ? dashboardPath : '/register'}
                    className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    {user ? 'Buka Try Out saya' : 'Daftar gratis'}
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {packages.map((pkg) => (
                    <PackageCard key={pkg.id} pkg={pkg} user={user} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Keunggulan */}
        <section id="keunggulan" className="scroll-mt-20">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-tight text-slate-900">Bukan sekadar latihan soal</h2>
              <p className="mt-3 text-slate-600">
                Setiap Try Out dirancang agar Anda tahu persis bagian mana yang sudah aman dan mana yang perlu diperkuat.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((f) => (
                <div key={f.title}>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <Icon name={f.icon} />
                  </div>
                  <h3 className="mt-4 font-semibold text-slate-900">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cara ikut */}
        <section id="cara" className="scroll-mt-20 border-y border-slate-100 bg-slate-50/60">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-900">Mulai dalam 3 langkah</h2>
            <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {STEPS.map((s, i) => (
                <li key={s.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 font-semibold text-slate-900">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-20">
          <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-900">Pertanyaan yang sering diajukan</h2>
            <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
              {FAQS.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-slate-900">
                    {f.q}
                    <span className="text-xl leading-none text-slate-400 transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {f.a}{' '}
                    {f.link && (
                      <Link to={f.link.to} className="font-medium text-blue-600 hover:underline">
                        {f.link.label}
                      </Link>
                    )}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Ajakan akhir */}
        <section className="px-4 pb-20 sm:px-6">
          <div className="mx-auto max-w-6xl rounded-3xl bg-blue-600 px-6 py-14 text-center text-white sm:px-12">
            <h2 className="text-3xl font-semibold tracking-tight">Satu Try Out hari ini, satu langkah lebih dekat ke NIP.</h2>
            <p className="mx-auto mt-3 max-w-xl text-blue-100">
              Kenali kelemahan Anda sekarang, selagi masih ada waktu untuk memperbaikinya.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to={user ? dashboardPath : '/register'}
                className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-blue-700 hover:bg-blue-50"
              >
                {user ? 'Buka Try Out saya' : 'Daftar gratis sekarang'}
              </Link>
              <a href="#paket" className="rounded-lg border border-white/40 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10">
                Lihat paket
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:px-6">
          {LIVE_QUIZ_ENABLED && user ? (
            <Link to="/live-quiz" className="hover:text-slate-700">
              Gabung Live Quiz
            </Link>
          ) : (
            <span />
          )}
          <LegalFooterLinks className="text-slate-500" />
        </div>
      </footer>
    </div>
  );
}
