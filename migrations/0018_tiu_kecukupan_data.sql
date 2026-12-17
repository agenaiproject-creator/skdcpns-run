-- Penambahan 15 Soal TIU Numerik: Kecukupan Data / Data Sufficiency (Model SKD 2026)
-- 100% Single Choice, 5 Opsi Standar (A-E), 5 Poin, seimbang 3xA 3xB 3xC 3xD 3xE + 6 SVG Tabel

INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Sebuah instansi membagi anggaran kegiatan untuk Sosialisasi Layanan dan Pengembangan Aplikasi seperti pada tabel di atas. Diketahui anggaran Pengembangan Aplikasi tiga kali anggaran Sosialisasi Layanan. Berapakah total anggaran kedua kegiatan tersebut?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Anggaran Sosialisasi Layanan adalah Rp2.500.000,00.
(2) Anggaran Pengembangan Aplikasi lebih besar daripada anggaran Sosialisasi Layanan.', '/images/numerik/ds_tabel_1.svg', 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup."]', 5, 'Diketahui Q = 3P, sehingga total anggaran = P + Q = 4P.
• Uji (1) saja: P = Rp2.500.000,00 -> total = 4 × Rp2.500.000,00 = Rp10.000.000,00 (CUKUP).
• Uji (2) saja: Q > P hanya menyatakan ketaksamaan tanpa nominal angka (TIDAK CUKUP).
Kesimpulan: Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Sebuah instansi membagi anggaran kegiatan untuk Sosialisasi Layanan dan Pengembangan Aplikasi seperti pada tabel di atas. Diketahui anggaran Pengembangan Aplikasi tiga kali anggaran Sosialisasi Layanan. Berapakah total anggaran kedua kegiatan tersebut?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Anggaran Sosialisasi Layanan adalah Rp2.500.000,00.
(2) Anggaran Pengembangan Aplikasi lebih besar daripada anggaran Sosialisasi Layanan.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Berapakah nilai dari 4a - 3b?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) 8a - 6b = 34.
(2) a + b = 9.', NULL, 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup."]', 5, 'Fokus pada ekspresi yang ditanyakan (4a - 3b), tidak perlu mencari nilai a dan b masing-masing.
• Uji (1) saja: 8a - 6b = 34 -> bagi kedua ruas dengan 2 menghasilkan 4a - 3b = 17 (CUKUP).
• Uji (2) saja: a + b = 9 tidak dapat diubah menjadi nilai tunggal 4a - 3b (TIDAK CUKUP).
Kesimpulan: Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Berapakah nilai dari 4a - 3b?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) 8a - 6b = 34.
(2) a + b = 9.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Sebuah koperasi menjual buku tulis dengan harga yang sama untuk setiap buah. Berapakah harga 15 buku tulis?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Harga 3 buku tulis adalah Rp13.500,00.
(2) Harga 1 buku tulis kurang dari Rp5.000,00.', NULL, 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup."]', 5, 'Misalkan harga 1 buku tulis = h, yang ditanyakan adalah 15h.
• Uji (1) saja: 3h = Rp13.500,00 -> 15h = 5 × Rp13.500,00 = Rp67.500,00 (CUKUP).
• Uji (2) saja: h < Rp5.000,00 masih menyisakan banyak kemungkinan harga satuan (TIDAK CUKUP).
Kesimpulan: Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Sebuah koperasi menjual buku tulis dengan harga yang sama untuk setiap buah. Berapakah harga 15 buku tulis?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Harga 3 buku tulis adalah Rp13.500,00.
(2) Harga 1 buku tulis kurang dari Rp5.000,00.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Dua tim mengerjakan jenis pekerjaan dengan volume yang sama dan kemampuan setiap pekerja dianggap sama, seperti pada tabel di atas. Berapa jam yang diperlukan Tim B untuk menyelesaikan pekerjaannya?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Jumlah pekerja Tim B lebih banyak daripada Tim A.
(2) Tim B terdiri atas 12 orang pekerja.', '/images/numerik/ds_tabel_2.svg', 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup."]', 5, 'Karena volume pekerjaan sama, berlaku perbandingan berbalik nilai: 8 × 9 = x × y -> xy = 72.
• Uji (1) saja: x > 8 masih banyak kemungkinan nilai x, sehingga y belum tunggal (TIDAK CUKUP).
• Uji (2) saja: x = 12 -> y = 72 / 12 = 6 jam (CUKUP).
Kesimpulan: Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Dua tim mengerjakan jenis pekerjaan dengan volume yang sama dan kemampuan setiap pekerja dianggap sama, seperti pada tabel di atas. Berapa jam yang diperlukan Tim B untuk menyelesaikan pekerjaannya?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Jumlah pekerja Tim B lebih banyak daripada Tim A.
(2) Tim B terdiri atas 12 orang pekerja.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Diketahui m dan n adalah bilangan bulat positif. Apakah m > n?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) m + n = 20.
(2) n - m = 6.', NULL, 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup."]', 5, 'Pada pertanyaan "Apakah...?", informasi dianggap CUKUP jika jawabannya pasti YA atau pasti TIDAK.
• Uji (1) saja: m + n = 20 bisa dipenuhi (m=15, n=5 -> Ya) atau (m=5, n=15 -> Tidak) (TIDAK CUKUP).
• Uji (2) saja: n - m = 6 berarti n = m + 6, sehingga m < n. Maka jawaban atas "Apakah m > n?" adalah PASTI TIDAK (CUKUP).
Kesimpulan: Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Diketahui m dan n adalah bilangan bulat positif. Apakah m > n?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) m + n = 20.
(2) n - m = 6.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Berapakah nilai dari 5p + 5q?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) p - q = 3.
(2) p + q = 14.', NULL, 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup."]', 5, 'Perhatikan bahwa 5p + 5q = 5(p + q), sehingga kita hanya membutuhkan nilai (p + q).
• Uji (1) saja: p - q = 3 tidak menentukan nilai p + q (TIDAK CUKUP).
• Uji (2) saja: p + q = 14 -> 5p + 5q = 5(14) = 70 (CUKUP).
Kesimpulan: Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Berapakah nilai dari 5p + 5q?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) p - q = 3.
(2) p + q = 14.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Sebuah toko menjual dua jenis paket alat tulis dengan rincian seperti pada tabel di atas. Berapakah total pendapatan toko dari penjualan kedua jenis paket tersebut?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Jumlah seluruh paket yang terjual adalah 24 paket.
(2) Perbandingan jumlah Paket A dan Paket B yang terjual adalah 5 : 3.', '/images/numerik/ds_tabel_3.svg', 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup."]', 5, 'Total pendapatan = 4.000p + 7.000q.
• Uji (1) saja: p + q = 24 belum menentukan nilai masing-masing p dan q karena harga kedua paket berbeda (TIDAK CUKUP).
• Uji (2) saja: p : q = 5 : 3 belum diketahui jumlah totalnya (TIDAK CUKUP).
• Gabung (1) dan (2): p = (5/8) × 24 = 15 dan q = (3/8) × 24 = 9 -> Total = 15(4.000) + 9(7.000) = Rp123.000,00 (CUKUP).
Kesimpulan: Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Sebuah toko menjual dua jenis paket alat tulis dengan rincian seperti pada tabel di atas. Berapakah total pendapatan toko dari penjualan kedua jenis paket tersebut?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Jumlah seluruh paket yang terjual adalah 24 paket.
(2) Perbandingan jumlah Paket A dan Paket B yang terjual adalah 5 : 3.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Pada hari keberangkatan, sebuah layanan kereta lokal menjual tiket kelas Eksekutif dan Ekonomi sesuai tabel di atas. Berapakah total pendapatan penjualan tiket pada hari tersebut?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Jumlah seluruh tiket kelas Eksekutif dan Ekonomi yang terjual adalah 150 tiket.
(2) Perbandingan jumlah tiket Eksekutif dan Ekonomi yang terjual adalah 2 : 3.', '/images/numerik/ds_tabel_4.svg', 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup."]', 5, 'Total pendapatan = 120.000x + 75.000y.
• Uji (1) saja: x + y = 150 belum cukup menentukan x dan y (TIDAK CUKUP).
• Uji (2) saja: x : y = 2 : 3 tanpa total penjualan tidak cukup menentukan nominal (TIDAK CUKUP).
• Gabung (1) dan (2): x = (2/5) × 150 = 60 dan y = (3/5) × 150 = 90 -> Total = 60(120.000) + 90(75.000) = Rp13.950.000,00 (CUKUP).
Kesimpulan: Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Pada hari keberangkatan, sebuah layanan kereta lokal menjual tiket kelas Eksekutif dan Ekonomi sesuai tabel di atas. Berapakah total pendapatan penjualan tiket pada hari tersebut?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Jumlah seluruh tiket kelas Eksekutif dan Ekonomi yang terjual adalah 150 tiket.
(2) Perbandingan jumlah tiket Eksekutif dan Ekonomi yang terjual adalah 2 : 3.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Diberikan tiga bilangan real p, q, dan r. Berapakah nilai dari 2p - q + r?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) p - q = 7.
(2) p + r = 11.', NULL, 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup."]', 5, 'Perhatikan struktur aljabar: 2p - q + r = (p - q) + (p + r).
• Uji (1) saja: hanya mengetahui p - q = 7, belum mengetahui p + r (TIDAK CUKUP).
• Uji (2) saja: hanya mengetahui p + r = 11, belum mengetahui p - q (TIDAK CUKUP).
• Gabung (1) dan (2): (p - q) + (p + r) = 7 + 11 = 18 (CUKUP).
Kesimpulan: Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Diberikan tiga bilangan real p, q, dan r. Berapakah nilai dari 2p - q + r?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) p - q = 7.
(2) p + r = 11.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Diketahui dua bilangan positif X dan Y memiliki selisih 125. Apakah X > Y?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) X = Y + 125.
(2) Y < X.', NULL, 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup."]', 5, 'Dari pokok soal, |X - Y| = 125 sehingga bisa X > Y atau Y > X.
• Uji (1) saja: X = Y + 125 berarti X pasti lebih besar daripada Y -> jawaban PASTI YA (CUKUP).
• Uji (2) saja: Y < X langsung menyatakan X > Y -> jawaban PASTI YA (CUKUP).
Kesimpulan: Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Diketahui dua bilangan positif X dan Y memiliki selisih 125. Apakah X > Y?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) X = Y + 125.
(2) Y < X.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Sebuah percetakan mengoperasikan mesin-mesin dengan kecepatan produksi yang sama per mesin seperti pada tabel di atas. Berapakah hasil produksi per jam untuk 10 mesin (nilai B)?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Dalam 1 jam, 4 mesin menghasilkan 240 unit (A = 240).
(2) Kecepatan produksi setiap 1 mesin adalah 60 unit per jam.', '/images/numerik/ds_tabel_5.svg', 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup."]', 5, 'Karena kecepatan tiap mesin sama (perbandingan senilai), B = 10 × (kecepatan 1 mesin) = (10/4)A.
• Uji (1) saja: A = 240 -> B = (10/4) × 240 = 600 unit/jam (CUKUP).
• Uji (2) saja: 1 mesin = 60 unit/jam -> B = 10 × 60 = 600 unit/jam (CUKUP).
Kesimpulan: Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Sebuah percetakan mengoperasikan mesin-mesin dengan kecepatan produksi yang sama per mesin seperti pada tabel di atas. Berapakah hasil produksi per jam untuk 10 mesin (nilai B)?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Dalam 1 jam, 4 mesin menghasilkan 240 unit (A = 240).
(2) Kecepatan produksi setiap 1 mesin adalah 60 unit per jam.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Diketahui k merupakan suatu bilangan prima. Berapakah nilai k?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) k merupakan bilangan genap.
(2) k < 3.', NULL, 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup."]', 5, 'Himpunan bilangan prima adalah {2, 3, 5, 7, 11, ...}.
• Uji (1) saja: satu-satunya bilangan prima genap adalah k = 2 (tunggal -> CUKUP).
• Uji (2) saja: satu-satunya bilangan prima kurang dari 3 adalah k = 2 (tunggal -> CUKUP).
Kesimpulan: Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Diketahui k merupakan suatu bilangan prima. Berapakah nilai k?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) k merupakan bilangan genap.
(2) k < 3.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Diketahui n merupakan bilangan bulat positif. Berapakah nilai n?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) n merupakan bilangan ganjil.
(2) n < 12.', NULL, 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', 5, '• Uji (1) saja: n ∈ {1, 3, 5, 7, ...} -> banyak kemungkinan (TIDAK CUKUP).
• Uji (2) saja: n ∈ {1, 2, 3, ..., 11} -> banyak kemungkinan (TIDAK CUKUP).
• Gabung (1) dan (2): n masih bisa bernilai 1, 3, 5, 7, 9, atau 11 (tidak tunggal -> TETAP TIDAK CUKUP).
Kesimpulan: Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Diketahui n merupakan bilangan bulat positif. Berapakah nilai n?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) n merupakan bilangan ganjil.
(2) n < 12.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Tim I yang terdiri atas 4 pekerja dapat menyelesaikan Proyek A dalam 10 hari. Tim II akan mengerjakan Proyek B yang merupakan pekerjaan berbeda dan volumenya belum diketahui. Kemampuan setiap pekerja sama. Berapakah waktu yang diperlukan Tim II untuk menyelesaikan Proyek B?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Tim II terdiri atas 8 orang pekerja.
(2) Jumlah pekerja Tim II dua kali jumlah pekerja Tim I.', '/images/numerik/ds_tabel_6.svg', 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', 5, 'Perhatikan jebakan pada pokok soal: Proyek B adalah pekerjaan lain yang volumenya BELUM diketahui dan tidak dinyatakan sama dengan Proyek A.
• Uji (1) saja: mengetahui m = 8 tidak cukup karena ukuran Proyek B tidak diketahui (TIDAK CUKUP).
• Uji (2) saja: 2 × 4 = 8 orang (informasi identik dengan pernyataan 1, volume Proyek B tetap tidak diketahui -> TIDAK CUKUP).
• Gabung (1) dan (2): volume Proyek B tetap tidak diketahui sehingga waktu penyelesaian tidak dapat dihitung.
Kesimpulan: Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Tim I yang terdiri atas 4 pekerja dapat menyelesaikan Proyek A dalam 10 hari. Tim II akan mengerjakan Proyek B yang merupakan pekerjaan berbeda dan volumenya belum diketahui. Kemampuan setiap pekerja sama. Berapakah waktu yang diperlukan Tim II untuk menyelesaikan Proyek B?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Tim II terdiri atas 8 orang pekerja.
(2) Jumlah pekerja Tim II dua kali jumlah pekerja Tim I.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Diberikan bilangan real x dan y. Berapakah nilai x?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) x + 2y = 10.
(2) 3x + 6y = 30.', NULL, 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', 5, '• Uji (1) saja: 1 persamaan dengan 2 variabel (x + 2y = 10) memiliki tak hingga solusi (TIDAK CUKUP).
• Uji (2) saja: 3x + 6y = 30 memiliki 2 variabel sehingga belum cukup (TIDAK CUKUP).
• Gabung (1) dan (2): perhatikan bahwa 3x + 6y = 30 adalah kelipatan 3 dari x + 2y = 10 (kedua persamaan ekuivalen/dependen), sehingga tidak ada persamaan bebas kedua untuk menentukan nilai tunggal x (TETAP TIDAK CUKUP).
Kesimpulan: Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Diberikan bilangan real x dan y. Berapakah nilai x?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) x + 2y = 10.
(2) 3x + 6y = 30.');
