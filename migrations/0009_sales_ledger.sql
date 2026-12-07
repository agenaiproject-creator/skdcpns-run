-- Buku penjualan: satu baris per pemasukan.
--  - source 'code'  : pembeli memasukkan kode voucher (harga diambil dari kode)
--  - source 'admin' : admin memberi akses manual dengan nominal (mis. transfer bank)
-- Judul paket & varian disalin agar laporan tetap utuh walau paket/varian dihapus atau diubah.
CREATE TABLE IF NOT EXISTS sales (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  simulation_id INTEGER,
  simulation_title TEXT NOT NULL,
  user_id INTEGER,
  variant_id INTEGER,
  variant_name TEXT,
  activation_code_id INTEGER UNIQUE,
  source TEXT NOT NULL DEFAULT 'code',
  channel TEXT,
  amount INTEGER NOT NULL DEFAULT 0,
  attempts INTEGER,
  note TEXT,
  created_by INTEGER,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_sales_created ON sales(created_at);
CREATE INDEX IF NOT EXISTS idx_sales_sim ON sales(simulation_id, created_at);

-- Isi dari kode yang sudah terpakai sebelum buku penjualan ada
INSERT OR IGNORE INTO sales
  (simulation_id, simulation_title, user_id, variant_id, variant_name, activation_code_id, source, channel, amount, attempts, created_at)
SELECT ac.simulation_id, COALESCE(s.title, 'Paket #' || ac.simulation_id), ac.used_by, ac.variant_id, vv.name, ac.id,
       'code', ac.batch_label, COALESCE(ac.price, 0), ac.attempts, ac.used_at
FROM activation_codes ac
LEFT JOIN simulations s ON s.id = ac.simulation_id
LEFT JOIN voucher_variants vv ON vv.id = ac.variant_id
WHERE ac.used_by IS NOT NULL AND ac.used_at IS NOT NULL;
