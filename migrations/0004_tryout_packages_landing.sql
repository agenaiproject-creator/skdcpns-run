-- Tambah metadata Paket Try Out untuk ditampilkan di Landing Page
ALTER TABLE simulations ADD COLUMN badge TEXT;
ALTER TABLE simulations ADD COLUMN price_label TEXT NOT NULL DEFAULT 'Gratis';
ALTER TABLE simulations ADD COLUMN show_on_landing INTEGER NOT NULL DEFAULT 1;
ALTER TABLE simulations ADD COLUMN display_order INTEGER NOT NULL DEFAULT 0;

UPDATE simulations SET badge = 'POPULER' WHERE id = 1 AND badge IS NULL;
UPDATE simulations SET badge = 'GRATIS' WHERE id = 2 AND badge IS NULL;
