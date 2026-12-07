/**
 * Identitas usaha untuk halaman Syarat & Ketentuan, Kebijakan Privasi, dan Kebijakan Refund.
 * WAJIB DIISI sebelum mendaftar payment gateway (Xendit/Midtrans memeriksa kontak & kebijakan di situs).
 * Kosongkan (null) bila belum ada; halaman akan mengarahkan ke chat toko tempat membeli.
 */
export const LEGAL = {
  /** Nama layanan yang tampil di dokumen. */
  siteName: 'SKD CPNS & Live Quiz',
  /** Nama pengelola / usaha (perorangan atau badan usaha), mis. "CV Contoh Jaya". */
  operatorName: null as string | null,
  /** Email layanan pelanggan, mis. "cs@domainanda.com". */
  contactEmail: null as string | null,
  /** Nomor WhatsApp CS format internasional tanpa "+", mis. "6281234567890". */
  contactWhatsapp: null as string | null,
  /** Kota/alamat usaha (opsional, biasanya diminta payment gateway). */
  address: null as string | null,
  /** Tanggal dokumen mulai berlaku. */
  effectiveDate: '6 Desember 2026',
  /** Batas hari pengajuan refund untuk kode voucher yang BELUM diaktifkan. */
  refundWindowDays: 7,
};

export type LegalDoc = 'terms' | 'privacy' | 'refund';

export const LEGAL_PAGES: { doc: LegalDoc; path: string; title: string }[] = [
  { doc: 'terms', path: '/syarat-ketentuan', title: 'Syarat & Ketentuan' },
  { doc: 'privacy', path: '/kebijakan-privasi', title: 'Kebijakan Privasi' },
  { doc: 'refund', path: '/kebijakan-refund', title: 'Kebijakan Refund' },
];
