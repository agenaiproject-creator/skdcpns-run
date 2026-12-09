export interface StudyModuleItem {
  id: string;
  date: string;
  title: string;
  edition: string;
  isNew?: boolean;
  tag: 'TWK' | 'TIU' | 'TKP' | 'SKD';
  coverGradient: string;
  coverLabel: string;
  metaPrimary: string;
  metaSecondary: string;
  summary: string;
  keyPoints: string[];
}

export interface StudyArticleItem {
  id: string;
  date: string;
  title: string;
  category: string;
  readTime: string;
  accent: string;
  excerpt: string;
  paragraphs: string[];
}

export const FREE_MODULES: StudyModuleItem[] = [
  {
    id: 'mod-skd-2026',
    date: 'Edisi Terbaru · 2026',
    title: 'Kisi-Kisi Resmi & Passing Grade SKD CPNS CAT BKN (110 Soal / 100 Menit)',
    edition: 'Modul SKD-01',
    isNew: true,
    tag: 'SKD',
    coverGradient: 'from-blue-700 to-indigo-700',
    coverLabel: 'SKD FULL',
    metaPrimary: 'Ringkasan Kisi-Kisi',
    metaSecondary: '3 subtes lengkap',
    summary:
      'Panduan terstruktur memahami bobot penilaian, jumlah soal, dan ambang batas kelulusan SKD CPNS terbaru agar strategi belajar lebih terarah.',
    keyPoints: [
      'TWK (30 soal): Benar +5, Salah/Kosong 0. Passing Grade Umum = 65 (minimal 13 benar). Fokus: Nasionalisme, Integritas, Bela Negara, Pilar Negara, Bahasa Negara.',
      'TIU (35 soal): Benar +5, Salah/Kosong 0. Passing Grade Umum = 80 (minimal 16 benar). Fokus: Analogi Kalimat, Silogisme, Analitis, Deret, Perbandingan Kuantitatif, Figural (Analogi, Serial, Ketidaksamaan).',
      'TKP (45 soal): Opsi A–E berbobot 1–5 poin, Kosong 0. Passing Grade Umum = 166 (rata-rata minimal 3,7 poin/soal). Fokus: Pelayanan Publik, Jejaring Kerja, Sosial Budaya, TIK, Profesionalisme, Anti-Radikalisme.',
      'Target aman lolos perankingan 3x formasi: usahakan skor total di atas 400+ dengan menjaga TKP di kisaran 190–205 poin.',
    ],
  },
  {
    id: 'mod-twk-bahasa',
    date: 'Rangkuman Subtes TWK',
    title: 'Modul Bahasa Negara & EYD V: Kalimat Efektif, Kata Baku, dan Peluluhan meN-',
    edition: 'Modul TWK-02',
    isNew: true,
    tag: 'TWK',
    coverGradient: 'from-rose-500 to-red-600',
    coverLabel: 'TWK EYD V',
    metaPrimary: '1 ringkasan padat',
    metaSecondary: '6 kaidah wajib',
    summary:
      'Soal Bahasa Negara rutin muncul 5–8 butir di TWK SKD terbaru. Pahami pola kesalahan yang paling sering diujikan.',
    keyPoints: [
      'Kalimat efektif wajib memiliki Subjek + Predikat jelas. Hindari kata depan ("Bagi", "Dalam", "Kepada") di depan subjek dan hindari pleonasme ("para hadirin sekalian", "agar supaya", "maju ke depan").',
      'Peluluhan K-T-S-P: awalan meN- meluluhkan huruf awal k/t/s/p diikuti vokal (sosialisasi → menyosialisasikan, pesona → memesona), tetapi TIDAK luluh jika berupa kluster konsonan (kritik → mengkritisi, produksi → memproduksi).',
      'Kata depan "di" (tempat) ditulis terpisah (di kantor, di aula), sedangkan imbuhan pasif "di-" ditulis serangkai (diminta, disahkan).',
      'Penulisan mata uang EYD V: tanpa titik dan tanpa spasi setelah Rp (contoh benar: Rp25.000.000,00).',
    ],
  },
  {
    id: 'mod-tiu-verbal',
    date: 'Rangkuman Subtes TIU',
    title: 'Trik Cepat Analogi Kalimat & Penarikan Kesimpulan Silogisme SKD',
    edition: 'Modul TIU-03',
    tag: 'TIU',
    coverGradient: 'from-indigo-500 to-violet-600',
    coverLabel: 'TIU VERBAL',
    metaPrimary: '1 ringkasan padat',
    metaSecondary: '5 rumus logika',
    summary:
      'Cara membedah hubungan subjek-predikat-objek pada Analogi Kalimat serta rumus baku Modus Ponens, Tollens, dan Silogisme Hipotetis.',
    keyPoints: [
      'Analogi Kalimat: ubah kalimat soal menjadi pola singkat (mis. "Profesi A menggunakan Alat B untuk Objek C"), lalu cari opsi dengan urutan dan arah hubungan yang persis sama.',
      'Modus Ponens: Jika P → Q dan P benar, maka Q benar. Modus Tollens: Jika P → Q dan ~Q benar, maka ~P benar.',
      'Hati-hati kesesatan logika: dari P → Q dan ~P, TIDAK bisa disimpulkan ~Q. Begitu pula dari Q, tidak otomatis menyimpulkan P.',
      'Pada kuantor "Semua" + "Sebagian", kesimpulan yang sah selalu dimulai dengan "Sebagian / Ada / Beberapa".',
    ],
  },
  {
    id: 'mod-tiu-numerik',
    date: 'Rangkuman Subtes TIU',
    title: 'Pola Deret Angka & Strategi Perbandingan Kuantitatif (P vs Q)',
    edition: 'Modul TIU-04',
    tag: 'TIU',
    coverGradient: 'from-blue-600 to-cyan-600',
    coverLabel: 'TIU NUMERIK',
    metaPrimary: '1 ringkasan padat',
    metaSecondary: '4 tipe deret',
    summary:
      'Teknik mengenali pola deret dalam 15 detik serta cara cepat mengecek jebakan bilangan negatif/nol pada Perbandingan Kuantitatif.',
    keyPoints: [
      'Cek urutan prioritas deret: (1) selisih tingkat-1, (2) selisih tingkat-2, (3) deret selang-seling 2 larik, (4) pola Fibonacci atau pangkat/kuadrat.',
      'Pada Perbandingan Kuantitatif (P vs Q), selalu uji nilai ekstrem jika variabel tidak dibatasi: uji positif besar, pecahan (0 < x < 1), nol, dan negatif.',
      'Jika hasil perbandingan berubah-ubah untuk nilai x yang berbeda (mis. saat x = 2 maka P > Q, tapi saat x = -2 maka P < Q), jawabannya adalah "Informasi tidak cukup untuk menentukan hubungan P dan Q".',
      'Gunakan perbandingan senilai (a1/b1 = a2/b2) dan berbalik nilai (pekerja × hari = konstan) untuk soal cerita proyek.',
    ],
  },
  {
    id: 'mod-tiu-figural',
    date: 'Rangkuman Subtes TIU',
    title: 'Pola Visual TIU Figural: Analogi, Serial, dan Ketidaksamaan Gambar',
    edition: 'Modul TIU-05',
    tag: 'TIU',
    coverGradient: 'from-teal-500 to-emerald-600',
    coverLabel: 'TIU FIGURAL',
    metaPrimary: '1 ringkasan padat',
    metaSecondary: 'Checklist 5 elemen',
    summary:
      'Checklist sistematis agar tidak tertipu saat mengerjakan soal gambar Ketidaksamaan (Odd One Out) dan Serial.',
    keyPoints: [
      'Gunakan checklist R-J-W-S-P: Rotasi (searah/berlawanan jarum jam), Jumlah (sisi/titik/garis), Warna/Arsiran (hitam/putih bergantian), Simetri/Pencerminan, dan Posisi (dalam/luar/sudut).',
      'Pada soal Ketidaksamaan (pilih 1 berbeda), temukan 1 aturan konsisten yang dipenuhi oleh tepat 4 gambar (mis. "jumlah titik = jumlah sisi bangun luar").',
      'Hati-hati membedakan rotasi 2D dengan pencerminan (flip) — gambar yang dicerminkan tidak bisa dicapai hanya dengan memutar di bidang datar.',
      'Alokasikan maksimal 40–50 detik per soal figural; tandai ragu-ragu bila pola belum terlihat dalam 1 menit.',
    ],
  },
  {
    id: 'mod-tkp-antiradikalisme',
    date: 'Rangkuman Subtes TKP',
    title: 'Kunci Meraih Skor 5 pada TKP Pelayanan Publik & Anti-Radikalisme',
    edition: 'Modul TKP-06',
    tag: 'TKP',
    coverGradient: 'from-amber-500 to-orange-600',
    coverLabel: 'TKP POIN 5',
    metaPrimary: '1 ringkasan padat',
    metaSecondary: '6 aspek TKP',
    summary:
      'Pahami kata kunci perilaku ASN BerAKHLAK untuk membedakan opsi bernilai 5 poin dari opsi jebakan bernilai 4 atau 3 poin.',
    keyPoints: [
      'Anti-Radikalisme: pilih sikap tegas menolak paham anti-Pancasila/SARA, edukatif & persuasif tanpa main hakim sendiri, serta melaporkan secara berjenjang ke pimpinan/unit pembinaan/aparat.',
      'Pelayanan Publik: prioritaskan kelompok rentan (lansia, disabilitas) secara solutif dan ramah TANPA melanggar SOP/prosedur hukum.',
      'Profesionalisme & Integritas: tolak gratifikasi halus, hindari konflik kepentingan, akui kesalahan sendiri lebih awal beserta solusinya.',
      'Jangan pernah membiarkan soal TKP kosong karena opsi terendah pun tetap menyumbang 1 poin.',
    ],
  },
];

