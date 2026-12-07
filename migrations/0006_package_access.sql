-- Akses paket try out: paket Gratis / Berbayar, masa aktif yang diatur admin,
-- hak akses per akun (user_packages) dan kode aktivasi sekali pakai.
-- Semua paket yang sudah ada otomatis bertipe 'free' sehingga tidak ada peserta yang terkunci.

-- access_type: 'free' | 'paid'
ALTER TABLE simulations ADD COLUMN access_type TEXT NOT NULL DEFAULT 'free';
-- access_duration_mode: 'forever' | 'days' | 'until'  (default masa aktif saat paket diaktifkan)
ALTER TABLE simulations ADD COLUMN access_duration_mode TEXT NOT NULL DEFAULT 'forever';
ALTER TABLE simulations ADD COLUMN access_duration_days INTEGER;
ALTER TABLE simulations ADD COLUMN access_until TEXT;
-- Link "Cara membeli" (mis. wa.me/..., toko online)
ALTER TABLE simulations ADD COLUMN purchase_url TEXT;

CREATE TABLE IF NOT EXISTS activation_codes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL UNIQUE,
  simulation_id INTEGER NOT NULL,
  batch_label TEXT,
  duration_mode TEXT NOT NULL DEFAULT 'forever',
  duration_days INTEGER,
  duration_until TEXT,
  is_active INTEGER NOT NULL DEFAULT 1,
  used_by INTEGER,
  used_at TEXT,
  created_by INTEGER,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (simulation_id) REFERENCES simulations(id) ON DELETE CASCADE,
  FOREIGN KEY (used_by) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);
CREATE INDEX IF NOT EXISTS idx_activation_codes_simulation ON activation_codes(simulation_id);

CREATE TABLE IF NOT EXISTS user_packages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  simulation_id INTEGER NOT NULL,
  -- NULL = berlaku selamanya
  expires_at TEXT,
  -- 'code' | 'admin'
  source TEXT NOT NULL DEFAULT 'admin',
  activation_code_id INTEGER,
  granted_by INTEGER,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (user_id, simulation_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (simulation_id) REFERENCES simulations(id) ON DELETE CASCADE,
  FOREIGN KEY (activation_code_id) REFERENCES activation_codes(id) ON DELETE SET NULL,
  FOREIGN KEY (granted_by) REFERENCES users(id) ON DELETE SET NULL
);
CREATE INDEX IF NOT EXISTS idx_user_packages_simulation ON user_packages(simulation_id);
