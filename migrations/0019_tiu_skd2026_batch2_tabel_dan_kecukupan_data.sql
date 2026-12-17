-- Batch 2 Soal TIU Model SKD 2026 (+40 Soal + 30 Gambar SVG Tabel):
--   20 soal Pola Bilangan dalam Tabel (tabel_16.svg .. tabel_35.svg)
--   20 soal Kecukupan Data / Data Sufficiency (4xA, 4xB, 4xC, 4xD, 4xE + ds_tabel_7.svg .. ds_tabel_16.svg)
-- 100% Single Choice, 5 Opsi (A-E), 5 Poin

-- === 20 SOAL POLA BILANGAN DALAM TABEL ===
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Perhatikan tabel pola bilangan di atas. Jika pola tersebut berlanjut, nilai suku ke-14 adalah...', '/images/numerik/tabel_16.svg', 'single', '["185","191","198","211","224"]', '["198"]', 5, 'Barisan aritmetika dengan beda tetap b = 42 - 29 = 13. Dari suku terdekat U4 = 68 menuju U14 berjarak 10 langkah: U14 = 68 + 10(13) = 68 + 130 = 198.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND image_url = '/images/numerik/tabel_16.svg');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Perhatikan tabel pola bilangan di atas. Jika pola tersebut berlanjut, nilai suku pertama (suku ke-1) adalah...', '/images/numerik/tabel_17.svg', 'single', '["3","17","31","45","73"]', '["17"]', 5, 'Beda tetap b = 101 - 87 = +14. Untuk mencari U1 dari U6 = 87, mundur 5 langkah: U1 = 87 - 5(14) = 87 - 70 = 17.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND image_url = '/images/numerik/tabel_17.svg');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Perhatikan tabel pola bilangan di atas. Jika pola tersebut berlanjut, nilai suku ke-20 adalah...', '/images/numerik/tabel_18.svg', 'single', '["-72","-60","-48","48","180"]', '["-60"]', 5, 'Pola aritmetika menurun dengan beda b = 84 - 96 = -12. Dari U10 = 60 menuju U20 berjarak 10 langkah: U20 = 60 + 10(-12) = 60 - 120 = -60.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND image_url = '/images/numerik/tabel_18.svg');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Perhatikan tabel pola bilangan di atas. Jika pola tersebut berlanjut, nilai suku ke-17 yang tepat menggantikan tanda tanya (?) adalah...', '/images/numerik/tabel_19.svg', 'single', '["78","81","83","88","93"]', '["83"]', 5, 'Cari beda per 1 nomor urut: b = (U9 - U2)/(9 - 2) = (43 - 8)/7 = 35/7 = 5. Cek U24 = 43 + 15(5) = 118 (cocok, Un = 5n - 2). Maka U17 = 5(17) - 2 = 83.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND image_url = '/images/numerik/tabel_19.svg');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Perhatikan tabel pola bilangan di atas. Jika pola tersebut berlanjut, nilai suku ke-26 adalah...', '/images/numerik/tabel_20.svg', 'single', '["201","208","215","222","229"]', '["215"]', 5, 'Beda b = (U9 - U5)/(9 - 5) = (96 - 68)/4 = 28/4 = 7. Cek U14 = 96 + 5(7) = 131 (sesuai). Dari U14 = 131 ke U26 (12 langkah): U26 = 131 + 12(7) = 131 + 84 = 215.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND image_url = '/images/numerik/tabel_20.svg');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Perhatikan tabel pola bilangan di atas. Jika pola tersebut berlanjut, nilai suku ke-36 adalah...', '/images/numerik/tabel_21.svg', 'single', '["200","206","212","218","224"]', '["212"]', 5, 'Jangan terkecoh selisih antarbaris karena nomor urut melompat. Cari beda per 1 nomor urut: b = (U3 - U1)/(3 - 1) = (14 - 2)/2 = 6. Cek (U6 - U3)/3 = 18/3 = 6 (linear Un = 6n - 4). Maka U36 = U28 + (36 - 28) × 6 = 164 + 48 = 212.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND image_url = '/images/numerik/tabel_21.svg');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Perhatikan tabel pola bilangan di atas. Jika pola tersebut berlanjut, nilai suku ke-18 adalah...', '/images/numerik/tabel_22.svg', 'single', '["39","47","55","63","71"]', '["47"]', 5, 'Beda b = (U6 - U2)/(6 - 2) = (143 - 175)/4 = -8. Cek U11 = 143 + 5(-8) = 103 (sesuai). Dari U11 = 103 ke U18 berjarak 7 langkah: U18 = 103 - 7(8) = 103 - 56 = 47.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND image_url = '/images/numerik/tabel_22.svg');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Perhatikan tabel pola bilangan di atas. Jika pola tersebut berlanjut, nilai suku ke-13 adalah...', '/images/numerik/tabel_23.svg', 'single', '["39,5","42","44,5","47","49,5"]', '["42"]', 5, 'Barisan aritmetika dengan beda b = 14,5 - 12 = 2,5. Dari U1 = 12 ke U13 berjarak 12 langkah: U13 = 12 + 12(2,5) = 12 + 30 = 42.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND image_url = '/images/numerik/tabel_23.svg');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Perhatikan tabel pola bilangan di atas. Jika pola tersebut berlanjut, nilai suku ke-8 adalah...', '/images/numerik/tabel_24.svg', 'single', '["288","432","576","720","1.152"]', '["576"]', 5, 'Pola merupakan barisan geometri dengan rasio r = 18 / 9 = 2. Dari suku terdekat U5 = 72 ke U8 berjarak 3 langkah: U8 = 72 × 2^3 = 72 × 8 = 576.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND image_url = '/images/numerik/tabel_24.svg');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Perhatikan tabel pola bilangan di atas. Jika pola tersebut berlanjut, nilai suku ke-7 adalah...', '/images/numerik/tabel_25.svg', 'single', '["15","30","45","60","120"]', '["30"]', 5, 'Barisan geometri menurun dengan rasio r = 1/2 (dibagi 2 setiap naik 1 suku). Dari U4 = 240 ke U7 berjarak 3 langkah: U7 = 240 ÷ 2^3 = 240 ÷ 8 = 30.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND image_url = '/images/numerik/tabel_25.svg');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Perhatikan tabel pola bilangan di atas. Jika pola tersebut berlanjut, nilai suku ke-7 adalah...', '/images/numerik/tabel_26.svg', 'single', '["405","810","1.080","1.215","3.645"]', '["1.215"]', 5, 'Rasio barisan geometri adalah r = 45 / 15 = 3. Dari U5 = 135 menuju U7 berjarak 2 langkah: U7 = 135 × 3^2 = 135 × 9 = 1.215.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND image_url = '/images/numerik/tabel_26.svg');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Perhatikan tabel pola bilangan di atas. Jika pola tersebut berlanjut, nilai suku pertama (suku ke-1) adalah...', '/images/numerik/tabel_27.svg', 'single', '["3,5","7","14","21","28"]', '["7"]', 5, 'Rasio geometri r = 112 / 56 = 2. Untuk mundur 3 langkah dari U4 = 56 menuju U1, bagi dengan 2^3 = 8: U1 = 56 ÷ 8 = 7.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND image_url = '/images/numerik/tabel_27.svg');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Perhatikan tabel pola bilangan di atas. Jika pola tersebut berlanjut, nilai suku ke-5 adalah...', '/images/numerik/tabel_28.svg', 'single', '["192","384","576","768","1.024"]', '["768"]', 5, 'Barisan geometri dengan rasio r = 12 / 3 = 4. Dari U3 = 48 ke U5 berjarak 2 langkah: U5 = 48 × 4^2 = 48 × 16 = 768.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND image_url = '/images/numerik/tabel_28.svg');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Perhatikan tabel pola bilangan di atas. Jika pola tersebut berlanjut, nilai suku ke-6 adalah...', '/images/numerik/tabel_29.svg', 'single', '["3","5","15","25","45"]', '["5"]', 5, 'Barisan geometri menurun dengan rasio r = 1/3 (dibagi 3 tiap langkah). Dari U3 = 135 menuju U6 berjarak 3 langkah: U6 = 135 ÷ 3^3 = 135 ÷ 27 = 5.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND image_url = '/images/numerik/tabel_29.svg');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Diberikan suatu barisan bilangan dengan pola bertingkat tetap seperti pada tabel di atas. Nilai suku ke-10 adalah...', '/images/numerik/tabel_30.svg', 'single', '["76","86","94","104","114"]', '["94"]', 5, 'Selisih tingkat pertama: +6, +8, +10 (naik +2 tiap langkah). Lanjutkan dari U6 = 34: U7 = 34 + 12 = 46, U8 = 46 + 14 = 60, U9 = 60 + 16 = 76, U10 = 76 + 18 = 94.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND image_url = '/images/numerik/tabel_30.svg');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Perhatikan tabel pola bilangan bertingkat di atas. Nilai suku ke-4 yang tepat menggantikan tanda tanya (?) adalah...', '/images/numerik/tabel_31.svg', 'single', '["47","49","50","52","54"]', '["50"]', 5, 'Cek selisih yang diketahui: U2 - U1 = +7, U3 - U2 = +10, dan U6 - U5 = +19. Terlihat beda naik konstan +3 (+7, +10, +13, +16, +19). Maka U4 = U3 + 13 = 37 + 13 = 50 (cek: 50 + 16 = 66 = U5).' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND image_url = '/images/numerik/tabel_31.svg');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Perhatikan tabel pola bilangan di atas. Jika pola tersebut berlanjut secara teratur, nilai suku ke-3 adalah...', '/images/numerik/tabel_32.svg', 'single', '["58","60","61","62","64"]', '["60"]', 5, 'Cek selisih: U2 - U1 = +4, U5 - U4 = +10, U6 - U5 = +12. Selisih bertambah +2 tiap langkah (+4, +6, +8, +10, +12). Maka U3 = U2 + 6 = 54 + 6 = 60 (cek: 60 + 8 = 68 = U4).' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND image_url = '/images/numerik/tabel_32.svg');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Perhatikan tabel pola bilangan di atas. Jika pola tersebut berlanjut, nilai suku ke-7 adalah...', '/images/numerik/tabel_33.svg', 'single', '["48","52","56","65","76"]', '["52"]', 5, 'Selisih antarsuku berturut-turut: -3, -5, -7 (pengurang bertambah 2 tiap langkah). Lanjutkan dari U4 = 85: U5 = 85 - 9 = 76, U6 = 76 - 11 = 65, U7 = 65 - 13 = 52.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND image_url = '/images/numerik/tabel_33.svg');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Perhatikan tabel pola bilangan selang-seling di atas. Jika pola tersebut berlanjut, nilai suku ke-11 adalah...', '/images/numerik/tabel_34.svg', 'single', '["38","44","50","55","60"]', '["44"]', 5, 'Pisahkan indeks ganjil dan genap. Indeks ganjil (1, 3, 5, ...): 14, 20, 26 (naik +6 tiap lompat ganjil). Indeks genap (2, 4, 6, ...): 80, 75, 70 (turun -5). Yang ditanyakan adalah U11 (ganjil): U7 = 32, U9 = 38, U11 = 44.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND image_url = '/images/numerik/tabel_34.svg');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Perhatikan tabel pola bilangan selang-seling di atas. Jika pola tersebut berlanjut, nilai suku ke-10 adalah...', '/images/numerik/tabel_35.svg', 'single', '["36","48","72","96","192"]', '["96"]', 5, 'Pisahkan suku ganjil dan genap. Suku ganjil (1, 3, 5): 11, 16, 21 (+5). Suku genap (2, 4, 6): 6, 12, 24 (dikali 2 tiap lompat genap). Untuk suku ke-10 (genap): U8 = 24 × 2 = 48, lalu U10 = 48 × 2 = 96.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND image_url = '/images/numerik/tabel_35.svg');

