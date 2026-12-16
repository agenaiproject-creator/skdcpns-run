import { useEffect, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { LEGAL, LEGAL_PAGES, type LegalDoc } from '../../shared/legal';
import { MAX_ACTIVE_DEVICES } from '../../shared/accountSecurity';
import { BrandLogo } from '../components/Brand';

interface Section {
  title: string;
  body: ReactNode[];
}

const S = LEGAL.siteName;
const managedBy = LEGAL.operatorName ? `, dikelola oleh ${LEGAL.operatorName}` : '';

function ContactLines() {
  const waList = LEGAL.contactWhatsapps;
  const hasDirect = Boolean(LEGAL.contactEmail) || waList.length > 0;
  return (
    <ul className="list-none pl-0 space-y-1">
      {LEGAL.contactEmail && (
        <li>
          📧 Email:{' '}
          <a href={`mailto:${LEGAL.contactEmail}`} className="font-bold text-indigo-700 hover:underline">
            {LEGAL.contactEmail}
          </a>
        </li>
      )}
      {waList.map((cs) => (
        <li key={cs.number}>
          💬 WhatsApp ({cs.name}):{' '}
          <a
            href={`https://wa.me/${cs.number}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-indigo-700 hover:underline"
          >
            {cs.display}
          </a>
        </li>
      ))}
      {LEGAL.address && <li>📍 {LEGAL.address}</li>}
      <li>
        🛒 {hasDirect ? 'Atau melalui' : 'Melalui'} chat toko/marketplace tempat Anda membeli voucher.
      </li>
    </ul>
  );
}

const TERMS: Section[] = [
  {
    title: 'Tentang layanan',
    body: [
      `${S} adalah platform latihan soal, try out (simulasi CAT), dan live quiz untuk persiapan Seleksi Kompetensi Dasar (SKD) CPNS${managedBy}. Dengan mendaftar atau menggunakan layanan ini, Anda menyetujui Syarat & Ketentuan ini.`,
      `${S} adalah layanan independen dan tidak berafiliasi dengan BKN, KemenPAN-RB, maupun panitia seleksi CPNS mana pun. Soal disusun untuk latihan, bukan soal resmi ujian. Skor, status passing grade, dan peringkat adalah hasil simulasi dan tidak menjamin kelulusan pada seleksi sebenarnya.`,
    ],
  },
  {
    title: 'Akun',
    body: [
      'Isi data akun dengan benar. Satu akun hanya untuk satu orang dan tidak boleh dipinjamkan atau dipakai bersama.',
      'Anda bertanggung jawab menjaga kerahasiaan password dan atas semua aktivitas di akun Anda. Jika lupa password, admin dapat membuatkan password sementara setelah Anda menghubungi kami dari email/akun pembelian yang sama.',
    ],
  },
  {
    title: 'Perangkat & keamanan akun',
    body: [
      `Satu akun dapat login di maksimal ${MAX_ACTIVE_DEVICES} perangkat sekaligus (misalnya 1 HP dan 1 laptop). Login di perangkat berikutnya otomatis mengeluarkan perangkat yang paling lama dipakai.`,
      'Satu ujian hanya bisa dikerjakan di satu perangkat pada satu waktu. Ujian dapat dipindahkan ke perangkat lain (misalnya saat baterai HP habis); perangkat sebelumnya langsung terkunci, dan setiap perpindahan dicatat oleh sistem.',
      'Hanya satu try out yang bisa berjalan pada satu waktu. Selesaikan try out yang sedang berjalan sebelum memulai paket lain.',
      'Untuk menjaga keamanan akun, kami mencatat riwayat login dan perpindahan perangkat (waktu, jenis perangkat dan browser, alamat IP, serta perkiraan kota) selama 12 bulan.',
      'Akun yang terindikasi dipakai bersama, dipinjamkan, atau diperjualbelikan dapat dibekukan, termasuk akun yang meminjamkan. Sebelum atau sesudah pembekuan, Anda dapat menyampaikan penjelasan melalui kontak layanan pelanggan kami. Bila pelanggaran terbukti, akun dapat ditutup tanpa pengembalian dana.',
    ],
  },
  {
    title: 'Paket berbayar & kode voucher',
    body: [
      'Paket berbayar diaktifkan dengan kode voucher yang dibeli melalui saluran penjualan resmi kami (misalnya marketplace). Satu kode hanya bisa diaktifkan satu kali dan langsung terikat ke akun yang mengaktifkannya.',
      'Isi voucher—jumlah kesempatan ujian dan masa aktif—mengikuti keterangan varian saat Anda membeli. Kesempatan dari beberapa voucher untuk paket yang sama dijumlahkan.',
      'Masa aktif dihitung sejak kode diaktifkan, kecuali voucher menyebutkan tanggal berakhir tertentu. Setelah masa aktif habis, paket tidak bisa dikerjakan lagi, tetapi riwayat nilai Anda tidak dihapus.',
      'Satu kesempatan dihitung terpakai saat ujian dimulai. Ujian yang terputus dapat dilanjutkan dari perangkat mana pun selama waktunya belum habis. Bila waktu habis, ujian otomatis dikumpulkan dengan jawaban yang sudah tersimpan. Kesempatan yang sudah terpakai tidak dikembalikan, kecuali gangguan berasal dari sistem kami.',
      'Harga dapat berubah sewaktu-waktu, tetapi tidak memengaruhi voucher yang sudah Anda beli.',
    ],
  },
  {
    title: 'Try out terjadwal & peringkat',
    body: [
      'Try out terjadwal hanya bisa dikerjakan pada rentang waktu yang diumumkan (Waktu Indonesia Barat/WIB). Jumlah kesempatan dapat dibatasi, dan pembahasan dapat ditahan sampai jadwal try out berakhir agar adil bagi semua peserta.',
      'Waktu ujian dihitung oleh server. Ujian dinilai dari jawaban yang sudah tersimpan saat Anda menyelesaikan ujian atau saat waktu habis.',
      'Peringkat menampilkan nama yang disamarkan (contoh: "Budi S."), skor terbaik, dan jumlah ujian yang dikerjakan setiap peserta.',
    ],
  },
  {
    title: 'Hal yang dilarang',
    body: [
      'Menjual ulang, membagikan, atau mempublikasikan akun maupun kode voucher tanpa izin tertulis dari kami.',
      'Menyalin, memotret, merekam, atau menyebarluaskan soal dan pembahasan, sebagian maupun seluruhnya.',
      'Memakai bot, skrip, atau cara apa pun untuk mengakali timer, penilaian, maupun peringkat, atau mencoba mengakses sistem tanpa izin.',
      'Pelanggaran dapat berakibat penghapusan skor dari peringkat, penangguhan, atau penutupan akun tanpa pengembalian dana.',
    ],
  },
  {
    title: 'Hak kekayaan intelektual',
    body: [
      `Seluruh soal, pembahasan, gambar, dan tampilan ${S} adalah milik pengelola atau pemberi lisensinya dan hanya boleh dipakai untuk belajar pribadi.`,
    ],
  },
  {
    title: 'Ketersediaan layanan & batas tanggung jawab',
    body: [
      'Kami berupaya agar layanan selalu bisa diakses, tetapi bisa saja terjadi gangguan atau pemeliharaan. Jika gangguan dari sisi kami membuat Anda tidak bisa menyelesaikan ujian, kami akan mengganti kesempatan atau memperpanjang masa aktif sesuai Kebijakan Refund.',
      'Kami tidak bertanggung jawab atas kerugian akibat koneksi internet atau perangkat peserta, ataupun atas keputusan yang Anda ambil berdasarkan hasil simulasi. Tanggung jawab kami paling besar sebesar harga voucher yang Anda bayar.',
    ],
  },
  {
    title: 'Perubahan & hukum yang berlaku',
    body: [
      'Kami dapat memperbarui ketentuan ini. Versi terbaru selalu tersedia di halaman ini beserta tanggal berlakunya. Jika Anda tetap memakai layanan setelah perubahan, Anda dianggap menyetujui ketentuan yang baru.',
      'Ketentuan ini tunduk pada hukum Republik Indonesia. Perselisihan diselesaikan terlebih dahulu secara musyawarah.',
    ],
  },
];

const PRIVACY: Section[] = [
  {
    title: 'Data yang kami kumpulkan',
    body: [
      <>
        <b>Data akun:</b> nama, email, dan password. Password disimpan dalam bentuk hash satu arah, sehingga tidak bisa
        dibaca oleh siapa pun, termasuk admin.
      </>,
      <>
        <b>Login dengan Google:</b> nama, email, foto profil, dan ID akun Google Anda. Kami tidak pernah menerima password
        Google Anda.
      </>,
      <>
        <b>Aktivitas belajar:</b> jawaban, tanda ragu-ragu, skor, waktu mulai dan selesai ujian, peringkat, serta nama
        panggilan yang Anda isi saat live quiz.
      </>,
      <>
        <b>Data pembelian:</b> kode voucher yang Anda aktifkan, paket, varian, harga, dan saluran penjualan. Data
        pembayaran (rekening, kartu, e-wallet) diproses oleh marketplace atau penyedia pembayaran, bukan disimpan oleh kami.
      </>,
      <>
        <b>Data teknis:</b> cookie sesi login (berlaku 14 hari), serta riwayat login dan perpindahan perangkat: waktu,
        jenis perangkat dan browser, alamat IP, dan perkiraan kota/negara (diperoleh dari alamat IP, bukan GPS). Riwayat
        ini disimpan selama 12 bulan lalu terhapus otomatis.
      </>,
    ],
  },
  {
    title: 'Untuk apa data dipakai',
    body: [
      'Menjalankan layanan: login, menilai ujian, menampilkan analisis hasil dan peringkat, serta mengelola akses paket.',
      'Membantu Anda saat menghubungi layanan pelanggan, menjaga keamanan akun dari penyalahgunaan, dan pembukuan penjualan.',
      'Riwayat login dan perangkat dipakai untuk membatasi jumlah perangkat, mengamankan ujian, serta menilai indikasi akun dipakai bersama. Riwayat ini hanya bisa dilihat oleh pengelola.',
    ],
  },
  {
    title: 'Apa yang dilihat peserta lain',
    body: [
      'Di peringkat try out, peserta lain hanya melihat nama Anda yang disamarkan (contoh: "Budi S."), skor, dan jumlah ujian. Email Anda tidak pernah ditampilkan. Di live quiz, yang terlihat adalah nama panggilan yang Anda isi sendiri.',
    ],
  },
  {
    title: 'Berbagi data dengan pihak lain',
    body: [
      'Kami tidak menjual data pribadi Anda.',
      'Data diproses oleh penyedia infrastruktur kami: Cloudflare (server dan database) serta Google (bila Anda login dengan Google). Data juga dapat diberikan bila diwajibkan oleh hukum.',
    ],
  },
  {
    title: 'Cookie',
    body: [
      'Kami hanya memakai cookie yang diperlukan agar Anda tetap login. Kami tidak memakai cookie iklan atau pelacak pihak ketiga.',
    ],
  },
  {
    title: 'Keamanan & lama penyimpanan',
    body: [
      'Koneksi dienkripsi (HTTPS), password di-hash, dan halaman admin dibatasi hanya untuk pengelola.',
      'Data disimpan selama akun Anda aktif. Saat Anda menghapus akun, data akun, riwayat ujian, dan paket ikut terhapus permanen. Catatan transaksi penjualan tetap disimpan untuk pembukuan, tanpa nama dan email Anda.',
    ],
  },
  {
    title: 'Hak Anda',
    body: [
      'Sesuai Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi, Anda berhak mengakses, memperbaiki, dan menghapus data pribadi Anda.',
      'Nama dan email bisa Anda ubah sendiri di menu Profil. Akun juga bisa Anda hapus sendiri dari menu Profil. Untuk permintaan lain, hubungi kami melalui kontak di bawah.',
    ],
  },
  {
    title: 'Perubahan kebijakan',
    body: ['Jika kebijakan ini berubah, versi terbaru beserta tanggal berlakunya akan selalu ditampilkan di halaman ini.'],
  },
];

const REFUND: Section[] = [
  {
    title: 'Ketentuan umum',
    body: [
      `Produk ${S} adalah produk digital berupa kode voucher yang membuka akses paket try out. Karena akses langsung bisa dipakai setelah kode diaktifkan, pengembalian dana hanya berlaku dalam kondisi di bawah ini.`,
    ],
  },
  {
    title: 'Kami ganti atau kembalikan dana jika',
    body: [
      <>
        <b>Kode tidak bisa diaktifkan:</b> kode tidak valid, sudah dinonaktifkan, atau ternyata sudah dipakai oleh orang lain
        (bukan Anda). Anda akan menerima kode pengganti, atau dana dikembalikan penuh.
      </>,
      <>
        <b>Salah beli atau terbeli dua kali, dan kode belum diaktifkan:</b> diajukan paling lambat{' '}
        {LEGAL.refundWindowDays} hari sejak pembelian. Dana dikembalikan penuh dan kodenya kami nonaktifkan.
      </>,
      <>
        <b>Gangguan dari sisi kami</b> membuat Anda tidak bisa memulai atau menyelesaikan ujian: kami beri kesempatan
        pengganti atau masa aktif tambahan.
      </>,
      <>
        <b>Try out terjadwal dibatalkan oleh kami:</b> dana dikembalikan penuh, atau Anda bisa memilih pindah ke paket lain.
      </>,
    ],
  },
  {
    title: 'Tidak dapat dikembalikan jika',
    body: [
      'Kode sudah diaktifkan dan layanan berjalan normal, termasuk bila kesempatan sudah dipakai atau masa aktif sudah habis.',
      'Alasan berubah pikiran, nilai tidak sesuai harapan, atau masalah koneksi/perangkat di pihak peserta.',
      'Akun ditutup karena melanggar Syarat & Ketentuan.',
    ],
  },
  {
    title: 'Cara mengajukan',
    body: [
      'Hubungi kami melalui kontak di bawah dan sertakan email akun, kode voucher, bukti pembelian (nomor pesanan), serta penjelasan singkat. Tangkapan layar pesan error akan mempercepat proses.',
      'Kami akan menanggapi paling lambat 2×24 jam pada hari kerja. Dana dikembalikan melalui saluran tempat Anda membeli. Pembelian lewat marketplace mengikuti prosedur pengembalian dana marketplace tersebut, dan lama dana masuk mengikuti ketentuan marketplace atau bank.',
    ],
  },
];

const CONTENT: Record<LegalDoc, { intro: string; sections: Section[] }> = {
  terms: {
    intro: `Aturan penggunaan ${S}, termasuk akun, voucher, try out terjadwal, dan peringkat.`,
    sections: TERMS,
  },
  privacy: {
    intro: `Data apa yang dikumpulkan ${S}, untuk apa data itu dipakai, dan bagaimana Anda mengendalikannya.`,
    sections: PRIVACY,
  },
  refund: {
    intro: 'Kapan kode voucher bisa diganti atau dananya dikembalikan, dan bagaimana cara mengajukannya.',
    sections: REFUND,
  },
};

export default function LegalPage({ doc }: { doc: LegalDoc }) {
  const page = LEGAL_PAGES.find((p) => p.doc === doc)!;
  const { intro, sections } = CONTENT[doc];

  useEffect(() => {
    const prev = document.title;
    document.title = `${page.title} · ${S}`;
    window.scrollTo(0, 0);
    return () => {
      document.title = prev;
    };
  }, [page.title]);

  return (
    <div className="min-h-screen bg-slate-50 text-gray-800">
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-5 h-16 flex items-center justify-between gap-3">
          <Link to="/" aria-label={`${S} — Beranda`}>
            <BrandLogo className="h-8 sm:h-9" />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 text-xs font-bold transition"
          >
            ← Beranda
          </Link>
        </div>
        <nav aria-label="Dokumen legal" className="max-w-3xl mx-auto px-4 sm:px-5 pb-3 flex gap-2 overflow-x-auto no-scrollbar">
          {LEGAL_PAGES.map((p) => (
            <Link
              key={p.doc}
              to={p.path}
              aria-current={p.doc === doc ? 'page' : undefined}
              className={`shrink-0 whitespace-nowrap px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold border transition ${
                p.doc === doc
                  ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-700'
              }`}
            >
              {p.title}
            </Link>
          ))}
        </nav>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-5 py-5 sm:py-8">
        <article className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-8 space-y-6 sm:space-y-7 text-[15px] sm:text-base">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900">{page.title}</h1>
            <p className="text-gray-600">{intro}</p>
            <p className="text-xs font-semibold text-gray-500">Berlaku sejak {LEGAL.effectiveDate}</p>
          </div>

          {sections.map((s, i) => (
            <section key={s.title} className="space-y-2">
              <h2 className="text-lg font-extrabold text-gray-900">
                {i + 1}. {s.title}
              </h2>
              {s.body.length === 1 ? (
                <p className="leading-relaxed">{s.body[0]}</p>
              ) : (
                <ul className="list-disc pl-5 space-y-1.5 leading-relaxed marker:text-blue-400">
                  {s.body.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section className="space-y-2 rounded-xl bg-blue-50 border border-blue-100 p-4 sm:p-5">
            <h2 className="text-lg font-extrabold text-gray-900">Hubungi kami</h2>
            <ContactLines />
          </section>
        </article>

        <LegalFooterLinks className="mt-6 text-gray-500" />
      </main>
    </div>
  );
}

/** Tautan ke ketiga dokumen; dipakai di footer halaman lain. */
export function LegalFooterLinks({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs ${className}`}>
      {LEGAL_PAGES.map((p) => (
        <Link key={p.doc} to={p.path} className="hover:underline font-semibold">
          {p.title}
        </Link>
      ))}
      <span>
        © {new Date().getFullYear()} {LEGAL.operatorName || S}
      </span>
    </div>
  );
}
