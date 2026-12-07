-- Aturan Try Out Akbar / event:
-- max_attempts: batas kesempatan mengerjakan per peserta (NULL = tanpa batas)
-- review_after_end: 1 = pembahasan (kunci & penjelasan) baru dibuka setelah jadwal selesai
ALTER TABLE simulations ADD COLUMN max_attempts INTEGER;
ALTER TABLE simulations ADD COLUMN review_after_end INTEGER NOT NULL DEFAULT 0;