-- === 20 SOAL KECUKUPAN DATA (DATA SUFFICIENCY) ===
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Sebuah unit kerja membagi dana untuk Operasional Kantor dan Pengadaan Perangkat sesuai tabel di atas. Diketahui dana Pengadaan Perangkat adalah empat kali dana Operasional Kantor. Berapakah selisih dana kedua pos tersebut?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Total dana kedua pos tersebut adalah Rp25.000.000,00.
(2) Dana Pengadaan Perangkat lebih besar daripada dana Operasional Kantor.', '/images/numerik/ds_tabel_7.svg', 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup."]', 5, 'Diketahui B = 4A, sehingga total = A + B = 5A dan selisih = B - A = 3A.
• Uji (1) saja: 5A = Rp25.000.000 -> A = Rp5.000.000 -> selisih 3A = Rp15.000.000 (CUKUP).
• Uji (2) saja: B > A tidak memberi nilai nominal (TIDAK CUKUP).
Kesimpulan: Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Sebuah unit kerja membagi dana untuk Operasional Kantor dan Pengadaan Perangkat sesuai tabel di atas. Diketahui dana Pengadaan Perangkat adalah empat kali dana Operasional Kantor. Berapakah selisih dana kedua pos tersebut?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Total dana kedua pos tersebut adalah Rp25.000.000,00.
(2) Dana Pengadaan Perangkat lebih besar daripada dana Operasional Kantor.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Mobil P dan Mobil Q menempuh rute dengan jarak yang sama persis seperti pada tabel di atas. Berapa jam waktu tempuh Mobil Q (nilai t)?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Kecepatan Mobil Q adalah 80 km/jam.
(2) Mobil Q bergerak lebih cepat daripada Mobil P.', '/images/numerik/ds_tabel_8.svg', 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup."]', 5, 'Jarak tempuh = 60 × 4 = 240 km. Untuk Mobil Q, t = 240 / v.
• Uji (1) saja: v = 80 km/jam -> t = 240 / 80 = 3 jam (CUKUP).
• Uji (2) saja: v > 60 masih banyak kemungkinan kecepatan (TIDAK CUKUP).
Kesimpulan: Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Mobil P dan Mobil Q menempuh rute dengan jarak yang sama persis seperti pada tabel di atas. Berapa jam waktu tempuh Mobil Q (nilai t)?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Kecepatan Mobil Q adalah 80 km/jam.
(2) Mobil Q bergerak lebih cepat daripada Mobil P.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Berapakah nilai dari 6x - 9y?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) 2x - 3y = 11.
(2) x + y = 8.', NULL, 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup."]', 5, 'Perhatikan 6x - 9y = 3(2x - 3y).
• Uji (1) saja: 2x - 3y = 11 -> 6x - 9y = 3(11) = 33 (CUKUP).
• Uji (2) saja: x + y = 8 tidak dapat menentukan 6x - 9y secara tunggal (TIDAK CUKUP).
Kesimpulan: Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Berapakah nilai dari 6x - 9y?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) 2x - 3y = 11.
(2) x + y = 8.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Diketahui p dan q adalah bilangan real positif. Apakah p < q?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) p - q = 9.
(2) p + q = 25.', NULL, 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup."]', 5, 'Pada pertanyaan "Apakah p < q?", jawaban pasti TIDAK tetap berarti CUKUP.
• Uji (1) saja: p - q = 9 berarti p = q + 9 > q, sehingga jawaban atas "Apakah p < q?" adalah PASTI TIDAK (CUKUP).
• Uji (2) saja: p + q = 25 bisa (p=10, q=15 -> Ya) atau (p=15, q=10 -> Tidak) (TIDAK CUKUP).
Kesimpulan: Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Diketahui p dan q adalah bilangan real positif. Apakah p < q?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) p - q = 9.
(2) p + q = 25.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Dua kelas memiliki jumlah siswa yang sama seperti pada tabel di atas. Berapakah nilai rata-rata gabungan Kelas A dan Kelas B?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Rata-rata Kelas B lebih tinggi daripada Kelas A.
(2) Nilai rata-rata Kelas B adalah 86.', '/images/numerik/ds_tabel_9.svg', 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup."]', 5, 'Karena jumlah siswa kedua kelas sama (20 siswa), rata-rata gabungan = (78 + r) / 2.
• Uji (1) saja: r > 78 belum memberi angka pasti (TIDAK CUKUP).
• Uji (2) saja: r = 86 -> rata-rata gabungan = (78 + 86) / 2 = 82 (CUKUP).
Kesimpulan: Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Dua kelas memiliki jumlah siswa yang sama seperti pada tabel di atas. Berapakah nilai rata-rata gabungan Kelas A dan Kelas B?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Rata-rata Kelas B lebih tinggi daripada Kelas A.
(2) Nilai rata-rata Kelas B adalah 86.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Regu I dan Regu II mengerjakan instalasi jaringan dengan beban kerja yang sama persis dan kecepatan tiap teknisi sama. Berapa jam lama pengerjaan Regu II (nilai t)?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Regu II memiliki teknisi lebih sedikit daripada 15 orang.
(2) Jumlah teknisi Regu II adalah dua kali jumlah teknisi Regu I.', '/images/numerik/ds_tabel_10.svg', 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup."]', 5, 'Beban kerja sama -> perbandingan berbalik nilai: 5 × 12 = k × t -> kt = 60.
• Uji (1) saja: k < 15 masih memiliki banyak kemungkinan nilai k (TIDAK CUKUP).
• Uji (2) saja: k = 2 × 5 = 10 orang -> t = 60 / 10 = 6 jam (CUKUP).
Kesimpulan: Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Regu I dan Regu II mengerjakan instalasi jaringan dengan beban kerja yang sama persis dan kecepatan tiap teknisi sama. Berapa jam lama pengerjaan Regu II (nilai t)?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Regu II memiliki teknisi lebih sedikit daripada 15 orang.
(2) Jumlah teknisi Regu II adalah dua kali jumlah teknisi Regu I.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Sebuah toko memberikan diskon seragam untuk sebuah tas. Berapakah harga tas setelah diskon?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Harga awal tas sebelum diskon adalah Rp200.000,00.
(2) Potongan diskon sebesar 20% bernilai Rp40.000,00.', NULL, 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup."]', 5, '• Uji (1) saja: diketahui harga awal Rp200.000, tetapi persentase/nominal diskon tidak diketahui (TIDAK CUKUP).
• Uji (2) saja: 20% × Harga Awal = Rp40.000 -> Harga Awal = Rp200.000 -> Harga setelah diskon = Rp200.000 - Rp40.000 = Rp160.000 (CUKUP!).
Kesimpulan: Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Sebuah toko memberikan diskon seragam untuk sebuah tas. Berapakah harga tas setelah diskon?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Harga awal tas sebelum diskon adalah Rp200.000,00.
(2) Potongan diskon sebesar 20% bernilai Rp40.000,00.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Berapakah nilai dari 7m + 7n?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) m × n = 12.
(2) 2m + 2n = 18.', NULL, 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup."]', 5, 'Yang dicari adalah 7m + 7n = 7(m + n).
• Uji (1) saja: mn = 12 bisa (1,12 -> jumlah 13) atau (3,4 -> jumlah 7) (TIDAK CUKUP).
• Uji (2) saja: 2(m + n) = 18 -> m + n = 9 -> 7(m + n) = 63 (CUKUP).
Kesimpulan: Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Berapakah nilai dari 7m + 7n?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) m × n = 12.
(2) 2m + 2n = 18.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Sebuah kantin menjual dua jenis paket makan siang sesuai tabel di atas. Berapakah total pemasukan kantin dari penjualan kedua paket tersebut hari ini?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Total seluruh paket yang terjual hari ini adalah 90 porsi.
(2) Perbandingan Paket Hemat dan Paket Spesial yang terjual adalah 2 : 1.', '/images/numerik/ds_tabel_11.svg', 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup."]', 5, 'Total pemasukan = 18.000a + 28.000b.
• Uji (1) saja: a + b = 90 belum menentukan masing-masing a dan b (TIDAK CUKUP).
• Uji (2) saja: a : b = 2 : 1 belum diketahui total porsinya (TIDAK CUKUP).
• Gabung (1) dan (2): a = 60, b = 30 -> Total = 60(18.000) + 30(28.000) = Rp1.920.000,00 (CUKUP).
Kesimpulan: Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Sebuah kantin menjual dua jenis paket makan siang sesuai tabel di atas. Berapakah total pemasukan kantin dari penjualan kedua paket tersebut hari ini?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Total seluruh paket yang terjual hari ini adalah 90 porsi.
(2) Perbandingan Paket Hemat dan Paket Spesial yang terjual adalah 2 : 1.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Panitia seminar menjual tiket kategori Reguler dan VIP sesuai tabel di atas. Berapakah total dana hasil penjualan tiket seminar tersebut?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Jumlah tiket Reguler terjual 40 lembar lebih banyak daripada tiket VIP.
(2) Total tiket Reguler dan VIP yang terjual adalah 160 lembar.', '/images/numerik/ds_tabel_12.svg', 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup."]', 5, 'Total dana = 50.000p + 90.000q.
• Uji (1) saja: p - q = 40 (1 persamaan, 2 variabel -> TIDAK CUKUP).
• Uji (2) saja: p + q = 160 (TIDAK CUKUP).
• Gabung (1) dan (2): p = 100 dan q = 60 -> Total = 100(50.000) + 60(90.000) = Rp10.400.000,00 (CUKUP).
Kesimpulan: Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Panitia seminar menjual tiket kategori Reguler dan VIP sesuai tabel di atas. Berapakah total dana hasil penjualan tiket seminar tersebut?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Jumlah tiket Reguler terjual 40 lembar lebih banyak daripada tiket VIP.
(2) Total tiket Reguler dan VIP yang terjual adalah 160 lembar.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Diberikan tiga bilangan real a, b, dan c. Berapakah nilai dari a + 2b - c?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) a + b = 15.
(2) b - c = 4.', NULL, 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup."]', 5, 'Perhatikan bahwa a + 2b - c = (a + b) + (b - c).
• Uji (1) saja: belum diketahui b - c (TIDAK CUKUP).
• Uji (2) saja: belum diketahui a + b (TIDAK CUKUP).
• Gabung (1) dan (2): (a + b) + (b - c) = 15 + 4 = 19 (CUKUP).
Kesimpulan: Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Diberikan tiga bilangan real a, b, dan c. Berapakah nilai dari a + 2b - c?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) a + b = 15.
(2) b - c = 4.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Diketahui x adalah bilangan bulat positif. Berapakah nilai x?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) x merupakan bilangan kelipatan 6.
(2) 10 < x < 15.', NULL, 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup."]', 5, '• Uji (1) saja: x ∈ {6, 12, 18, 24, ...} (TIDAK CUKUP).
• Uji (2) saja: x ∈ {11, 12, 13, 14} (TIDAK CUKUP).
• Gabung (1) dan (2): satu-satunya kelipatan 6 di antara 10 dan 15 adalah x = 12 (tunggal -> CUKUP).
Kesimpulan: Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Diketahui x adalah bilangan bulat positif. Berapakah nilai x?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) x merupakan bilangan kelipatan 6.
(2) 10 < x < 15.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Biaya berlangganan per bulan untuk semua paket pada tabel di atas bernilai sama (proporsional dengan durasi). Berapakah biaya paket Tahunan (RpY)?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Biaya paket Standar (3 bulan) adalah Rp75.000,00.
(2) Selisih biaya paket Tahunan dan paket Standar adalah Rp225.000,00.', '/images/numerik/ds_tabel_13.svg', 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup."]', 5, 'Karena biaya proporsional durasi, Y = 4X dan selisih Y - X = 3X.
• Uji (1) saja: X = Rp75.000 -> Y = 4 × Rp75.000 = Rp300.000 (CUKUP).
• Uji (2) saja: 3X = Rp225.000 -> X = Rp75.000 -> Y = Rp300.000 (CUKUP).
Kesimpulan: Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Biaya berlangganan per bulan untuk semua paket pada tabel di atas bernilai sama (proporsional dengan durasi). Berapakah biaya paket Tahunan (RpY)?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Biaya paket Standar (3 bulan) adalah Rp75.000,00.
(2) Selisih biaya paket Tahunan dan paket Standar adalah Rp225.000,00.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Perhatikan data bangun persegi pada tabel di atas. Berapakah luas persegi tersebut?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Keliling persegi tersebut adalah 36 cm (K = 36).
(2) Panjang sisi persegi tersebut adalah 9 cm (s = 9).', '/images/numerik/ds_tabel_14.svg', 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup."]', 5, 'Luas persegi = s^2 dan K = 4s.
• Uji (1) saja: 4s = 36 -> s = 9 cm -> Luas = 81 cm^2 (CUKUP).
• Uji (2) saja: s = 9 cm -> Luas = 81 cm^2 (CUKUP).
Kesimpulan: Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Perhatikan data bangun persegi pada tabel di atas. Berapakah luas persegi tersebut?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Keliling persegi tersebut adalah 36 cm (K = 36).
(2) Panjang sisi persegi tersebut adalah 9 cm (s = 9).');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Diketahui dua bilangan positif R dan S memiliki selisih 40. Apakah R > S?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) S = R + 40.
(2) R / S < 1.', NULL, 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup."]', 5, 'Ingat: jawaban "PASTI TIDAK" juga berarti CUKUP!
• Uji (1) saja: S = R + 40 berarti S > R, sehingga jawaban atas "Apakah R > S?" adalah PASTI TIDAK (CUKUP).
• Uji (2) saja: Karena R dan S positif, R / S < 1 berarti R < S, sehingga jawaban atas "Apakah R > S?" adalah PASTI TIDAK (CUKUP).
Kesimpulan: Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Diketahui dua bilangan positif R dan S memiliki selisih 40. Apakah R > S?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) S = R + 40.
(2) R / S < 1.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Diketahui y adalah bilangan bulat positif. Berapakah nilai y?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) y^2 = 49.
(2) 3y - 5 = 16.', NULL, 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup."]', 5, 'Karena y diketahui bilangan bulat POSITIF:
• Uji (1) saja: y^2 = 49 menghasilkan y = 7 (nilai -7 gugur karena syarat positif) -> tunggal (CUKUP).
• Uji (2) saja: 3y = 21 -> y = 7 -> tunggal (CUKUP).
Kesimpulan: Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Diketahui y adalah bilangan bulat positif. Berapakah nilai y?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) y^2 = 49.
(2) 3y - 5 = 16.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Kelompok X (6 pekerja) menyelesaikan Tugas I dalam 5 hari. Kelompok Y akan mengerjakan Tugas II yang merupakan pekerjaan berbeda dan besar volumenya belum diketahui. Kemampuan semua pekerja sama. Berapa hari waktu yang dibutuhkan Kelompok Y?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Kelompok Y beranggotakan 10 orang pekerja.
(2) Kelompok Y memiliki 4 orang lebih banyak daripada Kelompok X.', '/images/numerik/ds_tabel_15.svg', 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', 5, 'Jebakan klasik: Tugas II adalah pekerjaan berbeda yang volumenya TIDAK diketahui dan tidak dinyatakan sama dengan Tugas I.
• Baik (1) maupun (2) hanya memberi informasi jumlah pekerja Kelompok Y = 10 orang tanpa menjelaskan rasio volume Tugas II terhadap Tugas I.
Kesimpulan: Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Kelompok X (6 pekerja) menyelesaikan Tugas I dalam 5 hari. Kelompok Y akan mengerjakan Tugas II yang merupakan pekerjaan berbeda dan besar volumenya belum diketahui. Kemampuan semua pekerja sama. Berapa hari waktu yang dibutuhkan Kelompok Y?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Kelompok Y beranggotakan 10 orang pekerja.
(2) Kelompok Y memiliki 4 orang lebih banyak daripada Kelompok X.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Sebuah toko busana menjual Kemeja dan Celana sesuai tabel di atas. Berapakah total keuntungan bersih toko dari penjualan kedua produk tersebut?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Terjual 10 Kemeja dan 15 Celana.
(2) Total pendapatan kotor toko adalah Rp3.900.000,00.', '/images/numerik/ds_tabel_16.svg', 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', 5, 'Perhatikan yang ditanyakan adalah KEUNTUNGAN BERSIH (Harga Jual - Harga Beli/Modal).
• Dari tabel, (1), dan (2) hanya diketahui harga jual dan jumlah terjual (omzet kotor Rp3.900.000), sedangkan harga beli/modal Kemeja dan Celana sama sekali tidak diketahui.
Kesimpulan: Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Sebuah toko busana menjual Kemeja dan Celana sesuai tabel di atas. Berapakah total keuntungan bersih toko dari penjualan kedua produk tersebut?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) Terjual 10 Kemeja dan 15 Celana.
(2) Total pendapatan kotor toko adalah Rp3.900.000,00.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Diketahui w merupakan bilangan bulat positif. Berapakah nilai w?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) w merupakan bilangan kelipatan 3.
(2) w < 15.', NULL, 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', 5, '• Uji (1) saja: w ∈ {3, 6, 9, 12, 15, ...} (TIDAK CUKUP).
• Uji (2) saja: w ∈ {1, 2, ..., 14} (TIDAK CUKUP).
• Gabung (1) dan (2): w ∈ {3, 6, 9, 12} — masih terdapat 4 kemungkinan nilai yang berbeda (TETAP TIDAK CUKUP).
Kesimpulan: Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Diketahui w merupakan bilangan bulat positif. Berapakah nilai w?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) w merupakan bilangan kelipatan 3.
(2) w < 15.');
INSERT INTO questions (category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) SELECT 1, 'Diberikan bilangan real a dan b. Berapakah nilai dari a + b?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) a^2 = 16.
(2) b^2 = 9.', NULL, 'single', '["Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.","Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.","Kedua pernyataan BERSAMA-SAMA cukup, tetapi masing-masing pernyataan SAJA tidak cukup.","Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.","Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', '["Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama."]', 5, 'Karena a dan b hanya disebut "bilangan real" (tidak dibatasi positif):
• Dari (1): a bisa +4 atau -4 (TIDAK CUKUP).
• Dari (2): b bisa +3 atau -3 (TIDAK CUKUP).
• Gabung (1) dan (2): a + b masih menghasilkan beberapa nilai berbeda: 7, 1, -1, atau -7 (TETAP TIDAK CUKUP).
Kesimpulan: Kedua pernyataan tidak cukup, meskipun digunakan bersama-sama.' WHERE NOT EXISTS (SELECT 1 FROM questions WHERE category_id = 1 AND question_text = 'Diberikan bilangan real a dan b. Berapakah nilai dari a + b?

Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) a^2 = 16.
(2) b^2 = 9.');
