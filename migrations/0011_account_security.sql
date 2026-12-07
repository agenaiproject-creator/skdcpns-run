-- Keamanan akun peserta:
--  * maksimal 2 perangkat login bersamaan (perangkat ke-3 mengeluarkan yang paling lama),
--  * ujian CAT terkunci di satu perangkat (bisa dipindah, dan setiap perpindahan dicatat),
--  * log login 12 bulan (waktu, perangkat, IP, kota),
--  * pembekuan akun oleh admin.

-- Info perangkat per sesi login. revoked_reason diisi bila sesi dikeluarkan
-- (mis. 'other_device') supaya perangkat itu bisa diberi tahu alasannya.
ALTER TABLE sessions ADD COLUMN device_label TEXT;
ALTER TABLE sessions ADD COLUMN ip TEXT;
ALTER TABLE sessions ADD COLUMN city TEXT;
ALTER TABLE sessions ADD COLUMN revoked_reason TEXT;

-- Pembekuan akun.
ALTER TABLE users ADD COLUMN suspended_at TEXT;
ALTER TABLE users ADD COLUMN suspended_reason TEXT;

-- Kunci perangkat ujian: id sesi login yang sedang memegang ujian.
ALTER TABLE exam_sessions ADD COLUMN device_session_id TEXT;
ALTER TABLE exam_sessions ADD COLUMN device_switch_count INTEGER NOT NULL DEFAULT 0;

-- Log aktivitas akun (disimpan 12 bulan).
CREATE TABLE IF NOT EXISTS account_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  event TEXT NOT NULL, -- 'login' | 'device_kicked' | 'exam_device_switch' | 'login_blocked' | 'suspended' | 'unsuspended'
  device_label TEXT,
  ip TEXT,
  city TEXT,
  country TEXT,
  detail TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_account_events_user ON account_events(user_id, created_at);
CREATE INDEX IF NOT EXISTS idx_account_events_created ON account_events(created_at);