export const STUDY_ARTICLES: StudyArticleItem[] = [
  {
    id: 'art-manajemen-waktu',
    date: 'Tips CAT BKN',
    title: 'Strategi Manajemen Waktu 100 Menit untuk 110 Soal SKD CPNS',
    category: 'Strategi Ujian',
    readTime: '3 menit baca',
    accent: 'bg-blue-100 text-blue-700',
    excerpt:
      'Dengan rata-rata 54 detik per soal, urutan pengerjaan yang tepat sangat menentukan agar tidak kehabisan waktu di TKP.',
    paragraphs: [
      'Kesalahan paling umum peserta SKD adalah terlalu lama terpaku pada 2–3 soal hitungan TIU di awal ujian hingga akhirnya terburu-buru membaca narasi panjang TKP di 15 menit terakhir.',
      'Banyak peserta berprestasi membagi alokasi waktu secara disiplin: 25 menit untuk TWK (30 soal), 35 menit untuk TIU (35 soal), 35 menit untuk TKP (45 soal), dan 5 menit terakhir untuk meninjau soal bertanda Ragu-Ragu.',
      'Gunakan fitur "Ragu-Ragu" pada sistem CAT. Jika satu soal TIU tidak ketemu jalannya dalam 60 detik, pilih jawaban perkiraan terbaik dulu agar tidak kosong, tandai ragu-ragu, lalu segera lanjut ke soal berikutnya.',
    ],
  },
  {
    id: 'art-trik-twk-hots',
    date: 'Analisis Soal',
    title: 'Perbedaan TWK Hafalan vs TWK HOTS Penalaran di Seleksi Terbaru',
    category: 'Wawasan Kebangsaan',
    readTime: '4 menit baca',
    accent: 'bg-rose-100 text-rose-700',
    excerpt:
      'TWK modern jarang menanyakan tanggal atau nomor pasal mentah, melainkan menguji penerapan nilai Pancasila dan integritas dalam studi kasus.',
    paragraphs: [
      'Pada pelaksanaan SKD CPNS beberapa tahun terakhir, proporsi soal TWK bergeser drastis menuju penalaran konteks (HOTS). Peserta diminta menganalisis skenario kehidupan berbangsa dan memilih tindakan atau nilai yang paling mencerminkan Nasionalisme, Integritas, atau Bela Negara.',
      'Selain studi kasus, sub-materi Bahasa Negara (kalimat efektif, gagasan utama paragraf, kata baku, dan kaidah EYD V) menjadi penyumbang poin paling konsisten jika dikuasai polanya.',
      'Biasakan membaca pertanyaan di akhir paragraf terlebih dahulu sebelum membaca wacana panjang, sehingga Anda tahu persis informasi apa yang sedang dicari.',
    ],
  },
  {
    id: 'art-evaluasi-tryout',
    date: 'Panduan Belajar',
    title: 'Cara Memanfaatkan Analisis Skor & Pembahasan Try Out Secara Efektif',
    category: 'Evaluasi Belajar',
    readTime: '3 menit baca',
    accent: 'bg-emerald-100 text-emerald-700',
    excerpt:
      'Mengerjakan 10 try out disertai evaluasi mendalam jauh lebih ampuh daripada 30 try out tanpa meninjau kesalahan.',
    paragraphs: [
      'Setiap kali menyelesaikan paket Try Out di platform ini, buka halaman Pembahasan dan perhatikan grafik kelemahan topik Anda. Identifikasi dua kategori dengan persentase terendah.',
      'Untuk paket latihan per subtes (TWK Saja, TIU Saja, atau TKP Saja), gunakan mode latihan terfokus untuk menambal subtes yang paling sering berada dekat ambang batas.',
      'Catat pola kesalahan yang berulang — misalnya sering keliru di peluluhan meN-, perbandingan berbalik nilai, atau membedakan opsi TKP poin 4 dan 5 — lalu uji kembali pada sesi Try Out berikutnya.',
    ],
  },
  {
    id: 'art-persiapan-hari-h',
    date: 'Persiapan Ujian',
    title: 'Checklist Persiapan H-7 Menuju Hari Pelaksanaan CAT SKD CPNS',
    category: 'Persiapan Mental',
    readTime: '3 menit baca',
    accent: 'bg-amber-100 text-amber-700',
    excerpt:
      'Menjelang ujian, fokuskan energi pada simulasi ritme waktu, istirahat cukup, dan pengecekan kelengkapan dokumen.',
    paragraphs: [
      'Pada H-7 hingga H-3, kerjakan minimal 2–3 simulasi Full SKD (110 soal dalam 100 menit) pada jam yang mendekati jadwal sesi ujian asli Anda agar ritme fokus otak terbiasa.',
      'Hindari begadang menghafal materi baru pada H-1. Cukup baca ulang ringkasan catatan kesalahan pribadi dan pastikan KTP asli, kartu ujian peserta, serta ketentuan pakaian sudah siap sejak malam sebelumnya.',
      'Datang minimal 90 menit sebelum sesi dimulai agar proses registrasi PIN berjalan tenang tanpa terburu-buru.',
    ],
  },
];
