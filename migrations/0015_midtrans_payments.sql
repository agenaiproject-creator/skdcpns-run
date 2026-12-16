-- Pembayaran online via Midtrans Snap.
-- Satu baris per checkout. Aturan varian (harga, kesempatan, masa aktif) disalin saat checkout
-- agar perubahan varian sesudahnya tidak mengubah pesanan yang sudah dibayar.
CREATE TABLE IF NOT EXISTS payment_orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id TEXT NOT NULL UNIQUE,
  provider TEXT NOT NULL DEFAULT 'midtrans',
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  simulation_id INTEGER REFERENCES simulations(id) ON DELETE SET NULL,
  simulation_title TEXT NOT NULL,
  variant_id INTEGER REFERENCES voucher_variants(id) ON DELETE SET NULL,
  variant_name TEXT,
  amount INTEGER NOT NULL,
  attempts INTEGER,
  duration_mode TEXT NOT NULL DEFAULT 'forever',
  duration_days INTEGER,
  duration_until TEXT,
  -- pending | paid | failed | expired | refunded
  status TEXT NOT NULL DEFAULT 'pending',
  provider_status TEXT,
  payment_type TEXT,
  transaction_id TEXT,
  snap_token TEXT,
  redirect_url TEXT,
  paid_at TEXT,
  fulfilled_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_payment_orders_user ON payment_orders(user_id, created_at);
CREATE INDEX IF NOT EXISTS idx_payment_orders_status ON payment_orders(status, created_at);

-- Penjualan dari pembayaran online tercatat sekali per pesanan.
ALTER TABLE sales ADD COLUMN payment_order_id INTEGER;
CREATE UNIQUE INDEX IF NOT EXISTS idx_sales_payment_order ON sales(payment_order_id) WHERE payment_order_id IS NOT NULL;
