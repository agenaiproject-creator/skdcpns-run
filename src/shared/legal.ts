/**
 * Identitas usaha untuk halaman Syarat & Ketentuan, Kebijakan Privasi, dan Kebijakan Refund.
 * WAJIB DIISI sebelum mendaftar payment gateway (Xendit/Midtrans memeriksa kontak & kebijakan di situs).
 * Kosongkan (null) bila belum ada; halaman akan mengarahkan ke chat toko tempat membeli.
 */
export const LEGAL = {
  /** Nama layanan yang tampil di dokumen. */
  siteName: 'Sukses Seleksi',
  /** Nama pengelola / usaha (perorangan atau badan usaha), mis. "CV Contoh Jaya". */
  operatorName: null as string | null,
  /** Email layanan pelanggan, mis. "cs@domainanda.com". */
  contactEmail: null as string | null,
  /** Nomor WhatsApp CS utama format internasional tanpa "+", mis. "6281234567890". */
  contactWhatsapp: '6282246270958' as string | null,
  /** Daftar kontak WhatsApp CS resmi yang tampil di halaman Bantuan & Legal. */
  contactWhatsapps: [
    { name: 'Fauzi', number: '6282246270958', display: '0822-4627-0958' },
    { name: 'Jaka', number: '6282347028405', display: '0823-4702-8405' },
  ] as { name: string; number: string; display: string }[],
  /** Kota/alamat usaha (opsional, biasanya diminta payment gateway). */
  address: null as string | null,
  /** Tanggal dokumen mulai berlaku. */
  effectiveDate: '7 Desember 2026',
  /** Batas hari pengajuan refund untuk kode voucher yang BELUM diaktifkan. */
  refundWindowDays: 7,
};

export type LegalDoc = 'terms' | 'privacy' | 'refund';

export const LEGAL_PAGES: { doc: LegalDoc; path: string; title: string }[] = [
  { doc: 'terms', path: '/syarat-ketentuan', title: 'Syarat & Ketentuan' },
  { doc: 'privacy', path: '/kebijakan-privasi', title: 'Kebijakan Privasi' },
  { doc: 'refund', path: '/kebijakan-refund', title: 'Kebijakan Refund' },
];
