import { Link } from 'react-router-dom';
import AuthenticatedLayout from '../../layouts/AuthenticatedLayout';

const SUBTEST_GUIDES = [
  {
    code: 'TWK',
    name: 'Tes Wawasan Kebangsaan',
    questions: 30,
    passingGrade: 65,
    maxScore: 150,
    scoring: 'Benar = 5 poin • Salah / Kosong = 0 poin',
    topics: [
      'Nasionalisme & Semangat Kebangsaan',
      'Integritas & Anti-Korupsi',
      'Bela Negara & Keutuhan NKRI',
      'Pilar Negara (Pancasila, UUD 1945, Bhinneka Tunggal Ika)',
      'Bahasa Negara (Pemahaman Bacaan & Penalaran Kalimat)',
    ],
    timeTip: '± 20–25 menit (± 45 detik/soal)',
  },
  {
    code: 'TIU',
    name: 'Tes Intelegensi Umum',
    questions: 35,
    passingGrade: 80,
    maxScore: 175,
    scoring: 'Benar = 5 poin • Salah / Kosong = 0 poin',
    topics: [
      'Kemampuan Verbal (Analogi, Silogisme, Penalaran Analitis)',
      'Kemampuan Numerik (Berhitung Cepat, Deret Angka, Perbandingan Kuantitatif, Soal Cerita)',
      'Kemampuan Figural (Analogi Gambar, Ketidaksamaan, Serial Pola)',
    ],
    timeTip: '± 35–40 menit (± 60 detik/soal)',
  },
  {
    code: 'TKP',
    name: 'Tes Karakteristik Pribadi',
    questions: 45,
    passingGrade: 166,
    maxScore: 225,
    scoring: 'Setiap opsi A–E bernilai 1–5 poin • Kosong = 0 poin',
    topics: [
      'Pelayanan Publik & Orientasi Masyarakat',
      'Jejaring Kerja & Kolaborasi Tim',
      'Sosial Budaya & Keberagaman',
      'Teknologi Informasi & Komunikasi (TIK)',
      'Profesionalisme & Anti-Radikalisme',
    ],
    timeTip: '± 35 menit (± 45 detik/soal — wajib diisi semua!)',
  },
];

export default function ParticipantResources() {
  return (
    <AuthenticatedLayout
      header={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2>Resources &amp; Panduan SKD CPNS</h2>
            <p className="mt-1">Kisi-kisi resmi, rincian passing grade, skala penilaian, dan strategi pengerjaan 100 menit.</p>
          </div>
          <Link
            to="/simulasi"
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-sm"
          >
            Mulai Try Out →
          </Link>
        </div>
      }
    >
      <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Ringkasan Format Ujian */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <div className="text-xs font-medium text-slate-500">Total Soal SKD</div>
            <div className="mt-1 text-2xl font-bold text-slate-900">110 Soal</div>
            <div className="mt-1 text-xs text-slate-400">30 TWK • 35 TIU • 45 TKP</div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <div className="text-xs font-medium text-slate-500">Durasi Resmi CAT</div>
            <div className="mt-1 text-2xl font-bold text-slate-900">100 Menit</div>
            <div className="mt-1 text-xs text-slate-400">Rata-rata ~54 detik/soal</div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <div className="text-xs font-medium text-slate-500">Skor Maksimal</div>
            <div className="mt-1 text-2xl font-bold text-blue-600">550 Poin</div>
            <div className="mt-1 text-xs text-slate-400">150 + 175 + 225</div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <div className="text-xs font-medium text-slate-500">Total Ambang Batas</div>
            <div className="mt-1 text-2xl font-bold text-emerald-600">311 Poin</div>
            <div className="mt-1 text-xs text-slate-400">Wajib lulus ketiga subtes</div>
          </div>
        </div>

        {/* Kartu Kisi-Kisi Per Subtes */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {SUBTEST_GUIDES.map((item) => (
            <div key={item.code} className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold">
                    {item.code}
                  </span>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                    PG: {item.passingGrade} / {item.maxScore}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900">{item.name}</h3>
                  <p className="text-xs text-slate-500 mt-1">{item.questions} soal • {item.scoring}</p>
                </div>

                <ul className="space-y-2 text-sm text-slate-600">
                  {item.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold mt-0.5">•</span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-slate-100 text-xs text-slate-500">
                ⏱️ Rekomendasi waktu: <strong className="text-slate-800">{item.timeTip}</strong>
              </div>
            </div>
          ))}
        </div>

        {/* Strategi Mengerjakan CAT */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
          <h3 className="text-base font-bold text-slate-900">💡 Strategi Pengerjaan CAT SKD</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-600">
            <div className="rounded-xl bg-slate-50 p-4 space-y-1">
              <div className="font-semibold text-slate-900">1. Jangan Kosongkan Soal</div>
              <p className="text-xs leading-relaxed">
                Tidak ada pengurangan nilai untuk jawaban salah. Khusus TKP, setiap opsi memberi 1–5 poin sehingga mengosongkan soal sangat merugikan.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 space-y-1">
              <div className="font-semibold text-slate-900">2. Gunakan Fitur Ragu-Ragu</div>
              <p className="text-xs leading-relaxed">
                Jika 1 soal hitungan TIU menyita lebih dari 90 detik, pilih jawaban perkiraan terbaik, tandai ragu-ragu, lalu lanjut agar waktu tidak habis.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 space-y-1">
              <div className="font-semibold text-slate-900">3. Evaluasi Pembahasan</div>
              <p className="text-xs leading-relaxed">
                Setelah selesai try out, cek hasil analisis per subtes dan pelajari pembahasan soal yang masih salah untuk menaikkan skor di percobaan berikutnya.
              </p>
            </div>
          </div>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
