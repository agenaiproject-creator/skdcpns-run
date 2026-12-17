-- Menyelaraskan tabel payment_orders pada database yang sebelumnya menjalankan versi awal 0015
-- agar 100% sesuai dengan skema Midtrans di main (provider, provider_status, transaction_id, redirect_url, fulfilled_at).
-- Aman dijalankan baik pada DB lama maupun DB baru karena hanya menyalin kolom yang sama-sama ada.
CREATE TABLE payment_orders_aligned (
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

INSERT INTO payment_orders_aligned
  (id, order_id, user_id, simulation_id, simulation_title, variant_id, variant_name, amount, attempts,
   duration_mode, duration_days, duration_until, status, payment_type, snap_token, paid_at, created_at, updated_at)
SELECT
  id, order_id, user_id, simulation_id, simulation_title, variant_id, variant_name, amount, attempts,
  duration_mode, duration_days, duration_until, status, payment_type, snap_token, paid_at, created_at, updated_at
FROM payment_orders;

DROP TABLE payment_orders;
ALTER TABLE payment_orders_aligned RENAME TO payment_orders;

CREATE INDEX IF NOT EXISTS idx_payment_orders_user ON payment_orders(user_id, created_at);
CREATE INDEX IF NOT EXISTS idx_payment_orders_status ON payment_orders(status, created_at);
