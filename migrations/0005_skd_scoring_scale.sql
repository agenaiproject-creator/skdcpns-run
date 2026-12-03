-- Standarisasi bobot soal bank soal SKD CPNS ke skala resmi maksimal 5 poin per soal
-- TWK (30 x 5 = 150), TIU (35 x 5 = 175), TKP (45 x 1..5 = 225) -> total maks 550
UPDATE questions SET points = 5, updated_at = datetime('now') WHERE points = 10;
