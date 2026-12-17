-- Migrasi 0017 membuat ulang payment_orders tanpa menyalin fulfilled_at.
-- Pesanan yang sudah lunas sebelumnya sudah diaktifkan oleh kode lama; tandai sebagai terpenuhi
-- agar notifikasi ulang dari Midtrans tidak menambah kesempatan/akses untuk kedua kalinya.
UPDATE payment_orders
SET fulfilled_at = COALESCE(paid_at, updated_at, created_at)
WHERE status = 'paid' AND fulfilled_at IS NULL;
