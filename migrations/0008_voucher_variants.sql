-- Varian voucher per paket: admin menentukan sendiri jumlah kesempatan, harga, dan masa aktif.
-- Contoh: "Hemat" 1x Rp 5.000, "Paket Latihan" 5x Rp 19.000.
CREATE TABLE IF NOT EXISTS voucher_variants (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  simulation_id INTEGER NOT NULL REFERENCES simulations(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  attempts INTEGER, -- NULL = ikut batas paket
  price INTEGER NOT NULL DEFAULT 0, -- rupiah, hanya untuk catatan & laporan (bayar di Shopee/manual)
  duration_mode TEXT NOT NULL DEFAULT 'forever',
  duration_days INTEGER,
  duration_until TEXT,
  is_active INTEGER NOT NULL DEFAULT 1,
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_voucher_variants_sim ON voucher_variants(simulation_id);

-- Setiap kode menyimpan salinan aturan saat dibuat, jadi mengubah varian tidak mengubah kode yang sudah terjual.
ALTER TABLE activation_codes ADD COLUMN variant_id INTEGER REFERENCES voucher_variants(id) ON DELETE SET NULL;
ALTER TABLE activation_codes ADD COLUMN attempts INTEGER;
ALTER TABLE activation_codes ADD COLUMN price INTEGER;

-- Kuota kesempatan milik peserta untuk paket ini (bertambah tiap kode dimasukkan). NULL = ikut batas paket.
ALTER TABLE user_packages ADD COLUMN attempts_quota INTEGER;
