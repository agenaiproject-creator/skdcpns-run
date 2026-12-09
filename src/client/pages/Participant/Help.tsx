import { Link } from 'react-router-dom';
import AuthenticatedLayout from '../../layouts/AuthenticatedLayout';
import { LEGAL, LEGAL_PAGES } from '../../../shared/legal';

const FAQS = [
  {
    q: 'Bagaimana cara mengaktifkan paket Try Out berbayar dengan kode aktivasi?',
    a: 'Buka menu "Try Out" atau "Beli Paket" di Beranda (atau tab Try Out di menu bawah HP), klik tombol "Punya kode aktivasi?" di pojok kanan atas, lalu masukkan kode 12 karakter yang Anda terima (contoh: ABCD-EFGH-JKLM). Akses paket langsung aktif di akun Anda.',
  },
  {
    q: 'Apa bedanya Paket Gratis dan Paket Berbayar?',
    a: 'Paket Gratis dapat langsung dikerjakan oleh semua peserta yang sudah login. Paket Berbayar memerlukan kode aktivasi atau akses dari pengelola, dan biasanya mencakup masa aktif serta kuota kesempatan pengerjaan tertentu.',
  },
  {
    q: 'Apakah jawaban saya tersimpan jika internet terputus saat ujian?',
    a: 'Ya. Setiap kali Anda memilih jawaban atau menandai ragu-ragu, sistem langsung menyimpannya otomatis (autosave) ke server. Anda bisa melanjutkan ujian selama waktu server-side masih tersisa.',
  },
  {
    q: 'Bagaimana cara melihat pembahasan dan peringkat Try Out?',
    a: 'Setelah menyelesaikan try out, Anda akan langsung diarahkan ke halaman Hasil & Pembahasan lengkap dengan rincian skor TWK, TIU, TKP. Riwayat ujian dan tombol Peringkat juga selalu tersedia di halaman Try Out.',
  },
  {
    q: 'Saya lupa password akun saya, bagaimana cara mengembalikannya?',
    a: 'Jika sebelumnya mendaftar dengan Google, cukup klik "Masuk dengan Google". Jika mendaftar dengan email & password, hubungi tim layanan kami dan sebutkan email akun Anda untuk dibuatkan password sementara.',
  },
];

export default function ParticipantHelp() {
  return (
    <AuthenticatedLayout
      header={
        <div>
          <h2>Pusat Bantuan</h2>
          <p className="mt-1">Pertanyaan umum seputar aktivasi paket, pengerjaan try out CAT, dan layanan bantuan.</p>
        </div>
      }
    >
      <div className="py-8 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* FAQ */}
        <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100 overflow-hidden">
          {FAQS.map((item) => (
            <details key={item.q} className="group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-sm text-slate-900">
                <span>{item.q}</span>
                <span className="text-slate-400 transition group-open:rotate-180">▾</span>
              </summary>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>

        {/* Kartu Kontak Bantuan */}
        <div className="bg-blue-50/70 border border-blue-100 rounded-2xl p-6 space-y-3">
          <h3 className="text-base font-bold text-slate-900">Butuh bantuan lebih lanjut?</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            {LEGAL.contactWhatsapps.length > 0 || LEGAL.contactEmail
              ? 'Tim layanan kami siap membantu kendala aktivasi kode, akun, maupun pertanyaan teknis lainnya.'
              : 'Jika mengalami kendala aktivasi kode, akun, atau pembayaran, silakan hubungi kami melalui chat toko tempat Anda membeli paket.'}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            {LEGAL.contactWhatsapps.map((cs) => (
              <a
                key={cs.number}
                href={`https://wa.me/${cs.number}?text=${encodeURIComponent(`Halo Kak ${cs.name}, saya butuh bantuan terkait ${LEGAL.siteName}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm transition"
              >
                <span>💬 Chat WA {cs.name} ({cs.display})</span>
              </a>
            ))}
            {LEGAL.contactEmail && (
              <a
                href={`mailto:${LEGAL.contactEmail}`}
                className="px-4 py-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 text-sm font-semibold"
              >
                Email: {LEGAL.contactEmail}
              </a>
            )}
            <Link
              to="/simulasi"
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
            >
              Ke Halaman Paket Try Out
            </Link>
          </div>
        </div>

        {/* Dokumen Kebijakan */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-500 pt-2">
          {LEGAL_PAGES.map((p) => (
            <Link key={p.doc} to={p.path} className="hover:text-blue-600 underline">
              {p.title}
            </Link>
          ))}
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
