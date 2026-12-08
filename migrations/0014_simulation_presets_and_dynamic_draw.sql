-- Preset paket SKD 1-klik & mode penarikan soal dinamis berbeda tiap peserta
ALTER TABLE simulations ADD COLUMN package_preset TEXT DEFAULT NULL;
ALTER TABLE simulations ADD COLUMN draw_mode TEXT NOT NULL DEFAULT 'fixed';
ALTER TABLE simulations ADD COLUMN question_blueprint TEXT DEFAULT NULL;
