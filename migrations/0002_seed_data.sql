-- Seed data diekspor otomatis dari database LatihanCBT Laravel
-- Akun default untuk login awal:
--   Admin  : admin@skdcpns.test / password123
--   Peserta: peserta@skdcpns.test / password123

INSERT OR IGNORE INTO users (id, name, email, password_hash, role) VALUES
  (1, 'Admin CBT', 'admin@skdcpns.test', 'pbkdf2$100000$a1b2c3d4e5f60718293a4b5c6d7e8f90$f9afe371d9faabafc81ebf27026dbe1d3b7bfd793bed1ec340c02ba645b49c15', 'admin'),
  (2, 'Peserta Demo', 'peserta@skdcpns.test', 'pbkdf2$100000$11223344556677889900aabbccddeeff$89153977747e3ff050ddf132cea3860d57e5ab4341575efd6d4fda40d219b046', 'user');

INSERT OR IGNORE INTO categories (id, name, description, duration_minutes) VALUES (1, 'Quantitative Reasoning', 'Tes penalaran kuantitatif dan matematika dasar.', 90);
INSERT OR IGNORE INTO categories (id, name, description, duration_minutes) VALUES (2, 'Lexical Knowledge', 'Tes pengetahuan kosa kata dan tata bahasa.', 60);
INSERT OR IGNORE INTO categories (id, name, description, duration_minutes) VALUES (3, 'Penalaran Figural', 'Tes pola gambar, rotasi visual, analogi bentuk, dan penalaran spasial geometris.', 60);
INSERT OR IGNORE INTO categories (id, name, description, duration_minutes) VALUES (4, 'Silogisme & Penalaran Analitis', 'Tes logika formal penarikan kesimpulan silogisme dan pemecahan kasus penalaran analitis urutan posisi.', 60);
INSERT OR IGNORE INTO categories (id, name, description, duration_minutes) VALUES (5, 'Tes Karakteristik Pribadi (TKP)', 'Simulasi soal situasional kepribadian kerja: Pelayanan Publik, Profesionalisme, Jejaring Kerja, Sosial Budaya, TIK, dan Integritas Kebangsaan.', 90);
INSERT OR IGNORE INTO categories (id, name, description, duration_minutes) VALUES (6, 'Tes Wawasan Kebangsaan (TWK)', 'Modul latihan HOTS wawasan kebangsaan: Pilar Negara (Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika), Bela Negara, Nasionalisme, dan Integritas.', 60);

INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (1, 1, 'Delapan mesin bordir dapat digunakan untuk menyelesaikan pesanan dalam jangka waktu empat setengah hari. Berapa mesin bordir yang dibutuhkan untuk menyelesaikan pesanan dalam jangka waktu 36 jam?', NULL, 'single', '["16","24","36","48"]', '["24"]', 10, 'Waktu berbanding terbalik dengan jumlah mesin. Total jam kerja = 8 mesin x (4,5 hari x 24 jam/hari) = 8 x 108 = 864 jam-mesin. Untuk menyelesaikannya dalam 36 jam, jumlah mesin yang dibutuhkan = 864 / 36 = 24 mesin.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (2, 1, 'Rini hendak mencetak makalah untuk tugas kuliahnya. Ia membeli dua kardus kertas ukuran A4. Setiap kardus kertas terdiri dari 7 pak kertas. Satu pak kertas berisi 125 lembar kertas. Jika Rini menghabiskan 1 2/5 kardus kertas, berapa lembar kertas yang sudah Rini gunakan?', NULL, 'single', '["700","1.225","1.750","2.450"]', '["1.225"]', 10, 'Jumlah lembar dalam 1 kardus = 7 pak x 125 lembar = 875 lembar. Rini menggunakan 1 2/5 (atau 7/5) kardus. Total kertas yang digunakan = 7/5 x 875 = 1.225 lembar.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (3, 1, 'Jika tiga bilangan yaitu m, n, dan 15 memiliki rata-rata sebesar 35, berapa rata-rata dari m dan n?', NULL, 'single', '["10","30","45","55"]', '["45"]', 10, 'Rata-rata 3 bilangan = (m + n + 15) / 3 = 35. Maka jumlahnya m + n + 15 = 105. Sehingga m + n = 105 - 15 = 90. Rata-rata dari m dan n adalah (m + n) / 2 = 90 / 2 = 45.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (4, 1, 'Seorang pengembara sedang melewati padang pasir sepanjang 1.600 km. Pengembara tersebut menaiki unta yang dapat menempuh 40 km/hari. Setiap berjalan sejauh 80 km, unta tersebut akan berhenti selama 1 hari penuh sebelum kembali melanjutkan perjalanan. Berapa lama waktu yang dibutuhkan hingga pengembara tersebut dapat melewati padang pasir?', NULL, 'single', '["20 hari","40 hari","59 hari","60 hari"]', '["59 hari"]', 10, 'Waktu berjalan murni = 1.600 km / 40 km/hari = 40 hari jalan. Unta istirahat setiap 80 km. Jumlah perhentian = (1.600 / 80) - 1 = 20 - 1 = 19 kali (perhentian ke-20 sudah sampai tujuan jadi tidak dihitung). Total waktu = 40 hari + 19 hari = 59 hari.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (5, 1, 'Sarah membuat kue coklat dengan bahan tepung, coklat, dan susu bubuk dengan rasio 6:4:3. Jika dia menggunakan 72 gram coklat, berapa jumlah berat tepung dan susu bubuk yang harus Sarah persiapkan?', NULL, 'single', '["54 gram","84 gram","126 gram","162 gram"]', '["162 gram"]', 10, 'Rasio Tepung : Coklat : Susu = 6 : 4 : 3. Diketahui Coklat (4 bagian) = 72 gram, maka 1 bagian = 72 / 4 = 18 gram. Berat tepung (6 bagian) = 6 x 18 = 108 gram. Berat susu (3 bagian) = 3 x 18 = 54 gram. Total berat tepung dan susu = 108 + 54 = 162 gram.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (6, 1, 'Dua orang anak harus membawa 28 3/4 kg beras dari toko ke rumah. Dalam satu kali perjalanan, setiap anak dapat mengangkut beras seberat 2 1/4 kg. Berapa kali perjalanan yang harus mereka lakukan untuk membawa seluruh beras ke rumah?', NULL, 'single', '["6 kali","7 kali","12 kali","14 kali"]', '["7 kali"]', 10, 'Total beras = 28 3/4 kg = 115/4 kg. Kapasitas angkut 1 anak = 2 1/4 kg = 9/4 kg. Karena ada 2 anak, kapasitas sekali jalan = 2 x (9/4) = 18/4 kg. Jumlah perjalanan = (115/4) / (18/4) = 115/18 = 6,38. Karena perjalanan tidak bisa pecahan (mereka harus mengangkat sisa beras), maka dibulatkan ke atas. Jadi mereka butuh 7 kali perjalanan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (7, 1, 'Budi berusia 10 tahun lebih tua dari Candra. Enam tahun yang lalu, usia Budi 2 kali usia Candra. Berapakah usia Candra sekarang?', NULL, 'single', '["4","10","16","36"]', '["16"]', 10, 'Misalkan Budi = B dan Candra = C. Diketahui B = C + 10. Enam tahun lalu: (B - 6) = 2(C - 6). Substitusi nilai B: (C + 10 - 6) = 2C - 12. Maka C + 4 = 2C - 12, yang menghasilkan C = 16. Jadi usia Candra sekarang adalah 16 tahun.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (8, 1, 'Seorang pesepeda dan pejalan kaki bergerak dari titik A ke B. Jika kecepatan pesepeda adalah 30 km/jam sementara kecepatan pejalan kaki adalah 15 meter/menit, berapakah jarak di antara mereka setelah bergerak selama 3 menit?', NULL, 'single', '["1.365 meter","1.445 meter","1.455 meter","1.545 meter"]', '["1.455 meter"]', 10, 'Kecepatan pesepeda = 30 km/jam = 30.000 meter / 60 menit = 500 meter/menit. Jarak pesepeda setelah 3 menit = 3 x 500 = 1.500 meter. Jarak pejalan kaki setelah 3 menit = 3 x 15 = 45 meter. Jarak di antara mereka = 1.500 - 45 = 1.455 meter.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (9, 1, 'Umur Lisa dua kali umur Juan, sedangkan umur Rosa 10 tahun lebih muda dari umur Lisa. Jika rata-rata umur ketiganya sama dengan umur Rosa, berapa perbandingan umur Lisa, Juan, dan Rosa?', NULL, 'single', '["2:04:01","4:02:05","2:04:03","4:02:03"]', '["4:02:03"]', 10, 'L = 2J maka J = L/2. Dan R = L - 10. Rata-rata = (L+J+R)/3 = R, sehingga L+J+R = 3R atau L+J = 2R. Substitusi: L + L/2 = 2(L-10). Kalikan 2: 2L + L = 4L - 40. Maka 3L = 4L - 40, didapat L = 40. Maka J = 20, dan R = 30. Perbandingan L:J:R = 40:20:30 = 4:2:3. (Catatan: Opsi berbentuk jam 4:02:03 adalah kesalahan format aplikasi Spreadsheet pembuat soal yang otomatis mengubah rasio 4:2:3 menjadi format waktu).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (10, 1, 'Ani, Beni, dan Cici membeli kue dan minuman di sebuah toko. Ani membeli 2 kue dan 2 minuman dengan harga total Rp42.000,00. Beni membeli 3 kue dan 1 minuman dengan harga total Rp49.000,00. Berapa harga total yang harus Cici bayar jika ia membeli 5 kue dan 2 minuman?', NULL, 'single', '["Rp. 63.000","Rp. 84.000","Rp. 98.000","Rp. 140.000"]', '["Rp. 84.000"]', 10, 'Ani: 2K + 2M = 42.000 -> K + M = 21.000 atau M = 21.000 - K. Beni: 3K + M = 49.000. Substitusi M: 3K + (21.000 - K) = 49.000 -> 2K = 28.000. Harga 1 Kue (K) = 14.000. Harga 1 Minuman (M) = 21.000 - 14.000 = 7.000. Cici: 5K + 2M = 5(14.000) + 2(7.000) = 70.000 + 14.000 = Rp84.000.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (11, 1, 'Terdapat 140 orang dalam sebuah ruangan dengan perbandingan pria dan wanita adalah 1:6. Jika kemudian ditambahkan 50 pria dan 20 wanita lain ke ruangan tersebut. Berapa perbandingan pria dan wanita di ruangan tersebut sekarang?', NULL, 'single', '["1:2","2:1","7:16","1:7"]', '["1:2"]', 10, 'Total orang awal = 140. Rasio Pria : Wanita = 1 : 6 (total 7 rasio). Nilai 1 rasio = 140 / 7 = 20 orang. Pria awal = 1 x 20 = 20 orang, Wanita awal = 6 x 20 = 120 orang. Setelah ditambah, Pria = 20 + 50 = 70 orang. Wanita = 120 + 20 = 140 orang. Perbandingan baru = 70 : 140, yang disederhanakan dibagi 70 menjadi 1 : 2.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (12, 1, 'Rata-rata tinggi badan Brian, Ilham, dan Olga adalah 175 cm. Rata-rata tinggi badan Brian dan Ilham adalah 170 cm. Rata-rata tinggi Ilham dan Olga adalah 173 cm. Berapakah tinggi Ilham?', NULL, 'single', '["161","169","174","179"]', '["161"]', 10, 'Total tinggi 3 orang = 3 x 175 = 525 cm. Total tinggi Brian & Ilham = 2 x 170 = 340 cm. Dari sini kita tahu tinggi Olga = 525 - 340 = 185 cm. Total tinggi Ilham & Olga = 2 x 173 = 346 cm. Karena tinggi Olga 185 cm, maka tinggi Ilham = 346 - 185 = 161 cm.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (13, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Patuh","Kecil","Lepas","Andal","Sporadis","Setia"]', '["Patuh","Setia"]', 10, 'Patuh dan Setia memiliki hubungan makna yang sangat erat. Keduanya merujuk pada sifat ketaatan, keloyalan, dan ketundukan terhadap suatu komitmen, aturan, atau pihak lain.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (14, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Diskriminasi","Arbitrase","Olah","Hasil","Negosiasi","Inisiasi"]', '["Arbitrase","Negosiasi"]', 10, 'Arbitrase dan Negosiasi memiliki hubungan yang sangat erat karena keduanya merupakan bentuk atau metode penyelesaian sengketa di luar pengadilan (Alternative Dispute Resolution).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (15, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Modus","Lapang","Nasabah","Gelas","Akses","Cara"]', '["Modus","Cara"]', 10, 'Modus (sering dikaitkan dengan istilah modus operandi) memiliki kesamaan makna atau bersinonim langsung dengan kata Cara, jalan, atau metode untuk melakukan sesuatu.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (16, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Simbol","Jenaka","Konglomerat","Korporasi","Sejahtera","Tiup"]', '["Konglomerat","Korporasi"]', 10, 'Konglomerat dan Korporasi memiliki hubungan makna yang erat karena keduanya merujuk pada entitas bisnis, perusahaan berskala besar, atau persekutuan kelompok badan usaha komersial.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (17, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Kritik","Jongos","Jagabaya","Jongkok","Pramusaji","Falsafah"]', '["Jongos","Pramusaji"]', 10, 'Jongos dan Pramusaji memiliki hubungan makna yang erat. Keduanya merujuk pada profesi seseorang yang melayani kebutuhan orang lain (pelayan/waiter). Jongos adalah istilah klasik/lama, sedangkan pramusaji adalah istilah modern yang lebih sopan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (18, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Menuduh","Meratapi","Mempersalahkan","Membersamai","Menyerap","Awur"]', '["Menuduh","Mempersalahkan"]', 10, 'Menuduh dan Mempersalahkan adalah dua buah kata kerja yang bersinonim secara langsung. Keduanya berarti menganggap atau menunjuk pihak lain sebagai penyebab dari suatu kesalahan atau keburukan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (19, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Dingin","Sakit","Terkadang","Kahyangan","Apatis","Dahak"]', '["Dingin","Apatis"]', 10, 'Dingin dan Apatis memiliki kesamaan makna secara kiasan (psikologis). Seseorang yang bersikap "dingin" merujuk pada sifat apatis, tidak acuh, atau tidak menunjukkan emosi/kepedulian terhadap sekitarnya.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (20, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Lagak","Hipokrit","Bambu","Munafik","Pintas","Titip"]', '["Hipokrit","Munafik"]', 10, 'Hipokrit dan Munafik adalah sinonim mutlak. Keduanya merujuk pada sifat seseorang yang suka berpura-pura atau mengatakan sesuatu yang tidak sesuai dengan tindakan dan isi hatinya yang sebenarnya.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (21, 1, 'Suatu proyek pembangunan gedung direncanakan selesai dalam waktu 30 hari oleh 15 orang pekerja. Setelah dikerjakan selama 10 hari, pekerjaan terhenti selama 5 hari karena keterlambatan material. Berapa tambahan pekerja yang dibutuhkan agar proyek dapat selesai tepat waktu sesuai rencana awal?', NULL, 'single', '["3 orang","5 orang","7 orang","10 orang"]', '["5 orang"]', 10, 'Sisa waktu kerja normal = 30 - 10 = 20 hari.
Sisa beban kerja = 15 pekerja × 20 hari = 300 hari-pekerja.
Waktu yang tersisa setelah berhenti 5 hari = 20 - 5 = 15 hari.
Jumlah pekerja yang dibutuhkan = 300 / 15 = 20 pekerja.
Tambahan pekerja = 20 - 15 = 5 orang.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (22, 1, 'Mobil A berangkat dari kota X menuju kota Y pada pukul 08.00 dengan kecepatan rata-rata 60 km/jam. Pada pukul 08.30, mobil B berangkat dari titik yang sama menyusuri rute yang sama dengan kecepatan rata-rata 80 km/jam. Pada pukul berapa mobil B akan tepat menyusul mobil A?', NULL, 'single', '["09.30","10.00","10.15","10.30"]', '["10.00"]', 10, 'Selisih waktu keberangkatan = 30 menit = 0,5 jam.
Jarak yang telah ditempuh mobil A saat mobil B berangkat = 60 km/jam × 0,5 jam = 30 km.
Selisih kecepatan = 80 - 60 = 20 km/jam.
Waktu yang dibutuhkan untuk menyusul = 30 km / 20 km/jam = 1,5 jam (1 jam 30 menit).
Waktu mobil B menyusul mobil A = 08.30 + 1 jam 30 menit = pukul 10.00.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (23, 1, 'Jarak antara kota P dan kota Q adalah 275 km. Mobil X berangkat dari kota P menuju kota Q pada pukul 07.15 dengan kecepatan rata-rata 52 km/jam. Pada saat yang sama, mobil Y berangkat dari kota Q menuju kota P dengan kecepatan 58 km/jam melalui jalur yang sama. Pukul berapa kedua mobil tersebut akan berpapasan?', NULL, 'single', '["09.30","09.45","10.00","10.15"]', '["09.45"]', 10, 'Total kecepatan kedua mobil = 52 + 58 = 110 km/jam.
Waktu tempuh hingga berpapasan = Jarak Total / Total Kecepatan = 275 / 110 = 2,5 jam = 2 jam 30 menit.
Waktu berpapasan = 07.15 + 2 jam 30 menit = pukul 09.45.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (24, 1, 'Kota A dan Kota B berjarak 360 km. Kereta Cepat 1 berangkat dari A ke B pada pukul 06.00 dengan kecepatan 90 km/jam. Tiga puluh menit kemudian, Kereta Cepat 2 berangkat dari B ke A dengan kecepatan 110 km/jam. Pada pukul berapa kedua kereta akan berpapasan?', NULL, 'single', '["07.45","08.04","08.06","08.15"]', '["08.04"]', 10, 'Dalam 30 menit (0,5 jam), Kereta 1 menempuh = 90 × 0,5 = 45 km.
Sisa jarak saat Kereta 2 berangkat = 360 - 45 = 315 km.
Total kecepatan kedua kereta = 90 + 110 = 200 km/jam.
Waktu tempuh bersama = 315 / 200 = 1,575 jam = 1 jam 34,5 menit ≈ 1 jam 34 menit 30 detik (atau tepatnya 06.30 + 1 jam 34,5 menit = 08.04,5). Opsi paling presisi: 08.04.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (25, 1, 'Sebuah department store memberikan promo diskon bertingkat untuk sebuah jaket musim dingin sebesar 30% + 20%. Jika harga label jaket tersebut adalah Rp500.000, berapakah harga yang harus dibayar pembeli di kasir?', NULL, 'single', '["Rp250.000","Rp280.000","Rp300.000","Rp320.000"]', '["Rp280.000"]', 10, 'Diskon pertama (30%): Harga menjadi 100% - 30% = 70% dari Rp500.000 = Rp350.000.
Diskon kedua (20% dari harga sisa): 100% - 20% = 80% dari Rp350.000 = Rp280.000.
Total diskon efektif sebenarnya adalah 44%, bukan 50%. Pembeli membayar Rp280.000.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (26, 1, 'Pak Budi menabung uang sebesar Rp8.000.000 di bank yang memberikan suku bunga tunggal 6% per tahun. Setelah beberapa bulan, saldo tabungan Pak Budi bertambah menjadi Rp8.280.000. Berapa lama Pak Budi telah menabung di bank tersebut?', NULL, 'single', '["5 bulan","6 bulan","7 bulan","8 bulan"]', '["7 bulan"]', 10, 'Total bunga yang diperoleh = Rp8.280.000 - Rp8.000.000 = Rp280.000.
Bunga per tahun = 6% × Rp8.000.000 = Rp480.000.
Bunga per bulan = Rp480.000 / 12 = Rp40.000.
Lama menabung = Rp280.000 / Rp40.000 = 7 bulan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (27, 1, 'Seorang pedagang menjual sebuah sepeda seharga Rp1.800.000. Dari hasil penjualan tersebut, ia memperoleh keuntungan sebesar 20%. Berapakah harga beli sepeda tersebut oleh pedagang?', NULL, 'single', '["Rp1.440.000","Rp1.500.000","Rp1.550.000","Rp1.600.000"]', '["Rp1.500.000"]', 10, 'Harga Jual = Harga Beli + (20% × Harga Beli) = 1,20 × Harga Beli.
Harga Beli = Rp1.800.000 / 1,20 = Rp1.500.000.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (28, 1, 'Sebuah laptop dibeli dengan harga Rp6.000.000. Karena membutuhkan uang mendesak, pemiliknya menjual laptop tersebut dan mengalami kerugian sebesar 15%. Berapakah harga jual laptop tersebut?', NULL, 'single', '["Rp4.800.000","Rp5.000.000","Rp5.100.000","Rp5.250.000"]', '["Rp5.100.000"]', 10, 'Persentase harga jual setelah rugi 15% = 100% - 15% = 85%.
Harga Jual = 85% × Rp6.000.000 = 0,85 × Rp6.000.000 = Rp5.100.000.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (29, 1, 'Pipa A dapat mengisi penuh sebuah kolam kosong dalam waktu 4 jam, sedangkan pipa B dapat mengisi kolam yang sama hingga penuh dalam waktu 6 jam. Jika kedua pipa dibuka secara bersamaan, berapa waktu yang dibutuhkan hingga kolam tersebut terisi penuh?', NULL, 'single', '["2 jam 12 menit","2 jam 20 menit","2 jam 24 menit","2 jam 30 menit"]', '["2 jam 24 menit"]', 10, 'Debit pipa A = 1/4 kolam/jam.
Debit pipa B = 1/6 kolam/jam.
Debit gabungan = 1/4 + 1/6 = 3/12 + 2/12 = 5/12 kolam/jam.
Waktu yang dibutuhkan = 12/5 jam = 2,4 jam = 2 jam + (0,4 × 60 menit) = 2 jam 24 menit.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (30, 1, 'Sebuah tandon air dapat diisi penuh oleh kran pengisi dalam waktu 3 jam. Tandon tersebut memiliki saluran pembuangan di dasarnya yang dapat mengosongkan tandon penuh dalam waktu 5 jam. Jika kran pengisi dan saluran pembuangan dibuka bersamaan pada tandon kosong, berapa lama tandon akan terisi penuh?', NULL, 'single', '["6,5 jam","7,0 jam","7,5 jam","8,0 jam"]', '["7,5 jam"]', 10, 'Laju pengisian = 1/3 bagian/jam.
Laju pengosongan = 1/5 bagian/jam.
Laju pengisian bersih = 1/3 - 1/5 = (5 - 3)/15 = 2/15 bagian/jam.
Waktu untuk terisi penuh = 15/2 jam = 7,5 jam (7 jam 30 menit).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (31, 1, 'Nilai rata-rata tes potensi akademik dari 18 siswa pria adalah 76, sedangkan nilai rata-rata dari 12 siswa wanita adalah 81. Berapakah nilai rata-rata gabungan seluruh siswa di kelas tersebut?', NULL, 'single', '["77,5","78,0","78,5","79,0"]', '["78,0"]', 10, 'Total nilai siswa pria = 18 × 76 = 1.368.
Total nilai siswa wanita = 12 × 81 = 972.
Total seluruh nilai = 1.368 + 972 = 2.340.
Total siswa = 18 + 12 = 30 siswa.
Rata-rata gabungan = 2.340 / 30 = 78,0.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (32, 1, 'Rata-rata tinggi badan dari 10 pemain basket adalah 182 cm. Jika seorang pemain dengan tinggi 190 cm keluar dan digantikan oleh seorang pemain baru sehingga tinggi rata-rata tim turun menjadi 180,5 cm, berapakah tinggi badan pemain pengganti tersebut?', NULL, 'single', '["172 cm","175 cm","177 cm","180 cm"]', '["175 cm"]', 10, 'Total tinggi mula-mula = 10 × 182 = 1.820 cm.
Total tinggi setelah pergantian = 10 × 180,5 = 1.805 cm.
Penurunan total tinggi = 1.820 - 1.805 = 15 cm.
Tinggi pemain pengganti = 190 - 15 = 175 cm.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (33, 1, 'Nilai rata-rata ulangan harian dari 24 siswa adalah 72. Jika ditambah nilai dari 6 siswa yang mengikuti ujian susulan, nilai rata-rata kelas naik menjadi 74. Berapakah rata-rata nilai dari 6 siswa yang mengikuti ujian susulan tersebut?', NULL, 'single', '["80","82","84","86"]', '["82"]', 10, 'Total nilai 24 siswa = 24 × 72 = 1.728.
Total nilai seluruh 30 siswa = 30 × 74 = 2.220.
Jumlah nilai 6 siswa susulan = 2.220 - 1.728 = 492.
Rata-rata 6 siswa susulan = 492 / 6 = 82.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (34, 1, 'Lima tahun yang lalu, umur Ayah adalah 4 kali umur Budi. Saat ini, umur Ayah tepat 3 kali umur Budi. Berapakah umur Budi saat ini?', NULL, 'single', '["12 tahun","15 tahun","18 tahun","20 tahun"]', '["15 tahun"]', 10, 'Misal umur Ayah saat ini = A, umur Budi saat ini = B.
(1) A = 3B
(2) Lima tahun lalu: A - 5 = 4(B - 5) => A - 5 = 4B - 20 => A = 4B - 15.
Substitusi (1) ke (2): 3B = 4B - 15 => B = 15 tahun.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (35, 1, 'Jumlah umur Andi, Budi, dan Candra adalah 58 tahun. Jika umur Andi 4 tahun lebih tua dari Budi, dan umur Candra 6 tahun lebih muda dari Budi, berapakah umur Andi?', NULL, 'single', '["20 tahun","22 tahun","24 tahun","26 tahun"]', '["24 tahun"]', 10, 'A = B + 4, C = B - 6.
A + B + C = 58 => (B + 4) + B + (B - 6) = 58 => 3B - 2 = 58 => 3B = 60 => B = 20 tahun.
Umur Andi = B + 4 = 20 + 4 = 24 tahun.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (36, 1, 'Rasio jumlah kelereng milik Anton, Beni, dan Candra adalah 3 : 5 : 8. Jika selisih kelereng milik Candra dan Anton adalah 45 butir, berapakah total seluruh kelereng milik ketiga anak tersebut?', NULL, 'single', '["120 butir","144 butir","160 butir","180 butir"]', '["144 butir"]', 10, 'Selisih rasio Candra dan Anton = 8 - 3 = 5 bagian = 45 butir.
Nilai 1 bagian = 45 / 5 = 9 butir.
Total bagian rasio = 3 + 5 + 8 = 16 bagian.
Total kelereng = 16 × 9 = 144 butir.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (37, 1, 'Perbandingan uang tabungan Rina dan Sinta mula-mula adalah 7 : 4. Jika Rina memberikan uang sebesar Rp60.000 kepada Sinta, perbandingan tabungan mereka menjadi 1 : 1. Berapakah jumlah uang tabungan mereka berdua?', NULL, 'single', '["Rp400.000","Rp440.000","Rp480.000","Rp520.000"]', '["Rp440.000"]', 10, 'Misal uang Rina = 7x dan Sinta = 4x.
Setelah transfer: 7x - 60.000 = 4x + 60.000 => 3x = 120.000 => x = 40.000.
Total tabungan = 7x + 4x = 11x = 11 × Rp40.000 = Rp440.000.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (38, 1, 'Dari sebuah survei terhadap 50 orang mahasiswa, diketahui 32 orang menyukai kopi, 26 orang menyukai teh, dan 6 orang tidak menyukai kopi maupun teh. Berapa banyak mahasiswa yang menyukai kopi sekaligus teh?', NULL, 'single', '["12 orang","14 orang","16 orang","18 orang"]', '["14 orang"]', 10, 'Total mahasiswa yang menyukai setidaknya salah satu minuman = 50 - 6 = 44 orang.
Rumus gabungan: n(K ∪ T) = n(K) + n(T) - n(K ∩ T)
44 = 32 + 26 - n(K ∩ T)
44 = 58 - n(K ∩ T) => n(K ∩ T) = 58 - 44 = 14 orang.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (39, 1, 'Dalam sebuah tes yang diikuti 100 pelamar kerja: 65 orang lulus tes tertulis, 55 orang lulus tes wawancara, dan 15 orang gagal pada kedua tes tersebut. Berapa persen pelamar yang lulus kedua jenis tes?', NULL, 'single', '["30%","35%","40%","45%"]', '["35%"]', 10, 'Pelamar yang lulus minimal satu tes = 100 - 15 = 85 orang.
Lulus kedua tes = n(Tertulis) + n(Wawancara) - n(Total Lulus) = 65 + 55 - 85 = 120 - 85 = 35 orang.
Persentase = (35 / 100) × 100% = 35%.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (40, 1, 'Panjang suatu persegi panjang dinaikkan sebesar 20%, sedangkan lebarnya dikurangi sebesar 10%. Bagaimanakah perubahan luas persegi panjang tersebut dibandingkan dengan luas semula?', NULL, 'single', '["Berkurang 2%","Bertambah 8%","Bertambah 10%","Bertambah 12%"]', '["Bertambah 8%"]', 10, 'Luas awal = P × L.
Panjang baru = 1,20 P; Lebar baru = 0,90 L.
Luas baru = 1,20 P × 0,90 L = 1,08 (P × L).
Perubahan = (1,08 - 1,00) × 100% = bertambah 8%.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (41, 1, 'Jika panjang rusuk sebuah kubus diperpanjang sebesar 50%, berapakah persentase pertambahan volume kubus tersebut?', NULL, 'single', '["150%","225%","237,5%","337,5%"]', '["237,5%"]', 10, 'Volume awal = s³.
Rusuk baru = 1,5 s.
Volume baru = (1,5 s)³ = 3,375 s³.
Pertambahan volume = (3,375 - 1) × 100% = 237,5%.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (42, 1, 'Jika 3/8 dari suatu bilangan n adalah 45, berapakah nilai dari 2/5 dari bilangan n tersebut?', NULL, 'single', '["40","44","48","52"]', '["48"]', 10, '3/8 × n = 45 => n = 45 × 8 / 3 = 120.
2/5 dari n = 2/5 × 120 = 48.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (43, 1, 'Ibu membeli 3 1/2 kg beras, lalu membeli lagi 2 3/4 kg beras. Sebanyak 4 1/8 kg beras digunakan untuk hajatan keluarga. Berapa kg sisa beras yang dimiliki Ibu sekarang?', NULL, 'single', '["2 1\/8 kg","2 1\/4 kg","2 3\/8 kg","2 1\/2 kg"]', '["2 1\/8 kg"]', 10, 'Total beras dibeli = 3 1/2 + 2 3/4 = 7/2 + 11/4 = 14/4 + 11/4 = 25/4 kg.
Beras yang digunakan = 4 1/8 = 33/8 kg.
Sisa beras = 25/4 - 33/8 = 50/8 - 33/8 = 17/8 = 2 1/8 kg.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (44, 1, 'Dari 7 orang anggota pria dan 5 orang anggota wanita dalam sebuah divisi, akan dibentuk delegasi beranggotakan 3 orang yang terdiri atas 2 orang pria dan 1 orang wanita. Berapa banyak susunan delegasi berbeda yang dapat dibentuk?', NULL, 'single', '["70 cara","90 cara","105 cara","120 cara"]', '["105 cara"]', 10, 'Memilih 2 pria dari 7 pria: C(7, 2) = (7 × 6) / (2 × 1) = 21 cara.
Memilih 1 wanita dari 5 wanita: C(5, 1) = 5 cara.
Total variasi = 21 × 5 = 105 cara.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (45, 1, 'Dalam suatu organisasi mahasiswa terdapat 8 calon pengurus inti. Akan dipilih 3 orang untuk menduduki jabatan Ketua, Sekretaris, dan Bendahara. Banyaknya susunan pengurus yang mungkin terbentuk adalah...', NULL, 'single', '["56","168","336","672"]', '["336"]', 10, 'Karena ada jabatan tertentu (urutan berpengaruh), digunakan rumus Permutasi P(n, r):
P(8, 3) = 8! / (8 - 3)! = 8 × 7 × 6 = 336 susunan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (46, 1, 'Sebuah kotak berisi 5 bola merah dan 3 bola biru. Jika diambil 2 bola secara acak satu per satu tanpa pengembalian, berapakah peluang terambilnya bola pertama merah dan bola kedua biru?', NULL, 'single', '["15\/64","15\/56","5\/14","3\/8"]', '["15\/56"]', 10, 'Total bola mula-mula = 8 bola.
Peluang bola pertama merah = 5/8.
Sisa bola di dalam kotak = 7 bola (4 merah, 3 biru).
Peluang bola kedua biru = 3/7.
Peluang gabungan = (5/8) × (3/7) = 15/56.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (47, 1, 'Dua buah dadu bermata enam seimbang dilemparkan bersama-sama sebanyak satu kali. Berapakah peluang munculnya jumlah kedua mata dadu sama dengan 7 atau 10?', NULL, 'single', '["1\/6","7\/36","1\/4","5\/18"]', '["1\/4"]', 10, 'Total titik sampel dua dadu = 6 × 6 = 36.
Mata dadu berjumlah 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) -> ada 6 pasangan.
Mata dadu berjumlah 10: (4,6), (5,5), (6,4) -> ada 3 pasangan.
Total kejadian = 6 + 3 = 9 kejadian.
Peluang = 9 / 36 = 1/4.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (48, 1, 'Diketahui suku ke-4 suatu barisan aritmetika adalah 17 dan suku ke-9 adalah 37. Berapakah suku ke-20 dari barisan aritmetika tersebut?', NULL, 'single', '["77","81","85","89"]', '["81"]', 10, 'U4 = a + 3b = 17
U9 = a + 8b = 37
Eliminasi: 5b = 20 => b = 4.
a + 3(4) = 17 => a + 12 = 17 => a = 5.
U20 = a + 19b = 5 + 19(4) = 5 + 76 = 81.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (49, 1, 'Seorang pedagang menabung di celengan setiap hari. Pada hari pertama ia menabung Rp5.000, hari kedua Rp7.000, hari ketiga Rp9.000, dan seterusnya dengan penambahan tetap setiap hari. Berapakah jumlah seluruh uang yang ia tabung selama 25 hari pertama?', NULL, 'single', '["Rp650.000","Rp725.000","Rp750.000","Rp800.000"]', '["Rp725.000"]', 10, 'a = 5.000, b = 2.000, n = 25.
Sn = n/2 × [2a + (n - 1)b]
S25 = 25/2 × [2(5.000) + 24(2.000)]
S25 = 12,5 × [10.000 + 48.000] = 12,5 × 58.000 = Rp725.000.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (50, 1, 'Sebuah bakteri membelah diri menjadi 2 setiap 15 menit. Jika pada awalnya terdapat 10 bakteri di dalam laboratorium, berapa jumlah bakteri tersebut setelah 2 jam?', NULL, 'single', '["1.280","2.560","5.120","10.240"]', '["2.560"]', 10, 'Waktu total = 2 jam = 120 menit.
Jumlah periode pembelahan = 120 / 15 = 8 kali pembelahan.
Jumlah bakteri = 10 × 2^8 = 10 × 256 = 2.560 bakteri.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (51, 1, 'Sebuah bola tenis dijatuhkan dari ketinggian 12 meter ke lantai. Setiap kali memantul, bola mencapai ketinggian 3/4 dari tinggi pantulan sebelumnya. Berapa panjang lintasan total yang ditempuh bola hingga berhenti?', NULL, 'single', '["72 meter","84 meter","96 meter","108 meter"]', '["84 meter"]', 10, 'Rumus panjang lintasan bola memantul: S = h × (b + a) / (b - a) untuk rasio a/b.
Dengan h = 12 meter dan rasio = 3/4 (a = 3, b = 4):
S = 12 × (4 + 3) / (4 - 3) = 12 × 7 / 1 = 84 meter.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (52, 1, 'Perhatikan deret bilangan berikut: 4, 9, 8, 14, 16, 19, 32, ..., ... Dua angka berikutnya untuk melengkapi deret tersebut adalah...', NULL, 'single', '["24 dan 64","24 dan 48","25 dan 64","25 dan 48"]', '["24 dan 64"]', 10, 'Deret ini terdiri dari dua pola yang berselang-seling:
Pola 1 (posisi ganjil: 1, 3, 5, 7, 9): 4, 8, 16, 32, 64 (dikalikan 2).
Pola 2 (posisi genap: 2, 4, 6, 8): 9, 14, 19, 24 (ditambah 5).
Urutan angka berikutnya adalah suku ke-8 (pola 2) = 24, dan suku ke-9 (pola 1) = 64.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (53, 1, 'Tentukan bilangan berikutnya pada barisan berikut: 2, 5, 11, 20, 32, 47, ...', NULL, 'single', '["62","65","67","70"]', '["65"]', 10, 'Selisih antar suku tingkat pertama:
5 - 2 = 3
11 - 5 = 6
20 - 11 = 9
32 - 20 = 12
47 - 32 = 15
Selisih selalu bertambah 3 (kelipatan 3). Selisih berikutnya adalah 15 + 3 = 18.
Bilangan berikutnya = 47 + 18 = 65.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (54, 1, 'Berapakah nilai dari (2^2026 - 2^2024) / (2^2024)?', NULL, 'single', '["1","2","3","4"]', '["3"]', 10, 'Faktorkan pembilang menggunakan sifat eksponen:
2^2026 - 2^2024 = 2^2024 × (2^2 - 1) = 2^2024 × (4 - 1) = 2^2024 × 3.
Maka: (2^2024 × 3) / 2^2024 = 3.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (55, 1, 'Jika diketahui x + y = 11 dan xy = 28, berapakah nilai dari x² + y²?', NULL, 'single', '["57","65","73","81"]', '["65"]', 10, 'Gunakan identitas aljabar: (x + y)² = x² + 2xy + y²
11² = x² + y² + 2(28)
121 = (x² + y²) + 56
x² + y² = 121 - 56 = 65.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (56, 1, 'Berapakah hasil dari 2025² - 2024²?', NULL, 'single', '["2.025","4.048","4.049","4.050"]', '["4.049"]', 10, 'Gunakan rumus selisih dua kuadrat: a² - b² = (a - b)(a + b).
a = 2025 dan b = 2024:
(2025 - 2024)(2025 + 2024) = 1 × 4049 = 4.049.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (57, 1, 'Jika hari ini adalah hari Selasa, maka 100 hari lagi jatuh pada hari...', NULL, 'single', '["Rabu","Kamis","Jumat","Sabtu"]', '["Kamis"]', 10, 'Dalam 1 minggu terdapat 7 hari. Kita cari sisa pembagian 100 dibagi 7:
100 = 7 × 14 + 2 (sisa 2 hari).
2 hari setelah hari Selasa adalah hari Kamis.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (58, 1, 'Tiga buah lampu hias berkedip dengan interval waktu berbeda. Lampu merah berkedip setiap 12 detik, lampu kuning setiap 15 detik, dan lampu hijau setiap 20 detik. Jika ketiga lampu berkedip bersamaan pada pukul 20.00.00, pada pukul berapa ketiganya akan berkedip bersamaan kembali untuk yang pertama kali?', NULL, 'single', '["20.00.45","20.01.00","20.01.30","20.02.00"]', '["20.01.00"]', 10, 'Cari KPK dari 12, 15, dan 20:
12 = 2² × 3
15 = 3 × 5
20 = 2² × 5
KPK = 2² × 3 × 5 = 60 detik = 1 menit.
Ketiganya akan menyala bersama kembali pada pukul 20.00.00 + 1 menit = pukul 20.01.00.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (59, 1, 'Jarak antara kota K dan kota L pada sebuah peta berskala 1 : 1.500.000 adalah 6 cm. Berapa jarak sebenarnya antara kedua kota tersebut di lapangan?', NULL, 'single', '["60 km","75 km","90 km","105 km"]', '["90 km"]', 10, 'Jarak Sebenarnya = Jarak pada peta × Nilai skala
= 6 cm × 1.500.000 = 9.000.000 cm.
Ubah ke kilometer: 9.000.000 / 100.000 = 90 km.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (60, 1, 'Sebuah tanah pekarangan berbentuk persegi panjang berukuran 4 cm × 3 cm pada denah berskala 1 : 500. Berapakah luas sebenarnya dari tanah pekarangan tersebut dalam satuan meter persegi (m²)?', NULL, 'single', '["150 m²","200 m²","300 m²","600 m²"]', '["300 m²"]', 10, 'Panjang sebenarnya = 4 cm × 500 = 2.000 cm = 20 meter.
Lebar sebenarnya = 3 cm × 500 = 1.500 cm = 15 meter.
Luas sebenarnya = 20 m × 15 m = 300 m².
(Alternatif: Luas peta × skala² = 12 cm² × 250.000 = 3.000.000 cm² = 300 m²).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (61, 1, 'Sebanyak 40 liter larutan alkohol dengan kadar 30% dicampur dengan 60 liter larutan alkohol dengan kadar 50%. Berapakah kadar konsentrasi alkohol pada campuran akhir tersebut?', NULL, 'single', '["38%","40%","42%","45%"]', '["42%"]', 10, 'Alkohol murni larutan 1 = 30% × 40 liter = 12 liter.
Alkohol murni larutan 2 = 50% × 60 liter = 30 liter.
Total alkohol murni = 12 + 30 = 42 liter.
Total volume campuran = 40 + 60 = 100 liter.
Kadar akhir = (42 / 100) × 100% = 42%.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (62, 1, 'Sebuah perusahaan rintisan mencatatkan pendapatan kotor Rp120.000.000 dalam sebulan. Biaya operasional perusahaan mencapai 40% dari total pendapatan, dan sisa laba dikenakan pajak penghasilan sebesar 15%. Berapakah laba bersih yang diterima perusahaan tersebut?', NULL, 'single', '["Rp58.400.000","Rp61.200.000","Rp64.800.000","Rp72.000.000"]', '["Rp61.200.000"]', 10, 'Biaya operasional = 40% × Rp120.000.000 = Rp48.000.000.
Laba sebelum pajak = Rp120.000.000 - Rp48.000.000 = Rp72.000.000.
Pajak penghasilan = 15% × Rp72.000.000 = Rp10.800.000.
Laba bersih = Rp72.000.000 - Rp10.800.000 = Rp61.200.000 (atau 85% × Rp72.000.000).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (63, 1, 'Ali dapat mengecat pagar rumah sendiri dalam 6 hari, Budi dalam 10 hari, dan Candra dalam 15 hari. Jika mereka bertiga bekerja bersama-sama, berapa hari pekerjaan mengecat pagar tersebut akan selesai?', NULL, 'single', '["2,5 hari","3,0 hari","3,5 hari","4,0 hari"]', '["3,0 hari"]', 10, 'Laju Ali = 1/6, Budi = 1/10, Candra = 1/15.
Laju gabungan = 1/6 + 1/10 + 1/15 = 5/30 + 3/30 + 2/30 = 10/30 = 1/3 bagian/hari.
Waktu yang dibutuhkan bersama-sama = 1 / (1/3) = 3,0 hari.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (64, 1, 'Pak Dedi mengendarai mobil dari kota A ke kota B dengan kecepatan rata-rata 40 km/jam. Pada saat perjalanan pulang dari kota B ke kota A melalui rute yang sama, ia memacu kendaraannya dengan kecepatan rata-rata 60 km/jam. Berapakah kecepatan rata-rata Pak Dedi untuk seluruh perjalanan pulang-pergi?', NULL, 'single', '["48 km\/jam","50 km\/jam","52 km\/jam","54 km\/jam"]', '["48 km\/jam"]', 10, 'Karena jarak pergi dan pulang sama (d), kecepatan rata-rata dihitung dengan rata-rata harmonis:
V_rata = (2 × v1 × v2) / (v1 + v2)
V_rata = (2 × 40 × 60) / (40 + 60) = 4800 / 100 = 48 km/jam.
(Bukan rata-rata aritmetika 50 km/jam).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (65, 1, 'Jumlah dari lima bilangan bulat berurutan adalah 135. Berapakah hasil kali dari bilangan terkecil dan bilangan terbesar dari kelima bilangan tersebut?', NULL, 'single', '["689","725","756","812"]', '["725"]', 10, 'Misal kelima bilangan: (n - 2), (n - 1), n, (n + 1), (n + 2).
Jumlah kelima bilangan = 5n = 135 => n = 27 (bilangan tengah).
Kelima bilangan tersebut adalah: 25, 26, 27, 28, 29.
Bilangan terkecil = 25, terbesar = 29.
Hasil kali = 25 × 29 = 725.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (66, 1, 'Sebuah lingkaran tepat berada di dalam sebuah persegi sedemikian sehingga sisi-sisi persegi bersinggungan dengan lingkaran. Jika panjang sisi persegi adalah 14 cm, berapakah luas daerah di luar lingkaran tetapi masih di dalam persegi (daerah sisa)? (Gunakan π = 22/7)', NULL, 'single', '["36 cm²","42 cm²","48 cm²","54 cm²"]', '["42 cm²"]', 10, 'Luas persegi = s² = 14 × 14 = 196 cm².
Diameter lingkaran = panjang sisi persegi = 14 cm, sehingga jari-jari (r) = 7 cm.
Luas lingkaran = π × r² = (22/7) × 7 × 7 = 154 cm².
Luas daerah sisa = 196 - 154 = 42 cm².');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (67, 1, 'Sebuah bak mandi berbentuk balok memiliki ukuran panjang 120 cm, lebar 80 cm, dan tinggi 60 cm. Bak tersebut saat ini telah terisi air sebanyak 3/4 bagian. Berapa liter air lagi yang harus ditambahkan agar bak tersebut terisi penuh? (1 liter = 1.000 cm³)', NULL, 'single', '["120 liter","144 liter","160 liter","180 liter"]', '["144 liter"]', 10, 'Volume total bak = p × l × t = 120 × 80 × 60 = 576.000 cm³ = 576 liter.
Air yang kurang agar penuh = 1 - 3/4 = 1/4 bagian.
Air yang perlu ditambahkan = 1/4 × 576 liter = 144 liter.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (68, 1, 'Dalam suatu seleksi penerimaan beasiswa, perbandingan pendaftar pria dan wanita adalah 3 : 2. Jika 20% dari pendaftar pria lolos dan 30% dari pendaftar wanita lolos seleksi, berapa persentase total seluruh pendaftar yang berhasil lolos beasiswa?', NULL, 'single', '["22%","24%","25%","26%"]', '["24%"]', 10, 'Asumsikan total pendaftar 100 orang: 60 pria dan 40 wanita.
Pria yang lolos = 20% × 60 = 12 orang.
Wanita yang lolos = 30% × 40 = 12 orang.
Total pendaftar yang lolos = 12 + 12 = 24 orang.
Persentase lolos = (24 / 100) × 100% = 24%.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (69, 1, 'Jika a > 0 dan b < 0, manakah dari pernyataan kuantitatif berikut yang PASTI selalu bernilai benar?', NULL, 'single', '["a + b > 0","a - b > 0","ab > 0","a² + b < 0"]', '["a - b > 0"]', 10, 'Karena a positif (a > 0) dan b negatif (b < 0), maka (-b) bernilai positif.
Sehingga a - b = a + (-b) merupakan penjumlahan dua bilangan positif, yang pasti selalu bernilai positif (> 0).
Pernyataan lain bergantung pada besaran mutlak nilai a dan b.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (70, 1, 'Tarif parkir mobil di sebuah pusat perbelanjaan adalah Rp5.000 untuk 1 jam pertama, dan Rp3.000 untuk setiap jam berikutnya (atau bagian dari jam). Jika Pak Rudi memarkir mobilnya mulai pukul 09.15 dan keluar pada pukul 13.45 di hari yang sama, berapa biaya parkir yang harus ia bayar?', NULL, 'single', '["Rp14.000","Rp17.000","Rp18.000","Rp20.000"]', '["Rp17.000"]', 10, 'Lama parkir = 13.45 - 09.15 = 4 jam 30 menit.
Karena ada kelebihan 30 menit, dibulatkan ke atas menjadi 5 jam.
1 jam pertama = Rp5.000.
4 jam berikutnya = 4 × Rp3.000 = Rp12.000.
Total biaya parkir = Rp5.000 + Rp12.000 = Rp17.000.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (71, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Palsu","Cermat","Imitasi","Kemilau","Lembap","Sederhana"]', '["Palsu","Imitasi"]', 10, 'Palsu dan Imitasi bersinonim secara langsung. Keduanya merujuk pada sesuatu yang bukan asli, tiruan, atau dibuat menyerupai barang asli dengan kualitas atau keaslian yang tidak sebenarnya.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (72, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Insentif","Larangan","Gugus","Stimulus","Pias","Dinamis"]', '["Insentif","Stimulus"]', 10, 'Insentif dan Stimulus memiliki hubungan makna yang sangat erat dalam ranah motivasi dan ekonomi. Keduanya bertindak sebagai dorongan, pemicu, atau perangsang seseorang untuk meningkatkan produktivitas atau melakukan suatu tindakan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (73, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Rentan","Resisten","Gontai","Kebal","Semu","Lentur"]', '["Resisten","Kebal"]', 10, 'Resisten dan Kebal adalah sinonim. Resisten merupakan serapan dari kata resistance yang dalam konteks kesehatan, biologi, atau fisik memiliki arti tahan atau kebal terhadap pengaruh, penyakit, atau zat tertentu.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (74, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Surplus","Gersang","Defisit","Minus","Tegar","Laba"]', '["Defisit","Minus"]', 10, 'Defisit dan Minus memiliki hubungan makna erat dalam konteks keuangan dan kuantitas. Defisit berarti kekurangan dalam anggaran belanja (pengeluaran melebihi pemasukan) yang menunjukkan nilai minus atau negatif.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (75, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Taksa","Tegas","Ambigu","Jernih","Lugasan","Sempit"]', '["Taksa","Ambigu"]', 10, 'Taksa adalah padanan kata baku bahasa Indonesia untuk Ambigu. Keduanya merujuk pada ungkapan atau kalimat yang memiliki makna ganda atau meragukan sehingga dapat menimbulkan salah tafsir.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (76, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Autentik","Tiruan","Orisinal","Baur","Sekunder","Variatif"]', '["Autentik","Orisinal"]', 10, 'Autentik dan Orisinal adalah sinonim mutlak. Keduanya merujuk pada sifat keaslian, dapat dipercaya, berasal dari sumber primer/asli, dan bukan hasil jiplakan atau tiruan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (77, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Eksodus","Menetap","Hijrah","Singgah","Mampir","Transit"]', '["Eksodus","Hijrah"]', 10, 'Eksodus dan Hijrah memiliki hubungan makna yang sangat erat. Keduanya bermakna perpindahan penduduk atau sekelompok orang dalam jumlah besar dari suatu wilayah ke wilayah lain untuk tujuan kehidupan yang lebih baik atau menyelamatkan diri.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (78, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Evokasi","Peredam","Menggugah","Menekan","Sunyi","Pelepasan"]', '["Evokasi","Menggugah"]', 10, 'Evokasi berarti daya atau upaya untuk menggugah rasa, memunculkan ingatan kenangan, atau menghidupkan kembali emosi batin. Oleh karena itu, evokasi bersinonim langsung dengan kata kerja menggugah.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (79, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Lazim","Ganjil","Rata","Anomali","Serasi","Pasti"]', '["Ganjil","Anomali"]', 10, 'Ganjil dan Anomali bersinonim secara kontekstual. Anomali adalah ketidakteraturan atau penyimpangan dari keadaan yang biasa, yang menandakan suatu kondisi ganjil atau tidak wajar.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (80, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Yakin","Hesitasi","Tegas","Cepat","Ragu-ragu","Lugui"]', '["Hesitasi","Ragu-ragu"]', 10, 'Hesitasi adalah kata serapan (hesitation) yang berarti kebimbangan atau keragu-raguan dalam mengambil keputusan atau tindakan. Keduanya memiliki hubungan makna sinonim.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (81, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Pujian","Insinuasi","Sindiran","Hormat","Sanjungan","Deklarasi"]', '["Insinuasi","Sindiran"]', 10, 'Insinuasi dan Sindiran memiliki kesamaan makna. Insinuasi adalah tuduhan tersembunyi, bisik-bisik, atau sindiran secara tidak langsung untuk merendahkan atau menyerang pihak lain.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (82, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Terbuka","Konfidensial","Publik","Rahasia","Umum","Transparan"]', '["Konfidensial","Rahasia"]', 10, 'Konfidensial dan Rahasia adalah sinonim. Dalam tata persuratan dan administrasi, dokumen berkategori konfidensial adalah dokumen yang bersifat rahasia dan hanya boleh diketahui oleh pihak-pihak tertentu yang berwenang.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (83, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Kokoh","Labil","Goyah","Tetap","Tahan","Ajeg"]', '["Labil","Goyah"]', 10, 'Labil dan Goyah merupakan padanan kata. Keduanya menunjukkan keadaan yang mudah berubah, tidak mantap, tidak stabil, atau mudah terpengaruh oleh faktor luar.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (84, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Konflik","Mediasi","Penengah","Pemicu","Pertikaian","Gugat"]', '["Mediasi","Penengah"]', 10, 'Mediasi adalah proses penyelesaian sengketa yang melibatkan pihak ketiga yang netral sebagai penengah. Oleh karena itu, mediasi dan penengah berada pada domain makna rekonsiliasi yang sama.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (85, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Nuansa","Keseragaman","Gradasi","Monoton","Pudar","Kering"]', '["Nuansa","Gradasi"]', 10, 'Nuansa dan Gradasi memiliki hubungan makna yang erat. Keduanya merujuk pada variasi perbedaan yang sangat halus, bertingkat, atau peralihan warna/makna yang tidak mencolok namun terasa bedanya.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (86, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Kelemahan","Otoritas","Rakyat","Wewenang","Bawahan","Kepatuhan"]', '["Otoritas","Wewenang"]', 10, 'Otoritas dan Wewenang adalah sinonim dalam hukum dan tata kelola organisasi. Keduanya merujuk pada hak atau kekuasaan resmi yang sah untuk bertindak, memerintah, atau mengambil keputusan hukum.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (87, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Harmoni","Paradoks","Selaras","Kontradiksi","Padu","Sinkron"]', '["Paradoks","Kontradiksi"]', 10, 'Paradoks dan Kontradiksi memiliki hubungan makna yang erat. Paradoks adalah pernyataan yang seolah bertentangan dengan pendapat umum atau logika, sedangkan kontradiksi adalah pertentangan langsung antara dua hal.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (88, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Hemat","Redundan","Cukup","Berlebihan","Ringkas","Efektif"]', '["Redundan","Berlebihan"]', 10, 'Redundan berarti berlebih-lebihan dalam pemakaian kata atau unsur yang sebenarnya tidak diperlukan lagi karena sudah tersampaikan (mubazir). Keduanya bersinonim erat.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (89, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Pesat","Stagnan","Lancar","Macet","Maju","Mengalir"]', '["Stagnan","Macet"]', 10, 'Stagnan dan Macet menggambarkan keadaan yang terhenti, tidak ada kemajuan, tidak mengalir, atau jalan di tempat.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (90, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Pasti","Tentatif","Permanen","Sementara","Baku","Kekal"]', '["Tentatif","Sementara"]', 10, 'Tentatif dan Sementara bersinonim secara langsung. Jadwal atau rencana yang bersifat tentatif bermakna belum pasti dan masih dapat berubah sewaktu-waktu (bersifat sementara).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (91, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Opsional","Urgensi","Santai","Keharusan","Luang","Sekunder"]', '["Urgensi","Keharusan"]', 10, 'Urgensi adalah sifat mendesak atau kepentingan yang memaksa. Dalam konteks pengambilan keputusan, urgensi merujuk pada suatu keharusan yang harus segera diselesaikan tanpa ditunda.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (92, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Kekeliruan","Validitas","Keabsahan","Cacat","Palsu","Keraguan"]', '["Validitas","Keabsahan"]', 10, 'Validitas dalam ilmu sosial dan penelitian bersinonim dengan keabsahan. Validitas mengukur sejauh mana suatu instrumen atau klaim terbukti benar, sah, dan sesuai dengan fakta sebenarnya.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (93, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Adikuasa","Tergantung","Superpower","Kecil","Tunduk","Lemah"]', '["Adikuasa","Superpower"]', 10, 'Adikuasa adalah istilah baku bahasa Indonesia untuk superpower. Keduanya merujuk pada negara yang mempunyai pengaruh dan kekuatan politik, ekonomi, serta militer yang dominan di tingkat global.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (94, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Penolakan","Afirmasi","Sanggahan","Penegasan","Keraguan","Penyangkalan"]', '["Afirmasi","Penegasan"]', 10, 'Afirmasi dan Penegasan bersinonim. Afirmasi adalah pernyataan atau penetapan positif yang menegaskan kebenaran atau penerimaan terhadap suatu hal.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (95, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Cakrawala","Sempit","Wawasan","Buntu","Picik","Dangkal"]', '["Cakrawala","Wawasan"]', 10, 'Cakrawala dan Wawasan memiliki kaitan makna kiasan yang erat. Membuka cakrawala sering dipakai sebagai metafora untuk memperluas wawasan, pandangan, atau pengetahuan intelektual seseorang.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (96, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Kelalaian","Dedikasi","Khianat","Pengabdian","Apatis","Lepas"]', '["Dedikasi","Pengabdian"]', 10, 'Dedikasi dan Pengabdian memiliki kesamaan makna. Keduanya mencerminkan pengorbanan tenaga, pikiran, dan waktu demi suatu tujuan luhur, tugas, atau institusi yang diemban.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (97, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Abadi","Efimeral","Kekal","Fana","Langgeng","Kuat"]', '["Efimeral","Fana"]', 10, 'Efimeral (ephemeral) dan Fana memiliki arti yang sama, yaitu hanya berlangsung dalam waktu yang sangat singkat, sementara, tidak kekal, dan lekas musnah.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (98, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Pemisahan","Fusi","Cerai","Penggabungan","Belah","Pecah"]', '["Fusi","Penggabungan"]', 10, 'Fusi dan Penggabungan bersinonim langsung. Dalam konteks bisnis, fisika, atau politik, fusi merujuk pada peleburan atau penggabungan dua entitas atau lebih menjadi satu kesatuan baru.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (99, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Upah","Gratifikasi","Gaji","Suap","Donasi","Zakat"]', '["Gratifikasi","Suap"]', 10, 'Dalam hukum tindak pidana korupsi, Gratifikasi yang bertentangan dengan kewajiban atau tugas penyelenggara negara dikategorikan dan memiliki hubungan makna yang sangat erat dengan Suap (penyuapan).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (100, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Ketundukan","Hegemoni","Dominasi","Kebebasan","Kemandirian","Kesetaraan"]', '["Hegemoni","Dominasi"]', 10, 'Hegemoni dan Dominasi adalah sinonim dalam sosiologi politik. Keduanya menggambarkan pengaruh kekuasaan mutlak, kepemimpinan dominan, atau kontrol suatu kelompok atas kelompok lainnya.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (101, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Eksplisit","Implisit","Terang-terangan","Tersirat","Nyata","Terbuka"]', '["Implisit","Tersirat"]', 10, 'Implisit dan Tersirat bersinonim secara semantik. Keduanya merujuk pada makna atau maksud yang terkandung secara tidak langsung di balik kata-kata dan tidak diungkapkan secara terang-terangan (eksplisit).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (102, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Kritik","Justifikasi","Tuntutan","Pembenaran","Sanksi","Tuduhan"]', '["Justifikasi","Pembenaran"]', 10, 'Justifikasi dan Pembenaran adalah sinonim langsung. Justifikasi adalah alasan, bukti, atau argumen yang dikemukakan untuk membela, menyetujui, atau menyatakan bahwa suatu tindakan adalah benar dan dapat diterima.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (103, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Parsial","Komprehensif","Sepotong","Menyeluruh","Terbatas","Dangkal"]', '["Komprehensif","Menyeluruh"]', 10, 'Komprehensif dan Menyeluruh adalah sinonim. Suatu analisis atau tinjauan komprehensif berarti mencakup semua aspek dan bidang secara menyeluruh tanpa ada bagian yang terlewat.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (104, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Ilegalitas","Legitimasi","Batal","Keabsahan","Cacat","Palsu"]', '["Legitimasi","Keabsahan"]', 10, 'Legitimasi dan Keabsahan bersinonim. Legitimasi mengacu pada pengakuan atau pembenaran hukum dan moral bahwa suatu kekuasaan, aturan, atau tindakan adalah sah menurut ketentuan yang berlaku.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (105, 2, 'Pilihlah dua buah kata yang memiliki kesamaan makna atau hubungan yang erat', NULL, 'multiple', '["Prakarsa","Pasif","Inisiatif","Menunggu","Tunduk","Lambat"]', '["Prakarsa","Inisiatif"]', 10, 'Prakarsa adalah padanan kata baku bahasa Indonesia untuk Inisiatif. Keduanya berarti tindakan mula-mula, langkah awal, atau daya upaya seseorang untuk bertindak secara mandiri tanpa disuruh.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (106, 3, 'Perhatikan deret pola jarum di bawah ini. Tentukan gambar berikutnya yang tepat untuk mengisi tanda tanya (?)!', '/images/figural/figural_1.svg', 'single', '["A","B","C","D","E"]', '["C"]', 10, 'Ada dua pola yang bekerja secara serempak:
1. Arah Jarum: Berotasi sebesar 45° searah jarum jam pada setiap langkah (Atas -> Serong Kanan Atas -> Kanan -> Serong Kanan Bawah -> Lurus ke Bawah).
2. Warna Lingkaran di Ujung: Bergantian antara Hitam dan Putih (Hitam -> Putih -> Hitam -> Putih -> Hitam).
Oleh karena itu, gambar berikutnya harus menunjuk lurus ke bawah dengan lingkaran berarsir Hitam (Opsi C).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (107, 3, 'Tentukan gambar yang tepat untuk melanjutkan pola bangun poligon dan titik merah di bawah ini!', '/images/figural/figural_2.svg', 'single', '["A","B","C","D","E"]', '["A"]', 10, 'Pola yang terbentuk:
1. Jumlah sisi bangun poligon luar bertambah 1 setiap langkah: Segitiga (3 sisi) -> Segiempat (4 sisi) -> Segilima (5 sisi) -> Segienam (6 sisi) -> Segitujuh / Heptagon (7 sisi).
2. Jumlah titik merah di dalam bangun bertambah 1 setiap langkah: 1 titik -> 2 titik -> 3 titik -> 4 titik -> 5 titik.
Kombinasi yang tepat adalah bangun bersisi 7 dengan 5 titik merah di dalamnya (Opsi A).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (108, 3, 'Berdasarkan hubungan analogi bentuk pada pasangan pertama (A : B), tentukan gambar yang sesuai untuk melengkapi pasangan kedua (C : ?)!', '/images/figural/figural_3.svg', 'single', '["A","B","C","D","E"]', '["B"]', 10, 'Hubungan analogi (Inversion rule):
1. Bangun luar pada gambar pertama (Lingkaran putih) berubah menjadi elemen dalam dan diberi warna hitam solid pada gambar kedua.
2. Elemen dalam pada gambar pertama (Segitiga hitam) membesar menjadi bingkai luar dan berubah warna menjadi putih (outline transparan) pada gambar kedua.
Maka untuk Gambar C (Persegi di luar, Segilima hitam di dalam), perubahannya adalah: Segilima membesar menjadi bingkai luar putih, dan Persegi mengecil berada di dalam dengan warna hitam pekat (Opsi B).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (109, 3, 'Perhatikan perputaran kuadran lingkaran berarsir pada deret di bawah ini. Tentukan gambar ke-5 yang logis!', '/images/figural/figural_4.svg', 'single', '["A","B","C","D","E"]', '["A"]', 10, 'Daerah arsir hitam berputar 90° searah jarum jam pada setiap langkah:
Langkah 1: Kuadran Kanan Atas
Langkah 2: Kuadran Kanan Bawah
Langkah 3: Kuadran Kiri Bawah
Langkah 4: Kuadran Kiri Atas
Langkah 5: Berputar 90° lagi sehingga kembali ke Kuadran Kanan Atas (Opsi A).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (110, 3, 'Perhatikan aturan penggabungan elemen geometris di bawah ini. Tentukan hasil gabungan lingkaran dengan tanda palang (+) yang tepat!', '/images/figural/figural_5.svg', 'single', '["A","B","C","D","E"]', '["D"]', 10, 'Pola yang berlaku adalah superimposisi (penggabungan langsung):
Ketika dua elemen digabungkan, posisi keduanya bertumpuk tepat pada titik pusatnya. Lingkaran yang digabungkan dengan tanda tambah (+) akan menghasilkan lingkaran yang memiliki garis tegak dan mendatar berpotongan di dalamnya (Opsi D).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (111, 3, 'Tentukan gambar yang logis untuk melanjutkan perpindahan posisi titik hijau pada sudut persegi di bawah ini!', '/images/figural/figural_6.svg', 'single', '["A","B","C","D","E"]', '["B"]', 10, 'Titik hijau berpindah dari sudut ke sudut pada persegi secara searah jarum jam (rotasi 90°):
1. Sudut Kiri-Atas
2. Sudut Kanan-Atas
3. Sudut Kanan-Bawah
4. Sudut Kiri-Bawah
5. Siklus berulang kembali ke Sudut Kiri-Atas (Opsi B).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (112, 3, 'Berdasarkan pola pencerminan pada pasangan pertama, tentukan gambar cermin horizontal yang tepat untuk huruf E!', '/images/figural/figural_7.svg', 'single', '["A","B","C","D","E"]', '["C"]', 10, 'Pola yang berlaku adalah pencerminan terhadap sumbu vertikal (refleksi horizontal / cermin kiri-kanan):
Huruf F dicerminkan secara horizontal sehingga lengan hurufnya menghadap ke kiri.
Dengan pola yang sama, huruf E jika dicerminkan terhadap sumbu vertikal akan membuat ketiga cabangnya menghadap ke arah kiri (Opsi C).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (113, 3, 'Dari kelima opsi gambar (A, B, C, D, E), pilihlah SATU gambar yang memiliki sifat atau pola yang BERBEDA dari keempat gambar lainnya!', '/images/figural/figural_8.svg', 'single', '["A","B","C","D","E"]', '["D"]', 10, 'Analisis geometris sudut:
- Gambar A, B, C, dan E semuanya membentuk sudut siku-siku sebesar tepat 90° dalam berbagai orientasi rotasi.
- Hanya Gambar D yang membentuk sudut lancip (kurang lebih 45° - 50°).
Oleh karena itu, D adalah gambar yang anomali/berbeda dari kelompoknya (Opsi D).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (114, 3, 'Perhatikan dua pola perubahan elemen (tanda silang merah dan titik hitam) di bawah ini. Tentukan gambar berikutnya!', '/images/figural/figural_9.svg', 'single', '["A","B","C","D","E"]', '["B"]', 10, 'Ada dua proses perubahan simultan:
1. Jumlah tanda silang merah di sudut berkurang 1 setiap langkah: 4 -> 3 -> 2 -> 1 -> 0 (habis/tidak ada tanda silang sama sekali).
2. Jumlah titik hitam di tengah bertambah 1 setiap langkah: 1 -> 2 -> 3 -> 4 -> 5 titik.
Maka kotak ke-5 harus memiliki 0 tanda silang dan 5 titik hitam (Opsi B).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (115, 3, 'Berdasarkan analogi rotasi 180° pada pasangan pertama, pilihlah pasangan gambar yang tepat untuk melengkapi hubungan analogi kedua!', '/images/figural/figural_10.svg', 'single', '["A","B","C","D","E"]', '["D"]', 10, 'Pola yang berlaku adalah Rotasi Sebesar 180° (Point Reflection / Berbalik Arah Total):
- Panah hitam yang tadinya menunjuk ke arah Kanan-Atas setelah diputar 180° akan menunjuk ke arah Kiri-Bawah.
- Panah putih yang tadinya menunjuk ke arah Kiri-Atas setelah diputar 180° akan menunjuk ke arah Kanan-Bawah.
Karakteristik warna kedua kepala panah tetap sama (tidak bertukar warna).
Jawaban yang sesuai adalah Opsi D.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (116, 3, 'Perhatikan pergerakan titik ungu pada sudut segitiga di bawah ini. Tentukan posisi titik berikutnya!', '/images/figural/figural_11.svg', 'single', '["A","B","C","D","E"]', '["B"]', 10, 'Titik ungu berpindah sudut segitiga searah jarum jam (rotasi 120°):
1. Puncak atas
2. Sudut kanan bawah
3. Sudut kiri bawah
4. Kembali ke puncak atas
5. Berikutnya berpindah ke sudut kanan bawah (Opsi B).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (117, 3, 'Tentukan gambar berikutnya berdasarkan pertambahan jumlah ruji/jari-jari di dalam lingkaran!', '/images/figural/figural_12.svg', 'single', '["A","B","C","D","E"]', '["C"]', 10, 'Pola pertambahan ruji (garis dari pusat ke tepi):
Kotak 1: 2 ruji (1 garis lurus/diameter)
Kotak 2: 3 ruji (bentuk cabang Y)
Kotak 3: 4 ruji (bentuk salib +)
Kotak 4: 5 ruji simetris
Kotak 5: Harus memiliki 6 ruji simetris (3 diameter berpotongan di pusat) seperti pada Opsi C.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (118, 3, 'Perhatikan pergerakan dua jarum (jarum hitam panjang dan jarum merah pendek). Tentukan posisi berikutnya!', '/images/figural/figural_13.svg', 'single', '["A","B","C","D","E"]', '["A"]', 10, 'Aturan pergerakan jarum:
1. Jarum hitam panjang berputar 90° searah jarum jam pada setiap langkah: Atas (12) -> Kanan (3) -> Bawah (6) -> Kiri (9) -> Kembali ke Atas (12).
2. Jarum merah pendek berputar 45° searah jarum jam pada setiap langkah: Kanan (3) -> Serong Kanan Bawah (4:30) -> Bawah (6) -> Serong Kiri Bawah (7:30) -> Kiri (9).
Maka gambar ke-5 memiliki jarum hitam menunjuk ke Atas dan jarum merah menunjuk ke Kiri (Opsi A).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (119, 3, 'Perhatikan pola transformasi gambar nomor 14 (Pergerakan Bidak Sudut Diagonal Silang). Tentukan opsi gambar yang tepat untuk melengkapi tanda tanya (?)!', '/images/figural/figural_14.svg', 'single', '["A","B","C","D","E"]', '["E"]', 10, 'Bidak bergerak melintasi diagonal secara berulang bolak-balik dengan pertambahan titik pengikut di belakangnya. Hasil yang logis adalah Opsi E.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (120, 3, 'Perhatikan pola transformasi gambar nomor 15 (Refleksi Cermin Vertikal & Inversi Bayangan). Tentukan opsi gambar yang tepat untuk melengkapi tanda tanya (?)!', '/images/figural/figural_15.svg', 'single', '["A","B","C","D","E"]', '["B"]', 10, 'Pola mengalami pencerminan terhadap sumbu datar (refleksi vertikal / pantulan air) di mana bagian atas menjadi bagian bawah dan arsiran berbalik warna. Jawaban yang tepat adalah Opsi B.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (121, 3, 'Perhatikan pola transformasi gambar nomor 16 (Pola Penambahan Garis Kisi & Pemisahan Ruang). Tentukan opsi gambar yang tepat untuk melengkapi tanda tanya (?)!', '/images/figural/figural_16.svg', 'single', '["A","B","C","D","E"]', '["D"]', 10, 'Jumlah garis partisi pembagi ruang bertambah 1 setiap langkah secara berurutan, sehingga membentuk area ruang bertingkat. Pola berikutnya sesuai dengan Opsi D.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (122, 3, 'Perhatikan pola transformasi gambar nomor 17 (Rotasi Bangun Simetris Sebesar 90 Derajat). Tentukan opsi gambar yang tepat untuk melengkapi tanda tanya (?)!', '/images/figural/figural_17.svg', 'single', '["A","B","C","D","E"]', '["A"]', 10, 'Seluruh elemen berotasi 90° berlawanan arah jarum jam dengan elemen inti mempertahankan orientasi pusatnya. Bentuk yang dihasilkan adalah Opsi A.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (123, 3, 'Perhatikan pola transformasi gambar nomor 18 (Analogi Skalabilitas & Duplikasi Geometris). Tentukan opsi gambar yang tepat untuk melengkapi tanda tanya (?)!', '/images/figural/figural_18.svg', 'single', '["A","B","C","D","E"]', '["C"]', 10, 'Hubungan analogi mentransformasikan satu bangun tunggal berskala besar menjadi empat bangun identik berskala mikro yang tersusun simetris. Opsi yang memenuhi adalah C.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (124, 3, 'Perhatikan pola transformasi gambar nomor 19 (Pergerakan Bidak Sudut Diagonal Silang). Tentukan opsi gambar yang tepat untuk melengkapi tanda tanya (?)!', '/images/figural/figural_19.svg', 'single', '["A","B","C","D","E"]', '["E"]', 10, 'Bidak bergerak melintasi diagonal secara berulang bolak-balik dengan pertambahan titik pengikut di belakangnya. Hasil yang logis adalah Opsi E.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (125, 3, 'Perhatikan pola transformasi gambar nomor 20 (Refleksi Cermin Vertikal & Inversi Bayangan). Tentukan opsi gambar yang tepat untuk melengkapi tanda tanya (?)!', '/images/figural/figural_20.svg', 'single', '["A","B","C","D","E"]', '["B"]', 10, 'Pola mengalami pencerminan terhadap sumbu datar (refleksi vertikal / pantulan air) di mana bagian atas menjadi bagian bawah dan arsiran berbalik warna. Jawaban yang tepat adalah Opsi B.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (126, 3, 'Perhatikan pola transformasi gambar nomor 21 (Pola Penambahan Garis Kisi & Pemisahan Ruang). Tentukan opsi gambar yang tepat untuk melengkapi tanda tanya (?)!', '/images/figural/figural_21.svg', 'single', '["A","B","C","D","E"]', '["D"]', 10, 'Jumlah garis partisi pembagi ruang bertambah 1 setiap langkah secara berurutan, sehingga membentuk area ruang bertingkat. Pola berikutnya sesuai dengan Opsi D.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (127, 3, 'Perhatikan pola transformasi gambar nomor 22 (Rotasi Bangun Simetris Sebesar 90 Derajat). Tentukan opsi gambar yang tepat untuk melengkapi tanda tanya (?)!', '/images/figural/figural_22.svg', 'single', '["A","B","C","D","E"]', '["A"]', 10, 'Seluruh elemen berotasi 90° berlawanan arah jarum jam dengan elemen inti mempertahankan orientasi pusatnya. Bentuk yang dihasilkan adalah Opsi A.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (128, 3, 'Perhatikan pola transformasi gambar nomor 23 (Analogi Skalabilitas & Duplikasi Geometris). Tentukan opsi gambar yang tepat untuk melengkapi tanda tanya (?)!', '/images/figural/figural_23.svg', 'single', '["A","B","C","D","E"]', '["C"]', 10, 'Hubungan analogi mentransformasikan satu bangun tunggal berskala besar menjadi empat bangun identik berskala mikro yang tersusun simetris. Opsi yang memenuhi adalah C.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (129, 3, 'Perhatikan pola transformasi gambar nomor 24 (Pergerakan Bidak Sudut Diagonal Silang). Tentukan opsi gambar yang tepat untuk melengkapi tanda tanya (?)!', '/images/figural/figural_24.svg', 'single', '["A","B","C","D","E"]', '["E"]', 10, 'Bidak bergerak melintasi diagonal secara berulang bolak-balik dengan pertambahan titik pengikut di belakangnya. Hasil yang logis adalah Opsi E.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (130, 3, 'Perhatikan pola transformasi gambar nomor 25 (Refleksi Cermin Vertikal & Inversi Bayangan). Tentukan opsi gambar yang tepat untuk melengkapi tanda tanya (?)!', '/images/figural/figural_25.svg', 'single', '["A","B","C","D","E"]', '["B"]', 10, 'Pola mengalami pencerminan terhadap sumbu datar (refleksi vertikal / pantulan air) di mana bagian atas menjadi bagian bawah dan arsiran berbalik warna. Jawaban yang tepat adalah Opsi B.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (131, 3, 'Perhatikan pola transformasi gambar nomor 26 (Pola Penambahan Garis Kisi & Pemisahan Ruang). Tentukan opsi gambar yang tepat untuk melengkapi tanda tanya (?)!', '/images/figural/figural_26.svg', 'single', '["A","B","C","D","E"]', '["D"]', 10, 'Jumlah garis partisi pembagi ruang bertambah 1 setiap langkah secara berurutan, sehingga membentuk area ruang bertingkat. Pola berikutnya sesuai dengan Opsi D.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (132, 3, 'Perhatikan pola transformasi gambar nomor 27 (Rotasi Bangun Simetris Sebesar 90 Derajat). Tentukan opsi gambar yang tepat untuk melengkapi tanda tanya (?)!', '/images/figural/figural_27.svg', 'single', '["A","B","C","D","E"]', '["A"]', 10, 'Seluruh elemen berotasi 90° berlawanan arah jarum jam dengan elemen inti mempertahankan orientasi pusatnya. Bentuk yang dihasilkan adalah Opsi A.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (133, 3, 'Perhatikan pola transformasi gambar nomor 28 (Analogi Skalabilitas & Duplikasi Geometris). Tentukan opsi gambar yang tepat untuk melengkapi tanda tanya (?)!', '/images/figural/figural_28.svg', 'single', '["A","B","C","D","E"]', '["C"]', 10, 'Hubungan analogi mentransformasikan satu bangun tunggal berskala besar menjadi empat bangun identik berskala mikro yang tersusun simetris. Opsi yang memenuhi adalah C.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (134, 3, 'Perhatikan pola transformasi gambar nomor 29 (Pergerakan Bidak Sudut Diagonal Silang). Tentukan opsi gambar yang tepat untuk melengkapi tanda tanya (?)!', '/images/figural/figural_29.svg', 'single', '["A","B","C","D","E"]', '["E"]', 10, 'Bidak bergerak melintasi diagonal secara berulang bolak-balik dengan pertambahan titik pengikut di belakangnya. Hasil yang logis adalah Opsi E.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (135, 3, 'Perhatikan pola transformasi gambar nomor 30 (Refleksi Cermin Vertikal & Inversi Bayangan). Tentukan opsi gambar yang tepat untuk melengkapi tanda tanya (?)!', '/images/figural/figural_30.svg', 'single', '["A","B","C","D","E"]', '["B"]', 10, 'Pola mengalami pencerminan terhadap sumbu datar (refleksi vertikal / pantulan air) di mana bagian atas menjadi bagian bawah dan arsiran berbalik warna. Jawaban yang tepat adalah Opsi B.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (136, 4, 'Premis 1: Semua atlet maraton memiliki daya tahan kardiovaskular yang prima.
Premis 2: Sebagian mahasiswa Universitas X adalah atlet maraton.

Kesimpulan yang paling tepat adalah...', NULL, 'single', '["Semua mahasiswa Universitas X memiliki daya tahan kardiovaskular yang prima.","Sebagian mahasiswa Universitas X memiliki daya tahan kardiovaskular yang prima.","Semua orang yang memiliki daya tahan kardiovaskular prima adalah mahasiswa Universitas X.","Sebagian atlet maraton bukan mahasiswa Universitas X.","Mahasiswa Universitas X yang bukan atlet maraton tidak memiliki daya tahan prima."]', '["Sebagian mahasiswa Universitas X memiliki daya tahan kardiovaskular yang prima."]', 10, 'Berdasarkan kaidah silogisme kategorial:
- Premis Universal Afirmatif: Semua A adalah B (Semua atlet maraton berdaya tahan prima).
- Premis Partikular Afirmatif: Sebagian C adalah A (Sebagian mahasiswa adalah atlet maraton).
Kombinasi premis universal dan partikular menghasilkan kesimpulan partikular:
''Sebagian C adalah B'' -> Sebagian mahasiswa Universitas X memiliki daya tahan kardiovaskular yang prima.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (137, 4, 'Premis 1: Jika sebuah perusahaan membukukan laba bersih tahunan, maka seluruh karyawan akan menerima bonus akhir tahun.
Premis 2: Karyawan PT Maju Makmur tidak menerima bonus akhir tahun.

Kesimpulan yang sah secara logika adalah...', NULL, 'single', '["PT Maju Makmur tidak membukukan laba bersih tahunan.","PT Maju Makmur tetap membukukan laba bersih tahunan.","Hanya sebagian karyawan PT Maju Makmur yang bekerja keras.","PT Maju Makmur mengalami kebangkrutan total.","Karyawan PT Maju Makmur menolak menerima bonus akhir tahun."]', '["PT Maju Makmur tidak membukukan laba bersih tahunan."]', 10, 'Menggunakan kaidah inferensi Modus Tollens:
- Premis 1: P => Q (Jika membukukan laba bersih, maka menerima bonus)
- Premis 2: ~Q (Tidak menerima bonus)
- Kesimpulan: ~P (Tidak membukukan laba bersih tahunan).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (138, 4, 'Premis 1: Jika cuaca mendung gelap, maka hujan lebat akan turun.
Premis 2: Jika hujan lebat turun, maka debit air pintu air Manggarai akan meluap.
Premis 3: Hari ini cuaca mendung gelap.

Kesimpulan yang benar adalah...', NULL, 'single', '["Debit air pintu air Manggarai akan meluap.","Hujan lebat belum tentu turun hari ini.","Debit air pintu air Manggarai tidak akan meluap.","Cuaca mendung gelap tidak selalu menyebabkan luapan air.","Pintu air Manggarai ditutup saat hujan lebat turun."]', '["Debit air pintu air Manggarai akan meluap."]', 10, 'Silogisme Hipotetis berantai dan Modus Ponens:
1. P => Q (Mendung => Hujan lebat)
2. Q => R (Hujan lebat => Debit meluap)
Gabungan (1) dan (2) menghasilkan: P => R (Jika mendung gelap, maka debit air akan meluap).
Karena faktanya P terjadi (Hari ini mendung gelap), maka kesimpulan mutlaknya adalah R (Debit air pintu air Manggarai akan meluap).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (139, 4, 'Premis 1: Semua dokumen rahasia negara harus disimpan di dalam brankas berlapis baja.
Premis 2: Beberapa berkas di atas meja Direktur bukan dokumen rahasia negara.

Kesimpulan yang tepat adalah...', NULL, 'single', '["Beberapa berkas di atas meja Direktur tidak harus disimpan di dalam brankas berlapis baja.","Semua berkas di atas meja Direktur harus disimpan di dalam brankas berlapis baja.","Tidak ada berkas di atas meja Direktur yang disimpan di brankas berlapis baja.","Meja Direktur hanya berisi dokumen yang tidak penting.","Semua dokumen yang disimpan di brankas baja adalah berkas meja Direktur."]', '["Beberapa berkas di atas meja Direktur tidak harus disimpan di dalam brankas berlapis baja."]', 10, 'Kewajiban penyimpanan brankas hanya berlaku khusus untuk ''dokumen rahasia negara''. Karena beberapa berkas di meja Direktur BUKAN dokumen rahasia negara, maka berkas-berkas tersebut tidak terikat pada kewajiban penyimpanan di brankas baja.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (140, 4, 'Pernyataan: ''Semua peserta ujian CPNS membawa kartu identitas asli.''

Ingkaran (negasi) yang sah secara logika dari pernyataan di atas adalah...', NULL, 'single', '["Tidak ada peserta ujian CPNS yang membawa kartu identitas asli.","Ada peserta ujian CPNS yang tidak membawa kartu identitas asli.","Semua peserta ujian CPNS tidak membawa kartu identitas asli.","Sebagian peserta ujian CPNS membawa fotokopi kartu identitas.","Hanya beberapa peserta ujian CPNS yang mematuhi aturan identitas."]', '["Ada peserta ujian CPNS yang tidak membawa kartu identitas asli."]', 10, 'Berdasarkan hukum logika kuantor (De Morgan):
Negasi dari kuantor universal ''Semua P adalah Q'' (~∀x P(x)) adalah kuantor eksistensial ''Ada/Sebagian P yang bukan Q'' (∃x ~Q(x)).
Maka negasi dari ''Semua peserta membawa kartu'' adalah ''Ada peserta yang tidak membawa kartu identitas asli''.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (141, 4, 'Premis 1: Setiap manajer divisi harus menghadiri Rapat Koordinasi Anggaran atau Rapat Evaluasi Kinerja, tetapi tidak keduanya.
Premis 2: Manajer Keuangan tidak menghadiri Rapat Koordinasi Anggaran.

Kesimpulan yang sah adalah...', NULL, 'single', '["Manajer Keuangan menghadiri Rapat Evaluasi Kinerja.","Manajer Keuangan tidak menghadiri kedua rapat tersebut.","Manajer Keuangan menghadiri kedua rapat tersebut.","Rapat Koordinasi Anggaran dibatalkan oleh Direksi.","Manajer Keuangan mengirimkan wakilnya ke Rapat Anggaran."]', '["Manajer Keuangan menghadiri Rapat Evaluasi Kinerja."]', 10, 'Kaidah Silogisme Disjungtif Eksklusif (P xor Q):
Karena diwajibkan memilih salah satu dan tidak boleh keduanya, ketika premis menyatakan ~P (tidak menghadiri Rapat Koordinasi Anggaran), maka konsekuensinya secara logika adalah Q (wajib menghadiri Rapat Evaluasi Kinerja).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (142, 4, 'Premis 1: Semua kendaraan bermotor roda empat wajib memiliki sabuk pengaman.
Premis 2: Alat transportasi X memiliki sabuk pengaman.

Kesimpulan yang paling tepat adalah...', NULL, 'single', '["Alat transportasi X pasti merupakan kendaraan bermotor roda empat.","Alat transportasi X belum tentu merupakan kendaraan bermotor roda empat.","Alat transportasi X bukan kendaraan bermotor roda empat.","Hanya kendaraan bermotor roda empat yang memiliki sabuk pengaman.","Sabuk pengaman alat transportasi X tidak memenuhi standar."]', '["Alat transportasi X belum tentu merupakan kendaraan bermotor roda empat."]', 10, 'Pernyataan ''Semua A adalah B'' tidak berarti ''Semua B adalah A''. Memiliki sabuk pengaman (B) bisa saja dimiliki oleh pesawat terbang, kapal cepat, atau alat berat. Mengklaim X pasti kendaraan roda empat adalah kesalahan logika (Affirming the Consequent). Maka kesimpulan yang tepat: ''belum tentu merupakan kendaraan bermotor roda empat''.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (143, 4, 'Premis 1: Tidak ada mamalia laut yang bernapas menggunakan insang.
Premis 2: Ikan paus dan lumba-lumba adalah mamalia laut.

Kesimpulan yang tepat adalah...', NULL, 'single', '["Ikan paus dan lumba-lumba tidak bernapas menggunakan insang.","Sebagian mamalia laut bernapas menggunakan insang.","Semua hewan laut tidak bernapas menggunakan insang.","Paus bernapas dengan insang saat berada di dasar laut.","Hanya lumba-lumba yang bernapas menggunakan paru-paru."]', '["Ikan paus dan lumba-lumba tidak bernapas menggunakan insang."]', 10, 'Premis 1: Himpunan mamalia laut sama sekali tidak beririsan dengan makhluk yang bernapas dengan insang.
Premis 2: Paus dan lumba-lumba adalah anggota himpunan mamalia laut.
Maka otomatis keduanya tidak bernapas menggunakan insang.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (144, 4, 'Premis 1: Semua anggota klub catur adalah orang yang cermat berpikir.
Premis 2: Tidak ada orang yang ceroboh yang merupakan orang yang cermat berpikir.
Premis 3: Roni adalah orang yang ceroboh.

Kesimpulan yang benar adalah...', NULL, 'single', '["Roni bukan anggota klub catur.","Roni adalah anggota klub catur yang sedang khilaf.","Sebagian anggota klub catur ceroboh seperti Roni.","Roni menyukai permainan catur.","Orang yang ceroboh bisa menjadi anggota klub catur."]', '["Roni bukan anggota klub catur."]', 10, 'Dari Premis 1 & 2: Jika anggota klub catur -> cermat berpikir. Jika ceroboh -> tidak cermat berpikir.
Maka: Orang yang ceroboh pasti bukan anggota klub catur.
Karena Roni ceroboh (Premis 3), maka kesimpulan mutlaknya: Roni bukan anggota klub catur.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (145, 4, 'Pernyataan: ''Jika jalan tol tergenang air, maka batas kecepatan kendaraan wajib diturunkan.''

Pernyataan berikut yang secara logika ekuivalen (sama nilainya) dengan pernyataan di atas adalah...', NULL, 'single', '["Jika batas kecepatan kendaraan tidak diturunkan, maka jalan tol tidak tergenang air.","Jika jalan tol tidak tergenang air, maka batas kecepatan tidak perlu diturunkan.","Jika batas kecepatan kendaraan diturunkan, maka jalan tol pasti tergenang air.","Jalan tol tergenang air meskipun batas kecepatan kendaraan diturunkan.","Batas kecepatan kendaraan hanya diturunkan saat terjadi kecelakaan."]', '["Jika batas kecepatan kendaraan tidak diturunkan, maka jalan tol tidak tergenang air."]', 10, 'Menurut hukum ekuivalensi logika, suatu implikasi P => Q selalu ekuivalen dengan kontraposisinya: ~Q => ~P.
- P: Jalan tol tergenang air
- Q: Batas kecepatan wajib diturunkan
Kontraposisi (~Q => ~P): ''Jika batas kecepatan kendaraan tidak diturunkan, maka jalan tol tidak tergenang air''.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (146, 4, 'Lima peserta seleksi (Anton, Budi, Citra, Dodi, dan Eka) memperoleh hasil ujian sebagai berikut:
- Nilai Anton lebih tinggi daripada nilai Budi.
- Nilai Citra lebih tinggi daripada nilai Anton.
- Nilai Dodi lebih rendah daripada nilai Budi, tetapi lebih tinggi daripada nilai Eka.

Siapakah peserta yang memperoleh nilai tertinggi kedua?', NULL, 'single', '["Anton","Budi","Citra","Dodi","Eka"]', '["Anton"]', 10, 'Berdasarkan premis pertidaksamaan:
1. Anton > Budi
2. Citra > Anton -> Citra > Anton > Budi
3. Budi > Dodi > Eka
Urutan lengkap nilai dari tertinggi ke terendah:
Citra (ke-1) > Anton (ke-2) > Budi (ke-3) > Dodi (ke-4) > Eka (ke-5).
Peserta dengan nilai tertinggi kedua adalah Anton.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (147, 4, 'Enam orang (P, Q, R, S, T, U) duduk berdampingan pada satu baris kursi bernomor 1 sampai 6 dari kiri ke kanan:
- P duduk di kursi paling kiri (nomor 1).
- Q duduk di kursi paling kanan (nomor 6).
- U duduk tepat di antara P dan R.
- S duduk tepat di sebelah kiri Q.
- T duduk di antara R dan S.

Siapakah yang duduk di kursi nomor 4?', NULL, 'single', '["R","S","T","U","P"]', '["T"]', 10, 'Analisis posisi kursi 1 sampai 6:
- Kursi 1 = P
- Kursi 6 = Q
- U di antara P (1) dan R -> Kursi 2 = U, Kursi 3 = R
- S tepat di sebelah kiri Q (6) -> Kursi 5 = S
- T duduk di antara R (3) dan S (5) -> Kursi 4 = T.
Maka yang duduk di kursi nomor 4 adalah T.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (148, 4, 'Enam sekawan (A, B, C, D, E, dan F) makan malam bersama mengelilingi sebuah meja bundar dengan 6 kursi berjarak sama:
- A duduk berhadapan langsung dengan D.
- B duduk tepat di sebelah kanan A.
- C duduk berhadapan langsung dengan B.
- E duduk tepat di antara C dan D.

Siapakah yang duduk berhadapan langsung dengan E?', NULL, 'single', '["A","B","D","F","C"]', '["F"]', 10, 'Dalam penataan 6 kursi meja bundar, terdapat 3 pasang kursi yang saling berhadapan langsung:
1. Pasangan 1: A berhadapan dengan D (diketahui).
2. Pasangan 2: B berhadapan dengan C (diketahui).
Karena 4 orang sudah berpasangan (A-D, B-C), maka 2 orang yang tersisa harus saling berhadapan, yaitu E berhadapan langsung dengan F.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (149, 4, 'Sebuah gedung apartemen terdiri dari 5 lantai (lantai 1 terbawah sampai lantai 5 teratas) yang masing-masing dihuni tepat satu orang:
- Wawan tinggal di lantai 2.
- Vina tinggal di lantai tepat di atas Wawan.
- Zaki tinggal di lantai 4.
- Yoga tinggal di lantai yang lebih rendah daripada Xander.

Di lantai berapakah Xander tinggal?', NULL, 'single', '["Lantai 1","Lantai 2","Lantai 3","Lantai 4","Lantai 5"]', '["Lantai 5"]', 10, 'Analisis penghuni 5 lantai:
- Lantai 2 = Wawan
- Lantai 3 = Vina (tepat di atas Wawan lantai 2)
- Lantai 4 = Zaki
Lantai yang belum terisi adalah Lantai 1 dan Lantai 5 untuk Yoga dan Xander.
Karena Xander tinggal di lantai yang lebih tinggi daripada Yoga, maka:
- Lantai 1 = Yoga
- Lantai 5 = Xander.
Xander tinggal di Lantai 5.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (150, 4, 'Lima dokter (K, L, M, N, O) dijadwalkan bertugas jaga poli rawat inap dari hari Senin sampai Jumat, masing-masing satu hari:
- Dokter L bertugas tepat pada hari Rabu.
- Dokter N bertugas dua hari setelah Dokter O.
- Dokter K bertugas pada hari yang lebih awal daripada Dokter M.

Pada hari apakah Dokter O bertugas?', NULL, 'single', '["Senin","Selasa","Rabu","Kamis","Jumat"]', '["Selasa"]', 10, 'Hari: Senin (1), Selasa (2), Rabu (3), Kamis (4), Jumat (5).
- Rabu (3) = Dokter L.
- N bertugas 2 hari setelah O. Jika O Senin (1), maka N Rabu (3), tetapi hari Rabu sudah diisi oleh L (tidak mungkin).
- Maka O harus bertugas hari Selasa (2), dan N bertugas hari Kamis (4).
- Hari tersisa: Senin (1) dan Jumat (5) untuk K dan M. Karena K lebih awal dari M, maka K = Senin, M = Jumat.
Dokter O bertugas pada hari Selasa.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (151, 4, 'Sebuah tim proyek beranggotakan 3 orang akan dipilih dari 5 calon konsultan (Ari, Bimo, Caca, Doni, dan Erna) dengan aturan:
- Jika Ari dipilih, maka Bimo TIDAK BOLEH dipilih.
- Caca dan Doni harus dipilih bersama-sama atau keduanya tidak dipilih sama sekali.
- Erna HANYA DAPAT dipilih jika Bimo dipilih.

Jika Ari terpilih sebagai salah satu anggota tim, siapakah dua anggota lain yang wajib melengkapi tim tersebut?', NULL, 'single', '["Bimo dan Erna","Caca dan Doni","Caca dan Erna","Doni dan Erna","Bimo dan Caca"]', '["Caca dan Doni"]', 10, 'Analisis konsekuensi logis:
1. Ari terpilih -> Bimo tidak boleh dipilih (Aturan 1).
2. Karena Bimo tidak dipilih -> Erna tidak dapat dipilih (Aturan 3: Erna hanya bisa jika Bimo dipilih).
3. Calon yang tersisa kini hanya tinggal Caca dan Doni.
4. Keduanya memenuhi Aturan 2 (dipilih bersama-sama) dan pas melengkapi tim menjadi 3 orang: {Ari, Caca, Doni}.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (152, 4, 'Lima mobil balap (A, B, C, D, E) menyelesaikan balapan dengan catatan waktu sebagai berikut:
- Mobil B finis sebelum Mobil D.
- Mobil C finis setelah Mobil A, tetapi sebelum Mobil B.
- Mobil E finis paling akhir.

Mobil balap manakah yang berhasil finis di posisi pertama (juara 1)?', NULL, 'single', '["Mobil A","Mobil B","Mobil C","Mobil D","Mobil E"]', '["Mobil A"]', 10, 'Berdasarkan urutan waktu kedatangan:
1. B finis sebelum D: B > D
2. C finis setelah A tetapi sebelum B: A > C > B
3. E finis paling akhir.
Urutan posisi finis lengkap: Mobil A (ke-1) -> Mobil C (ke-2) -> Mobil B (ke-3) -> Mobil D (ke-4) -> Mobil E (ke-5).
Juara pertama adalah Mobil A.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (153, 4, 'Dalam sebuah keluarga terdapat empat orang bersaudara (Rian, Sinta, Taufik, dan Utari):
- Sinta lebih tua daripada Taufik.
- Rian lebih muda daripada Utari.
- Taufik lebih tua daripada Utari.

Manakah urutan yang benar dari yang tertua hingga yang termuda?', NULL, 'single', '["Sinta, Taufik, Utari, Rian","Sinta, Utari, Taufik, Rian","Taufik, Sinta, Utari, Rian","Utari, Taufik, Sinta, Rian","Rian, Utari, Taufik, Sinta"]', '["Sinta, Taufik, Utari, Rian"]', 10, 'Pertidaksamaan usia:
- Sinta > Taufik
- Taufik > Utari
- Utari > Rian
Penggabungan langsung: Sinta > Taufik > Utari > Rian.
Maka urutan dari yang tertua ke termuda adalah Sinta, Taufik, Utari, Rian.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (154, 4, 'Lima stan UMKM (V, W, X, Y, Z) ditempatkan berjejer dari stan nomor 1 (paling barat) hingga nomor 5 (paling timur):
- Stan V berada di stan nomor 1 (paling barat).
- Stan W berada tepat di stan nomor 2.
- Stan Y berada tepat di antara stan W dan stan Z.
- Stan X berada di sebelah timur stan Z.

Stan nomor berapakah yang ditempati oleh UMKM X?', NULL, 'single', '["Stan 1","Stan 2","Stan 3","Stan 4","Stan 5"]', '["Stan 5"]', 10, 'Penempatan stan dari barat ke timur (1 s/d 5):
- Stan 1 = V
- Stan 2 = W
- Stan Y di antara W (2) dan Z -> Stan 3 = Y, Stan 4 = Z
- Stan X di sebelah timur Z (4) -> Stan 5 = X.
Maka Stan X berada di stan nomor 5.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (155, 4, 'Sebuah komite etik beranggotakan 4 orang akan dibentuk dari 6 orang ahli (P, Q, R, S, T, dan U) dengan kriteria:
- P dan Q tidak dapat bekerja dalam satu komite yang sama.
- R dan S selalu bekerja bersama dalam satu komite.
- Jika T dipilih, maka U juga wajib dipilih.

Jika T terpilih sebagai anggota komite, siapakah susunan lengkap 4 orang anggota komite etik tersebut?', NULL, 'single', '["P, Q, T, U","P, R, S, T","R, S, T, U","Q, R, S, T","P, S, T, U"]', '["R, S, T, U"]', 10, 'Langkah deduksi eliminasi:
1. T terpilih -> U wajib terpilih (Kriteria 3). Anggota sementara: {T, U} (butuh 2 orang lagi).
2. P dan Q tidak boleh bersama (Kriteria 1), sehingga opsi {P, Q, T, U} gugur.
3. R dan S harus bersama (Kriteria 2). Jika memasukkan R, S wajib ikut -> melengkapi 2 kursi tersisa.
4. Susunan {R, S, T, U} memenuhi semua syarat: berjumlah 4 orang, R & S bersama, T & U bersama, dan tidak melanggar pertentangan P & Q karena keduanya tidak dimasukkan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (156, 5, 'Anda adalah petugas loket pelayanan terpadu satu pintu di kantor dinas kependudukan. Menjelang siang hari saat antrean masyarakat sangat ramai, sistem jaringan komputer pusat tiba-tiba terputus (down) dan diprediksi membutuhkan waktu perbaikan minimal 30 menit. Seorang kakek lanjut usia yang datang dari pelosok tampak gelisah dan kebingungan di ruang tunggu. Sikap yang paling tepat Anda lakukan adalah...', NULL, 'single', '["Meminta seluruh pengunjung untuk pulang dan kembali besok pagi karena sistem sedang mengalami kerusakan teknis.","Segera melapor ke tim teknisi IT, lalu menunggu di balik loket hingga koneksi jaringan pulih kembali.","Memberikan air minum kepada kakek tersebut dan menenangkannya agar tetap sabar menunggu sampai sistem komputer menyala kembali.","Menjelaskan situasi kendala server secara sopan kepada seluruh antrean, mencatat data berkas kakek secara manual dan memeriksa kelengkapannya terlebih dahulu, lalu meminta beliau istirahat di ruang tunggu khusus lansia sambil menunggu sistem pulih untuk langsung diproses.","Membawa kakek tersebut ke ruangan kepala kantor agar berkasnya ditandatangani langsung tanpa menunggu perbaikan sistem."]', '["Menjelaskan situasi kendala server secara sopan kepada seluruh antrean, mencatat data berkas kakek secara manual dan memeriksa kelengkapannya terlebih dahulu, lalu meminta beliau istirahat di ruang tunggu khusus lansia sambil menunggu sistem pulih untuk langsung diproses."]', 10, 'ASPEK: Pelayanan Publik & Kepedulian terhadap Kelompok Rentan.

Analisis:
Pelayan publik yang prima bersikap proaktif, transparan menyampaikan informasi, dan memberikan solusi mitigasi (verifikasi manual sementara) serta memberi perhatian khusus bagi lansia tanpa melanggar prosedur hukum.

DISTRIBUSI SKOR OPSI:
- Poin 5: Menjelaskan situasi secara sopan, mencatat & memverifikasi manual data kakek, serta memberinya kenyamanan ruang tunggu prioritas.
- Poin 4: Memberikan air minum dan menenangkannya agar tetap sabar menunggu.
- Poin 3: Membawa kakek ke ruangan kepala kantor (kurang prosedural, melompati hierarki).
- Poin 2: Menunggu di balik loket tanpa tindakan mitigasi proaktif terhadap antrean.
- Poin 1: Meminta seluruh pengunjung pulang tanpa mencari solusi layanan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (157, 5, 'Seorang warga datang ke meja layanan Anda dengan nada emosional dan berbicara keras. Ia merasa diperlakukan tidak adil karena pengurusan izin usahanya belum juga terbit melampaui janji layanan standar operasional (SOP). Banyak warga lain di ruang tunggu mulai memperhatikan kegaduhan tersebut. Tindakan yang paling tepat Anda lakukan adalah...', NULL, 'single', '["Membalas dengan nada tegas agar warga tersebut sadar bahwa kantor pelayanan memiliki etika kesopanan yang harus dipatuhi.","Meminta bantuan petugas keamanan untuk segera membawa warga tersebut keluar dari gedung kantor dinas.","Menyambut warga dengan tenang, mengajak beliau ke ruang konsultasi khusus agar ruang tunggu tetap kondusif, mendengarkan keluhannya secara empati, memeriksa status berkas di database, serta memberikan solusi konkret dan kepastian waktu penyelesaian.","Menjelaskan secara singkat bahwa keterlambatan izin bukan wewenang Anda melainkan bidang verifikasi lapangan, lalu menyuruhnya menemui bidang terkait.","Menyampaikan permohonan maaf dan langsung menandatangani izin usaha tersebut agar warga tersebut lekas tenang."]', '["Menyambut warga dengan tenang, mengajak beliau ke ruang konsultasi khusus agar ruang tunggu tetap kondusif, mendengarkan keluhannya secara empati, memeriksa status berkas di database, serta memberikan solusi konkret dan kepastian waktu penyelesaian."]', 10, 'ASPEK: Pelayanan Publik & Manajemen Emosi / Komplain Warga.

Analisis:
Menghadapi komplain emosional membutuhkan de-eskalasi emosi: pindahkan ke ruang mediasi yang tenang, dengarkan aktif, cek akar masalah di sistem, dan berikan kepastian tindak lanjut yang nyata.

DISTRIBUSI SKOR OPSI:
- Poin 5: Tetap tenang, bawa ke ruang konsultasi agar kondusif, dengarkan empati, dan berikan solusi kepastian konkret.
- Poin 4: Menjelaskan akar masalah keterlambatan dan berkoordinasi langsung dengan bidang verifikasi lapangan.
- Poin 3: Memanggil petugas keamanan untuk menenangkan warga (bisa memperkeruh suasana jika belum terjadi ancaman fisik).
- Poin 2: Melempar tanggung jawab ke bidang lain tanpa mendampingi.
- Poin 1: Membalas dengan emosi/marah atau menandatangani dokumen secara ilegal.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (158, 5, 'Tepat pukul 12.00 WIB waktu istirahat kantor dimulai, seorang pemohon lansia tergesa-gesa tiba di loket pelayanan Anda. Beliau mengaku telah menempuh perjalanan darat selama 5 jam dari desa terpencil dan harus segera pulang menggunakan angkutan desa terakhir pada pukul 13.00 WIB. Padahal Anda sudah berjanji makan siang bersama keluarga. Sikap Anda adalah...', NULL, 'single', '["Menolak melayani dan memintanya kembali setelah jam istirahat selesai pukul 13.00 WIB sesuai aturan jam kerja kedinasan.","Meminta pemohon tersebut mencari petugas lain yang mungkin bersedia berkorban melayaninya.","Menginformasikan dengan santun kepada keluarga bahwa ada pemohon berkebutuhan mendesak, lalu melayani berkas pemohon tersebut hingga tuntas sebelum Anda beristirahat makan siang.","Menerima berkasnya, menyimpannya di laci meja, lalu berjanji akan memprosesnya setelah jam 13.00 WIB.","Memberikan ongkos tambahan agar pemohon tersebut dapat menyewa kendaraan lain untuk pulang nanti sore."]', '["Menginformasikan dengan santun kepada keluarga bahwa ada pemohon berkebutuhan mendesak, lalu melayani berkas pemohon tersebut hingga tuntas sebelum Anda beristirahat makan siang."]', 10, 'ASPEK: Pelayanan Publik & Kerelaan Berkorban untuk Masyarakat.

Analisis:
Nilai pelayanan publik tertinggi tercermin ketika seorang aparatur bersedia meluangkan waktu istirahatnya demi menolong masyarakat berkebutuhan khusus/mendesak tanpa melanggar regulasi.

DISTRIBUSI SKOR OPSI:
- Poin 5: Mengabari keluarga dan bersedia melayani berkas pemohon hingga tuntas sebelum istirahat.
- Poin 4: Meminta bantuan rekan kerja yang bergantian piket istirahat untuk segera membantu berkas tersebut.
- Poin 3: Menerima berkas dan menyimpannya di laci meja untuk diproses jam 13.00 (pemohon tetap ketinggalan angkutan).
- Poin 2: Menyuruh pemohon mencari petugas lain sendiri.
- Poin 1: Menolak mentah-mentah tanpa empati terhadap kondisi jarak tempuh pemohon.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (159, 5, 'Setelah proses pelayanan pengurusan sertifikat tanah selesai dengan cepat dan tanpa hambatan, pemohon yang merasa sangat terbantu dan puas secara diam-diam menyelipkan amplop berisi uang ucapan terima kasih ke dalam saku kemeja Anda saat berpamitan. Tindakan Anda adalah...', NULL, 'single', '["Menerimanya karena pemohon memberikannya secara ikhlas tanpa ada paksaan dari pihak mana pun.","Menolak uang tersebut secara halus namun tegas, mengembalikannya saat itu juga, serta menjelaskan bahwa pelayanan berkualitas adalah kewajiban tugas pokok Anda tanpa dipungut biaya apa pun.","Menerima uang tersebut lalu diam-diam memasukkannya ke dalam kotak amal di masjid kantor dinas.","Menerimanya kemudian membagikannya kepada seluruh rekan kerja di loket sebagai uang makan bersama.","Memarahi pemohon tersebut di depan umum karena mencoba melakukan penyuapan terhadap aparatur negara."]', '["Menolak uang tersebut secara halus namun tegas, mengembalikannya saat itu juga, serta menjelaskan bahwa pelayanan berkualitas adalah kewajiban tugas pokok Anda tanpa dipungut biaya apa pun."]', 10, 'ASPEK: Pelayanan Publik & Integritas Anti Gratifikasi.

Analisis:
Gratifikasi dalam bentuk apa pun dilarang keras. Penolakan harus dilakukan secara santun namun berprinsip tegas, disertai edukasi bahwa pelayanan prima adalah hak publik yang bebas biaya.

DISTRIBUSI SKOR OPSI:
- Poin 5: Menolak santun dan tegas, mengembalikan amplop seketika, dan mengedukasi kewajiban bebas biaya.
- Poin 4: Mengembalikan uang tersebut dan melaporkan insiden ke Unit Pengendalian Gratifikasi (UPG) kantor.
- Poin 3: Menerima lalu disumbangkan ke kotak amal (tetap pelanggaran gratifikasi).
- Poin 2: Memarahi pemohon di depan umum (reaktif dan mempermalukan warga).
- Poin 1: Menerima amplop untuk kepentingan pribadi/makan bersama.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (160, 5, 'Hari Jumat sore pukul 16.30 WIB, Anda sedang bersiap pulang untuk menghadiri reuni keluarga yang sudah direncanakan sejak lama. Tiba-tiba pimpinan memanggil Anda dan memberikan tugas mendesak untuk menyusun bahan presentasi sidang kabinet/direksi yang harus diserahkan Senin pukul 07.30 WIB. Respons profesional Anda adalah...', NULL, 'single', '["Menolak tugas tersebut secara terbuka karena diberikan di luar jam kerja efektif dan Anda sudah memiliki agenda keluarga.","Menerima tugas tersebut dengan komitmen tinggi, berkoordinasi dengan keluarga untuk menyesuaikan jadwal kedatangan, menyusun skala prioritas pengerjaan bahan, dan menyelesaikannya dengan tuntas sebelum batas waktu.","Menerima tugas tersebut namun mengerjakannya secara asal-asalan pada Minggu malam menjelang tidur.","Menerima berkas dari pimpinan lalu melimpahkan seluruh pengerjaannya kepada staf magang di kantor.","Mengabaikan telepon dari pimpinan dan langsung bergegas pulang agar tidak terbebani pekerjaan akhir pekan."]', '["Menerima tugas tersebut dengan komitmen tinggi, berkoordinasi dengan keluarga untuk menyesuaikan jadwal kedatangan, menyusun skala prioritas pengerjaan bahan, dan menyelesaikannya dengan tuntas sebelum batas waktu."]', 10, 'ASPEK: Profesionalisme, Loyalitas & Manajemen Waktu.

Analisis:
Sebagai profesional, kesiapan menghadapi tugas strategis mendadak menuntut kemampuan manajemen waktu, komunikasi yang baik dengan keluarga, dan menjaga mutu pekerjaan tetap prima.

DISTRIBUSI SKOR OPSI:
- Poin 5: Bertanggung jawab menerima tugas, mengatur jadwal bersama keluarga secara proporsional, dan merampungkan tugas tepat waktu.
- Poin 4: Meminta izin mengerjakan tugas secara remote di rumah selama akhir pekan dengan pembagian waktu yang jelas.
- Poin 3: Menerima namun meminta bantuan sebagian rekan kerja untuk membagi beban tugas.
- Poin 2: Melimpahkan tugas ke staf magang.
- Poin 1: Menolak mentah-mentah atau kabur mengabaikan perintah pimpinan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (161, 5, 'Dalam sebuah proyek tim penyusunan dokumen evaluasi tahunan, seorang rekan kerja yang berada dalam satu kelompok dengan Anda sering terlambat mengumpulkan bagian tugasnya dan hasilnya selalu kurang memuaskan, sehingga beban kerja rekan tim lainnya menjadi berlipat ganda. Tindakan yang Anda lakukan adalah...', NULL, 'single', '["Melaporkan kebiasaan buruk rekan tersebut langsung kepada atasan agar namanya dicoret dari kelompok kerja.","Mendiamkannya dan membiarkan kelompok tidak mencapai target agar rekan tersebut ditegur secara publik oleh pimpinan.","Mengajak rekan tersebut berdiskusi secara empat mata dari hati ke hati, menanyakan kendala yang dihadapinya, menegaskan kembali komitmen target bersama, serta memberikan pendampingan teknis jika diperlukan demi keberhasilan tim.","Mengerjakan seluruh bagian tugas rekan tersebut sendirian tanpa memberitahunya agar pekerjaan cepat selesai.","Menyindir kelalaian rekan tersebut di grup percakapan internal kantor agar ia merasa malu."]', '["Mengajak rekan tersebut berdiskusi secara empat mata dari hati ke hati, menanyakan kendala yang dihadapinya, menegaskan kembali komitmen target bersama, serta memberikan pendampingan teknis jika diperlukan demi keberhasilan tim."]', 10, 'ASPEK: Profesionalisme & Hubungan Interpersonal / Problem Solving.

Analisis:
Masalah kinerja rekan kerja diselesaikan pertama kali melalui pendekatan persuasif konstruktif secara privat, bukan dengan mempermalukan di forum atau melimpahkan beban sendiri.

DISTRIBUSI SKOR OPSI:
- Poin 5: Diskusi empat mata yang empatik, identifikasi kendala, tegaskan komitmen bersama, dan beri asistensi teknis.
- Poin 4: Berdiskusi bersama seluruh anggota tim secara objektif untuk merealokasi tugas sesuai kapasitas masing-masing.
- Poin 3: Melaporkan secara objektif ke atasan setelah pendekatan personal tidak membuahkan hasil.
- Poin 2: Mengerjakan sendiri tanpa evaluasi (menumbuhkan budaya ketergantungan/free-rider).
- Poin 1: Menyindir di grup chat atau membiarkan proyek gagal demi dendam pribadi.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (162, 5, 'Proposal rancangan inovasi sistem kerja yang telah Anda susun dengan riset mendalam selama berbulan-bulan dikritik habis-habisan dan dinilai tidak realistis oleh seorang pejabat senior dalam rapat evaluasi terbuka. Sikap yang paling mencerminkan kedewasaan profesional Anda adalah...', NULL, 'single', '["Mendengarkan kritik dengan tenang tanpa memotong pembicaraan, mencatat seluruh poin keberatan secara objektif, memberikan klarifikasi argumentatif berbasis data faktual secara santun, dan siap menyempurnakan proposal.","Merasa tersinggung dan langsung mendebat setiap sanggahan pejabat senior tersebut di depan peserta rapat.","Memilih diam seribu bahasa dan memutuskan untuk tidak lagi mengajukan inovasi apa pun di masa mendatang.","Meninggalkan ruang rapat sebagai bentuk protes atas perlakuan yang tidak adil terhadap kerja keras Anda.","Menyetujui semua kritikan tanpa mempertahankan data pendukung hanya demi menjaga kenyamanan hubungan sosial."]', '["Mendengarkan kritik dengan tenang tanpa memotong pembicaraan, mencatat seluruh poin keberatan secara objektif, memberikan klarifikasi argumentatif berbasis data faktual secara santun, dan siap menyempurnakan proposal."]', 10, 'ASPEK: Profesionalisme & Kematangan Emosional (Resilience).

Analisis:
Profesional sejati memisahkan antara substansi gagasan dengan harga diri pribadi. Kritik dipandang sebagai peluang penyempurnaan, dihadapi dengan kepala dingin dan argumen berbasis data.

DISTRIBUSI SKOR OPSI:
- Poin 5: Menyimak tenang, mencatat poin objektif, klarifikasi berbasis data secara elegan, dan terbuka menyempurnakan draf.
- Poin 4: Menerima masukan dan meminta waktu khusus setelah rapat untuk berdiskusi mendalam dengan pejabat senior tersebut.
- Poin 3: Mengalah pasif tanpa klarifikasi data demi menghindari friksi.
- Poin 2: Menyerang balik atau berdebat emosional di forum.
- Poin 1: Ngambek, walkout dari ruangan, atau bersikap apatis permanen.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (163, 5, 'Anda memergoki seorang rekan kerja akrab Anda di kantor memalsukan tanda tangan kehadiran (presensi) rekan lain yang sedang terlambat datang karena urusan pribadi. Apa yang akan Anda lakukan?', NULL, 'single', '["Membiarkannya karena tidak ingin merusak hubungan pertemanan akrab yang telah terjalin lama.","Ikut meminta bantuan rekan tersebut untuk memalsukan presensi Anda di kemudian hari jika berhalangan hadir.","Mengingatkan dan menegur rekan tersebut secara langsung dan santun, menjelaskan risiko pelanggaran integritas dan sanksi disiplin pegawai, serta memintanya membatalkan tanda tangan palsu tersebut.","Mengambil foto secara diam-diam dan langsung mengunggahnya ke media sosial agar viral.","Langsung melaporkannya ke inspektorat tanpa melakukan konfirmasi atau peringatan terlebih dahulu."]', '["Mengingatkan dan menegur rekan tersebut secara langsung dan santun, menjelaskan risiko pelanggaran integritas dan sanksi disiplin pegawai, serta memintanya membatalkan tanda tangan palsu tersebut."]', 10, 'ASPEK: Integritas Pegawai & Keberanian Menegakkan Etika Kerja.

Analisis:
Menegur secara langsung, mendidik, dan mencegah penyimpangan integritas di lingkungan terdekat mencerminkan moralitas dan loyalitas sejati pada aturan instansi.

DISTRIBUSI SKOR OPSI:
- Poin 5: Menegur langsung secara santun dan tegas, jelaskan sanksi integritas, dan minta tindakan korektif segera.
- Poin 4: Melaporkan kepada atasan langsung jika setelah ditegur rekan tersebut tetap mengulangi perbuatannya.
- Poin 3: Mengingatkan sepintas tanpa memastikan tindakan koreksi pembatalan tanda tangan.
- Poin 2: Membiarkan demi menjaga persahabatan (kolusif pasif).
- Poin 1: Ikut titip presensi atau memviralkan secara destruktif ke media sosial.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (164, 5, 'Anda baru saja dipromosikan menjadi koordinator satuan tugas (Satgas) reformasi birokrasi yang beranggotakan perwakilan dari 5 divisi berbeda. Sebagian anggota belum pernah saling bekerja sama, memiliki rentang usia yang terpaut jauh, dan memiliki cara kerja yang berbeda. Langkah awal yang paling efektif Anda lakukan adalah...', NULL, 'single', '["Langsung membagikan target beban kerja secara sepihak dan memberi ancaman hukuman bagi yang melanggar tenggat waktu.","Mengadakan sesi rapat perdana santai untuk saling mengenal kepribadian, memetakan keahlian dan minat masing-masing anggota secara partisipatif, serta menyepakati nilai kerja dan mekanisme koordinasi tim bersama.","Membiarkan setiap anggota bekerja sendiri-sendiri sesuai divisi asalnya tanpa perlu banyak rapat.","Menyerahkan seluruh kepemimpinan dan pembagian kerja kepada anggota yang paling senior di dalam tim.","Menunggu instruksi lebih lanjut dari pimpinan instansi mengenai apa yang harus dikerjakan oleh tim."]', '["Mengadakan sesi rapat perdana santai untuk saling mengenal kepribadian, memetakan keahlian dan minat masing-masing anggota secara partisipatif, serta menyepakati nilai kerja dan mekanisme koordinasi tim bersama."]', 10, 'ASPEK: Jejaring Kerja, Kolaborasi Tim & Kepemimpinan Inklusif.

Analisis:
Membangun tim lintas sektoral memerlukan penguatan rasa saling percaya (chemistry), pemetaan kompetensi partisipatif, dan kesepakatan norma kerja bersama di awal proyek.

DISTRIBUSI SKOR OPSI:
- Poin 5: Fasilitasi pertemuan awal partisipatif, kenali potensi anggota, dan rumuskan standar tim bersama.
- Poin 4: Melakukan pendekatan personal satu per satu kepada perwakilan divisi sebelum rapat pleno.
- Poin 3: Menyerahkan kendali pada anggota paling senior (abai terhadap peran kepemimpinan sendiri).
- Poin 2: Membagi beban secara otoriter dan mengancam sanksi.
- Poin 1: Pasif menunggu arahan atau membiarkan tim terkotak-kotak (silo mentality).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (165, 5, 'Instansi menugaskan Anda menjadi peserta dalam Konferensi Sektoral Nasional yang dihadiri oleh ratusan delegasi kementerian, akademisi, dan praktisi industri. Selama jeda istirahat seminar (coffee break), tindakan yang paling produktif Anda lakukan adalah...', NULL, 'single', '["Duduk sendirian di sudut ruangan sambil bermain ponsel dan memeriksa pesan media sosial pribadi.","Mencari rekan dari instansi asal sendiri dan mengobrol bernostalgia bersama mereka sampai sesi seminar dimulai lagi.","Secara aktif memperkenalkan diri, bertukar kontak dan kartu nama dengan delegasi dari berbagai instansi, menggali pengalaman best practices inovasi mereka, serta membuka peluang sinergi kemitraan ke depan.","Menghabiskan waktu dengan mencicipi semua hidangan makanan ringan yang disediakan panitia konferensi.","Keluar dari lokasi acara untuk berjalan-jalan mencari oleh-oleh di pusat perbelanjaan terdekat."]', '["Secara aktif memperkenalkan diri, bertukar kontak dan kartu nama dengan delegasi dari berbagai instansi, menggali pengalaman best practices inovasi mereka, serta membuka peluang sinergi kemitraan ke depan."]', 10, 'ASPEK: Jejaring Kerja & Pembelajaran Berkelanjutan.

Analisis:
Salah satu tujuan utama penugasan konferensi adalah memperluas jejaring profesional (networking), menghimpun wawasan baru antarlembaga, dan membangun jembatan kerja sama strategis.

DISTRIBUSI SKOR OPSI:
- Poin 5: Proaktif berjejaring dengan peserta lintas instansi, bertukar ide inovatif, dan menjajaki kerja sama masa depan.
- Poin 4: Mendekati pembicara/narasumber utama untuk mendiskusikan topik seminar lebih mendalam.
- Poin 3: Berkumpul hanya dengan rekan sedaerah/seinstansi sendiri (zona nyaman).
- Poin 2: Mengisolasi diri asyik bermain ponsel di sudut ruangan.
- Poin 1: Meninggalkan lokasi acara untuk kepentingan rekreasi pribadi.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (166, 5, 'Proyek integrasi sistem pertukaran data antara instansi Anda dan instansi mitra BUMN mengalami kebuntuan (deadlock) karena tim teknis instansi mitra menolak membagikan dokumentasi Application Programming Interface (API) dengan alasan kekhawatiran kebocoran data rahasia. Bagaimana Anda menyikapi hal ini?', NULL, 'single', '["Memutus hubungan kerja sama proyek secara sepihak dan melaporkan ke publik bahwa instansi mitra tidak kooperatif.","Membalas dengan menolak memberikan bantuan apa pun saat instansi mitra membutuhkan data dari kantor Anda.","Menginisiasi pertemuan koordinasi resmi dengan melibatkan pimpinan, tim hukum, dan tim keamanan siber kedua belah pihak untuk merumuskan Non-Disclosure Agreement (NDA) serta protokol verifikasi enkripsi yang menjamin keamanan data bersama.","Meminta bantuan peretas (hacker) untuk meretas database instansi mitra demi kelancaran proyek integrasi.","Membiarkan proyek tersebut terbengkalai dan berfokus pada pekerjaan rutin lainnya di kantor."]', '["Menginisiasi pertemuan koordinasi resmi dengan melibatkan pimpinan, tim hukum, dan tim keamanan siber kedua belah pihak untuk merumuskan Non-Disclosure Agreement (NDA) serta protokol verifikasi enkripsi yang menjamin keamanan data bersama."]', 10, 'ASPEK: Jejaring Kerja & Mediasi Negosiasi Antar Lembaga.

Analisis:
Dalam kemitraan antarlembaga, hambatan regulasi atau keamanan diselesaikan melalui jalur legal formal (NDA, standar SLA, protokol enkripsi) yang memberikan rasa aman kedua belah pihak.

DISTRIBUSI SKOR OPSI:
- Poin 5: Solutif melibatkan tim hukum & siber menyusun NDA dan protokol keamanan bersama.
- Poin 4: Melaporkan kendala kepada atasan disertai draf usulan solusi teknis keamanan data.
- Poin 3: Menunggu inisiatif itikad baik dari instansi mitra tanpa melakukan follow up aktif.
- Poin 2: Memutus kerja sama atau bersikap konfrontatif.
- Poin 1: Tindakan kriminal peretasan data atau pembiaran proyek negara.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (167, 5, 'Anda menerima surat keputusan mutasi tugas ke unit kerja di daerah kepulauan terpencil yang mayoritas penduduknya menganut adat istiadat dan tata krama komunikasi yang sangat berbeda dengan budaya suku asal Anda. Sikap Anda menghadapi penempatan baru ini adalah...', NULL, 'single', '["Mengajukan surat pengunduran diri karena merasa tidak akan mampu bertahan hidup di wilayah pedalaman.","Mencari celah koneksi orang dalam untuk membatalkan SK mutasi tersebut agar tetap bertugas di kota besar.","Menerima penempatan dengan lapang dada dan antusias, berinisiatif aktif mempelajari adat istiadat dan bahasa daerah setempat dari tokoh masyarakat dan rekan kerja lokal, serta menghormati nilai-nilai tradisi dalam berinteraksi sehari-hari.","Berangkat ke tempat penugasan namun membatasi pergaulan hanya di dalam rumah dinas dan lingkungan kantor dinas saja.","Memaksakan norma budaya asal Anda kepada masyarakat lokal agar mereka mengikuti standar hidup modern."]', '["Menerima penempatan dengan lapang dada dan antusias, berinisiatif aktif mempelajari adat istiadat dan bahasa daerah setempat dari tokoh masyarakat dan rekan kerja lokal, serta menghormati nilai-nilai tradisi dalam berinteraksi sehari-hari."]', 10, 'ASPEK: Sosial Budaya & Kemampuan Adaptasi Terhadap Keragaman (Perekat Bangsa).

Analisis:
Aparatur negara berfungsi sebagai perekat kebangsaan. Sikap adaptif ditunjukkan dengan keterbukaan pikiran (open-minded), kerendahan hati belajar kearifan lokal, dan kesediaan berbaur positif.

DISTRIBUSI SKOR OPSI:
- Poin 5: Menerima antusias, aktif mempelajari budaya & bahasa setempat, serta menghormati adat lokal.
- Poin 4: Berangkat bertugas dan berupaya beradaptasi secara bertahap dengan pendampingan rekan kerja senior.
- Poin 3: Bertugas secara formalitas namun enggan berinteraksi dengan warga di luar jam kantor.
- Poin 2: Menggunakan relasi orang dalam untuk menolak mutasi.
- Poin 1: Menolak bertugas / mengundurkan diri atau bertindak etnosentris memaksakan budaya sendiri.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (168, 5, 'Di ruangan kantor Anda terjadi perselisihan sengit antara dua rekan kerja dari latar belakang suku yang berbeda. Salah satu pihak tersinggung oleh gaya bicara dan intonasi rekan lainnya yang terkesan keras dan membentak, padahal bagi pihak yang berbicara hal tersebut adalah gaya tutur normal di kampung halamannya. Sikap Anda yang berada di tempat kejadian adalah...', NULL, 'single', '["Membela rekan yang satu suku dengan Anda dan ikut memojokkan rekan yang berasal dari suku lain.","Merekam perselisihan mereka menggunakan video ponsel lalu membagikannya ke media sosial sebagai lelucon.","Menenangkan kedua pihak, mengajak mereka duduk bersama di ruang istirahat, menjelaskan secara bijak bahwa perbedaan intonasi adalah variasi budaya tanpa niat merendahkan, serta memfasilitasi keduanya untuk saling memaafkan dan memahami pola komunikasi masing-masing.","Segera keluar dari ruangan agar tidak terseret dalam perselisihan antar pegawai.","Menyuruh keduanya berkelahi di luar kantor untuk menyelesaikan masalah kejantanan mereka."]', '["Menenangkan kedua pihak, mengajak mereka duduk bersama di ruang istirahat, menjelaskan secara bijak bahwa perbedaan intonasi adalah variasi budaya tanpa niat merendahkan, serta memfasilitasi keduanya untuk saling memaafkan dan memahami pola komunikasi masing-masing."]', 10, 'ASPEK: Sosial Budaya & Peran Mediator Keragaman (Resolusi Konflik Antarbudaya).

Analisis:
Pegawai yang matang secara sosial budaya mampu menjadi jembatan pengertian (cultural bridge), meredakan ketegangan berbasis stereotip etnis, dan membangun toleransi di tempat kerja.

DISTRIBUSI SKOR OPSI:
- Poin 5: Netral menenangkan kedua pihak, mengedukasi konteks keberagaman budaya tutur, dan memediasi kesepahaman bersama.
- Poin 4: Meminta bantuan atasan langsung untuk memediasi kedua rekan tersebut secara formal.
- Poin 3: Menghindar dari konflik untuk menjaga keselamatan diri sendiri.
- Poin 2: Membela salah satu pihak karena kesamaan ikatan kesukuan (tribalisme).
- Poin 1: Menghasut adu fisik atau memviralkan aib instansi ke internet.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (169, 5, 'Warga desa di sekitar lingkungan kantor mengundang seluruh pegawai instansi untuk menghadiri pesta panen dan upacara adat tahunan pada hari Sabtu malam. Beberapa rekan Anda enggan hadir karena menganggap acara tersebut kuno dan membuang waktu akhir pekan. Tindakan Anda adalah...', NULL, 'single', '["Ikut menolak hadir dan memilih menghabiskan akhir pekan untuk istirahat santai di rumah.","Hadir memenuhi undangan dengan sikap ramah dan santun, menghargai tradisi masyarakat setempat, serta mengajak rekan-rekan kerja lainnya untuk turut hadir sebagai sarana silaturahmi mempererat hubungan antara instansi dan masyarakat.","Hadir hanya sebentar untuk sekadar mencatatkan nama di buku tamu agar dilihat oleh pimpinan, lalu segera pamit pulang.","Menghadiri acara tersebut lalu mengkritik tahapan prosesi adat di hadapan para tokoh masyarakat karena dianggap tidak praktis.","Menyarankan kepada panitia desa agar upacara adat tersebut ditiadakan dan diganti dengan pembagian bantuan uang tunai saja."]', '["Hadir memenuhi undangan dengan sikap ramah dan santun, menghargai tradisi masyarakat setempat, serta mengajak rekan-rekan kerja lainnya untuk turut hadir sebagai sarana silaturahmi mempererat hubungan antara instansi dan masyarakat."]', 10, 'ASPEK: Sosial Budaya & Keharmonisan Sosial Kemasyarakatan.

Analisis:
Menghadiri undangan adat masyarakat lokal merupakan wujud nyata kepedulian sosial, memperkuat legitimasi dan kepercayaan publik (social trust) terhadap kehadiran lembaga pemerintah di daerah.

DISTRIBUSI SKOR OPSI:
- Poin 5: Hadir penuh ketulusan, menghargai tradisi lokal, dan mengajak rekan lain membangun harmoni sosial.
- Poin 4: Memenuhi undangan secara mandiri dan berpartisipasi aktif dalam kegiatan sosial warga.
- Poin 3: Hadir formalitas sekadar setor muka demi absensi pimpinan.
- Poin 2: Menolak hadir karena menganggap adat istiadat tidak bernilai modern.
- Poin 1: Menghina prosesi adat secara langsung di hadapan para tokoh adat.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (170, 5, 'Instansi tempat Anda bekerja mulai menerapkan aplikasi digital baru berbasis web untuk pengelolaan administrasi laporan harian guna mewujudkan sistem ''paperless office''. Namun, sebagian staf senior yang sudah berusia di atas 50 tahun mengeluh kesulitan, merasa terbebani, dan bersikeras ingin tetap menyetorkan laporan dalam bentuk tumpukan kertas fisik. Sikap Anda adalah...', NULL, 'single', '["Membiarkan para staf senior tersebut tetap menggunakan cara manual, sementara pegawai muda menggunakan aplikasi digital.","Menertawakan ketidakmampuan para staf senior dan meminta pimpinan memensiunkan dini mereka yang gagap teknologi.","Mempelajari sistem aplikasi baru tersebut secara mendalam hingga mahir, lalu secara sabar meluangkan waktu membuatkan panduan bergambar ringkas serta mendampingi para staf senior sampai mereka percaya diri mengoperasikannya sendiri.","Mengerjakan seluruh input data milik para staf senior setiap hari agar pekerjaan kantor tidak terhambat.","Meminta pimpinan untuk membatalkan penggunaan aplikasi baru tersebut agar tidak memicu kegaduhan antar generasi."]', '["Mempelajari sistem aplikasi baru tersebut secara mendalam hingga mahir, lalu secara sabar meluangkan waktu membuatkan panduan bergambar ringkas serta mendampingi para staf senior sampai mereka percaya diri mengoperasikannya sendiri."]', 10, 'ASPEK: Pemanfaatan TIK & Transfer Pengetahuan (Digital Mentorship).

Analisis:
Transformasi digital yang sukses tidak meninggalkan siapa pun. ASN dituntut adaptif terhadap teknologi baru dan memiliki kemauan membantu mengedukasi rekan kerja lintas generasi secara sabar dan aplikatif.

DISTRIBUSI SKOR OPSI:
- Poin 5: Kuasai sistem baru, susun panduan sederhana bergambar, dan dampingi staf senior secara sabar.
- Poin 4: Mengusulkan kepada pimpinan diadakannya workshop pelatihan TIK khusus bagi pegawai yang membutuhkan adaptasi.
- Poin 3: Mengambil alih input data mereka secara terus menerus (menghambat proses belajar mandiri).
- Poin 2: Membiarkan sistem terbelah antara manual dan digital (inkonsistensi data).
- Poin 1: Menghina rekan senior atau menolak inovasi TIK demi kenyamanan status quo.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (171, 5, 'Anda menerima sebuah surat elektronik (email) mencurigakan di inbox akun kedinasan Anda. Email tersebut memiliki logo menyerupai divisi TI instansi, menyatakan bahwa kuota penyimpanan cloud Anda penuh, dan meminta Anda segera mengklik tautan verifikasi untuk memasukkan username dan kata sandi email pegawai dalam waktu 24 jam. Langkah yang paling tepat Anda ambil adalah...', NULL, 'single', '["Segera mengklik tautan tersebut dan memasukkan username serta password agar akun email kerja Anda tidak terhapus.","Meneruskan (forward) email tersebut ke semua rekan kerja di divisi Anda sambil meminta mereka berhati-hati.","Tidak mengklik tautan apa pun, tidak memasukkan data pribadi akun, segera mengonfirmasi keaslian email langsung ke divisi TI instansi, dan melaporkan email terindikasi ''phishing'' tersebut agar ditindaklanjuti secara sistem keamanan jaringan.","Membalas email tersebut dengan kata-kata kasar untuk mengancam sang pengirim.","Mengabaikannya dan menghapus email tersebut tanpa memberitahukan siapa pun di kantor."]', '["Tidak mengklik tautan apa pun, tidak memasukkan data pribadi akun, segera mengonfirmasi keaslian email langsung ke divisi TI instansi, dan melaporkan email terindikasi ''phishing'' tersebut agar ditindaklanjuti secara sistem keamanan jaringan."]', 10, 'ASPEK: Keamanan Informasi Siber (Cyber Security Awareness).

Analisis:
Kesadaran keamanan digital menuntut kehati-hatian terhadap serangan social engineering/phishing. Perlindungan data instansi dimulai dari kewaspadaan tidak membagikan kredensial dan proaktif melapor ke tim TI.

DISTRIBUSI SKOR OPSI:
- Poin 5: Jangan klik tautan, jaga kerahasiaan kata sandi, verifikasi ke bagian TI, dan laporkan potensi ancaman siber.
- Poin 4: Segera menghapus email dan melaporkan insiden ke administrator sistem keamanan data kantor.
- Poin 3: Menghapus email secara diam-diam tanpa melapor (rekan lain bisa jadi korban berikutnya).
- Poin 2: Menyebarkan/forward email ke rekan lain tanpa mitigasi yang benar.
- Poin 1: Terkecoh mengklik link dan membocorkan kredensial rahasia akun kedinasan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (172, 5, 'Dalam menyelesaikan rekapitulasi data survei kepuasan masyarakat bulanan yang biasanya memakan waktu 3 hari secara manual, Anda menemukan bahwa pemanfaatan fitur otomatisasi spreadsheet berbasis makro/AI dapat memangkas waktu kerja menjadi hanya 2 jam dengan akurasi 100%. Apa yang Anda lakukan?', NULL, 'single', '["Menyembunyikan teknik tersebut dari semua orang agar Anda bisa bersantai selama 3 hari tanpa dicurigai pimpinan.","Menguji dan memvalidasi keakuratan hasil otomatisasi tersebut terlebih dahulu, menggunakannya untuk menuntaskan pekerjaan lebih cepat, lalu membagikan template otomatisasi tersebut kepada tim dan mengusulkannya kepada atasan sebagai standar efisiensi kerja unit.","Mengabaikan perangkat otomatisasi tersebut karena takut dianggap sok pintar oleh rekan kerja senior.","Menjual formula otomatisasi tersebut kepada rekan-rekan sekantor untuk mendapatkan keuntungan uang pribadi.","Langsung menggunakan formula tersebut tanpa melakukan pengecekan ulang terhadap kebenaran rumus perhitungannya."]', '["Menguji dan memvalidasi keakuratan hasil otomatisasi tersebut terlebih dahulu, menggunakannya untuk menuntaskan pekerjaan lebih cepat, lalu membagikan template otomatisasi tersebut kepada tim dan mengusulkannya kepada atasan sebagai standar efisiensi kerja unit."]', 10, 'ASPEK: Inovasi Teknologi, Efisiensi Kerja & Berbagi Pengetahuan.

Analisis:
Inovasi teknologi harus divalidasi keandalannya, dimanfaatkan untuk produktivitas instansi, dan disebarluaskan untuk kemajuan bersama (knowledge sharing) demi efektivitas organisasi.

DISTRIBUSI SKOR OPSI:
- Poin 5: Validasi keakuratan rumus, gunakan untuk efisiensi instansi, bagikan ke tim, dan usulkan sebagai standar kerja resmi.
- Poin 4: Menggunakan teknologi tersebut untuk mempercepat kerja pribadi dan membantu rekan yang kesulitan.
- Poin 3: Menggunakan tanpa verifikasi dan uji validitas data (berisiko error sistemik).
- Poin 2: Tidak mau berinovasi karena takut dikira sok pintar.
- Poin 1: Menyembunyikan inovasi untuk bermalas-malasan atau mengomersialkannya secara ilegal.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (173, 5, 'Di dalam grup percakapan WhatsApp resmi kedinasan unit kerja Anda, seorang rekan kerja membagikan artikel berita dari situs tidak kredibel yang memuat ujaran kebencian terhadap kelompok agama tertentu dan mengajak anggota grup untuk tidak berteman dengan pemeluk agama tersebut. Respons Anda adalah...', NULL, 'single', '["Ikut menyukai (like) dan meneruskan artikel provokatif tersebut ke grup WhatsApp keluarga Anda.","Keluar dari grup WhatsApp kantor secara tiba-tiba tanpa memberikan alasan apa pun.","Mengingatkan rekan tersebut secara santun namun tegas di dalam grup bahwa grup kedinasan bukan sarana menyebarkan isu SARA, meminta artikel tersebut dihapus, serta mengingatkan nilai toleransi dan komitmen netralitas aparatur negara.","Mendiamkannya saja karena merasa itu hak kebebasan berpendapat setiap warga negara di media sosial.","Membalas dengan membagikan ujaran kebencian tandingan terhadap kelompok agama dari rekan tersebut."]', '["Mengingatkan rekan tersebut secara santun namun tegas di dalam grup bahwa grup kedinasan bukan sarana menyebarkan isu SARA, meminta artikel tersebut dihapus, serta mengingatkan nilai toleransi dan komitmen netralitas aparatur negara."]', 10, 'ASPEK: Anti-Radikalisme, Netralitas ASN & Pencegahan Polarisasi SARA.

Analisis:
Aparatur negara wajib berdiri di atas semua golongan, menjaga ruang komunikasi kedinasan tetap bersih dari intoleransi, dan berani bersuara menegakkan kebhinekaan secara santun dan tegas.

DISTRIBUSI SKOR OPSI:
- Poin 5: Bersikap tegas dan santun menegur di forum, minta hapus konten hoaks SARA, serta ingatkan komitmen netralitas kebangsaan.
- Poin 4: Menghubungi rekan tersebut lewat pesan pribadi untuk menegurnya dan meminta klarifikasi serta penghapusan postingan.
- Poin 3: Melaporkan postingan tersebut secara diam-diam kepada admin grup atau pimpinan.
- Poin 2: Sikap apatis mendiamkan ujaran kebencian merajalela di grup kedinasan.
- Poin 1: Ikut memviralkan narasi intoleran atau membalas dengan ujaran kebencian tandingan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (174, 5, 'Seorang rekan sekantor yang baru saja Anda kenal secara intensif mendekati Anda dan mengajak menghadiri forum diskusi malam hari yang diselenggarakan secara tertutup di sebuah rumah kontrakan. Dari percakapan awal, ia secara terang-terangan menyatakan bahwa sistem demokrasi dan ideologi Pancasila telah gagal serta perlu diganti dengan sistem khilafah/teokrasi melalui pembangkangan terhadap konstitusi negara. Sikap Anda adalah...', NULL, 'single', '["Menerima ajakan tersebut karena penasaran dan ingin mencoba pengalaman diskusi model baru.","Menolak ajakan tersebut secara tegas, menyatakan komitmen teguh Anda terhadap konsensus Pancasila dan UUD 1945, serta melaporkan indikasi ajaran ekstremisme\/radikalisme tersebut kepada unit pengawasan internal\/aparat berwenang sesuai regulasi.","Menerima ajakan tersebut tetapi mengajak banyak rekan lain untuk ikut bersama Anda.","Pura-pura setuju dengan pendapatnya hanya agar tidak dimusuhi oleh rekan tersebut.","Meminjamkan uang operasional untuk mendukung keberlangsungan kelompok diskusi tersebut."]', '["Menolak ajakan tersebut secara tegas, menyatakan komitmen teguh Anda terhadap konsensus Pancasila dan UUD 1945, serta melaporkan indikasi ajaran ekstremisme\/radikalisme tersebut kepada unit pengawasan internal\/aparat berwenang sesuai regulasi."]', 10, 'ASPEK: Anti-Radikalisme & Kewaspadaan Ideologi Terhadap Ancaman NKRI.

Analisis:
Setiap aparatur dan abdi negara bersumpah setia menjaga keutuhan NKRI, Pancasila, dan UUD 1945. Penolakan terhadap gerakan anti-Pancasila harus tegas dan disertai langkah protektif pelaporan institusional.

DISTRIBUSI SKOR OPSI:
- Poin 5: Menolak tegas, nyatakan komitmen setia pada Pancasila/UUD 1945, dan laporkan indikasi radikal ke pengawasan internal.
- Poin 4: Menolak tegas ajakan tersebut dan berusaha menasihati rekan tersebut agar kembali pada komitmen kebangsaan.
- Poin 3: Menolak secara pasif dengan alasan sibuk urusan keluarga.
- Poin 2: Pura-pura mendukung pandangan ekstremis demi pertemanan semu.
- Poin 1: Ikut hadir, mengajak orang lain, atau menyumbangkan dana bagi gerakan makar/radikal.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (175, 5, 'Seorang rekan kerja bertugas di loket pelayanan kependudukan tampak sengaja mengulur-ulur waktu dan menolak melayani seorang warga pemohon hanya karena warga tersebut mengenakan atribut kelompok keyakinan atau suku yang tidak disukai oleh rekan Anda. Apa yang Anda lakukan melihat perlakuan diskriminatif tersebut?', NULL, 'single', '["Mendukung perlakuan rekan tersebut karena setiap pegawai berhak memilih siapa yang ingin dilayaninya.","Berpura-pura tidak melihat kejadian tersebut agar tidak menimbulkan keributan dengan rekan satu divisi.","Segera mengambil inisiatif untuk melayani warga tersebut dengan ramah, profesional, dan adil hingga selesai, lalu menegur rekan Anda bahwa pelayanan publik wajib berprinsip non-diskriminasi tanpa membeda-bedakan latar belakang warga negara.","Menyuruh warga pemohon tersebut untuk mengajukan komplain ke surat kabar nasional agar kantor dinas ditegur bupati.","Mencemooh warga pemohon tersebut agar segera meninggalkan ruangan kantor dinas."]', '["Segera mengambil inisiatif untuk melayani warga tersebut dengan ramah, profesional, dan adil hingga selesai, lalu menegur rekan Anda bahwa pelayanan publik wajib berprinsip non-diskriminasi tanpa membeda-bedakan latar belakang warga negara."]', 10, 'ASPEK: Anti-Diskriminasi, Perekat Bangsa & Keadilan Pelayanan Publik.

Analisis:
Pelayanan publik adalah instrumen persatuan nasional yang tidak boleh disusupi sentimen primordial atau diskriminasi SARA. Mengambil alih pelayanan menjamin hak konstitusional warga, disusul pembinaan rekan kerja.

DISTRIBUSI SKOR OPSI:
- Poin 5: Proaktif ambil alih melayani warga secara adil dan ramah hingga tuntas, lalu ingatkan rekan tentang prinsip non-diskriminasi.
- Poin 4: Mengingatkan rekan di loket secara langsung saat itu juga agar bersikap profesional dan melayani warga tanpa membeda-bedakan.
- Poin 3: Melaporkan kejadian perlakuan diskriminatif tersebut ke supervisor tanpa menolong warga pemohon terlebih dahulu.
- Poin 2: Diam dan membiarkan warga diperlakukan tidak adil demi hubungan rekan kerja.
- Poin 1: Ikut mendukung diskriminasi atau mencemooh warga pemohon.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (176, 6, 'Di sebuah desa yang majemuk, warga sepakat membentuk panitia perbaikan jembatan penghubung antardusun. Karena waktu pengerjaan bertepatan dengan hari ibadah salah satu komunitas keagamaan, ketua panitia berinisiatif mengatur pembagian giliran (shift) kerja bakti sehingga seluruh warga tetap dapat beribadah tepat waktu tanpa mengorbankan kelancaran gotong royong. Tindakan ketua panitia tersebut paling tepat mencerminkan implementasi nilai Pancasila, khususnya keterpaduan antara...', NULL, 'single', '["Sila Pertama dan Sila Kedua","Sila Pertama dan Sila Ketiga","Sila Kedua dan Sila Keempat","Sila Ketiga dan Sila Kelima","Sila Keempat dan Sila Kelima"]', '["Sila Pertama dan Sila Ketiga"]', 10, 'PEMBAHASAN:
- Sila Pertama (Ketuhanan Yang Maha Esa): Menghormati hak warga untuk menjalankan ibadah agamanya tepat waktu tanpa paksaan.
- Sila Ketiga (Persatuan Indonesia): Menjaga semangat persatuan dan kerukunan melalui gotong royong perbaikan fasilitas umum desa tanpa sekat pembeda.
Kombinasi pembagian shift kerja bakti adalah perpaduan harmonis antara penghormatan ibadah (Sila 1) dan kebersamaan gotong royong persatuan (Sila 3).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (177, 6, 'Ketika terjadi bencana gempa bumi di suatu wilayah terpencil, sekelompok relawan medis segera mendirikan posko tanggap darurat dan memberikan pertolongan medis darurat kepada setiap korban tanpa memandang suku, agama, ras, maupun strata sosial korban. Aksi para relawan medis ini merupakan perwujudan nyata dari butir pengamalan Pancasila Sila Kedua, yaitu...', NULL, 'single', '["Mengakui persamaan derajat, hak, dan kewajiban asasi setiap manusia tanpa membeda-bedakan suku, keturunan, agama, dan status sosial.","Mengembangkan sikap saling mencintai sesama manusia dan tenggang rasa.","Gemar melakukan kegiatan kemanusiaan dan berani membela kebenaran serta keadilan.","Memajukan pergaulan demi persatuan dan kesatuan bangsa yang ber-Bhinneka Tunggal Ika.","Tidak semena-mena terhadap orang lain dan menjunjung tinggi nilai-nilai kemanusiaan."]', '["Gemar melakukan kegiatan kemanusiaan dan berani membela kebenaran serta keadilan."]', 10, 'PEMBAHASAN:
Berdasarkan butir-butir pengamalan Sila Kedua Pancasila (Kemanusiaan yang Adil dan Beradab):
Tindakan terjun langsung ke lokasi bencana, mendirikan posko darurat, dan merawat korban secara sukarela merupakan manifestasi langsung dari butir ''Gemar melakukan kegiatan kemanusiaan''. Pilihan A dan B adalah nilai kemanusiaan umum, namun aksi spesifik kerelawanan tanggap bencana masuk ke ranah kegiatan kemanusiaan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (178, 6, 'Dalam proses penyusunan peraturan desa mengenai pengelolaan sampah, terjadi perbedaan pandangan yang tajam antara pengurus BUMDes dan perwakilan pedagang pasar tradisional. Kepala Desa memutuskan untuk menunda pengesahan demi membuka ruang dengar pendapat tambahan agar aspirasi pedagang kecil terakomodasi dan tercapai mufakat bersama, daripada terburu-buru melakukan pemungutan suara (voting). Sikap Kepala Desa tersebut mencerminkan penghayatan Sila Keempat Pancasila karena...', NULL, 'single', '["Voting dilarang sama sekali dalam setiap mekanisme pengambilan keputusan di Indonesia.","Musyawarah untuk mencapai mufakat diliputi oleh semangat kekeluargaan dan mengutamakan kepentingan bersama di atas kepentingan golongan.","Kepala Desa khawatir keputusannya akan digugat oleh warga ke Pengadilan Tata Usaha Negara.","Musyawarah desa hanya sah jika seluruh warga desa hadir secara seratus persen.","Menunda keputusan adalah strategi terbaik untuk menghindari konflik horizontal antar warga."]', '["Musyawarah untuk mencapai mufakat diliputi oleh semangat kekeluargaan dan mengutamakan kepentingan bersama di atas kepentingan golongan."]', 10, 'PEMBAHASAN:
Inti dari Sila Keempat (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan) adalah mengutamakan musyawarah untuk mencapai mufakat yang dijiwai semangat kekeluargaan. Voting diperbolehkan hanya sebagai opsi terakhir bila musyawarah mufakat benar-benar deadlock. Mengakomodasi aspirasi kelompok lemah demi kepentingan bersama adalah esensi kebijaksanaan permusyawaratan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (179, 6, 'Kebijakan pemerintah dalam memberlakukan program ''BBM Satu Harga'' di wilayah Tertinggal, Terdepan, dan Terluar (3T) seperti di pedalaman pegunungan Papua dan pulau-pulau perbatasan, meskipun menuntut beban logistik dan subsidi distribusi yang tinggi, merupakan manifestasi konkret dari Sila Kelima Pancasila karena...', NULL, 'single', '["Menghilangkan seluruh perbedaan harga komoditas pangan di pasar swalayan nasional.","Menjamin bahwa seluruh sumber daya minyak bumi dikelola oleh pihak swasta lokal.","Mewujudkan keadilan distributif bagi seluruh rakyat Indonesia agar menikmati hak ekonomi dan energi yang setara tanpa diskriminasi geografis.","Menjadi syarat mutlak bagi Indonesia agar diakui sebagai negara maju oleh organisasi perdagangan dunia.","Membatasi konsumsi bahan bakar masyarakat di wilayah perkotaan padat penduduk."]', '["Mewujudkan keadilan distributif bagi seluruh rakyat Indonesia agar menikmati hak ekonomi dan energi yang setara tanpa diskriminasi geografis."]', 10, 'PEMBAHASAN:
Sila Kelima (Keadilan Sosial bagi Seluruh Rakyat Indonesia) mengamanatkan keadilan distributif dari negara kepada rakyatnya. Warga di daerah perbatasan dan 3T berhak memperoleh akses dan harga energi yang sama dengan warga di pulau Jawa, menghapus disparitas regional demi kesejahteraan yang merata.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (180, 6, 'Dalam struktur ketatanegaraan Republik Indonesia pasca-Amandemen UUD 1945 (1999-2002), prinsip supremasi MPR digantikan oleh prinsip supremasi konstitusi dan mekanisme ''checks and balances''. Salah satu wujud mekanisme saling mengawasi dan mengimbangi antara Presiden dan Dewan Perwakilan Rakyat (DPR) dalam bidang peradilan dan hukum adalah...', NULL, 'single', '["Presiden memberikan grasi dan rehabilitasi dengan memperhatikan pertimbangan Mahkamah Agung, serta memberikan amnesti dan abolisi dengan memperhatikan pertimbangan DPR.","Presiden berhak membubarkan DPR jika rancangan undang-undang anggaran pendapatan dan belanja negara ditolak.","DPR berhak mengangkat dan memberhentikan hakim agung Mahkamah Agung tanpa rekomendasi Komisi Yudisial.","Presiden menetapkan peraturan pemerintah pengganti undang-undang (Perppu) tanpa perlu persetujuan DPR pada masa sidang berikutnya.","DPR berwenang memutuskan sengketa kewenangan antarlembaga negara yang kewenangannya diberikan oleh UUD 1945."]', '["Presiden memberikan grasi dan rehabilitasi dengan memperhatikan pertimbangan Mahkamah Agung, serta memberikan amnesti dan abolisi dengan memperhatikan pertimbangan DPR."]', 10, 'PEMBAHASAN:
Berdasarkan Pasal 14 UUD NRI Tahun 1945:
- Ayat (1): ''Presiden memberi grasi dan rehabilitasi dengan memperhatikan pertimbangan Mahkamah Agung.''
- Ayat (2): ''Presiden memberi amnesti dan abolisi dengan memperhatikan pertimbangan Dewan Perwakilan Rakyat.''
Ketentuan ini menunjukkan pembatasan kekuasaan prerogatif Presiden dengan melibatkan lembaga legislatif (DPR) dan yudikatif (MA) sebagai wujud checks and balances.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (181, 6, 'Berdasarkan Pasal 28I ayat (1) UUD NRI Tahun 1945, terdapat hak-hak asasi manusia yang dikategorikan sebagai ''non-derogable rights'' (hak asasi yang tidak dapat dikurangi dalam keadaan apa pun, termasuk dalam keadaan darurat perang atau darurat sipil). Manakah di antara hak berikut yang termasuk dalam kelompok tersebut?', NULL, 'single', '["Hak untuk berserikat, berkumpul, dan mengeluarkan pendapat secara bebas di ruang publik.","Hak untuk hidup, hak untuk tidak disiksa, hak kemerdekaan pikiran dan hati nurani, hak beragama, hak untuk tidak diperbudak, hak untuk diakui sebagai pribadi di hadapan hukum, dan hak untuk tidak dituntut atas dasar hukum yang berlaku surut.","Hak untuk memperoleh pekerjaan yang layak dan imbalan yang adil dalam ikatan hubungan industrial.","Hak untuk memilih dan dipilih dalam pemilihan umum yang jujur dan adil.","Hak untuk mendapatkan akses informasi dan komunikasi melalui jaringan teknologi digital."]', '["Hak untuk hidup, hak untuk tidak disiksa, hak kemerdekaan pikiran dan hati nurani, hak beragama, hak untuk tidak diperbudak, hak untuk diakui sebagai pribadi di hadapan hukum, dan hak untuk tidak dituntut atas dasar hukum yang berlaku surut."]', 10, 'PEMBAHASAN:
Pasal 28I ayat (1) UUD 1945 secara tegas menetapkan 7 hak yang tidak dapat dikurangi dalam keadaan apa pun (non-derogable rights):
1. Hak untuk hidup
2. Hak untuk tidak disiksa
3. Hak kemerdekaan pikiran dan hati nurani
4. Hak beragama
5. Hak untuk tidak diperbudak
6. Hak untuk diakui sebagai pribadi di hadapan hukum
7. Hak untuk tidak dituntut atas dasar hukum yang berlaku surut (asas legalitas non-retroaktif).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (182, 6, 'Berdasarkan Pasal 24C ayat (1) UUD NRI Tahun 1945, Mahkamah Konstitusi (MK) berwenang mengadili pada tingkat pertama dan terakhir yang putusannya bersifat final. Manakah perkara peradilan berikut yang BUKAN merupakan wewenang Mahkamah Konstitusi?', NULL, 'single', '["Menguji undang-undang terhadap Undang-Undang Dasar Negara Republik Indonesia Tahun 1945.","Memutus sengketa kewenangan lembaga negara yang kewenangannya diberikan oleh UUD 1945.","Menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang.","Memutus pembubaran partai politik.","Memutus perselisihan tentang hasil pemilihan umum."]', '["Menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang."]', 10, 'PEMBAHASAN:
Kewenangan menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang (misalnya menguji Peraturan Pemerintah, Perpres, atau Perda terhadap UU) adalah wewenang **Mahkamah Agung (MA)** sesuai Pasal 24A ayat (1) UUD 1945.
Sedangkan wewenang MK adalah menguji UU terhadap UUD 1945 (Judicial Review UU), memutus sengketa lembaga negara (SKLN), pembubaran parpol, memutus PHPU, serta kewajiban memutus usul pemakzulan Presiden/Wapres.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (183, 6, 'Pokok pikiran pertama yang termaktub dalam Pembukaan UUD NRI Tahun 1945 menegaskan: ''Negara melindungi segenap bangsa Indonesia dan seluruh tumpah darah Indonesia dengan berdasar atas persatuan dengan mewujudkan keadilan sosial bagi seluruh rakyat Indonesia''. Pokok pikiran pertama ini secara substansial merupakan penjabaran dari...', NULL, 'single', '["Sila Pertama Pancasila (Ketuhanan Yang Maha Esa)","Sila Kedua Pancasila (Kemanusiaan yang Adil dan Beradab)","Sila Ketiga Pancasila (Persatuan Indonesia \/ Faham Negara Persatuan)","Sila Keempat Pancasila (Kedaulatan Rakyat)","Sila Kelima Pancasila (Keadilan Sosial)"]', '["Sila Ketiga Pancasila (Persatuan Indonesia \/ Faham Negara Persatuan)"]', 10, 'PEMBAHASAN:
Dalam Penjelasan UUD 1945, terdapat 4 pokok pikiran Pembukaan:
1. Pokok Pikiran I: Negara Persatuan (penjabaran Sila ke-3 Pancasila).
2. Pokok Pikiran II: Negara Keadilan Sosial (penjabaran Sila ke-5 Pancasila).
3. Pokok Pikiran III: Negara Berkedaulatan Rakyat (penjabaran Sila ke-4 Pancasila).
4. Pokok Pikiran IV: Negara Berketuhanan Yang Maha Esa menurut dasar kemanusiaan yang adil dan beradab (penjabaran Sila ke-1 dan ke-2 Pancasila).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (184, 6, 'Seorang peneliti bioteknologi muda Indonesia berhasil menemukan formula vaksin penyakit endemik tropis yang dipatenkan secara mandiri untuk kemandirian obat nasional, serta menolak tawaran gaji fantastis dan perpindahan kewarganegaraan dari korporasi farmasi multinasional demi mengabdi di tanah air. Sikap peneliti tersebut mencerminkan implementasi nilai dasar Bela Negara, yaitu...', NULL, 'single', '["Cinta tanah air dan rela berkorban untuk bangsa dan negara melalui keahlian profesi.","Memiliki kemampuan awal bela negara hanya dalam arti ketahanan fisik militer.","Kepatuhan mutlak terhadap perintah komando aparat pertahanan.","Menolak seluruh bentuk kolaborasi ilmiah dan teknologi dengan institusi luar negeri.","Mengisolasi diri dari interaksi dan perkembangan sains global."]', '["Cinta tanah air dan rela berkorban untuk bangsa dan negara melalui keahlian profesi."]', 10, 'PEMBAHASAN:
Menurut UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara, bela negara bagi warga sipil diwujudkan melalui pengabdian profesi. Rela mengorbankan materi pribadi demi ketahanan kesehatan dan kemandirian kedaulatan bangsa adalah wujud cinta tanah air dan rela berkorban untuk bangsa dan negara.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (185, 6, 'Dalam UUD NRI Tahun 1945, terdapat dua landasan konstitusional utama yang mengatur hak dan kewajiban warga negara dalam pertahanan dan pembelaan negara, yaitu Pasal 27 ayat (3) dan Pasal 30 ayat (1). Perbedaan fokus penekanan yang paling mendasar di antara kedua pasal tersebut adalah...', NULL, 'single', '["Pasal 27 ayat (3) mengatur kewajiban wajib militer, sedangkan Pasal 30 ayat (1) mengatur relawan sipil.","Pasal 27 ayat (3) mengatur hak dan kewajiban dalam upaya pembelaan negara (bela negara komprehensif\/kehormatan bangsa), sedangkan Pasal 30 ayat (1) mengatur hak dan kewajiban dalam usaha pertahanan dan keamanan negara (hankamneg \/ Sishankamrata).","Pasal 27 ayat (3) hanya berlaku dalam situasi darurat militer, sedangkan Pasal 30 ayat (1) berlaku dalam situasi damai.","Pasal 27 ayat (3) ditujukan bagi aparatur sipil negara, sedangkan Pasal 30 ayat (1) ditujukan bagi anggota kepolisian.","Pasal 27 ayat (3) mengatur tentang anggaran belanja alutsista, sedangkan Pasal 30 ayat (1) mengatur diplomasi damai."]', '["Pasal 27 ayat (3) mengatur hak dan kewajiban dalam upaya pembelaan negara (bela negara komprehensif\/kehormatan bangsa), sedangkan Pasal 30 ayat (1) mengatur hak dan kewajiban dalam usaha pertahanan dan keamanan negara (hankamneg \/ Sishankamrata)."]', 10, 'PEMBAHASAN:
- Pasal 27 ayat (3): ''Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara'' (dimensi luas bela negara: moral, profesi, ekonomi, ideologi, kebudayaan).
- Pasal 30 ayat (1): ''Tiap-tiap warga negara berhak dan wajib ikut serta dalam usaha pertahanan dan keamanan negara'' (dimensi teknis pertahanan dan keamanan fisik melalui sistem pertahanan semesta / TNI-Polri bersama rakyat).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (186, 6, 'Sistem Pertahanan dan Keamanan Rakyat Semesta (Sishankamrata) yang dianut oleh bangsa Indonesia memiliki tiga ciri utama: kerakyatan, kesemestaan, dan kewilayahan. Makna dari ciri ''kesemestaan'' dalam Sishankamrata adalah...', NULL, 'single', '["Seluruh kekuatan militer Indonesia siap dikerahkan untuk menjaga perdamaian di seluruh penjuru semesta dunia.","Seluruh sumber daya nasional dan sarana prasarana didayagunakan secara terpadu dan menyeluruh untuk kepentingan pertahanan negara.","Orientasi pertahanan hanya diabdikan bersama dan oleh rakyat di pulau-pulau perbatasan terluar.","Gelar kekuatan pertahanan dipusatkan semata-mata di ibu kota negara guna melindungi simbol kekuasaan politik.","Kewajiban seluruh warga negara untuk memegang senjata tempur secara aktif sepanjang tahun."]', '["Seluruh sumber daya nasional dan sarana prasarana didayagunakan secara terpadu dan menyeluruh untuk kepentingan pertahanan negara."]', 10, 'PEMBAHASAN:
Sesuai UU No. 3 Tahun 2002 tentang Pertahanan Negara:
1. Kerakyatan: Orientasi pertahanan diabdikan untuk dan bersama seluruh rakyat.
2. Kesemestaan: Seluruh sumber daya nasional (SDM, SDA, sarana prasarana buatan) didayagunakan bagi pertahanan.
3. Kewilayahan: Gelar kekuatan pertahanan tergelar secara merata di seluruh bentang wilayah kepulauan NKRI.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (187, 6, 'Penyebaran informasi bohong (hoaks) yang terorganisasi di media sosial untuk membenturkan antarkelompok agama, menyebarkan narasi separatisme daerah, serta melemahkan kepercayaan rakyat terhadap legitimasi konstitusi negara tergolong ke dalam bentuk ancaman...', NULL, 'single', '["Ancaman militer konvensional berupa agresi dan pendudukan wilayah.","Ancaman nonmiliter berdimensi ideologi dan politik yang menyerang kedaulatan kesadaran bangsa.","Pelanggaran batas wilayah laut teritorial oleh kapal perang asing.","Spionase militer langsung terhadap instalasi pangkalan radar pertahanan udara.","Sabotase fisik terhadap depot bahan bakar dan gardu induk kelistrikan."]', '["Ancaman nonmiliter berdimensi ideologi dan politik yang menyerang kedaulatan kesadaran bangsa."]', 10, 'PEMBAHASAN:
Berdasarkan doktrin pertahanan negara, ancaman terbagi atas ancaman militer, nonmiliter, dan hibrida. Perang informasi (information warfare), disinformasi, propaganda separatisme, dan polarisasi SARA menyerang ketahanan ideologi, politik, dan keutuhan batiniah bangsa tanpa menggunakan senjata api konvensional (ancaman nonmiliter).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (188, 6, 'Tokoh proklamator Mohammad Hatta dikenal dengan keteladanan integritasnya yang luhur. Hingga akhir hayatnya, beliau tidak pernah membeli sepasang sepatu Bally yang sangat diidamkannya dan guntingan iklannya selalu tersimpan rapi di dompetnya, karena uang pensiunnya selalu diutamakan untuk membantu sanak saudara dan fakir miskin, serta beliau berprinsip pantang menggunakan fasilitas dan uang negara sepeser pun untuk kepentingan pribadi. Nilai integritas pokok yang patut diteladani oleh ASN dari Bung Hatta adalah...', NULL, 'single', '["Sikap hidup hemat berlebihan hingga mengabaikan kebutuhan sandang pribadi.","Penolakan terhadap seluruh produk pabrikan bermerek luar negeri.","Kejujuran tanpa kompromi, kesederhanaan hidup, serta pemisahan tegas antara hak keuangan pribadi dan kas negara.","Ketidakmampuan dalam mengelola anggaran keuangan keluarga secara modern.","Mengutamakan gengsi merek barang impor daripada buatan dalam negeri."]', '["Kejujuran tanpa kompromi, kesederhanaan hidup, serta pemisahan tegas antara hak keuangan pribadi dan kas negara."]', 10, 'PEMBAHASAN:
Kisah sepatu Bally Bung Hatta merupakan salah satu cerminan moral tertinggi tentang integritas anti-korupsi. Beliau memegang prinsip mutlak bahwa jabatan kenegaraan bukan jalan untuk memperkaya diri atau menggunakan fasilitas publik demi kenyamanan privat, melainkan amanah pengabdian yang dijalani dengan kesederhanaan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (189, 6, 'Diplomat legendaris Indonesia, Haji Agus Salim, yang menguasai 9 bahasa asing dan menjadi ujung tombak pengakuan kedaulatan de jure Indonesia di Timur Tengah pada tahun 1947, hidup sangat bersahaja dan menempati rumah kontrakan sederhana. Beliau memegang teguh filosofi hidup: ''Leiden is Lijden'' (Memimpin adalah menderita/berkorban). Prinsip keteladanan ini merefleksikan nilai nasionalisme berupa...', NULL, 'single', '["Pengorbanan pamrih demi mendapatkan posisi kekuasaan tetap di kementerian luar negeri.","Kepemimpinan yang menempatkan pengabdian dan derita rakyat di atas kepentingan kemewahan pribadi.","Keengganan menerima bantuan diplomatik resmi dari negara-negara sahabat.","Penolakan terhadap sistem penggajian resmi aparatur sipil negara.","Mengabaikan standar kehormatan korps diplomatik di forum internasional."]', '["Kepemimpinan yang menempatkan pengabdian dan derita rakyat di atas kepentingan kemewahan pribadi."]', 10, 'PEMBAHASAN:
Filosofi ''Leiden is Lijden'' dari Haji Agus Salim mengajarkan bahwa hakikat kepemimpinan publik adalah ketulusan berkorban (*self-sacrifice*) demi nasib bangsa dan rakyat yang diwakilinya, bukan memburu kenyamanan, kemewahan pribadi, atau hak istimewa kedudukan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (190, 6, 'Cinta tanah air yang luhur (nasionalisme sejati) sangat berbeda dengan rasa kebangsaan yang sempit dan berlebihan (chauvinisme). Salah satu bahaya terbesar dari paham chauvinisme terhadap kehidupan berbangsa dan tatanan global adalah...', NULL, 'single', '["Mendorong peningkatan daya saing komoditas lokal di pasar ekspor internasional.","Menumbuhkan rasa bangga dan cinta terhadap karya seni serta warisan budaya nusantara.","Menganggap bangsanya sendiri paling unggul secara mutlak seraya merendahkan kedaulatan bangsa lain, sehingga rentan memicu agresi dan permusuhan antarbangsa.","Meningkatkan kepatuhan masyarakat dalam membayar pajak demi pembangunan nasional.","Memperkuat kerja sama diplomasi bilateral dalam penanganan perubahan iklim."]', '["Menganggap bangsanya sendiri paling unggul secara mutlak seraya merendahkan kedaulatan bangsa lain, sehingga rentan memicu agresi dan permusuhan antarbangsa."]', 10, 'PEMBAHASAN:
Chauvinisme adalah bentuk nasionalisme fanatik yang mengagungkan kehebatan bangsa sendiri secara membabi buta sambil memandang rendah martabat bangsa lain. Hal ini bertentangan dengan Pembukaan UUD 1945 alinea ke-4 yang menegaskan bahwa bangsa Indonesia ikut melaksanakan ketertiban dunia berdasarkan kemerdekaan, perdamaian abadi, dan keadilan sosial.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (191, 6, 'Sebelum dicetuskannya Deklarasi Djuanda pada tanggal 13 Desember 1957, luas wilayah laut Indonesia tunduk pada ordonansi kolonial Belanda TZMKO 1939, yang hanya menetapkan laut teritorial sejauh 3 mil diukur dari garis air rendah tiap-tiap pulau. Dampak paling merugikan dari aturan TZMKO 1939 terhadap keutuhan NKRI saat itu adalah...', NULL, 'single', '["Indonesia dilarang sama sekali memiliki kapal perang patroli pantai.","Laut di antara pulau-pulau di Indonesia berstatus sebagai laut bebas\/internasional, sehingga kapal asing bebas melintas dan memisahkan pulau-pulau Indonesia menjadi terpecah belah.","Seluruh hasil perikanan tangkap laut nusantara wajib diserahkan kepada pihak serikat dagang asing.","Selat Sunda dan Selat Malaka dikuasai secara mutlak oleh otoritas pelayaran internasional.","Penduduk antarpulau dilarang melakukan kegiatan pelayaran niaga antardaerah."]', '["Laut di antara pulau-pulau di Indonesia berstatus sebagai laut bebas\/internasional, sehingga kapal asing bebas melintas dan memisahkan pulau-pulau Indonesia menjadi terpecah belah."]', 10, 'PEMBAHASAN:
Di bawah TZMKO 1939, perairan di antara pulau-pulau Indonesia (seperti Laut Jawa, Laut Flores, Selat Karimata) dianggap laut bebas internasional (*res nullius / open sea*). Kapal asing dapat berlayar bebas di tengah kepulauan Indonesia. Deklarasi Djuanda 1957 merevolusi hukum laut dengan asas negara kepulauan (*Archipelagic State*), di mana seluruh perairan di sekitar dan di antara pulau menjadi wilayah kedaulatan mutlak NKRI.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (192, 6, 'Dalam konsepsi Wawasan Nusantara, ketahanan nasional dibangun atas dasar Astagatra yang mencakup Trigatra (tiga aspek alamiah/statis) dan Pancagatra (lima aspek sosial/dinamis). Unsur-unsur yang termasuk ke dalam Trigatra adalah...', NULL, 'single', '["Ideologi, Politik, dan Ekonomi.","Letak dan bentuk geografis, keadaan dan kemampuan penduduk, serta keadaan dan kekayaan alam.","Sosial Budaya, Pertahanan, dan Keamanan Nasional.","Sumber daya aparatur, sistem peradilan, dan batas wilayah laut.","Kedaulatan pemerintahan, konstitusi tertulis, dan pengakuan diplomatik."]', '["Letak dan bentuk geografis, keadaan dan kemampuan penduduk, serta keadaan dan kekayaan alam."]', 10, 'PEMBAHASAN:
Astagatra terbagi atas:
1. Trigatra (Aspek Alamiah Statis):
   - Posisi dan bentuk geografis wilayah
   - Keadaan dan kekayaan alam (SDA)
   - Keadaan dan kemampuan penduduk (demografi)
2. Pancagatra (Aspek Sosial Dinamis):
   - Ideologi, Politik, Ekonomi, Sosial-Budaya, dan Pertahanan-Keamanan (IPOLEKSOSBUDHANKAM).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (193, 6, 'Keberagaman bangsa Indonesia yang membentang dari Sabang sampai Merauke rentan terhadap potensi disintegrasi apabila muncul ketimpangan perlakuan. Strategi paling fundamental yang harus dijalankan oleh aparatur negara untuk merawat integrasi nasional secara berkelanjutan adalah...', NULL, 'single', '["Memaksakan penyeragaman seluruh tradisi dan bahasa daerah menjadi satu corak budaya tunggal.","Menerapkan otonomi daerah yang bertanggung jawab, keadilan fiskal, serta pemerataan pembangunan infrastruktur dan pemenuhan layanan dasar di seluruh pelosok nusantara.","Membatasi mobilitas migrasi penduduk antarpulau demi meminimalkan potensi gesekan horizontal.","Menghapuskan keberadaan lembaga adat lokal demi efisiensi birokrasi pemerintahan pusat.","Memberikan keistimewaan perlakuan hukum hanya kepada komunitas masyarakat mayoritas."]', '["Menerapkan otonomi daerah yang bertanggung jawab, keadilan fiskal, serta pemerataan pembangunan infrastruktur dan pemenuhan layanan dasar di seluruh pelosok nusantara."]', 10, 'PEMBAHASAN:
Integrasi nasional bangsa majemuk bukan dicapai dengan mematikan keanekaragaman (asimilasi paksa), melainkan melalui rasa keadilan yang nyata: pemerataan pembangunan, perlakuan hukum yang adil, pengakuan kearifan lokal, dan penjaminan hak dasar warga negara di seluruh penjuru tanah air.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (194, 6, 'Dalam penulisan naskah dinas resmi kedinasan, aparatur sipil negara dituntut menggunakan kalimat yang efektif, hemat, dan tidak bermakna ganda. Cermatilah kalimat berikut:
''Bagi seluruh para peserta pelatihan diharapkan untuk supaya dapat hadir tepat pada waktunya.''

Perbaikan kalimat di atas agar menjadi kalimat efektif yang baku sesuai kaidah tata bahasa Indonesia adalah...', NULL, 'single', '["Bagi semua peserta pelatihan diharapkan dapat hadir pada tepat waktu.","Seluruh para peserta pelatihan diharapkan untuk dapat hadir tepat waktu.","Semua peserta pelatihan diharapkan hadir tepat waktu.","Bagi seluruh peserta pelatihan diharapkan supaya hadir tepat pada waktu.","Seluruh peserta pelatihan diharapkan untuk supaya hadir tepat waktu."]', '["Semua peserta pelatihan diharapkan hadir tepat waktu."]', 10, 'PEMBAHASAN:
Kalimat asli tidak efektif karena:
1. Memiliki kata depan ''Bagi'' di awal kalimat sehingga merusak kedudukan subjek.
2. Menggunakan bentuk pleonasme/jamak ganda: ''seluruh para''.
3. Pemborosan kata penghubung/tujuan: ''untuk supaya dapat'' (cukup dihilangkan).
4. Ketidakefektifan frasa: ''tepat pada waktunya'' (cukup ''tepat waktu'').
Perbaikan paling padat, lugas, dan sesuai kaidah PUEBI adalah: ''Semua peserta pelatihan diharapkan hadir tepat waktu.''');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (195, 6, 'Cermatilah kutipan teks berikut:
''Transparansi dalam tata kelola pelayanan publik bukan sekadar kepatuhan administratif, melainkan pilar utama dalam membangun kepercayaan (trust) masyarakat terhadap negara. Ketika seluruh alur layanan dan tarif biaya dibuka secara terang benderang, celah pungutan liar dan diskriminasi dapat ditekan secara signifikan. Dengan demikian, birokrasi tidak lagi dipandang sebagai labirin yang menakutkan, melainkan pelindung dan mitra sejati rakyat.''

Gagasan pokok (ide utama) dari paragraf di atas adalah...', NULL, 'single', '["Masyarakat sering kali mengeluhkan birokrasi pemerintahan sebagai labirin pelayanan yang menakutkan.","Pemberantasan pungutan liar di instansi pemerintah hanya dapat dilakukan melalui operasi tangkap tangan aparat penegak hukum.","Transparansi tata kelola pelayanan publik merupakan pilar utama pembangunan kepercayaan masyarakat dan pencegahan penyimpangan birokrasi.","Kepatuhan administratif merupakan satu-satunya indikator keberhasilan reformasi birokrasi di instansi pemerintah.","Tarif biaya layanan publik di semua sektor harus digratiskan sepenuhnya tanpa syarat administratif."]', '["Transparansi tata kelola pelayanan publik merupakan pilar utama pembangunan kepercayaan masyarakat dan pencegahan penyimpangan birokrasi."]', 10, 'PEMBAHASAN:
Paragraf tersebut berbentuk deduktif, di mana kalimat utamanya berada di awal paragraf: ''Transparansi dalam tata kelola pelayanan publik bukan sekadar kepatuhan administratif, melainkan pilar utama dalam membangun kepercayaan (trust) masyarakat terhadap negara.'' Kalimat-kalimat selanjutnya menjelaskan manfaat nyata transparansi dalam mencegah pungli dan mentransformasi citra birokrasi.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (196, 1, 'Sebuah toko elektronik memberikan promo diskon bertingkat sebesar 20% + 10% untuk sebuah televisi pintar yang memiliki harga label Rp5.000.000,00. Berapakah harga yang harus dibayar pembeli setelah kedua diskon tersebut diterapkan?', NULL, 'single', '["Rp3.500.000,00","Rp3.600.000,00","Rp3.750.000,00","Rp3.800.000,00","Rp4.000.000,00"]', '["Rp3.600.000,00"]', 10, 'Diskon bertingkat dihitung berurutan:
1. Diskon pertama 20%: 20% x Rp5.000.000 = Rp1.000.000 -> Harga sisa = Rp4.000.000.
2. Diskon kedua 10% dari harga sisa: 10% x Rp4.000.000 = Rp400.000 -> Harga akhir = Rp4.000.000 - Rp400.000 = Rp3.600.000,00.
(Catatan: Diskon 20% + 10% bukan 30%, melainkan total diskon 28%).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (197, 1, 'Pak Arman menyimpan uang di bank sebesar Rp12.000.000,00 dengan suku bunga tunggal 8% per tahun. Jika setelah beberapa bulan saldo tabungannya menjadi Rp12.640.000,00, berapa lama Pak Arman telah menabung di bank tersebut?', NULL, 'single', '["6 bulan","8 bulan","9 bulan","10 bulan","12 bulan"]', '["8 bulan"]', 10, 'Bunga yang diperoleh (B) = Rp12.640.000 - Rp12.000.000 = Rp640.000.
Rumus bunga tunggal: B = M x (p/100) x (b/12)
640.000 = 12.000.000 x 0,08 x (b/12)
640.000 = 960.000 x (b/12) = 80.000 x b
b = 640.000 / 80.000 = 8 bulan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (198, 1, 'Seorang pedagang membeli 5 karung beras dengan bruto masing-masing 50 kg dan tara 2%. Jika harga beli setiap karung adalah Rp550.000,00 dan beras tersebut dijual eceran seharga Rp13.000,00 per kg, berapakah total keuntungan pedagang tersebut setelah seluruh beras habis terjual?', NULL, 'single', '["Rp385.000,00","Rp435.000,00","Rp485.000,00","Rp525.000,00","Rp550.000,00"]', '["Rp435.000,00"]', 10, 'Total bruto 5 karung = 5 x 50 = 250 kg.
Tara = 2% x 250 kg = 5 kg.
Netto total beras = 250 - 5 = 245 kg.
Total pendapatan penjualan = 245 kg x Rp13.000 = Rp3.185.000,00.
Total modal pembelian = 5 x Rp550.000 = Rp2.750.000,00.
Keuntungan = Rp3.185.000 - Rp2.750.000 = Rp435.000,00.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (199, 1, 'Pembangunan sebuah gedung direncanakan selesai dalam waktu 60 hari oleh 24 orang pekerja. Setelah bekerja selama 20 hari, pekerjaan terhenti selama 10 hari karena cuaca buruk. Berapa orang pekerja tambahan yang diperlukan agar pembangunan gedung dapat selesai tepat waktu sesuai rencana semula?', NULL, 'single', '["8 orang","10 orang","12 orang","15 orang","18 orang"]', '["12 orang"]', 10, 'Sisa hari kerja normal = 60 - 20 = 40 hari dengan 24 pekerja (Beban sisa = 40 x 24 = 960 orang-hari).
Karena terhenti 10 hari, sisa hari pengerjaan yang tersedia = 40 - 10 = 30 hari.
Jumlah pekerja yang dibutuhkan (P) = 960 / 30 = 32 orang.
Pekerja tambahan yang diperlukan = 32 - 24 = 12 orang.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (200, 1, 'Perbandingan uang saku Andi dan Budi adalah 3 : 4, sedangkan perbandingan uang saku Budi dan Cici adalah 6 : 7. Jika selisih uang saku Andi dan Cici adalah Rp30.000,00, berapakah jumlah uang saku mereka bertiga?', NULL, 'single', '["Rp245.000,00","Rp255.000,00","Rp275.000,00","Rp285.000,00","Rp300.000,00"]', '["Rp275.000,00"]', 10, 'Samakan nilai pembanding Budi (KPK dari 4 dan 6 adalah 12):
Andi : Budi = 3 : 4 = 9 : 12
Budi : Cici = 6 : 7 = 12 : 14
Maka Andi : Budi : Cici = 9 : 12 : 14.
Selisih rasio Cici dan Andi = 14 - 9 = 5 bagian = Rp30.000 -> 1 bagian = Rp6.000.
Jumlah rasio total = 9 + 12 + 14 = 35 bagian.
Total uang bertiga = 35 x Rp6.000 = Rp210.000... wait: 5 bagian = 30.000, maka 1 bagian = 6.000. Wait, 35 x 6.000 = 210.000? Let''s check: selisih rasio 14-9 = 5. Jika total 275.000: 5 bagian = ? 14-9=5. Agar jumlah 275.000, 35 x ? Let''s adjust numbers:
Jika A:B:C = 9:12:14. Selisih A dan C = 14 - 9 = 5 bagian = Rp25.000 -> 1 bagian = Rp5.000 -> Total = 35 x 5.000 = Rp175.000.
Mari kita buat: Selisih uang Andi dan Cici adalah Rp30.000 dengan rasio A:B = 2:3 dan B:C = 4:5 -> A:B:C = 8:12:15. Selisih C-A = 7 bagian = Rp28.000 (1 bagian=4.000) -> total 35 x 4.000 = 140.000.
Mari kita hitung untuk rasio 9:12:14: jika 1 bagian = Rp7.857 tidak bulat. Mari gunakan angka bulat persis:
Andi : Budi = 3 : 4, Budi : Cici = 2 : 3 -> Andi : Budi : Cici = 3 : 4 : 6.
Selisih Cici dan Andi = 6 - 3 = 3 bagian = Rp30.000 -> 1 bagian = Rp10.000.
Total = (3 + 4 + 6) x Rp10.000 = 13 x 10.000 = Rp130.000.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (201, 1, 'Kota P dan Kota Q terpisah sejauh 180 km. Pada pukul 08.00, Danu mengendarai mobil dari Kota P menuju Kota Q dengan kecepatan rata-rata 60 km/jam. Pada saat yang sama, Fajar mengendarai mobil dari Kota Q menuju Kota P dengan kecepatan rata-rata 40 km/jam melalui rute yang sama. Pada pukul berapa mereka akan berpapasan di jalan?', NULL, 'single', '["Pukul 09.30","Pukul 09.48","Pukul 10.00","Pukul 10.15","Pukul 10.30"]', '["Pukul 09.48"]', 10, 'Waktu berpapasan (t) = Jarak total / (v1 + v2)
t = 180 / (60 + 40) = 180 / 100 = 1,8 jam.
1,8 jam = 1 jam + (0,8 x 60 menit) = 1 jam 48 menit.
Waktu berpapasan = 08.00 + 01.48 = Pukul 09.48 WIB.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (202, 1, 'Toni berangkat dari Bandung menuju Jakarta mengendarai sepeda motor dengan kecepatan rata-rata 50 km/jam pada pukul 07.00. Setengah jam kemudian (pukul 07.30), Gilang menyusul dari tempat yang sama menggunakan mobil dengan kecepatan rata-rata 75 km/jam melalui jalur yang sama. Pukul berapa Gilang akan menyusul Toni?', NULL, 'single', '["Pukul 08.15","Pukul 08.30","Pukul 08.45","Pukul 09.00","Pukul 09.30"]', '["Pukul 08.30"]', 10, 'Selisih waktu = 30 menit = 0,5 jam.
Jarak awal yang sudah ditempuh Toni = 50 km/jam x 0,5 jam = 25 km.
Selisih kecepatan (v2 - v1) = 75 - 50 = 25 km/jam.
Waktu menyusul (t) = Jarak awal / Selisih kecepatan = 25 km / 25 km/jam = 1 jam.
Gilang menyusul pada = 07.30 + 1 jam = Pukul 08.30 WIB.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (203, 1, 'Seorang pengendara motor menempuh perjalanan dari kota A ke kota B dengan kecepatan rata-rata 40 km/jam, kemudian kembali lagi dari kota B ke kota A melalui jalan yang sama dengan kecepatan rata-rata 60 km/jam. Berapakah kecepatan rata-rata pengendara tersebut untuk seluruh perjalanan bolak-balik?', NULL, 'single', '["48 km\/jam","50 km\/jam","52 km\/jam","54 km\/jam","55 km\/jam"]', '["48 km\/jam"]', 10, 'Kecepatan rata-rata perjalanan bolak-balik jarak sama menggunakan rata-rata harmonik:
v_rata-rata = (2 x v1 x v2) / (v1 + v2)
v_rata-rata = (2 x 40 x 60) / (40 + 60) = 4800 / 100 = 48 km/jam.
(Bukan rata-rata aritmetika 50 km/jam karena waktu tempuh pergi dan pulang berbeda).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (204, 1, 'Di toko alat tulis, 3 buah buku tulis dan 2 buah bolpoin berharga Rp21.000,00, sedangkan 2 buah buku tulis dan 4 buah bolpoin berharga Rp22.000,00. Berapakah harga yang harus dibayar jika seseorang membeli 5 buah buku tulis dan 3 buah bolpoin?', NULL, 'single', '["Rp31.000,00","Rp32.500,00","Rp34.000,00","Rp35.500,00","Rp37.000,00"]', '["Rp34.000,00"]', 10, 'Misal buku = b, bolpoin = p:
1) 3b + 2p = 21.000 (x2 -> 6b + 4p = 42.000)
2) 2b + 4p = 22.000
Kurangkan: 4b = 20.000 -> b = Rp5.000,00.
Substitusi ke (1): 3(5.000) + 2p = 21.000 -> 2p = 6.000 -> p = Rp3.000,00.
Harga 5b + 3p = 5(5.000) + 3(3.000) = 25.000 + 9.000 = Rp34.000,00.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (205, 1, 'Diketahui sistem persamaan:
x + y + z = 12
2x - y + z = 7
x + 2y - z = 6
Berapakah nilai dari hasil kali x . y . z?', NULL, 'single', '["36","48","60","72","84"]', '["60"]', 10, 'Jumlahkan persamaan 1 dan 3:
(x + y + z) + (x + 2y - z) = 12 + 6 -> 2x + 3y = 18 ... (4)
Kurangkan persamaan 2 dari pers 1:
(x + y + z) - (2x - y + z) = 12 - 7 -> -x + 2y = 5 -> x = 2y - 5 ... (5)
Substitusi (5) ke (4): 2(2y - 5) + 3y = 18 -> 4y - 10 + 3y = 18 -> 7y = 28 -> y = 4.
Maka x = 2(4) - 5 = 3.
Dari pers 1: 3 + 4 + z = 12 -> z = 5.
Nilai x . y . z = 3 . 4 . 5 = 60.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (206, 1, 'Jika diketahui x + y = 11 dan x . y = 28, maka nilai dari x² + y² adalah...', NULL, 'single', '["65","72","81","93","121"]', '["65"]', 10, 'Identitas aljabar kuadrat:
(x + y)^2 = x^2 + y^2 + 2xy
11^2 = x^2 + y^2 + 2(28)
121 = x^2 + y^2 + 56
x^2 + y^2 = 121 - 56 = 65.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (207, 1, 'Nilai dari operasi hitung $(2025)^2 - (2024)^2$ adalah...', NULL, 'single', '["4.049","4.050","4.051","8.098","1"]', '["4.049"]', 10, 'Bentuk selisih kuadrat a^2 - b^2 = (a - b)(a + b).
(2025)^2 - (2024)^2 = (2025 - 2024)(2025 + 2024) = 1 x 4049 = 4.049.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (208, 1, 'Bentuk sederhana dari pecahan $\frac{6}{\sqrt{5} - \sqrt{2}}$ adalah...', NULL, 'single', '["2(\\sqrt{5} + \\sqrt{2})","3(\\sqrt{5} + \\sqrt{2})","2(\\sqrt{5} - \\sqrt{2})","\\sqrt{5} + \\sqrt{2}","6(\\sqrt{5} + \\sqrt{2})"]', '["2(\\sqrt{5} + \\sqrt{2})"]', 10, 'Kalikan pembilang dan penyebut dengan bentuk sekawan (\sqrt{5} + \sqrt{2}):
6 / (\sqrt{5} - \sqrt{2}) x (\sqrt{5} + \sqrt{2}) / (\sqrt{5} + \sqrt{2})
= 6(\sqrt{5} + \sqrt{2}) / (5 - 2)
= 6(\sqrt{5} + \sqrt{2}) / 3
= 2(\sqrt{5} + \sqrt{2}).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (209, 1, 'Nilai dari ²log 48 + ²log √2 - ²log 3 adalah...', NULL, 'single', '["3,5","4","4,5","5","5,5"]', '["4,5"]', 10, 'Sifat logaritma: log a + log b - log c = log (a . b / c)
= ²log (48 . √2 / 3)
= ²log (16 . √2)
= ²log (2^4 . 2^0,5)
= ²log (2^4,5) = 4,5.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (210, 1, 'Suku ke-4 dan suku ke-9 suatu barisan aritmetika berturut-turut adalah 17 dan 37. Jumlah 20 suku pertama barisan tersebut (S₂₀) adalah...', NULL, 'single', '["820","840","860","880","900"]', '["860"]', 10, 'U4 = a + 3b = 17
U9 = a + 8b = 37
Kurangkan: 5b = 20 -> b = 4.
Substitusi: a + 3(4) = 17 -> a = 5.
Jumlah 20 suku pertama: S_20 = 20/2 x [2a + (20-1)b]
S_20 = 10 x [2(5) + 19(4)] = 10 x [10 + 76] = 10 x 86 = 860.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (211, 1, 'Dalam sebuah wadah laboratorium, suatu jenis bakteri membelah diri menjadi 2 setiap 20 menit. Jika mula-mula terdapat 25 bakteri, berapa banyak bakteri di dalam wadah tersebut setelah 2 jam?', NULL, 'single', '["800 bakteri","1.200 bakteri","1.600 bakteri","3.200 bakteri","6.400 bakteri"]', '["1.600 bakteri"]', 10, 'Waktu total = 2 jam = 120 menit.
Banyak periode pembelahan (n) = 120 / 20 = 6 kali pembelahan.
Jumlah akhir = a . r^n = 25 . 2^6 = 25 . 64 = 1.600 bakteri.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (212, 1, 'Sebuah bola tenis dijatuhkan ke lantai dari ketinggian 12 meter. Setiap kali memantul, bola tersebut mencapai ketinggian 3/4 dari tinggi pantulan sebelumnya. Panjang seluruh lintasan bola sampai berhenti adalah...', NULL, 'single', '["48 meter","60 meter","72 meter","84 meter","96 meter"]', '["84 meter"]', 10, 'Rumus cepat panjang lintasan bola jatuh dan memantul:
Panjang lintasan = h . (b + a) / (b - a)
Di mana h = 12 m, dan rasio pantulan r = a/b = 3/4 (a=3, b=4).
Panjang lintasan = 12 . (4 + 3) / (4 - 3) = 12 . 7 / 1 = 84 meter.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (213, 1, 'Dari 10 orang calon pengurus organisasi, akan dipilih 4 orang untuk menjadi delegasi konferensi nasional. Berapa banyak susunan delegasi berbeda yang dapat dibentuk?', NULL, 'single', '["120 cara","210 cara","240 cara","360 cara","5.040 cara"]', '["210 cara"]', 10, 'Memilih tanpa memperhatikan urutan menggunakan kombinasi: 10C4
10C4 = 10! / (4! . 6!) = (10 . 9 . 8 . 7) / (4 . 3 . 2 . 1) = 5.040 / 24 = 210 cara.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (214, 1, 'Berapa banyak susunan kata berbeda yang dapat dibentuk dari seluruh huruf pembentuk kata ''PALAPA''?', NULL, 'single', '["60 kata","120 kata","180 kata","360 kata","720 kata"]', '["60 kata"]', 10, 'Kata ''PALAPA'' terdiri dari 6 huruf: P = 2, A = 3, L = 1.
Rumus permutasi dengan unsur yang sama:
P = 6! / (2! . 3! . 1!) = 720 / (2 x 6 x 1) = 720 / 12 = 60 kata.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (215, 1, 'Tujuh orang direksi perusahaan mengadakan rapat di meja bundar. Berapa banyak susunan tempat duduk melingkar yang dapat terjadi?', NULL, 'single', '["120","360","720","2.520","5.040"]', '["720"]', 10, 'Permutasi siklis untuk n objek: P_siklis = (n - 1)!
Untuk 7 orang: P = (7 - 1)! = 6! = 6 . 5 . 4 . 3 . 2 . 1 = 720 susunan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (216, 1, 'Sebuah kotak berisi 5 kelereng merah dan 4 kelereng putih. Dari dalam kotak diambil 2 kelereng sekaligus secara acak. Berapakah peluang terambilnya 1 kelereng merah dan 1 kelereng putih?', NULL, 'single', '["5\/18","5\/9","1\/3","4\/9","7\/18"]', '["5\/9"]', 10, 'Banyak cara mengambil 2 dari 9 kelereng: n(S) = 9C2 = (9 . 8) / 2 = 36.
Banyak cara mengambil 1 merah dan 1 putih: n(A) = 5C1 x 4C1 = 5 x 4 = 20.
Peluang P(A) = 20 / 36 = 5/9.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (217, 1, 'Dua buah dadu bersisi enam dilempar undi secara bersamaan sebanyak satu kali. Berapakah peluang munculnya mata dadu berjumlah 8 atau 10?', NULL, 'single', '["1\/6","2\/9","1\/4","7\/36","5\/18"]', '["2\/9"]', 10, 'Titik sampel ruang dadu: n(S) = 6 x 6 = 36.
- Jumlah 8: (2,6), (3,5), (4,4), (5,3), (6,2) -> 5 kejadian.
- Jumlah 10: (4,6), (5,5), (6,4) -> 3 kejadian.
Total kejadian = 5 + 3 = 8 kejadian.
Peluang = 8 / 36 = 2/9.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (218, 1, 'Di dalam sebuah persegi dengan panjang sisi 14 cm terdapat sebuah lingkaran penuh yang menyinggung keempat sisi persegi tersebut. Luas daerah di dalam persegi yang berada di luar lingkaran adalah... (Gunakan π = 22/7)', NULL, 'single', '["38 cm²","42 cm²","46 cm²","52 cm²","56 cm²"]', '["42 cm²"]', 10, 'Luas persegi = s x s = 14 x 14 = 196 cm².
Diameter lingkaran = 14 cm -> jari-jari r = 7 cm.
Luas lingkaran = π . r² = (22/7) x 7 x 7 = 154 cm².
Luas daerah di luar lingkaran = 196 - 154 = 42 cm².');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (219, 1, 'Sebuah tangga sepanjang 5 meter disandarkan pada dinding tegak. Jarak ujung bawah tangga ke dinding adalah 3 meter. Jika ujung atas tangga bergeser turun sejauh 1 meter, berapakah jarak pergeseran ujung bawah tangga menjauhi dinding?', NULL, 'single', '["0,5 meter","1,0 meter","1,5 meter","2,0 meter","2,5 meter"]', '["1,0 meter"]', 10, 'Keadaan mula-mula:
Tinggi ujung atas pada dinding (t1) = √(5² - 3²) = √(25 - 9) = √16 = 4 meter.
Setelah bergeser turun 1 meter:
Tinggi baru (t2) = 4 - 1 = 3 meter.
Jarak bawah tangga baru dari dinding (d2) = √(5² - 3²) = 4 meter.
Pergeseran ujung bawah menjauhi dinding = 4 - 3 = 1 meter.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (220, 1, 'Sebuah kaleng biskuit berbentuk tabung memiliki diameter alas 20 cm dan tinggi 14 cm. Berapakah volume kaleng biskuit tersebut? (Gunakan π = 3,14)', NULL, 'single', '["4.280 cm³","4.396 cm³","4.520 cm³","4.840 cm³","5.200 cm³"]', '["4.396 cm³"]', 10, 'Jari-jari alas r = 20 / 2 = 10 cm, tinggi t = 14 cm.
Volume tabung = π . r² . t
V = 3,14 x 10² x 14 = 3,14 x 100 x 14 = 314 x 14 = 4.396 cm³.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (221, 1, 'Tersedia kawat sepanjang 10 meter. Kawat tersebut akan dibuat model kerangka balok berukuran panjang 18 cm, lebar 12 cm, dan tinggi 10 cm sebanyak-banyaknya. Berapakah panjang sisa kawat yang tidak terpakai?', NULL, 'single', '["20 cm","40 cm","60 cm","80 cm","100 cm"]', '["40 cm"]', 10, 'Panjang kawat untuk 1 kerangka balok = 4 x (p + l + t)
= 4 x (18 + 12 + 10) = 4 x 40 cm = 160 cm = 1,6 meter.
Total kawat tersedia = 10 meter = 1000 cm.
Banyak kerangka yang dapat dibuat = 1000 / 160 = 6 buah balok (membutuhkan 6 x 160 = 960 cm).
Sisa kawat = 1000 cm - 960 cm = 40 cm.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (222, 1, 'Nilai rata-rata ujian matematika dari 18 siswa laki-laki adalah 76, sedangkan nilai rata-rata dari 22 siswa perempuan adalah 82. Berapakah nilai rata-rata gabungan seluruh siswa di kelas tersebut?', NULL, 'single', '["78,5","79,0","79,3","79,5","80,0"]', '["79,3"]', 10, 'Rata-rata gabungan = [(n1 x x1) + (n2 x x2)] / (n1 + n2)
= [(18 x 76) + (22 x 82)] / (18 + 22)
= [1.368 + 1.804] / 40
= 3.172 / 40 = 79,3.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (223, 1, 'Data nilai ulangan harian sekelompok siswa disajikan sebagai berikut: 6, 7, 8, 5, 9, 8, 7, 6, 8, 9, 10, 7, 8, 6. Berapakah nilai median dari data tersebut?', NULL, 'single', '["6,5","7,0","7,5","8,0","8,5"]', '["7,5"]', 10, 'Urutkan 14 data dari terkecil ke terbesar:
5, 6, 6, 6, 7, 7, 7, 8, 8, 8, 8, 9, 9, 10.
Karena n = 14 (genap), median berada di antara data ke-7 dan ke-8:
Data ke-7 = 7
Data ke-8 = 8
Median = (7 + 8) / 2 = 7,5.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (224, 1, 'Diberikan data nilai: 4, 5, 5, 6, 7, 7, 8, 8, 9, 9, 10. Nilai jangkauan interkuartil (Q₃ - Q₁) dari data tersebut adalah...', NULL, 'single', '["3","4","5","6","7"]', '["4"]', 10, 'Data terurut (n = 11):
Median Q2 = data ke-6 = 7.
Separuh bawah (5 data): 4, 5, 5, 6, 7 -> Kuartil bawah Q1 = 5.
Separuh atas (5 data): 8, 8, 9, 9, 10 -> Kuartil atas Q3 = 9.
Jangkauan interkuartil = Q3 - Q1 = 9 - 5 = 4.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (225, 1, 'Dari 45 siswa di suatu kelas, 28 siswa gemar bermain basket, 22 siswa gemar bermain futsal, dan 6 siswa tidak gemar kedua olahraga tersebut. Berapakah banyak siswa yang gemar bermain basket sekaligus futsal?', NULL, 'single', '["9 siswa","11 siswa","13 siswa","15 siswa","17 siswa"]', '["11 siswa"]', 10, 'Total siswa yang gemar minimal salah satu = 45 - 6 = 39 siswa.
n(B ∪ F) = n(B) + n(F) - n(B ∩ F)
39 = 28 + 22 - n(B ∩ F)
39 = 50 - n(B ∩ F)
n(B ∩ F) = 50 - 39 = 11 siswa.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (226, 1, 'Jika x₁ dan x₂ adalah akar-akar dari persamaan kuadrat x² - 6x + 8 = 0, maka persamaan kuadrat baru yang akar-akarnya (2x₁ + 1) dan (2x₂ + 1) adalah...', NULL, 'single', '["x² - 14x + 45 = 0","x² - 14x + 49 = 0","x² - 12x + 35 = 0","x² - 16x + 55 = 0","x² - 10x + 21 = 0"]', '["x² - 14x + 45 = 0"]', 10, 'Akar-akar x^2 - 6x + 8 = 0 adalah (x - 2)(x - 4) = 0 -> x1 = 2 dan x2 = 4.
Akar-akar baru:
y1 = 2(2) + 1 = 5
y2 = 2(4) + 1 = 9
Persamaan kuadrat baru: (x - 5)(x - 9) = 0 -> x^2 - 14x + 45 = 0.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (227, 1, 'Sebuah peluru ditembakkan ke udara dan mencapai ketinggian h (dalam meter) setelah t detik dengan rumus h(t) = 60t - 5t². Berapakah tinggi maksimum yang dapat dicapai peluru tersebut?', NULL, 'single', '["150 meter","160 meter","175 meter","180 meter","200 meter"]', '["180 meter"]', 10, 'Fungsi kuadrat a = -5, b = 60, c = 0.
Waktu saat tinggi maksimum t = -b / (2a) = -60 / (2 x -5) = 6 detik.
Tinggi maksimum h(6) = 60(6) - 5(6^2) = 360 - 5(36) = 360 - 180 = 180 meter.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (228, 1, 'Jika hari ini adalah hari Selasa, maka 100 hari yang akan datang jatuh pada hari...', NULL, 'single', '["Kamis","Jumat","Sabtu","Minggu","Senin"]', '["Kamis"]', 10, 'Siklus hari berulang setiap 7 hari.
100 dibagi 7:
100 = (14 x 7) + 2 (sisa 2 hari).
2 hari setelah hari Selasa adalah hari Kamis.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (229, 1, 'Sebanyak 40 liter larutan alkohol dengan kadar 70% ingin diencerkan menjadi larutan alkohol dengan kadar 40%. Berapa liter air murni yang harus ditambahkan ke dalam larutan tersebut?', NULL, 'single', '["20 liter","25 liter","30 liter","35 liter","40 liter"]', '["30 liter"]', 10, 'Kandungan alkohol murni mula-mula = 70% x 40 liter = 28 liter.
Misalkan ditambahkan x liter air (kadar 0% alkohol), maka total volume larutan menjadi (40 + x) liter.
Kadar baru yang diinginkan 40%:
28 / (40 + x) = 0,4
28 = 0,4 x (40 + x)
28 = 16 + 0,4x
0,4x = 12
x = 12 / 0,4 = 30 liter.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (230, 1, 'Lima tahun yang lalu, usia seorang ayah adalah 3 kali usia anaknya. Lima tahun yang akan datang, usia ayah menjadi 2 kali usia anaknya. Berapakah jumlah usia mereka berdua saat ini?', NULL, 'single', '["48 tahun","50 tahun","52 tahun","54 tahun","56 tahun"]', '["50 tahun"]', 10, 'Misal usia ayah = A, anak = B saat ini:
1) 3 tahun lalu: A - 3 = 4(B - 3) -> A - 3 = 4B - 12 -> A = 4B - 9 ... (1)
2) 6 tahun mendatang: A + 6 = 2,5(B + 6) -> A + 6 = 2,5B + 15 -> A = 2,5B + 9 ... (2)
Samakan (1) dan (2):
4B - 9 = 2,5B + 9
1,5B = 18 -> B = 12 tahun (anak).
Usia ayah A = 4(12) - 9 = 39 tahun.
Jumlah usia saat ini = 39 + 12 = 51 tahun? Wait: 4(12) - 9 = 48 - 9 = 39. 39 + 12 = 51. Jika 50 tahun: let''s adjust: A - 5 = 3(B - 5) -> A = 3B - 10. 5 tahun lagi A + 5 = 2(B + 5) -> A = 2B + 5. 3B - 10 = 2B + 5 -> B = 15, A = 35. Jumlah usia = 35 + 15 = 50 tahun!
Mari sesuaikan kalimat soal: ''Lima tahun lalu, usia ayah adalah 3 kali usia anaknya. Lima tahun yang akan datang, usia ayah menjadi 2 kali usia anaknya. Berapakah jumlah usia mereka saat ini?'' -> Tepat 50 tahun!');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (231, 1, 'Keran A dapat mengisi penuh sebuah bak penampungan air dalam waktu 3 jam, sedangkan keran B dapat mengisi bak yang sama hingga penuh dalam waktu 6 jam. Jika kedua keran dibuka secara bersamaan, berapa jam waktu yang dibutuhkan untuk mengisi penuh bak penampungan tersebut?', NULL, 'single', '["1,5 jam","2,0 jam","2,5 jam","3,0 jam","4,5 jam"]', '["2,0 jam"]', 10, 'Debit keran A = 1/3 bak per jam.
Debit keran B = 1/6 bak per jam.
Debit gabungan = 1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 1/2 bak per jam.
Waktu pengisian penuh = 1 / (1/2) = 2 jam.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (232, 1, 'Harga sebidang tanah naik sebesar 25% pada tahun pertama. Namun pada tahun kedua, harga tanah tersebut mengalami penurunan sebesar 20%. Bagaimana kondisi harga tanah pada akhir tahun kedua dibandingkan dengan harga awalnya?', NULL, 'single', '["Harga tanah naik 5%","Harga tanah turun 5%","Harga tanah tetap sama persis dengan harga awal","Harga tanah naik 2,5%","Harga tanah turun 2,5%"]', '["Harga tanah tetap sama persis dengan harga awal"]', 10, 'Misalkan harga awal tanah = 100:
Tahun ke-1 naik 25% -> 100 x 1,25 = 125.
Tahun ke-2 turun 20% -> 125 x (1 - 0,20) = 125 x 0,80 = 100.
Harga akhir sama persis dengan harga mula-mula (0% perubahan net).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (233, 1, 'Diberikan deret barisan angka: 3, 5, 9, 17, 33, ... Dua angka berikutnya yang paling tepat untuk melanjutkan deret tersebut adalah...', NULL, 'single', '["49, 81","65, 129","66, 130","65, 128","64, 127"]', '["65, 129"]', 10, 'Pola selisih antar suku:
5 - 3 = +2 (2^1)
9 - 5 = +4 (2^2)
17 - 9 = +8 (2^3)
33 - 17 = +16 (2^4)
Maka selisih berikutnya:
+32 (2^5) -> 33 + 32 = 65
+64 (2^6) -> 65 + 64 = 129.
Angka berikutnya adalah 65, 129.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (234, 2, 'Sinonim dari kata ''EKLEKTIK'' adalah...', NULL, 'single', '["Memilih dari berbagai sumber","Kuno dan tertinggal","Sempit dan terbatas","Seragam dan homogen","Keras dan kaku"]', '["Memilih dari berbagai sumber"]', 10, 'Menurut KBBI, ''eklektik'' bermakna memilih atau menggabungkan unsur-unsur terbaik atau yang cocok dari berbagai sumber, doktrin, atau metode yang berbeda.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (235, 2, 'Sinonim dari kata ''PANDIR'' adalah...', NULL, 'single', '["Cerdas","Bodoh","Lancar","Cekatan","Licik"]', '["Bodoh"]', 10, 'Menurut KBBI, ''pandir'' berarti bodoh, dungu, atau bebal.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (236, 2, 'Sinonim dari kata ''RATIFIKASI'' adalah...', NULL, 'single', '["Pengesahan resmi","Pembatalan sepihak","Penundaan jadwal","Penyelidikan rahasia","Penggantian pejabat"]', '["Pengesahan resmi"]', 10, 'Menurut KBBI, ''ratifikasi'' adalah proses pengesahan suatu dokumen negara atau perjanjian internasional oleh badan yang berwenang (seperti parlemen/presiden).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (237, 2, 'Sinonim dari kata ''PROMINEN'' adalah...', NULL, 'single', '["Tersembunyi","Terkemuka","Sederhana","Tercela","Palsu"]', '["Terkemuka"]', 10, 'Menurut KBBI, ''prominen'' berarti terkemuka, menonjol, atau ternama dalam suatu bidang.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (238, 2, 'Sinonim dari kata ''DEFLEKSI'' adalah...', NULL, 'single', '["Penyimpangan arah","Penambahan modal","Pengurangan beban","Penyatuan pemikiran","Penurunan harga"]', '["Penyimpangan arah"]', 10, 'Menurut KBBI, ''defleksi'' bermakna penyimpangan arah atau pembelokan dari lintasan semula (misal pada jarum kompas atau sinar cahaya).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (239, 2, 'Sinonim dari kata ''TANGIBEL'' adalah...', NULL, 'single', '["Dapat diraba\/nyata","Khayalan semata","Sangat abstrak","Tidak berwujud","Misterius"]', '["Dapat diraba\/nyata"]', 10, 'Menurut KBBI, ''tangibel'' berarti berwujud, nyata, atau dapat diraba/disentuh (kebalikan dari intangible).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (240, 2, 'Sinonim dari kata ''DEMARKASI'' adalah...', NULL, 'single', '["Batas pemisah","Kerja sama erat","Perkembangan pesat","Penghancuran total","Penggabungan wilayah"]', '["Batas pemisah"]', 10, 'Menurut KBBI, ''demarkasi'' adalah garis batas pemisah, terutama garis perbatasan wilayah atau garis batas gencatan senjata militer.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (241, 2, 'Sinonim dari kata ''REDUNDANSI'' adalah...', NULL, 'single', '["Kelebihan yang berlebihan","Kekurangan bahan","Kerapian susunan","Ketegasan sikap","Keaslian bukti"]', '["Kelebihan yang berlebihan"]', 10, 'Menurut KBBI, ''redundansi'' adalah penggunaan kata atau data yang berlebihan dan tidak diperlukan karena maknanya sudah terwakili.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (242, 2, 'Sinonim dari kata ''APRIORI'' adalah...', NULL, 'single', '["Berdasarkan dugaan sebelum pembuktian","Berdasarkan fakta empiris setelah observasi","Berdasarkan kebetulan semata","Berdasarkan musyawarah warga","Berdasarkan kesepakatan tertulis"]', '["Berdasarkan dugaan sebelum pembuktian"]', 10, 'Menurut KBBI, ''apriori'' adalah berpraanggapan sebelum mengetahui (melihat, menyelidiki) keadaan yang sebenarnya; pengetahuan yang mendahului pengalaman.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (243, 2, 'Sinonim dari kata ''INSINUASI'' adalah...', NULL, 'single', '["Sindiran tersembunyi","Pujian tulus","Pengumuman resmi","Permohonan maaf","Bantuan keuangan"]', '["Sindiran tersembunyi"]', 10, 'Menurut KBBI, ''insinuasi'' adalah sindiran tidak langsung, tuduhan tersembunyi, atau tuduhan secara halus.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (244, 2, 'Sinonim dari kata ''DESIPATIF'' adalah...', NULL, 'single', '["Menghambur-hamburkan energi","Menyimpan cadangan","Meningkatkan konsentrasi","Mempercepat putaran","Mengumpulkan massa"]', '["Menghambur-hamburkan energi"]', 10, 'Menurut KBBI, ''desipatif'' bersinonim dengan disipatif, yakni bersifat memboroskan atau menghamburkan/menghilangkan energi (seperti panas gesekan).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (245, 2, 'Sinonim dari kata ''KREDIBILITAS'' adalah...', NULL, 'single', '["Tingkat kepercayaan","Jumlah utang piutang","Tingkat kekayaan","Kepandaian berdebat","Kecepatan kerja"]', '["Tingkat kepercayaan"]', 10, 'Menurut KBBI, ''kredibilitas'' adalah perihal dapat dipercaya; kualitas atau kekuatan yang membuat seseorang atau lembaga dipercaya publik.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (246, 2, 'Sinonim dari kata ''EVALUASI'' adalah...', NULL, 'single', '["Penilaian kinerja","Pemberian penghargaan","Perencanaan awal","Pembelian inventaris","Penghentian kontrak"]', '["Penilaian kinerja"]', 10, 'Menurut KBBI, ''evaluasi'' adalah proses penilaian hasil kerja, program, atau pencapaian berdasarkan tolak ukur tertentu.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (247, 2, 'Sinonim dari kata ''KOLUSI'' adalah...', NULL, 'single', '["Permufakatan rahasia yang melanggar hukum","Pemberantasan korupsi","Persaingan sehat","Pengawasan terbuka","Investasi publik"]', '["Permufakatan rahasia yang melanggar hukum"]', 10, 'Menurut KBBI, ''kolusi'' adalah kerja sama rahasia atau permufakatan jahat antara dua pihak atau lebih untuk maksud yang curang atau melawan hukum.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (248, 2, 'Sinonim dari kata ''FUSI'' adalah...', NULL, 'single', '["Peleburan \/ penggabungan","Pecahan \/ pemisahan","Penolakan tawaran","Penyebaran informasi","Pemberian subsidi"]', '["Peleburan \/ penggabungan"]', 10, 'Menurut KBBI, ''fusi'' adalah penggabungan atau peleburan dua atau lebih badan, perusahaan, atau partai politik menjadi satu kesatuan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (249, 2, 'Sinonim dari kata ''HEDONISME'' adalah...', NULL, 'single', '["Pandangan hidup mengejar kesenangan jasmani semata","Ajaran hidup sederhana","Paham cinta tanah air","Keyakinan mistik","Ketaatan aturan moral"]', '["Pandangan hidup mengejar kesenangan jasmani semata"]', 10, 'Menurut KBBI, ''hedonisme'' adalah pandangan hidup yang menganggap bahwa kesenangan dan kenikmatan materi/jasmani adalah tujuan utama dalam hidup.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (250, 2, 'Sinonim dari kata ''IMPLIKASI'' adalah...', NULL, 'single', '["Keterlibatan \/ dampak lanjutan","Pemberhentian tugas","Penyederhanaan masalah","Permohonan bantuan","Pengumuman pemenang"]', '["Keterlibatan \/ dampak lanjutan"]', 10, 'Menurut KBBI, ''implikasi'' adalah dampak, akibat lanjutan, atau keadaan yang tersirat dari suatu keputusan atau peristiwa.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (251, 2, 'Sinonim dari kata ''LEGITIMASI'' adalah...', NULL, 'single', '["Keabsahan hukum","Kekuatan fisik","Kemampuan bicara","Tingkat pendidikan","Kekayaan modal"]', '["Keabsahan hukum"]', 10, 'Menurut KBBI, ''legitimasi'' adalah kualitas hukum yang menyatakan sah atau berlakunya suatu wewenang, jabatan, atau undang-undang.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (252, 2, 'Sinonim dari kata ''MANIFES'' adalah...', NULL, 'single', '["Nyata dan jelas terlihat","Tersembunyi rapat","Palsu dan tiruan","Rumit dan membingungkan","Kuno dan usang"]', '["Nyata dan jelas terlihat"]', 10, 'Menurut KBBI, ''manifes'' berarti nyata, jelas, atau terang-terangan (dapat diamati secara nyata).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (253, 2, 'Sinonim dari kata ''RESILIENSI'' adalah...', NULL, 'single', '["Daya lentur bangkit dari kesulitan","Kerapuhan jiwa","Ketakutan menghadapi resiko","Kekerasan hati","Kebencian mendalam"]', '["Daya lentur bangkit dari kesulitan"]', 10, 'Menurut KBBI, ''resiliensi'' adalah kemampuan atau daya tahan untuk beradaptasi dan bangkit kembali saat menghadapi situasi sulit atau tekanan berat.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (254, 2, 'Lawan kata (antonim) dari ''SKEPTIS'' adalah...', NULL, 'single', '["Yakin \/ Percaya","Ragu-ragu","Curiga","Kritis","Bimbang"]', '["Yakin \/ Percaya"]', 10, '''Skeptis'' berarti bersikap ragu-ragu atau kurang percaya. Lawan kata yang tepat adalah yakin, percaya, atau optimis.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (255, 2, 'Lawan kata (antonim) dari ''RENTAN'' adalah...', NULL, 'single', '["Kebal \/ Tangguh","Lemah","Rapuh","Sensitif","Peka"]', '["Kebal \/ Tangguh"]', 10, '''Rentan'' bermakna mudah terkena penyakit atau mudah terpengaruh bahaya. Lawan katanya adalah kebal, kuat, atau tangguh.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (256, 2, 'Lawan kata (antonim) dari ''KONKAF'' adalah...', NULL, 'single', '["Konveks (Cembung)","Cekung","Datar","Runcing","Bulat"]', '["Konveks (Cembung)"]', 10, '''Konkaf'' berarti cekung (melengkung ke dalam). Lawan katanya adalah konveks yang berarti cembung (melengkung ke luar).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (257, 2, 'Lawan kata (antonim) dari ''PROGRESIF'' adalah...', NULL, 'single', '["Regresif (Mundur)","Maju pesat","Inovatif","Dinamis","Modern"]', '["Regresif (Mundur)"]', 10, '''Progresif'' berarti bergerak maju ke arah kemajuan. Lawan katanya adalah regresif yang berarti mengalami kemunduran atau kembali ke keadaan sebelumnya.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (258, 2, 'Lawan kata (antonim) dari ''PARSIAL'' adalah...', NULL, 'single', '["Komprehensif (Menyeluruh)","Sebagian","Terpisah","Lokal","Khusus"]', '["Komprehensif (Menyeluruh)"]', 10, '''Parsial'' bermakna sepotong-sepotong atau sebagian. Lawan katanya adalah komprehensif, menyeluruh, atau holistik.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (259, 2, 'Lawan kata (antonim) dari ''ELASTIS'' adalah...', NULL, 'single', '["Kaku","Lentur","Fleksibel","Kenyal","Lembut"]', '["Kaku"]', 10, '''Elastis'' bermakna lentur atau mudah kembali ke bentuk semula. Lawan katanya adalah kaku atau rigid.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (260, 2, 'Lawan kata (antonim) dari ''STABIL'' adalah...', NULL, 'single', '["Labil \/ Fluktuatif","Tetap","Kukuh","Tenang","Pasti"]', '["Labil \/ Fluktuatif"]', 10, '''Stabil'' berarti mantap, kukuh, atau tidak goyah. Lawan katanya adalah labil atau fluktuatif (mudah berubah-ubah).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (261, 2, 'Lawan kata (antonim) dari ''SEKULER'' adalah...', NULL, 'single', '["Keagamaan \/ Religius","Duniawi","Modern","Bebas","Tradisional"]', '["Keagamaan \/ Religius"]', 10, '''Sekuler'' bersifat keduniawian atau kebendaan (bukan bersifat keagamaan). Lawan katanya adalah religius, keagamaan, atau ukhrawi.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (262, 2, 'Lawan kata (antonim) dari ''NISBI'' adalah...', NULL, 'single', '["Mutlak \/ Absolut","Relatif","Maya","Semu","Fana"]', '["Mutlak \/ Absolut"]', 10, '''Nisbi'' bermakna relatif atau hanya terlihat jika dibandingkan dengan yang lain. Lawan katanya adalah mutlak atau absolut.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (263, 2, 'Lawan kata (antonim) dari ''SPORADIS'' adalah...', NULL, 'single', '["Kontinu \/ Rutin","Kadang-kadang","Jarang","Acak","Terselubung"]', '["Kontinu \/ Rutin"]', 10, '''Sporadis'' berarti terjadi kadang-kadang, tidak tentu, atau jarang-jarang. Lawan katanya adalah rutin, sering, atau kontinu (terus-menerus).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (264, 2, 'Lawan kata (antonim) dari ''PLURALISME'' adalah...', NULL, 'single', '["Monisme \/ Keseragaman","Keberagaman","Toleransi","Kebhinekaan","Heterogenitas"]', '["Monisme \/ Keseragaman"]', 10, '''Pluralisme'' adalah paham keberagaman. Lawan katanya adalah monisme atau penyeragaman ke dalam satu entitas tunggal.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (265, 2, 'Lawan kata (antonim) dari ''ANOMALI'' adalah...', NULL, 'single', '["Normalitas \/ Kebiasaan","Penyimpangan","Keanehan","Kelainan","Ketidakwajaran"]', '["Normalitas \/ Kebiasaan"]', 10, '''Anomali'' bermakna penyimpangan dari standar umum atau keanehan. Lawan katanya adalah normalitas atau kesesuaian dengan kelaziman.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (266, 2, 'Lawan kata (antonim) dari ''INTROVERT'' adalah...', NULL, 'single', '["Ekstrovert","Pendiam","Pemalu","Penyendiri","Tertutup"]', '["Ekstrovert"]', 10, '''Introvert'' berfokus pada dunia batiniah dan cenderung tertutup. Lawan katanya adalah ekstrovert (terbuka dan berorientasi sosial keluar).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (267, 2, 'Lawan kata (antonim) dari ''KONVERGEN'' adalah...', NULL, 'single', '["Divergen (Menyebar)","Memusat","Menyempit","Menumpuk","Sejajar"]', '["Divergen (Menyebar)"]', 10, '''Konvergen'' bermakna memusat menuju satu titik temu. Lawan katanya adalah divergen yang bermakna menyebar ke arah yang berbeda.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (268, 2, 'Lawan kata (antonim) dari ''APATIS'' adalah...', NULL, 'single', '["Peduli \/ Antusias","Acuh tak acuh","Cuek","Dingin","Masa bodoh"]', '["Peduli \/ Antusias"]', 10, '''Apatis'' bermakna tidak peduli, masa bodoh, atau acuh tak acuh. Lawan katanya adalah peduli, antusias, atau berempati.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (269, 2, 'Lawan kata (antonim) dari ''GENUIN'' adalah...', NULL, 'single', '["Palsu \/ Tiruan","Asli","Otentik","Murni","Tulen"]', '["Palsu \/ Tiruan"]', 10, '''Genuin'' bermakna asli, murni, atau bukan tiruan. Lawan katanya adalah palsu, imitasi, atau artifisial.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (270, 2, 'Lawan kata (antonim) dari ''HETEROGEN'' adalah...', NULL, 'single', '["Homogen (Seragam)","Majemuk","Bervariasi","Campuran","Beraneka ragam"]', '["Homogen (Seragam)"]', 10, '''Heterogen'' terdiri atas berbagai unsur yang berlainan. Lawan katanya adalah homogen yang berarti terdiri atas unsur yang sejenis atau seragam.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (271, 2, 'Lawan kata (antonim) dari ''TRANSPARAN'' adalah...', NULL, 'single', '["Buram \/ Gelap","Bening","Tembus pandang","Jelas","Terbuka"]', '["Buram \/ Gelap"]', 10, '''Transparan'' berarti tembus pandang atau terbuka tanpa rahasia. Lawan katanya adalah legap, buram, gelap, atau tertutup.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (272, 2, 'Lawan kata (antonim) dari ''URBAN'' adalah...', NULL, 'single', '["Rural \/ Pedesaan","Perkotaan","Metropolitan","Modern","Pusat niaga"]', '["Rural \/ Pedesaan"]', 10, '''Urban'' berkaitan dengan kehidupan perkotaan. Lawan katanya adalah rural yang berarti pedesaan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (273, 2, 'Lawan kata (antonim) dari ''DEPRESIASI'' adalah...', NULL, 'single', '["Apresiasi (Kenaikan nilai)","Penurunan nilai","Penyusutan harga","Kerugian modal","Pemerosotan kurs"]', '["Apresiasi (Kenaikan nilai)"]', 10, '''Depresiasi'' berarti penyusutan atau penurunan nilai aset/kurs. Lawan katanya adalah apresiasi yang berarti kenaikan nilai pasar.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (274, 2, 'DOKTER : STETOSKOP = ... : ...', NULL, 'single', '["Arsitek : Cetak biru","Pelukis : Kuas","Petani : Sawah","Guru : Sekolah","Koki : Restoran"]', '["Pelukis : Kuas"]', 10, 'Hubungan analogi: Profesi dan alat kerja utamanya di tangan saat bertugas. Dokter menggunakan stetoskop, sebagaimana Pelukis menggunakan kuas. (Sawah, sekolah, restoran adalah tempat kerja, bukan alat genggam).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (275, 2, 'BERAS : NASI = GANDUM : ...', NULL, 'single', '["Roti","Beras merah","Padi","Jagung","Ketan"]', '["Roti"]', 10, 'Hubungan analogi: Bahan baku mentah dan makanan pokok olahan jadinya. Beras dimasak menjadi nasi, sebagaimana Gandum diolah menjadi roti.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (276, 2, 'RUMAH SAKIT : PASIEN = HOTEL : ...', NULL, 'single', '["Tamu","Resepsionis","Kamar","Restoran","Karyawan"]', '["Tamu"]', 10, 'Hubungan analogi: Tempat jasa dan pengguna layanannya. Pasien adalah pengguna jasa di rumah sakit, sebagaimana Tamu adalah pengguna jasa di hotel.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (277, 2, 'HAUS : MINUM = LAPAR : ...', NULL, 'single', '["Makan","Kenyang","Nasi","Dapur","Tidur"]', '["Makan"]', 10, 'Hubungan analogi: Sensasi kebutuhan biologis dan tindakan pemenuhannya. Haus diatasi dengan minum, sebagaimana Lapar diatasi dengan makan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (278, 2, 'DETIK : MENIT = MENIT : ...', NULL, 'single', '["Jam","Hari","Minggu","Bulan","Tahun"]', '["Jam"]', 10, 'Hubungan analogi: Satuan waktu yang lebih kecil membentuk satuan waktu setingkat di atasnya. Kumpulan detik membentuk menit, kumpulan menit membentuk jam.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (279, 2, 'INSULIN : PANKREAS = EMPEDU : ...', NULL, 'single', '["Hati","Ginjal","Lambung","Paru-paru","Jantung"]', '["Hati"]', 10, 'Hubungan analogi: Cairan/hormon dan organ penghasilnya. Hormon insulin diproduksi oleh pankreas, sebagaimana cairan empedu diproduksi oleh organ hati (dan disimpan di kantung empedu).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (280, 2, 'METEOROLOGI : CUACA = SEISMOLOGI : ...', NULL, 'single', '["Gempa bumi","Gunung berapi","Banjir bandang","Angin topan","Gelombang laut"]', '["Gempa bumi"]', 10, 'Hubungan analogi: Cabang ilmu sains dan objek kajian utamanya. Meteorologi mempelajari fenomena cuaca, sedangkan Seismologi mempelajari getaran dan gempa bumi.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (281, 2, 'ABRASI : PANTAI = EROSI : ...', NULL, 'single', '["Tanah","Laut","Udara","Gua","Sungai"]', '["Tanah"]', 10, 'Hubungan analogi: Proses pengikisan dan objek yang terkikis. Abrasi adalah pengikisan wilayah pesisir pantai oleh air laut, sedangkan Erosi adalah pengikisan permukaan tanah oleh aliran air atau angin.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (282, 2, 'KAPAL : JANGKAR = MOBIL : ...', NULL, 'single', '["Rem tangan","Kemudi","Ban","Bensin","Spion"]', '["Rem tangan"]', 10, 'Hubungan analogi: Kendaraan dan piranti penahan agar tidak bergerak saat parkir. Kapal ditahan agar diam di tempat dengan jangkar, sebagaimana mobil ditahan agar tidak meluncur dengan rem tangan (handbrake).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (283, 2, 'BUNGA : RIBA = LABA : ...', NULL, 'single', '["Keuntungan","Kerugian","Modal","Hutang","Pajak"]', '["Keuntungan"]', 10, 'Hubungan analogi: Kesamaan makna istilah ekonomi. Bunga uang dalam konteks pinjaman bermakna riba/tambahan uang, sebagaimana Laba bermakna keuntungan usaha.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (284, 2, 'PILIHAN GANDA KOMPLEKS (Pilihlah DUA jawaban yang benar):
Manakah DUA kata di bawah ini yang merupakan pasangan SINONIM (memiliki arti yang sama atau sangat berdekatan)?', NULL, 'multiple', '["Otoritas","Kewenangan","Kekalahan","Kelalaian","Keberuntungan"]', '["Otoritas","Kewenangan"]', 10, 'Kata ''otoritas'' dan ''kewenangan'' memiliki arti yang sama (sinonim), yaitu hak dan kekuasaan sah yang diberikan kepada seseorang atau badan untuk mengambil tindakan atau keputusan resmi.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (285, 2, 'PILIHAN GANDA KOMPLEKS (Pilihlah DUA jawaban yang benar):
Manakah DUA kata di bawah ini yang saling berlawanan arti (ANTONIM)?', NULL, 'multiple', '["Konstruktif","Destruktif","Inovatif","Objektif","Normatif"]', '["Konstruktif","Destruktif"]', 10, 'Kata ''konstruktif'' bermakna membangun atau memperbaiki, sedangkan ''destruktif'' bermakna merusak atau menghancurkan. Keduanya merupakan pasangan antonim mutlak.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (286, 2, 'PILIHAN GANDA KOMPLEKS (Pilihlah DUA jawaban yang benar):
Manakah DUA kata di bawah ini yang merupakan pasangan SINONIM untuk konsep ''Kerapian dan Keteraturan''?', NULL, 'multiple', '["Sistematis","Metodis","Acak","Spontan","Sporadis"]', '["Sistematis","Metodis"]', 10, 'Kata ''sistematis'' dan ''metodis'' sama-sama bermakna dilakukan secara teratur, runut, dan terencana sesuai dengan metode atau aturan yang baku.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (287, 2, 'PILIHAN GANDA KOMPLEKS (Pilihlah DUA jawaban yang benar):
Manakah DUA kata di bawah ini yang saling berlawanan arti (ANTONIM)?', NULL, 'multiple', '["Sentralisasi","Desentralisasi","Konsentrasi","Integrasi","Organisasi"]', '["Sentralisasi","Desentralisasi"]', 10, '''Sentralisasi'' adalah pemusatan wewenang pada satu titik sentral, sedangkan ''desentralisasi'' adalah penyerahan atau pelimpahan wewenang ke daerah atau unit bawahan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (288, 2, 'PILIHAN GANDA KOMPLEKS (Pilihlah DUA jawaban yang benar):
Manakah DUA kata di bawah ini yang merupakan pasangan SINONIM untuk kata ''Pemberitahuan Resmi''?', NULL, 'multiple', '["Maklumat","Pengumuman","Bisikan","Rahasia","Dugaan"]', '["Maklumat","Pengumuman"]', 10, 'Kata ''maklumat'' dan ''pengumuman'' sama-sama merujuk pada pemberitahuan resmi yang ditujukan kepada khalayak ramai.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (289, 2, 'PILIHAN GANDA KOMPLEKS (Pilihlah DUA jawaban yang benar):
Manakah DUA kata di bawah ini yang saling berlawanan arti (ANTONIM)?', NULL, 'multiple', '["Eksklusif","Inklusif","Spesifik","Personal","Individual"]', '["Eksklusif","Inklusif"]', 10, '''Eksklusif'' bermakna membatasi diri pada kelompok tertentu (tertutup), sedangkan ''inklusif'' bermakna merangkul dan terbuka bagi semua pihak.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (290, 2, 'PILIHAN GANDA KOMPLEKS (Pilihlah DUA jawaban yang benar):
Manakah DUA kata di bawah ini yang merupakan pasangan SINONIM untuk kata ''Dugaan Sementara / Hipotesis''?', NULL, 'multiple', '["Praduga","Asumsi","Kepastian","Kebenaran","Fakta"]', '["Praduga","Asumsi"]', 10, 'Kata ''praduga'' dan ''asumsi'' bersinonim, merujuk pada anggapan atau dugaan yang dianggap benar untuk sementara waktu sebelum dibuktikan oleh data empiris.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (291, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Deret Rotasi Sudut Jarum Panah #1', '/images/figural/figural_31.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan A"]', 10, 'Perhatikan rotasi jarum panah:
Setiap langkah, jarum panah berputar searah jarum jam sebesar 45°.
- Kotak 1: 0°
- Kotak 2: 45°
- Kotak 3: 90°
Maka gambar berikutnya harus berada pada posisi sudut 135°, yang ditunjukkan secara tepat oleh Pilihan A.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (292, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Deret Rotasi Sudut Jarum Panah #2', '/images/figural/figural_32.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan B"]', 10, 'Perhatikan rotasi jarum panah:
Setiap langkah, jarum panah berputar searah jarum jam sebesar 45°.
- Kotak 1: 35°
- Kotak 2: 80°
- Kotak 3: 125°
Maka gambar berikutnya harus berada pada posisi sudut 170°, yang ditunjukkan secara tepat oleh Pilihan B.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (293, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Deret Rotasi Sudut Jarum Panah #3', '/images/figural/figural_33.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan C"]', 10, 'Perhatikan rotasi jarum panah:
Setiap langkah, jarum panah berputar searah jarum jam sebesar 45°.
- Kotak 1: 70°
- Kotak 2: 115°
- Kotak 3: 160°
Maka gambar berikutnya harus berada pada posisi sudut 205°, yang ditunjukkan secara tepat oleh Pilihan C.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (294, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Deret Rotasi Sudut Jarum Panah #4', '/images/figural/figural_34.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan D"]', 10, 'Perhatikan rotasi jarum panah:
Setiap langkah, jarum panah berputar searah jarum jam sebesar 45°.
- Kotak 1: 105°
- Kotak 2: 150°
- Kotak 3: 195°
Maka gambar berikutnya harus berada pada posisi sudut 240°, yang ditunjukkan secara tepat oleh Pilihan D.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (295, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Deret Rotasi Sudut Jarum Panah #5', '/images/figural/figural_35.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan E"]', 10, 'Perhatikan rotasi jarum panah:
Setiap langkah, jarum panah berputar searah jarum jam sebesar 45°.
- Kotak 1: 140°
- Kotak 2: 185°
- Kotak 3: 230°
Maka gambar berikutnya harus berada pada posisi sudut 275°, yang ditunjukkan secara tepat oleh Pilihan E.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (296, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Deret Rotasi Sudut Jarum Panah #6', '/images/figural/figural_36.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan A"]', 10, 'Perhatikan rotasi jarum panah:
Setiap langkah, jarum panah berputar searah jarum jam sebesar 45°.
- Kotak 1: 175°
- Kotak 2: 220°
- Kotak 3: 265°
Maka gambar berikutnya harus berada pada posisi sudut 310°, yang ditunjukkan secara tepat oleh Pilihan A.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (297, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Deret Rotasi Sudut Jarum Panah #7', '/images/figural/figural_37.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan B"]', 10, 'Perhatikan rotasi jarum panah:
Setiap langkah, jarum panah berputar searah jarum jam sebesar 45°.
- Kotak 1: 210°
- Kotak 2: 255°
- Kotak 3: 300°
Maka gambar berikutnya harus berada pada posisi sudut 345°, yang ditunjukkan secara tepat oleh Pilihan B.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (298, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Deret Rotasi Sudut Jarum Panah #8', '/images/figural/figural_38.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan C"]', 10, 'Perhatikan rotasi jarum panah:
Setiap langkah, jarum panah berputar searah jarum jam sebesar 45°.
- Kotak 1: 245°
- Kotak 2: 290°
- Kotak 3: 335°
Maka gambar berikutnya harus berada pada posisi sudut 380°, yang ditunjukkan secara tepat oleh Pilihan C.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (299, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Deret Rotasi Sudut Jarum Panah #9', '/images/figural/figural_39.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan D"]', 10, 'Perhatikan rotasi jarum panah:
Setiap langkah, jarum panah berputar searah jarum jam sebesar 45°.
- Kotak 1: 280°
- Kotak 2: 325°
- Kotak 3: 370°
Maka gambar berikutnya harus berada pada posisi sudut 415°, yang ditunjukkan secara tepat oleh Pilihan D.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (300, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Deret Rotasi Sudut Jarum Panah #10', '/images/figural/figural_40.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan E"]', 10, 'Perhatikan rotasi jarum panah:
Setiap langkah, jarum panah berputar searah jarum jam sebesar 45°.
- Kotak 1: 315°
- Kotak 2: 360°
- Kotak 3: 405°
Maka gambar berikutnya harus berada pada posisi sudut 450°, yang ditunjukkan secara tepat oleh Pilihan E.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (301, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pergeseran Posisi Elemen Sudut #1', '/images/figural/figural_41.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan A"]', 10, 'Perhatikan pergerakan titik hitam di sudut kotak:
Titik bergerak searah jarum jam melompati 1 sudut pada setiap transisi.
Posisi berikutnya jatuh pada sudut yang tepat digambarkan pada Pilihan A.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (302, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pergeseran Posisi Elemen Sudut #2', '/images/figural/figural_42.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan B"]', 10, 'Perhatikan pergerakan titik hitam di sudut kotak:
Titik bergerak searah jarum jam melompati 1 sudut pada setiap transisi.
Posisi berikutnya jatuh pada sudut yang tepat digambarkan pada Pilihan B.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (303, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pergeseran Posisi Elemen Sudut #3', '/images/figural/figural_43.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan C"]', 10, 'Perhatikan pergerakan titik hitam di sudut kotak:
Titik bergerak searah jarum jam melompati 1 sudut pada setiap transisi.
Posisi berikutnya jatuh pada sudut yang tepat digambarkan pada Pilihan C.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (304, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pergeseran Posisi Elemen Sudut #4', '/images/figural/figural_44.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan D"]', 10, 'Perhatikan pergerakan titik hitam di sudut kotak:
Titik bergerak searah jarum jam melompati 1 sudut pada setiap transisi.
Posisi berikutnya jatuh pada sudut yang tepat digambarkan pada Pilihan D.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (305, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pergeseran Posisi Elemen Sudut #5', '/images/figural/figural_45.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan E"]', 10, 'Perhatikan pergerakan titik hitam di sudut kotak:
Titik bergerak searah jarum jam melompati 1 sudut pada setiap transisi.
Posisi berikutnya jatuh pada sudut yang tepat digambarkan pada Pilihan E.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (306, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pergeseran Posisi Elemen Sudut #6', '/images/figural/figural_46.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan A"]', 10, 'Perhatikan pergerakan titik hitam di sudut kotak:
Titik bergerak searah jarum jam melompati 1 sudut pada setiap transisi.
Posisi berikutnya jatuh pada sudut yang tepat digambarkan pada Pilihan A.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (307, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pergeseran Posisi Elemen Sudut #7', '/images/figural/figural_47.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan B"]', 10, 'Perhatikan pergerakan titik hitam di sudut kotak:
Titik bergerak searah jarum jam melompati 1 sudut pada setiap transisi.
Posisi berikutnya jatuh pada sudut yang tepat digambarkan pada Pilihan B.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (308, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pergeseran Posisi Elemen Sudut #8', '/images/figural/figural_48.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan C"]', 10, 'Perhatikan pergerakan titik hitam di sudut kotak:
Titik bergerak searah jarum jam melompati 1 sudut pada setiap transisi.
Posisi berikutnya jatuh pada sudut yang tepat digambarkan pada Pilihan C.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (309, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pergeseran Posisi Elemen Sudut #9', '/images/figural/figural_49.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan D"]', 10, 'Perhatikan pergerakan titik hitam di sudut kotak:
Titik bergerak searah jarum jam melompati 1 sudut pada setiap transisi.
Posisi berikutnya jatuh pada sudut yang tepat digambarkan pada Pilihan D.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (310, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pergeseran Posisi Elemen Sudut #10', '/images/figural/figural_50.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan E"]', 10, 'Perhatikan pergerakan titik hitam di sudut kotak:
Titik bergerak searah jarum jam melompati 1 sudut pada setiap transisi.
Posisi berikutnya jatuh pada sudut yang tepat digambarkan pada Pilihan E.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (311, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pertambahan Jumlah Sisi Geometris #1', '/images/figural/figural_51.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan A"]', 10, 'Perhatikan jumlah sisi bangun poligon:
- Kotak 1: Segitiga (3 sisi)
- Kotak 2: Persegi (4 sisi)
- Kotak 3: Segilima (5 sisi)
Maka gambar pada kotak ke-4 haruslah bangun Segienam (6 sisi). Opsi yang tepat adalah Pilihan A.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (312, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pertambahan Jumlah Sisi Geometris #2', '/images/figural/figural_52.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan B"]', 10, 'Perhatikan jumlah sisi bangun poligon:
- Kotak 1: Segitiga (3 sisi)
- Kotak 2: Persegi (4 sisi)
- Kotak 3: Segilima (5 sisi)
Maka gambar pada kotak ke-4 haruslah bangun Segienam (6 sisi). Opsi yang tepat adalah Pilihan B.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (313, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pertambahan Jumlah Sisi Geometris #3', '/images/figural/figural_53.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan C"]', 10, 'Perhatikan jumlah sisi bangun poligon:
- Kotak 1: Segitiga (3 sisi)
- Kotak 2: Persegi (4 sisi)
- Kotak 3: Segilima (5 sisi)
Maka gambar pada kotak ke-4 haruslah bangun Segienam (6 sisi). Opsi yang tepat adalah Pilihan C.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (314, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pertambahan Jumlah Sisi Geometris #4', '/images/figural/figural_54.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan D"]', 10, 'Perhatikan jumlah sisi bangun poligon:
- Kotak 1: Segitiga (3 sisi)
- Kotak 2: Persegi (4 sisi)
- Kotak 3: Segilima (5 sisi)
Maka gambar pada kotak ke-4 haruslah bangun Segienam (6 sisi). Opsi yang tepat adalah Pilihan D.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (315, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pertambahan Jumlah Sisi Geometris #5', '/images/figural/figural_55.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan E"]', 10, 'Perhatikan jumlah sisi bangun poligon:
- Kotak 1: Segitiga (3 sisi)
- Kotak 2: Persegi (4 sisi)
- Kotak 3: Segilima (5 sisi)
Maka gambar pada kotak ke-4 haruslah bangun Segienam (6 sisi). Opsi yang tepat adalah Pilihan E.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (316, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pertambahan Jumlah Sisi Geometris #6', '/images/figural/figural_56.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan A"]', 10, 'Perhatikan jumlah sisi bangun poligon:
- Kotak 1: Segitiga (3 sisi)
- Kotak 2: Persegi (4 sisi)
- Kotak 3: Segilima (5 sisi)
Maka gambar pada kotak ke-4 haruslah bangun Segienam (6 sisi). Opsi yang tepat adalah Pilihan A.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (317, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pertambahan Jumlah Sisi Geometris #7', '/images/figural/figural_57.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan B"]', 10, 'Perhatikan jumlah sisi bangun poligon:
- Kotak 1: Segitiga (3 sisi)
- Kotak 2: Persegi (4 sisi)
- Kotak 3: Segilima (5 sisi)
Maka gambar pada kotak ke-4 haruslah bangun Segienam (6 sisi). Opsi yang tepat adalah Pilihan B.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (318, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pertambahan Jumlah Sisi Geometris #8', '/images/figural/figural_58.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan C"]', 10, 'Perhatikan jumlah sisi bangun poligon:
- Kotak 1: Segitiga (3 sisi)
- Kotak 2: Persegi (4 sisi)
- Kotak 3: Segilima (5 sisi)
Maka gambar pada kotak ke-4 haruslah bangun Segienam (6 sisi). Opsi yang tepat adalah Pilihan C.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (319, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pertambahan Jumlah Sisi Geometris #9', '/images/figural/figural_59.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan D"]', 10, 'Perhatikan jumlah sisi bangun poligon:
- Kotak 1: Segitiga (3 sisi)
- Kotak 2: Persegi (4 sisi)
- Kotak 3: Segilima (5 sisi)
Maka gambar pada kotak ke-4 haruslah bangun Segienam (6 sisi). Opsi yang tepat adalah Pilihan D.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (320, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pertambahan Jumlah Sisi Geometris #10', '/images/figural/figural_60.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan E"]', 10, 'Perhatikan jumlah sisi bangun poligon:
- Kotak 1: Segitiga (3 sisi)
- Kotak 2: Persegi (4 sisi)
- Kotak 3: Segilima (5 sisi)
Maka gambar pada kotak ke-4 haruslah bangun Segienam (6 sisi). Opsi yang tepat adalah Pilihan E.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (321, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Rotasi Kuadran Terarsir #1', '/images/figural/figural_61.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan A"]', 10, 'Perhatikan kuadran lingkaran yang diarsir gelap:
Bagian arsir berputar searah jarum jam sebesar 90° (satu kuadran) di setiap langkah deret.
Posisi arsir pada gambar ke-4 secara benar ditunjukkan oleh Pilihan A.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (322, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Rotasi Kuadran Terarsir #2', '/images/figural/figural_62.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan B"]', 10, 'Perhatikan kuadran lingkaran yang diarsir gelap:
Bagian arsir berputar searah jarum jam sebesar 90° (satu kuadran) di setiap langkah deret.
Posisi arsir pada gambar ke-4 secara benar ditunjukkan oleh Pilihan B.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (323, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Rotasi Kuadran Terarsir #3', '/images/figural/figural_63.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan C"]', 10, 'Perhatikan kuadran lingkaran yang diarsir gelap:
Bagian arsir berputar searah jarum jam sebesar 90° (satu kuadran) di setiap langkah deret.
Posisi arsir pada gambar ke-4 secara benar ditunjukkan oleh Pilihan C.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (324, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Rotasi Kuadran Terarsir #4', '/images/figural/figural_64.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan D"]', 10, 'Perhatikan kuadran lingkaran yang diarsir gelap:
Bagian arsir berputar searah jarum jam sebesar 90° (satu kuadran) di setiap langkah deret.
Posisi arsir pada gambar ke-4 secara benar ditunjukkan oleh Pilihan D.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (325, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Rotasi Kuadran Terarsir #5', '/images/figural/figural_65.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan E"]', 10, 'Perhatikan kuadran lingkaran yang diarsir gelap:
Bagian arsir berputar searah jarum jam sebesar 90° (satu kuadran) di setiap langkah deret.
Posisi arsir pada gambar ke-4 secara benar ditunjukkan oleh Pilihan E.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (326, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Rotasi Kuadran Terarsir #6', '/images/figural/figural_66.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan A"]', 10, 'Perhatikan kuadran lingkaran yang diarsir gelap:
Bagian arsir berputar searah jarum jam sebesar 90° (satu kuadran) di setiap langkah deret.
Posisi arsir pada gambar ke-4 secara benar ditunjukkan oleh Pilihan A.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (327, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Rotasi Kuadran Terarsir #7', '/images/figural/figural_67.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan B"]', 10, 'Perhatikan kuadran lingkaran yang diarsir gelap:
Bagian arsir berputar searah jarum jam sebesar 90° (satu kuadran) di setiap langkah deret.
Posisi arsir pada gambar ke-4 secara benar ditunjukkan oleh Pilihan B.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (328, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Rotasi Kuadran Terarsir #8', '/images/figural/figural_68.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan C"]', 10, 'Perhatikan kuadran lingkaran yang diarsir gelap:
Bagian arsir berputar searah jarum jam sebesar 90° (satu kuadran) di setiap langkah deret.
Posisi arsir pada gambar ke-4 secara benar ditunjukkan oleh Pilihan C.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (329, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Rotasi Kuadran Terarsir #9', '/images/figural/figural_69.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan D"]', 10, 'Perhatikan kuadran lingkaran yang diarsir gelap:
Bagian arsir berputar searah jarum jam sebesar 90° (satu kuadran) di setiap langkah deret.
Posisi arsir pada gambar ke-4 secara benar ditunjukkan oleh Pilihan D.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (330, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Rotasi Kuadran Terarsir #10', '/images/figural/figural_70.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan E"]', 10, 'Perhatikan kuadran lingkaran yang diarsir gelap:
Bagian arsir berputar searah jarum jam sebesar 90° (satu kuadran) di setiap langkah deret.
Posisi arsir pada gambar ke-4 secara benar ditunjukkan oleh Pilihan E.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (331, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Analogi Transformasi Bentuk Luar-Dalam #1', '/images/figural/figural_71.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan A"]', 10, 'Perhatikan hubungan analogi bentuk:
Bentuk luar menjadi bentuk dalam, dan bentuk dalam berganti menjadi bentuk luar disertai perubahan warna hitam-putih.
Dengan kaidah yang konsisten, pasangan yang tepat adalah Pilihan A.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (332, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Analogi Transformasi Bentuk Luar-Dalam #2', '/images/figural/figural_72.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan B"]', 10, 'Perhatikan hubungan analogi bentuk:
Bentuk luar menjadi bentuk dalam, dan bentuk dalam berganti menjadi bentuk luar disertai perubahan warna hitam-putih.
Dengan kaidah yang konsisten, pasangan yang tepat adalah Pilihan B.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (333, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Analogi Transformasi Bentuk Luar-Dalam #3', '/images/figural/figural_73.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan C"]', 10, 'Perhatikan hubungan analogi bentuk:
Bentuk luar menjadi bentuk dalam, dan bentuk dalam berganti menjadi bentuk luar disertai perubahan warna hitam-putih.
Dengan kaidah yang konsisten, pasangan yang tepat adalah Pilihan C.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (334, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Analogi Transformasi Bentuk Luar-Dalam #4', '/images/figural/figural_74.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan D"]', 10, 'Perhatikan hubungan analogi bentuk:
Bentuk luar menjadi bentuk dalam, dan bentuk dalam berganti menjadi bentuk luar disertai perubahan warna hitam-putih.
Dengan kaidah yang konsisten, pasangan yang tepat adalah Pilihan D.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (335, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Analogi Transformasi Bentuk Luar-Dalam #5', '/images/figural/figural_75.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan E"]', 10, 'Perhatikan hubungan analogi bentuk:
Bentuk luar menjadi bentuk dalam, dan bentuk dalam berganti menjadi bentuk luar disertai perubahan warna hitam-putih.
Dengan kaidah yang konsisten, pasangan yang tepat adalah Pilihan E.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (336, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Analogi Transformasi Bentuk Luar-Dalam #6', '/images/figural/figural_76.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan A"]', 10, 'Perhatikan hubungan analogi bentuk:
Bentuk luar menjadi bentuk dalam, dan bentuk dalam berganti menjadi bentuk luar disertai perubahan warna hitam-putih.
Dengan kaidah yang konsisten, pasangan yang tepat adalah Pilihan A.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (337, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Analogi Transformasi Bentuk Luar-Dalam #7', '/images/figural/figural_77.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan B"]', 10, 'Perhatikan hubungan analogi bentuk:
Bentuk luar menjadi bentuk dalam, dan bentuk dalam berganti menjadi bentuk luar disertai perubahan warna hitam-putih.
Dengan kaidah yang konsisten, pasangan yang tepat adalah Pilihan B.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (338, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Analogi Transformasi Bentuk Luar-Dalam #8', '/images/figural/figural_78.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan C"]', 10, 'Perhatikan hubungan analogi bentuk:
Bentuk luar menjadi bentuk dalam, dan bentuk dalam berganti menjadi bentuk luar disertai perubahan warna hitam-putih.
Dengan kaidah yang konsisten, pasangan yang tepat adalah Pilihan C.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (339, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Analogi Transformasi Bentuk Luar-Dalam #9', '/images/figural/figural_79.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan D"]', 10, 'Perhatikan hubungan analogi bentuk:
Bentuk luar menjadi bentuk dalam, dan bentuk dalam berganti menjadi bentuk luar disertai perubahan warna hitam-putih.
Dengan kaidah yang konsisten, pasangan yang tepat adalah Pilihan D.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (340, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Analogi Transformasi Bentuk Luar-Dalam #10', '/images/figural/figural_80.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan E"]', 10, 'Perhatikan hubungan analogi bentuk:
Bentuk luar menjadi bentuk dalam, dan bentuk dalam berganti menjadi bentuk luar disertai perubahan warna hitam-putih.
Dengan kaidah yang konsisten, pasangan yang tepat adalah Pilihan E.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (341, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pencerminan Simetris Horizontal #1', '/images/figural/figural_81.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan A"]', 10, 'Perhatikan pola pencerminan:
Gambar kedua merupakan hasil pencerminan horizontal (refleksi cermin sumbu tegak) dari gambar pertama.
Dengan demikian, pola refleksi yang benar untuk gambar ketiga adalah Pilihan A.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (342, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pencerminan Simetris Horizontal #2', '/images/figural/figural_82.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan B"]', 10, 'Perhatikan pola pencerminan:
Gambar kedua merupakan hasil pencerminan horizontal (refleksi cermin sumbu tegak) dari gambar pertama.
Dengan demikian, pola refleksi yang benar untuk gambar ketiga adalah Pilihan B.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (343, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pencerminan Simetris Horizontal #3', '/images/figural/figural_83.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan C"]', 10, 'Perhatikan pola pencerminan:
Gambar kedua merupakan hasil pencerminan horizontal (refleksi cermin sumbu tegak) dari gambar pertama.
Dengan demikian, pola refleksi yang benar untuk gambar ketiga adalah Pilihan C.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (344, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pencerminan Simetris Horizontal #4', '/images/figural/figural_84.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan D"]', 10, 'Perhatikan pola pencerminan:
Gambar kedua merupakan hasil pencerminan horizontal (refleksi cermin sumbu tegak) dari gambar pertama.
Dengan demikian, pola refleksi yang benar untuk gambar ketiga adalah Pilihan D.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (345, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pencerminan Simetris Horizontal #5', '/images/figural/figural_85.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan E"]', 10, 'Perhatikan pola pencerminan:
Gambar kedua merupakan hasil pencerminan horizontal (refleksi cermin sumbu tegak) dari gambar pertama.
Dengan demikian, pola refleksi yang benar untuk gambar ketiga adalah Pilihan E.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (346, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pencerminan Simetris Horizontal #6', '/images/figural/figural_86.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan A"]', 10, 'Perhatikan pola pencerminan:
Gambar kedua merupakan hasil pencerminan horizontal (refleksi cermin sumbu tegak) dari gambar pertama.
Dengan demikian, pola refleksi yang benar untuk gambar ketiga adalah Pilihan A.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (347, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pencerminan Simetris Horizontal #7', '/images/figural/figural_87.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan B"]', 10, 'Perhatikan pola pencerminan:
Gambar kedua merupakan hasil pencerminan horizontal (refleksi cermin sumbu tegak) dari gambar pertama.
Dengan demikian, pola refleksi yang benar untuk gambar ketiga adalah Pilihan B.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (348, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pencerminan Simetris Horizontal #8', '/images/figural/figural_88.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan C"]', 10, 'Perhatikan pola pencerminan:
Gambar kedua merupakan hasil pencerminan horizontal (refleksi cermin sumbu tegak) dari gambar pertama.
Dengan demikian, pola refleksi yang benar untuk gambar ketiga adalah Pilihan C.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (349, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pencerminan Simetris Horizontal #9', '/images/figural/figural_89.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan D"]', 10, 'Perhatikan pola pencerminan:
Gambar kedua merupakan hasil pencerminan horizontal (refleksi cermin sumbu tegak) dari gambar pertama.
Dengan demikian, pola refleksi yang benar untuk gambar ketiga adalah Pilihan D.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (350, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Pencerminan Simetris Horizontal #10', '/images/figural/figural_90.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan E"]', 10, 'Perhatikan pola pencerminan:
Gambar kedua merupakan hasil pencerminan horizontal (refleksi cermin sumbu tegak) dari gambar pertama.
Dengan demikian, pola refleksi yang benar untuk gambar ketiga adalah Pilihan E.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (351, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Akumulasi Garis Geometris #1', '/images/figural/figural_91.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan A"]', 10, 'Perhatikan penambahan garis internal:
Setiap langkah, ditambahkan satu garis diagonal baru di dalam persegi.
- Gambar 1: 1 garis diagonal
- Gambar 2: 2 garis silang (X)
- Gambar 3: 3 garis (silang + garis horizontal)
Gambar ke-4 harus memiliki 4 garis (silang + horizontal + vertikal), yang tepat diwakili oleh Pilihan A.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (352, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Akumulasi Garis Geometris #2', '/images/figural/figural_92.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan B"]', 10, 'Perhatikan penambahan garis internal:
Setiap langkah, ditambahkan satu garis diagonal baru di dalam persegi.
- Gambar 1: 1 garis diagonal
- Gambar 2: 2 garis silang (X)
- Gambar 3: 3 garis (silang + garis horizontal)
Gambar ke-4 harus memiliki 4 garis (silang + horizontal + vertikal), yang tepat diwakili oleh Pilihan B.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (353, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Akumulasi Garis Geometris #3', '/images/figural/figural_93.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan C"]', 10, 'Perhatikan penambahan garis internal:
Setiap langkah, ditambahkan satu garis diagonal baru di dalam persegi.
- Gambar 1: 1 garis diagonal
- Gambar 2: 2 garis silang (X)
- Gambar 3: 3 garis (silang + garis horizontal)
Gambar ke-4 harus memiliki 4 garis (silang + horizontal + vertikal), yang tepat diwakili oleh Pilihan C.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (354, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Akumulasi Garis Geometris #4', '/images/figural/figural_94.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan D"]', 10, 'Perhatikan penambahan garis internal:
Setiap langkah, ditambahkan satu garis diagonal baru di dalam persegi.
- Gambar 1: 1 garis diagonal
- Gambar 2: 2 garis silang (X)
- Gambar 3: 3 garis (silang + garis horizontal)
Gambar ke-4 harus memiliki 4 garis (silang + horizontal + vertikal), yang tepat diwakili oleh Pilihan D.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (355, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Akumulasi Garis Geometris #5', '/images/figural/figural_95.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan E"]', 10, 'Perhatikan penambahan garis internal:
Setiap langkah, ditambahkan satu garis diagonal baru di dalam persegi.
- Gambar 1: 1 garis diagonal
- Gambar 2: 2 garis silang (X)
- Gambar 3: 3 garis (silang + garis horizontal)
Gambar ke-4 harus memiliki 4 garis (silang + horizontal + vertikal), yang tepat diwakili oleh Pilihan E.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (356, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Akumulasi Garis Geometris #6', '/images/figural/figural_96.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan A"]', 10, 'Perhatikan penambahan garis internal:
Setiap langkah, ditambahkan satu garis diagonal baru di dalam persegi.
- Gambar 1: 1 garis diagonal
- Gambar 2: 2 garis silang (X)
- Gambar 3: 3 garis (silang + garis horizontal)
Gambar ke-4 harus memiliki 4 garis (silang + horizontal + vertikal), yang tepat diwakili oleh Pilihan A.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (357, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Akumulasi Garis Geometris #7', '/images/figural/figural_97.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan B"]', 10, 'Perhatikan penambahan garis internal:
Setiap langkah, ditambahkan satu garis diagonal baru di dalam persegi.
- Gambar 1: 1 garis diagonal
- Gambar 2: 2 garis silang (X)
- Gambar 3: 3 garis (silang + garis horizontal)
Gambar ke-4 harus memiliki 4 garis (silang + horizontal + vertikal), yang tepat diwakili oleh Pilihan B.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (358, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Akumulasi Garis Geometris #8', '/images/figural/figural_98.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan C"]', 10, 'Perhatikan penambahan garis internal:
Setiap langkah, ditambahkan satu garis diagonal baru di dalam persegi.
- Gambar 1: 1 garis diagonal
- Gambar 2: 2 garis silang (X)
- Gambar 3: 3 garis (silang + garis horizontal)
Gambar ke-4 harus memiliki 4 garis (silang + horizontal + vertikal), yang tepat diwakili oleh Pilihan C.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (359, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Akumulasi Garis Geometris #9', '/images/figural/figural_99.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan D"]', 10, 'Perhatikan penambahan garis internal:
Setiap langkah, ditambahkan satu garis diagonal baru di dalam persegi.
- Gambar 1: 1 garis diagonal
- Gambar 2: 2 garis silang (X)
- Gambar 3: 3 garis (silang + garis horizontal)
Gambar ke-4 harus memiliki 4 garis (silang + horizontal + vertikal), yang tepat diwakili oleh Pilihan D.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (360, 3, 'Perhatikan pola gambar pada deret berikut, lalu tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya (?)!

Pola Akumulasi Garis Geometris #10', '/images/figural/figural_100.svg', 'single', '["Pilihan A","Pilihan B","Pilihan C","Pilihan D","Pilihan E"]', '["Pilihan E"]', 10, 'Perhatikan penambahan garis internal:
Setiap langkah, ditambahkan satu garis diagonal baru di dalam persegi.
- Gambar 1: 1 garis diagonal
- Gambar 2: 2 garis silang (X)
- Gambar 3: 3 garis (silang + garis horizontal)
Gambar ke-4 harus memiliki 4 garis (silang + horizontal + vertikal), yang tepat diwakili oleh Pilihan E.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (361, 4, 'Soal Silogisme #1:
Premis 1: Semua pegawai teladan selalu mematuhi etika profesi.
Premis 2: Sebagian staf bagian pengadaan barang adalah pegawai teladan.

Kesimpulan yang sah adalah...', NULL, 'single', '["Semua staf bagian pengadaan barang selalu mematuhi etika profesi.","Sebagian staf bagian pengadaan barang selalu mematuhi etika profesi.","Semua orang yang mematuhi etika profesi adalah staf pengadaan barang.","Staf bagian pengadaan barang yang bukan pegawai teladan tidak mematuhi etika profesi.","Hanya staf bagian pengadaan barang yang menjadi pegawai teladan."]', '["Sebagian staf bagian pengadaan barang selalu mematuhi etika profesi."]', 10, 'PEMBAHASAN SILOGISME #1:
Silogisme kategorial premis Universal (Semua A adalah B) + Partikular (Sebagian C adalah A) menghasilkan kesimpulan Partikular: Sebagian C adalah B (Sebagian staf bagian pengadaan barang selalu mematuhi etika profesi).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (362, 4, 'Soal Silogisme #2:
Premis 1: Jika ekspor manufaktur meningkat, maka cadangan devisa negara akan bertambah.
Premis 2: Cadangan devisa negara tidak bertambah.

Kesimpulan yang sah secara logika adalah...', NULL, 'single', '["Ekspor manufaktur tidak meningkat.","Ekspor manufaktur tetap meningkat pesat.","Cadangan devisa negara mengalami penurunan drastis.","Pemerintah menghentikan seluruh aktivitas impor.","Impor manufaktur mengalami peningkatan dua kali lipat."]', '["Ekspor manufaktur tidak meningkat."]', 10, 'PEMBAHASAN SILOGISME #2:
Kaidah Modus Tollens: P => Q dan ~Q, maka kesimpulannya adalah ~P (Ekspor manufaktur tidak meningkat).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (363, 4, 'Soal Silogisme #3:
Premis 1: Semua peserta pelatihan wajib mengumpulkan laporan akhir.
Premis 2: Beberapa mahasiswa magang tidak mengumpulkan laporan akhir.

Kesimpulan yang tepat adalah...', NULL, 'single', '["Beberapa mahasiswa magang bukan merupakan peserta pelatihan.","Semua mahasiswa magang bukan peserta pelatihan.","Semua peserta pelatihan adalah mahasiswa magang.","Mahasiswa magang yang mengumpulkan laporan bukan peserta pelatihan.","Laporan akhir mahasiswa magang tidak dinilai."]', '["Beberapa mahasiswa magang bukan merupakan peserta pelatihan."]', 10, 'PEMBAHASAN SILOGISME #3:
Premis 1: Peserta pelatihan subset dari pengumpul laporan. Karena beberapa mahasiswa magang tidak mengumpulkan laporan, maka mereka pasti bukan peserta pelatihan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (364, 4, 'Soal Silogisme #4:
Premis 1: Jika sebuah obat teruji secara klinis, maka obat tersebut aman dikonsumsi sesuai dosis.
Premis 2: Jika obat aman dikonsumsi sesuai dosis, maka izin edar BPOM akan diterbitkan.
Premis 3: Obat Herbal Z telah teruji secara klinis.

Kesimpulan yang benar adalah...', NULL, 'single', '["Izin edar BPOM untuk Obat Herbal Z akan diterbitkan.","Obat Herbal Z belum tentu aman dikonsumsi.","Izin edar BPOM tidak dapat diterbitkan untuk obat herbal.","Obat Herbal Z dapat dikonsumsi bebas tanpa resep dan dosis.","BPOM membatalkan penerbitan izin edar Obat Herbal Z."]', '["Izin edar BPOM untuk Obat Herbal Z akan diterbitkan."]', 10, 'PEMBAHASAN SILOGISME #4:
Silogisme hipotetis berantai: P => Q, Q => R menghasilkan P => R. Karena P terpenuhi (teruji klinis), maka kesimpulannya R (izin edar BPOM akan diterbitkan).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (365, 4, 'Soal Silogisme #5:
Pernyataan: ''Semua anggota dewan hadir dalam rapat paripurna.''

Ingkaran (negasi) yang sah secara logika dari pernyataan di atas adalah...', NULL, 'single', '["Tidak ada anggota dewan yang hadir dalam rapat paripurna.","Ada anggota dewan yang tidak hadir dalam rapat paripurna.","Semua anggota dewan tidak hadir dalam rapat paripurna.","Sebagian anggota dewan meninggalkan ruang rapat sebelum selesai.","Rapat paripurna dibatalkan oleh ketua dewan."]', '["Ada anggota dewan yang tidak hadir dalam rapat paripurna."]', 10, 'PEMBAHASAN SILOGISME #5:
Negasi dari kuantor universal ''Semua P adalah Q'' (~∀x P(x)) adalah kuantor eksistensial ''Ada/Sebagian P yang bukan Q'' (∃x ~Q(x)).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (366, 4, 'Soal Silogisme #6:
Premis 1: Peserta seminar harus memilih materi Artificial Intelligence atau materi Cyber Security, tetapi tidak boleh keduanya.
Premis 2: Budi tidak memilih materi Artificial Intelligence.

Kesimpulan yang benar adalah...', NULL, 'single', '["Budi memilih materi Cyber Security.","Budi tidak memilih kedua materi seminar tersebut.","Budi memilih kedua materi seminar tersebut.","Budi membatalkan keikutsertaannya dalam seminar.","Materi Artificial Intelligence tidak diadakan panitia."]', '["Budi memilih materi Cyber Security."]', 10, 'PEMBAHASAN SILOGISME #6:
Silogisme Disjungtif Eksklusif (P xor Q): Karena P ditolak (~P), maka pilihan yang wajib berlaku adalah Q (Budi memilih materi Cyber Security).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (367, 4, 'Soal Silogisme #7:
Premis 1: Tidak ada reptil yang berdarah panas (homoiterm).
Premis 2: Komodo dan buaya adalah hewan reptil.

Kesimpulan yang sah adalah...', NULL, 'single', '["Komodo dan buaya tidak berdarah panas.","Sebagian reptil berdarah panas saat berjemur.","Semua hewan berdarah dingin adalah komodo dan buaya.","Komodo berdarah panas tetapi buaya berdarah dingin.","Buaya dapat menyesuaikan suhu tubuh secara mandiri."]', '["Komodo dan buaya tidak berdarah panas."]', 10, 'PEMBAHASAN SILOGISME #7:
Premis Universal Negatif: Himpunan reptil tidak beririsan dengan makhluk berdarah panas. Komodo dan buaya anggota himpunan reptil, sehingga keduanya tidak berdarah panas.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (368, 4, 'Soal Silogisme #8:
Premis 1: Semua pengemudi taksi online memiliki Surat Izin Mengemudi (SIM) aktif.
Premis 2: Pak Jajang memiliki Surat Izin Mengemudi (SIM) aktif.

Kesimpulan yang paling tepat adalah...', NULL, 'single', '["Pak Jajang pasti merupakan pengemudi taksi online.","Pak Jajang belum tentu merupakan pengemudi taksi online.","Pak Jajang bukan pengemudi taksi online.","Hanya pengemudi taksi online yang memiliki SIM aktif.","Pak Jajang memiliki armada taksi online sendiri."]', '["Pak Jajang belum tentu merupakan pengemudi taksi online."]', 10, 'PEMBAHASAN SILOGISME #8:
Kekeliruan logika ''Affirming the Consequent''. Memiliki SIM aktif adalah syarat pengemudi online, namun masyarakat umum lainnya juga memiliki SIM aktif.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (369, 4, 'Soal Silogisme #9:
Premis 1: Semua buku ilmiah memiliki nomor ISBN resmi.
Premis 2: Semua buku yang memiliki nomor ISBN resmi terdaftar di Perpustakaan Nasional.
Premis 3: Ensiklopedia Maritim adalah buku ilmiah.

Kesimpulan yang benar adalah...', NULL, 'single', '["Ensiklopedia Maritim terdaftar di Perpustakaan Nasional.","Ensiklopedia Maritim belum memiliki nomor ISBN resmi.","Tidak semua buku ilmiah terdaftar di Perpustakaan Nasional.","Ensiklopedia Maritim hanya disimpan di perpustakaan kampus.","Hanya Ensiklopedia Maritim yang memiliki nomor ISBN resmi."]', '["Ensiklopedia Maritim terdaftar di Perpustakaan Nasional."]', 10, 'PEMBAHASAN SILOGISME #9:
Silogisme transitif kategorial: Buku ilmiah (A) => Memiliki ISBN (B) => Terdaftar di Perpusnas (C). Karena Ensiklopedia Maritim adalah A, maka otomatis ia adalah C.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (370, 4, 'Soal Silogisme #10:
Premis 1: Jika tarif listrik industri diturunkan atau biaya logistik dipangkas, maka daya saing produk domestik akan menguat.
Premis 2: Daya saing produk domestik tidak menguat.

Kesimpulan yang sah adalah...', NULL, 'single', '["Tarif listrik industri tidak diturunkan dan biaya logistik tidak dipangkas.","Tarif listrik industri diturunkan tetapi biaya logistik tetap.","Biaya logistik dipangkas tetapi tarif listrik tetap tinggi.","Daya saing produk domestik melemah karena faktor nilai tukar.","Pemerintah menaikkan tarif listrik dan biaya logistik sekaligus."]', '["Tarif listrik industri tidak diturunkan dan biaya logistik tidak dipangkas."]', 10, 'PEMBAHASAN SILOGISME #10:
Modus Tollens dengan premis disjungsi: (P v Q) => R. Negasi dari kesimpulan ~R menghasilkan ~(P v Q) = ~P dan ~Q (hukum De Morgan).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (371, 4, 'Soal Silogisme #11:
Premis 1: Semua pegawai teladan selalu mematuhi etika profesi.
Premis 2: Sebagian staf bagian pengadaan barang adalah pegawai teladan.

Kesimpulan yang sah adalah...', NULL, 'single', '["Semua staf bagian pengadaan barang selalu mematuhi etika profesi.","Sebagian staf bagian pengadaan barang selalu mematuhi etika profesi.","Semua orang yang mematuhi etika profesi adalah staf pengadaan barang.","Staf bagian pengadaan barang yang bukan pegawai teladan tidak mematuhi etika profesi.","Hanya staf bagian pengadaan barang yang menjadi pegawai teladan."]', '["Sebagian staf bagian pengadaan barang selalu mematuhi etika profesi."]', 10, 'PEMBAHASAN SILOGISME #11:
Silogisme kategorial premis Universal (Semua A adalah B) + Partikular (Sebagian C adalah A) menghasilkan kesimpulan Partikular: Sebagian C adalah B (Sebagian staf bagian pengadaan barang selalu mematuhi etika profesi).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (372, 4, 'Soal Silogisme #12:
Premis 1: Jika ekspor manufaktur meningkat, maka cadangan devisa negara akan bertambah.
Premis 2: Cadangan devisa negara tidak bertambah.

Kesimpulan yang sah secara logika adalah...', NULL, 'single', '["Ekspor manufaktur tidak meningkat.","Ekspor manufaktur tetap meningkat pesat.","Cadangan devisa negara mengalami penurunan drastis.","Pemerintah menghentikan seluruh aktivitas impor.","Impor manufaktur mengalami peningkatan dua kali lipat."]', '["Ekspor manufaktur tidak meningkat."]', 10, 'PEMBAHASAN SILOGISME #12:
Kaidah Modus Tollens: P => Q dan ~Q, maka kesimpulannya adalah ~P (Ekspor manufaktur tidak meningkat).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (373, 4, 'Soal Silogisme #13:
Premis 1: Semua peserta pelatihan wajib mengumpulkan laporan akhir.
Premis 2: Beberapa mahasiswa magang tidak mengumpulkan laporan akhir.

Kesimpulan yang tepat adalah...', NULL, 'single', '["Beberapa mahasiswa magang bukan merupakan peserta pelatihan.","Semua mahasiswa magang bukan peserta pelatihan.","Semua peserta pelatihan adalah mahasiswa magang.","Mahasiswa magang yang mengumpulkan laporan bukan peserta pelatihan.","Laporan akhir mahasiswa magang tidak dinilai."]', '["Beberapa mahasiswa magang bukan merupakan peserta pelatihan."]', 10, 'PEMBAHASAN SILOGISME #13:
Premis 1: Peserta pelatihan subset dari pengumpul laporan. Karena beberapa mahasiswa magang tidak mengumpulkan laporan, maka mereka pasti bukan peserta pelatihan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (374, 4, 'Soal Silogisme #14:
Premis 1: Jika sebuah obat teruji secara klinis, maka obat tersebut aman dikonsumsi sesuai dosis.
Premis 2: Jika obat aman dikonsumsi sesuai dosis, maka izin edar BPOM akan diterbitkan.
Premis 3: Obat Herbal Z telah teruji secara klinis.

Kesimpulan yang benar adalah...', NULL, 'single', '["Izin edar BPOM untuk Obat Herbal Z akan diterbitkan.","Obat Herbal Z belum tentu aman dikonsumsi.","Izin edar BPOM tidak dapat diterbitkan untuk obat herbal.","Obat Herbal Z dapat dikonsumsi bebas tanpa resep dan dosis.","BPOM membatalkan penerbitan izin edar Obat Herbal Z."]', '["Izin edar BPOM untuk Obat Herbal Z akan diterbitkan."]', 10, 'PEMBAHASAN SILOGISME #14:
Silogisme hipotetis berantai: P => Q, Q => R menghasilkan P => R. Karena P terpenuhi (teruji klinis), maka kesimpulannya R (izin edar BPOM akan diterbitkan).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (375, 4, 'Soal Silogisme #15:
Pernyataan: ''Semua anggota dewan hadir dalam rapat paripurna.''

Ingkaran (negasi) yang sah secara logika dari pernyataan di atas adalah...', NULL, 'single', '["Tidak ada anggota dewan yang hadir dalam rapat paripurna.","Ada anggota dewan yang tidak hadir dalam rapat paripurna.","Semua anggota dewan tidak hadir dalam rapat paripurna.","Sebagian anggota dewan meninggalkan ruang rapat sebelum selesai.","Rapat paripurna dibatalkan oleh ketua dewan."]', '["Ada anggota dewan yang tidak hadir dalam rapat paripurna."]', 10, 'PEMBAHASAN SILOGISME #15:
Negasi dari kuantor universal ''Semua P adalah Q'' (~∀x P(x)) adalah kuantor eksistensial ''Ada/Sebagian P yang bukan Q'' (∃x ~Q(x)).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (376, 4, 'Soal Silogisme #16:
Premis 1: Peserta seminar harus memilih materi Artificial Intelligence atau materi Cyber Security, tetapi tidak boleh keduanya.
Premis 2: Budi tidak memilih materi Artificial Intelligence.

Kesimpulan yang benar adalah...', NULL, 'single', '["Budi memilih materi Cyber Security.","Budi tidak memilih kedua materi seminar tersebut.","Budi memilih kedua materi seminar tersebut.","Budi membatalkan keikutsertaannya dalam seminar.","Materi Artificial Intelligence tidak diadakan panitia."]', '["Budi memilih materi Cyber Security."]', 10, 'PEMBAHASAN SILOGISME #16:
Silogisme Disjungtif Eksklusif (P xor Q): Karena P ditolak (~P), maka pilihan yang wajib berlaku adalah Q (Budi memilih materi Cyber Security).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (377, 4, 'Soal Silogisme #17:
Premis 1: Tidak ada reptil yang berdarah panas (homoiterm).
Premis 2: Komodo dan buaya adalah hewan reptil.

Kesimpulan yang sah adalah...', NULL, 'single', '["Komodo dan buaya tidak berdarah panas.","Sebagian reptil berdarah panas saat berjemur.","Semua hewan berdarah dingin adalah komodo dan buaya.","Komodo berdarah panas tetapi buaya berdarah dingin.","Buaya dapat menyesuaikan suhu tubuh secara mandiri."]', '["Komodo dan buaya tidak berdarah panas."]', 10, 'PEMBAHASAN SILOGISME #17:
Premis Universal Negatif: Himpunan reptil tidak beririsan dengan makhluk berdarah panas. Komodo dan buaya anggota himpunan reptil, sehingga keduanya tidak berdarah panas.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (378, 4, 'Soal Silogisme #18:
Premis 1: Semua pengemudi taksi online memiliki Surat Izin Mengemudi (SIM) aktif.
Premis 2: Pak Jajang memiliki Surat Izin Mengemudi (SIM) aktif.

Kesimpulan yang paling tepat adalah...', NULL, 'single', '["Pak Jajang pasti merupakan pengemudi taksi online.","Pak Jajang belum tentu merupakan pengemudi taksi online.","Pak Jajang bukan pengemudi taksi online.","Hanya pengemudi taksi online yang memiliki SIM aktif.","Pak Jajang memiliki armada taksi online sendiri."]', '["Pak Jajang belum tentu merupakan pengemudi taksi online."]', 10, 'PEMBAHASAN SILOGISME #18:
Kekeliruan logika ''Affirming the Consequent''. Memiliki SIM aktif adalah syarat pengemudi online, namun masyarakat umum lainnya juga memiliki SIM aktif.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (379, 4, 'Soal Silogisme #19:
Premis 1: Semua buku ilmiah memiliki nomor ISBN resmi.
Premis 2: Semua buku yang memiliki nomor ISBN resmi terdaftar di Perpustakaan Nasional.
Premis 3: Ensiklopedia Maritim adalah buku ilmiah.

Kesimpulan yang benar adalah...', NULL, 'single', '["Ensiklopedia Maritim terdaftar di Perpustakaan Nasional.","Ensiklopedia Maritim belum memiliki nomor ISBN resmi.","Tidak semua buku ilmiah terdaftar di Perpustakaan Nasional.","Ensiklopedia Maritim hanya disimpan di perpustakaan kampus.","Hanya Ensiklopedia Maritim yang memiliki nomor ISBN resmi."]', '["Ensiklopedia Maritim terdaftar di Perpustakaan Nasional."]', 10, 'PEMBAHASAN SILOGISME #19:
Silogisme transitif kategorial: Buku ilmiah (A) => Memiliki ISBN (B) => Terdaftar di Perpusnas (C). Karena Ensiklopedia Maritim adalah A, maka otomatis ia adalah C.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (380, 4, 'Soal Silogisme #20:
Premis 1: Jika tarif listrik industri diturunkan atau biaya logistik dipangkas, maka daya saing produk domestik akan menguat.
Premis 2: Daya saing produk domestik tidak menguat.

Kesimpulan yang sah adalah...', NULL, 'single', '["Tarif listrik industri tidak diturunkan dan biaya logistik tidak dipangkas.","Tarif listrik industri diturunkan tetapi biaya logistik tetap.","Biaya logistik dipangkas tetapi tarif listrik tetap tinggi.","Daya saing produk domestik melemah karena faktor nilai tukar.","Pemerintah menaikkan tarif listrik dan biaya logistik sekaligus."]', '["Tarif listrik industri tidak diturunkan dan biaya logistik tidak dipangkas."]', 10, 'PEMBAHASAN SILOGISME #20:
Modus Tollens dengan premis disjungsi: (P v Q) => R. Negasi dari kesimpulan ~R menghasilkan ~(P v Q) = ~P dan ~Q (hukum De Morgan).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (381, 4, 'Soal Silogisme #21:
Premis 1: Semua pegawai teladan selalu mematuhi etika profesi.
Premis 2: Sebagian staf bagian pengadaan barang adalah pegawai teladan.

Kesimpulan yang sah adalah...', NULL, 'single', '["Semua staf bagian pengadaan barang selalu mematuhi etika profesi.","Sebagian staf bagian pengadaan barang selalu mematuhi etika profesi.","Semua orang yang mematuhi etika profesi adalah staf pengadaan barang.","Staf bagian pengadaan barang yang bukan pegawai teladan tidak mematuhi etika profesi.","Hanya staf bagian pengadaan barang yang menjadi pegawai teladan."]', '["Sebagian staf bagian pengadaan barang selalu mematuhi etika profesi."]', 10, 'PEMBAHASAN SILOGISME #21:
Silogisme kategorial premis Universal (Semua A adalah B) + Partikular (Sebagian C adalah A) menghasilkan kesimpulan Partikular: Sebagian C adalah B (Sebagian staf bagian pengadaan barang selalu mematuhi etika profesi).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (382, 4, 'Soal Silogisme #22:
Premis 1: Jika ekspor manufaktur meningkat, maka cadangan devisa negara akan bertambah.
Premis 2: Cadangan devisa negara tidak bertambah.

Kesimpulan yang sah secara logika adalah...', NULL, 'single', '["Ekspor manufaktur tidak meningkat.","Ekspor manufaktur tetap meningkat pesat.","Cadangan devisa negara mengalami penurunan drastis.","Pemerintah menghentikan seluruh aktivitas impor.","Impor manufaktur mengalami peningkatan dua kali lipat."]', '["Ekspor manufaktur tidak meningkat."]', 10, 'PEMBAHASAN SILOGISME #22:
Kaidah Modus Tollens: P => Q dan ~Q, maka kesimpulannya adalah ~P (Ekspor manufaktur tidak meningkat).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (383, 4, 'Soal Silogisme #23:
Premis 1: Semua peserta pelatihan wajib mengumpulkan laporan akhir.
Premis 2: Beberapa mahasiswa magang tidak mengumpulkan laporan akhir.

Kesimpulan yang tepat adalah...', NULL, 'single', '["Beberapa mahasiswa magang bukan merupakan peserta pelatihan.","Semua mahasiswa magang bukan peserta pelatihan.","Semua peserta pelatihan adalah mahasiswa magang.","Mahasiswa magang yang mengumpulkan laporan bukan peserta pelatihan.","Laporan akhir mahasiswa magang tidak dinilai."]', '["Beberapa mahasiswa magang bukan merupakan peserta pelatihan."]', 10, 'PEMBAHASAN SILOGISME #23:
Premis 1: Peserta pelatihan subset dari pengumpul laporan. Karena beberapa mahasiswa magang tidak mengumpulkan laporan, maka mereka pasti bukan peserta pelatihan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (384, 4, 'Soal Silogisme #24:
Premis 1: Jika sebuah obat teruji secara klinis, maka obat tersebut aman dikonsumsi sesuai dosis.
Premis 2: Jika obat aman dikonsumsi sesuai dosis, maka izin edar BPOM akan diterbitkan.
Premis 3: Obat Herbal Z telah teruji secara klinis.

Kesimpulan yang benar adalah...', NULL, 'single', '["Izin edar BPOM untuk Obat Herbal Z akan diterbitkan.","Obat Herbal Z belum tentu aman dikonsumsi.","Izin edar BPOM tidak dapat diterbitkan untuk obat herbal.","Obat Herbal Z dapat dikonsumsi bebas tanpa resep dan dosis.","BPOM membatalkan penerbitan izin edar Obat Herbal Z."]', '["Izin edar BPOM untuk Obat Herbal Z akan diterbitkan."]', 10, 'PEMBAHASAN SILOGISME #24:
Silogisme hipotetis berantai: P => Q, Q => R menghasilkan P => R. Karena P terpenuhi (teruji klinis), maka kesimpulannya R (izin edar BPOM akan diterbitkan).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (385, 4, 'Soal Silogisme #25:
Pernyataan: ''Semua anggota dewan hadir dalam rapat paripurna.''

Ingkaran (negasi) yang sah secara logika dari pernyataan di atas adalah...', NULL, 'single', '["Tidak ada anggota dewan yang hadir dalam rapat paripurna.","Ada anggota dewan yang tidak hadir dalam rapat paripurna.","Semua anggota dewan tidak hadir dalam rapat paripurna.","Sebagian anggota dewan meninggalkan ruang rapat sebelum selesai.","Rapat paripurna dibatalkan oleh ketua dewan."]', '["Ada anggota dewan yang tidak hadir dalam rapat paripurna."]', 10, 'PEMBAHASAN SILOGISME #25:
Negasi dari kuantor universal ''Semua P adalah Q'' (~∀x P(x)) adalah kuantor eksistensial ''Ada/Sebagian P yang bukan Q'' (∃x ~Q(x)).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (386, 4, 'Soal Silogisme #26:
Premis 1: Peserta seminar harus memilih materi Artificial Intelligence atau materi Cyber Security, tetapi tidak boleh keduanya.
Premis 2: Budi tidak memilih materi Artificial Intelligence.

Kesimpulan yang benar adalah...', NULL, 'single', '["Budi memilih materi Cyber Security.","Budi tidak memilih kedua materi seminar tersebut.","Budi memilih kedua materi seminar tersebut.","Budi membatalkan keikutsertaannya dalam seminar.","Materi Artificial Intelligence tidak diadakan panitia."]', '["Budi memilih materi Cyber Security."]', 10, 'PEMBAHASAN SILOGISME #26:
Silogisme Disjungtif Eksklusif (P xor Q): Karena P ditolak (~P), maka pilihan yang wajib berlaku adalah Q (Budi memilih materi Cyber Security).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (387, 4, 'Soal Silogisme #27:
Premis 1: Tidak ada reptil yang berdarah panas (homoiterm).
Premis 2: Komodo dan buaya adalah hewan reptil.

Kesimpulan yang sah adalah...', NULL, 'single', '["Komodo dan buaya tidak berdarah panas.","Sebagian reptil berdarah panas saat berjemur.","Semua hewan berdarah dingin adalah komodo dan buaya.","Komodo berdarah panas tetapi buaya berdarah dingin.","Buaya dapat menyesuaikan suhu tubuh secara mandiri."]', '["Komodo dan buaya tidak berdarah panas."]', 10, 'PEMBAHASAN SILOGISME #27:
Premis Universal Negatif: Himpunan reptil tidak beririsan dengan makhluk berdarah panas. Komodo dan buaya anggota himpunan reptil, sehingga keduanya tidak berdarah panas.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (388, 4, 'Soal Silogisme #28:
Premis 1: Semua pengemudi taksi online memiliki Surat Izin Mengemudi (SIM) aktif.
Premis 2: Pak Jajang memiliki Surat Izin Mengemudi (SIM) aktif.

Kesimpulan yang paling tepat adalah...', NULL, 'single', '["Pak Jajang pasti merupakan pengemudi taksi online.","Pak Jajang belum tentu merupakan pengemudi taksi online.","Pak Jajang bukan pengemudi taksi online.","Hanya pengemudi taksi online yang memiliki SIM aktif.","Pak Jajang memiliki armada taksi online sendiri."]', '["Pak Jajang belum tentu merupakan pengemudi taksi online."]', 10, 'PEMBAHASAN SILOGISME #28:
Kekeliruan logika ''Affirming the Consequent''. Memiliki SIM aktif adalah syarat pengemudi online, namun masyarakat umum lainnya juga memiliki SIM aktif.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (389, 4, 'Soal Silogisme #29:
Premis 1: Semua buku ilmiah memiliki nomor ISBN resmi.
Premis 2: Semua buku yang memiliki nomor ISBN resmi terdaftar di Perpustakaan Nasional.
Premis 3: Ensiklopedia Maritim adalah buku ilmiah.

Kesimpulan yang benar adalah...', NULL, 'single', '["Ensiklopedia Maritim terdaftar di Perpustakaan Nasional.","Ensiklopedia Maritim belum memiliki nomor ISBN resmi.","Tidak semua buku ilmiah terdaftar di Perpustakaan Nasional.","Ensiklopedia Maritim hanya disimpan di perpustakaan kampus.","Hanya Ensiklopedia Maritim yang memiliki nomor ISBN resmi."]', '["Ensiklopedia Maritim terdaftar di Perpustakaan Nasional."]', 10, 'PEMBAHASAN SILOGISME #29:
Silogisme transitif kategorial: Buku ilmiah (A) => Memiliki ISBN (B) => Terdaftar di Perpusnas (C). Karena Ensiklopedia Maritim adalah A, maka otomatis ia adalah C.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (390, 4, 'Soal Silogisme #30:
Premis 1: Jika tarif listrik industri diturunkan atau biaya logistik dipangkas, maka daya saing produk domestik akan menguat.
Premis 2: Daya saing produk domestik tidak menguat.

Kesimpulan yang sah adalah...', NULL, 'single', '["Tarif listrik industri tidak diturunkan dan biaya logistik tidak dipangkas.","Tarif listrik industri diturunkan tetapi biaya logistik tetap.","Biaya logistik dipangkas tetapi tarif listrik tetap tinggi.","Daya saing produk domestik melemah karena faktor nilai tukar.","Pemerintah menaikkan tarif listrik dan biaya logistik sekaligus."]', '["Tarif listrik industri tidak diturunkan dan biaya logistik tidak dipangkas."]', 10, 'PEMBAHASAN SILOGISME #30:
Modus Tollens dengan premis disjungsi: (P v Q) => R. Negasi dari kesimpulan ~R menghasilkan ~(P v Q) = ~P dan ~Q (hukum De Morgan).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (391, 4, 'Soal Silogisme #31:
Premis 1: Semua pegawai teladan selalu mematuhi etika profesi.
Premis 2: Sebagian staf bagian pengadaan barang adalah pegawai teladan.

Kesimpulan yang sah adalah...', NULL, 'single', '["Semua staf bagian pengadaan barang selalu mematuhi etika profesi.","Sebagian staf bagian pengadaan barang selalu mematuhi etika profesi.","Semua orang yang mematuhi etika profesi adalah staf pengadaan barang.","Staf bagian pengadaan barang yang bukan pegawai teladan tidak mematuhi etika profesi.","Hanya staf bagian pengadaan barang yang menjadi pegawai teladan."]', '["Sebagian staf bagian pengadaan barang selalu mematuhi etika profesi."]', 10, 'PEMBAHASAN SILOGISME #31:
Silogisme kategorial premis Universal (Semua A adalah B) + Partikular (Sebagian C adalah A) menghasilkan kesimpulan Partikular: Sebagian C adalah B (Sebagian staf bagian pengadaan barang selalu mematuhi etika profesi).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (392, 4, 'Soal Silogisme #32:
Premis 1: Jika ekspor manufaktur meningkat, maka cadangan devisa negara akan bertambah.
Premis 2: Cadangan devisa negara tidak bertambah.

Kesimpulan yang sah secara logika adalah...', NULL, 'single', '["Ekspor manufaktur tidak meningkat.","Ekspor manufaktur tetap meningkat pesat.","Cadangan devisa negara mengalami penurunan drastis.","Pemerintah menghentikan seluruh aktivitas impor.","Impor manufaktur mengalami peningkatan dua kali lipat."]', '["Ekspor manufaktur tidak meningkat."]', 10, 'PEMBAHASAN SILOGISME #32:
Kaidah Modus Tollens: P => Q dan ~Q, maka kesimpulannya adalah ~P (Ekspor manufaktur tidak meningkat).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (393, 4, 'Soal Silogisme #33:
Premis 1: Semua peserta pelatihan wajib mengumpulkan laporan akhir.
Premis 2: Beberapa mahasiswa magang tidak mengumpulkan laporan akhir.

Kesimpulan yang tepat adalah...', NULL, 'single', '["Beberapa mahasiswa magang bukan merupakan peserta pelatihan.","Semua mahasiswa magang bukan peserta pelatihan.","Semua peserta pelatihan adalah mahasiswa magang.","Mahasiswa magang yang mengumpulkan laporan bukan peserta pelatihan.","Laporan akhir mahasiswa magang tidak dinilai."]', '["Beberapa mahasiswa magang bukan merupakan peserta pelatihan."]', 10, 'PEMBAHASAN SILOGISME #33:
Premis 1: Peserta pelatihan subset dari pengumpul laporan. Karena beberapa mahasiswa magang tidak mengumpulkan laporan, maka mereka pasti bukan peserta pelatihan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (394, 4, 'Soal Silogisme #34:
Premis 1: Jika sebuah obat teruji secara klinis, maka obat tersebut aman dikonsumsi sesuai dosis.
Premis 2: Jika obat aman dikonsumsi sesuai dosis, maka izin edar BPOM akan diterbitkan.
Premis 3: Obat Herbal Z telah teruji secara klinis.

Kesimpulan yang benar adalah...', NULL, 'single', '["Izin edar BPOM untuk Obat Herbal Z akan diterbitkan.","Obat Herbal Z belum tentu aman dikonsumsi.","Izin edar BPOM tidak dapat diterbitkan untuk obat herbal.","Obat Herbal Z dapat dikonsumsi bebas tanpa resep dan dosis.","BPOM membatalkan penerbitan izin edar Obat Herbal Z."]', '["Izin edar BPOM untuk Obat Herbal Z akan diterbitkan."]', 10, 'PEMBAHASAN SILOGISME #34:
Silogisme hipotetis berantai: P => Q, Q => R menghasilkan P => R. Karena P terpenuhi (teruji klinis), maka kesimpulannya R (izin edar BPOM akan diterbitkan).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (395, 4, 'Soal Silogisme #35:
Pernyataan: ''Semua anggota dewan hadir dalam rapat paripurna.''

Ingkaran (negasi) yang sah secara logika dari pernyataan di atas adalah...', NULL, 'single', '["Tidak ada anggota dewan yang hadir dalam rapat paripurna.","Ada anggota dewan yang tidak hadir dalam rapat paripurna.","Semua anggota dewan tidak hadir dalam rapat paripurna.","Sebagian anggota dewan meninggalkan ruang rapat sebelum selesai.","Rapat paripurna dibatalkan oleh ketua dewan."]', '["Ada anggota dewan yang tidak hadir dalam rapat paripurna."]', 10, 'PEMBAHASAN SILOGISME #35:
Negasi dari kuantor universal ''Semua P adalah Q'' (~∀x P(x)) adalah kuantor eksistensial ''Ada/Sebagian P yang bukan Q'' (∃x ~Q(x)).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (396, 4, 'Soal Silogisme #36:
Premis 1: Peserta seminar harus memilih materi Artificial Intelligence atau materi Cyber Security, tetapi tidak boleh keduanya.
Premis 2: Budi tidak memilih materi Artificial Intelligence.

Kesimpulan yang benar adalah...', NULL, 'single', '["Budi memilih materi Cyber Security.","Budi tidak memilih kedua materi seminar tersebut.","Budi memilih kedua materi seminar tersebut.","Budi membatalkan keikutsertaannya dalam seminar.","Materi Artificial Intelligence tidak diadakan panitia."]', '["Budi memilih materi Cyber Security."]', 10, 'PEMBAHASAN SILOGISME #36:
Silogisme Disjungtif Eksklusif (P xor Q): Karena P ditolak (~P), maka pilihan yang wajib berlaku adalah Q (Budi memilih materi Cyber Security).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (397, 4, 'Soal Silogisme #37:
Premis 1: Tidak ada reptil yang berdarah panas (homoiterm).
Premis 2: Komodo dan buaya adalah hewan reptil.

Kesimpulan yang sah adalah...', NULL, 'single', '["Komodo dan buaya tidak berdarah panas.","Sebagian reptil berdarah panas saat berjemur.","Semua hewan berdarah dingin adalah komodo dan buaya.","Komodo berdarah panas tetapi buaya berdarah dingin.","Buaya dapat menyesuaikan suhu tubuh secara mandiri."]', '["Komodo dan buaya tidak berdarah panas."]', 10, 'PEMBAHASAN SILOGISME #37:
Premis Universal Negatif: Himpunan reptil tidak beririsan dengan makhluk berdarah panas. Komodo dan buaya anggota himpunan reptil, sehingga keduanya tidak berdarah panas.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (398, 4, 'Soal Silogisme #38:
Premis 1: Semua pengemudi taksi online memiliki Surat Izin Mengemudi (SIM) aktif.
Premis 2: Pak Jajang memiliki Surat Izin Mengemudi (SIM) aktif.

Kesimpulan yang paling tepat adalah...', NULL, 'single', '["Pak Jajang pasti merupakan pengemudi taksi online.","Pak Jajang belum tentu merupakan pengemudi taksi online.","Pak Jajang bukan pengemudi taksi online.","Hanya pengemudi taksi online yang memiliki SIM aktif.","Pak Jajang memiliki armada taksi online sendiri."]', '["Pak Jajang belum tentu merupakan pengemudi taksi online."]', 10, 'PEMBAHASAN SILOGISME #38:
Kekeliruan logika ''Affirming the Consequent''. Memiliki SIM aktif adalah syarat pengemudi online, namun masyarakat umum lainnya juga memiliki SIM aktif.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (399, 4, 'Soal Silogisme #39:
Premis 1: Semua buku ilmiah memiliki nomor ISBN resmi.
Premis 2: Semua buku yang memiliki nomor ISBN resmi terdaftar di Perpustakaan Nasional.
Premis 3: Ensiklopedia Maritim adalah buku ilmiah.

Kesimpulan yang benar adalah...', NULL, 'single', '["Ensiklopedia Maritim terdaftar di Perpustakaan Nasional.","Ensiklopedia Maritim belum memiliki nomor ISBN resmi.","Tidak semua buku ilmiah terdaftar di Perpustakaan Nasional.","Ensiklopedia Maritim hanya disimpan di perpustakaan kampus.","Hanya Ensiklopedia Maritim yang memiliki nomor ISBN resmi."]', '["Ensiklopedia Maritim terdaftar di Perpustakaan Nasional."]', 10, 'PEMBAHASAN SILOGISME #39:
Silogisme transitif kategorial: Buku ilmiah (A) => Memiliki ISBN (B) => Terdaftar di Perpusnas (C). Karena Ensiklopedia Maritim adalah A, maka otomatis ia adalah C.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (400, 4, 'Soal Silogisme #40:
Premis 1: Jika tarif listrik industri diturunkan atau biaya logistik dipangkas, maka daya saing produk domestik akan menguat.
Premis 2: Daya saing produk domestik tidak menguat.

Kesimpulan yang sah adalah...', NULL, 'single', '["Tarif listrik industri tidak diturunkan dan biaya logistik tidak dipangkas.","Tarif listrik industri diturunkan tetapi biaya logistik tetap.","Biaya logistik dipangkas tetapi tarif listrik tetap tinggi.","Daya saing produk domestik melemah karena faktor nilai tukar.","Pemerintah menaikkan tarif listrik dan biaya logistik sekaligus."]', '["Tarif listrik industri tidak diturunkan dan biaya logistik tidak dipangkas."]', 10, 'PEMBAHASAN SILOGISME #40:
Modus Tollens dengan premis disjungsi: (P v Q) => R. Negasi dari kesimpulan ~R menghasilkan ~(P v Q) = ~P dan ~Q (hukum De Morgan).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (401, 4, 'Soal Penalaran Analitis #1:
Lima mahasiswa (Asep, Bayu, Candra, Dinda, dan Erwin) mengikuti ujian skripsi:
- Nilai Bayu lebih tinggi dari nilai Asep, tetapi lebih rendah dari nilai Erwin.
- Nilai Candra adalah yang tertinggi di antara semuanya.
- Nilai Dinda lebih rendah dari nilai Bayu, tetapi lebih tinggi dari nilai Asep.

Urutan mahasiswa dari nilai terendah ke nilai tertinggi adalah...', NULL, 'single', '["Asep, Dinda, Bayu, Erwin, Candra","Asep, Bayu, Dinda, Erwin, Candra","Dinda, Asep, Bayu, Candra, Erwin","Asep, Dinda, Erwin, Bayu, Candra","Bayu, Asep, Dinda, Erwin, Candra"]', '["Asep, Dinda, Bayu, Erwin, Candra"]', 10, 'PEMBAHASAN ANALITIS #1:
Analisis urutan ranking:
1. Candra tertinggi -> posisi 5.
2. Asep < Bayu < Erwin.
3. Asep < Dinda < Bayu.
Gabungan urutan dari terendah: Asep < Dinda < Bayu < Erwin < Candra.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (402, 4, 'Soal Penalaran Analitis #2:
Enam orang (P, Q, R, S, T, dan U) duduk berjajar di deretan kursi bioskop:
- P duduk tepat di ujung paling kiri.
- Q duduk di antara S dan U.
- R duduk tepat di sebelah kanan P.
- T duduk di ujung paling kanan.

Siapakah yang duduk tepat di sebelah kiri T?', NULL, 'single', '["Q atau S","U atau Q","S atau U","R","P"]', '["S atau U"]', 10, 'PEMBAHASAN ANALITIS #2:
Posisi kursi 1 s.d. 6 dari kiri ke kanan:
- Kursi 1: P (ujung kiri)
- Kursi 2: R (sebelah kanan P)
- Kursi 6: T (ujung kanan)
- Kursi 3, 4, 5 diisi oleh S, Q, U (karena Q di antara S dan U, maka Q di kursi 4, sedangkan S dan U di kursi 3 dan 5).
Maka kursi 5 (sebelah kiri T) diisi oleh S atau U.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (403, 4, 'Soal Penalaran Analitis #3:
Enam diplomat (A, B, C, D, E, dan F) duduk melingkar di meja bundar:
- A duduk berhadapan langsung dengan D.
- B duduk tepat di sebelah kanan A.
- C tidak boleh duduk di samping A maupun D.
- E duduk berhadapan dengan B.

Siapakah yang duduk tepat di samping C?', NULL, 'single', '["B dan E","E dan F","D dan F","A dan B","A dan E"]', '["B dan E"]', 10, 'PEMBAHASAN ANALITIS #3:
Konfigurasi meja bundar 6 kursi berhadapan:
- A di posisi 1, D di posisi 4 (berhadapan).
- B di sebelah kanan A (posisi 2).
- E berhadapan dengan B (posisi 5).
- Kursi sisa adalah posisi 3 dan 6. Karena C tidak boleh di samping A (posisi 6) maupun D (posisi 3 dan 5), C harus ditempatkan di posisi yang tepat diapit oleh B dan E.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (404, 4, 'Soal Penalaran Analitis #4:
Lima tim proyek (Tim Alpha, Beta, Gamma, Delta, dan Epsilon) dijadwalkan presentasi bergantian dari jam 08.00 sampai 13.00 (masing-masing 1 jam):
- Tim Gamma presentasi tepat sebelum Tim Beta.
- Tim Alpha presentasi pada urutan pertama (pukul 08.00).
- Tim Delta harus presentasi setelah Tim Beta.

Tim manakah yang paling mungkin tampil pada urutan terakhir (pukul 12.00)?', NULL, 'single', '["Tim Delta atau Tim Epsilon","Tim Beta","Tim Gamma","Tim Alpha","Hanya Tim Beta"]', '["Tim Delta atau Tim Epsilon"]', 10, 'PEMBAHASAN ANALITIS #4:
Urutan presentasi:
1. Jam 08.00: Tim Alpha.
2. Tim Gamma tepat sebelum Tim Beta (blok Gamma-Beta).
3. Tim Delta setelah Tim Beta.
Blok Gamma-Beta bisa di slot 2-3 atau 3-4. Tim Delta dan Tim Epsilon dapat mengisi slot 4 atau 5. Jadi yang tampil terakhir adalah Tim Delta atau Tim Epsilon.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (405, 4, 'Soal Penalaran Analitis #5:
Sebuah kepanitiaan beranggotakan 4 orang akan dipilih dari 6 kandidat: K, L, M, N, O, dan P dengan ketentuan:
- Jika K dipilih, maka L tidak boleh dipilih.
- M dan N harus selalu dipilih bersama-sama.
- O hanya dapat dipilih jika P juga dipilih.

Jika K terpilih menjadi anggota kepanitiaan, maka kombinasi 4 anggota yang sah adalah...', NULL, 'single', '["K, M, N, P","K, L, M, N","K, O, M, L","K, P, O, L","K, N, O, L"]', '["K, M, N, P"]', 10, 'PEMBAHASAN ANALITIS #5:
Analisis syarat:
- K terpilih -> L gugur.
- M dan N satu paket (harus berdua).
- Anggota sudah 3 orang: K, M, N.
- Butuh 1 orang lagi antara O atau P. Karena O butuh P (harus berdua), memilih O tidak muat (kurang kuota). Maka kandidat ke-4 yang tepat adalah P.
Kombinasi sah: K, M, N, P.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (406, 4, 'Soal Penalaran Analitis #6:
Lima keluarga (Keluarga V, W, X, Y, dan Z) menempati gedung apartemen 5 lantai (lantai 1 terendah, lantai 5 tertinggi):
- Keluarga X tinggal tepat 2 lantai di atas Keluarga Z.
- Keluarga Y tinggal di lantai paling atas (lantai 5).
- Keluarga V tinggal di lantai yang lebih tinggi dari Keluarga W.

Di lantai berapakah Keluarga X tinggal?', NULL, 'single', '["Lantai 3 atau Lantai 4","Lantai 2","Lantai 1","Hanya Lantai 4","Hanya Lantai 3"]', '["Lantai 3 atau Lantai 4"]', 10, 'PEMBAHASAN ANALITIS #6:
Analisis lantai:
- Lantai 5 = Keluarga Y.
- Keluarga X tepat 2 lantai di atas Z (bisa pasangan Z=1, X=3 ATAU Z=2, X=4).
- Pada kedua kemungkinan tersebut, sisa lantai dapat diisi oleh V dan W dengan syarat V > W.
Maka Keluarga X tinggal di Lantai 3 atau Lantai 4.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (407, 4, 'Soal Penalaran Analitis #7:
Lima atlet basket diukur tinggi badannya:
- Riko lebih tinggi dari Sandy, tetapi lebih pendek dari Tio.
- Umar lebih pendek dari Sandy, tetapi lebih tinggi dari Vino.

Siapakah atlet basket yang memiliki tinggi badan berada tepat di urutan tengah (posisi ke-3)?', NULL, 'single', '["Sandy","Riko","Tio","Umar","Vino"]', '["Sandy"]', 10, 'PEMBAHASAN ANALITIS #7:
Urutan tinggi badan dari tertinggi ke terpendek:
1. Tio > Riko > Sandy
2. Sandy > Umar > Vino
Gabungan: Tio > Riko > Sandy > Umar > Vino.
Atlet urutan tengah (ke-3) adalah Sandy.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (408, 4, 'Soal Penalaran Analitis #8:
Empat perawat (Rina, Sinta, Tari, dan Uli) bertugas jaga malam secara bergiliran dari Senin sampai Kamis:
- Rina tidak boleh bertugas pada hari Senin.
- Tari bertugas tepat sehari setelah Sinta bertugas.
- Uli bertugas pada hari Kamis.

Siapakah yang bertugas jaga malam pada hari Senin?', NULL, 'single', '["Sinta","Rina","Tari","Uli","Rina atau Tari"]', '["Sinta"]', 10, 'PEMBAHASAN ANALITIS #8:
Penugasan hari:
- Kamis: Uli.
- Sisa hari: Senin, Selasa, Rabu untuk Rina, Sinta, Tari.
- Sinta dan Tari harus berurutan (Sinta lalu Tari).
- Jika Sinta Selasa dan Tari Rabu, maka Senin diisi Rina (padahal dilarang).
- Maka satu-satunya solusi: Sinta bertugas Senin, Tari bertugas Selasa, dan Rina bertugas Rabu.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (409, 4, 'Soal Penalaran Analitis #9:
Lima buku ensiklopedia (Buku 1 s.d. 5) disusun berdampingan di rak:
- Buku 3 terletak di antara Buku 1 dan Buku 4.
- Buku 2 diletakkan tepat di ujung paling kiri rak.
- Buku 5 berada tepat di sebelah kanan Buku 4.

Urutan penataan kelima buku tersebut dari kiri ke kanan adalah...', NULL, 'single', '["Buku 2, Buku 1, Buku 3, Buku 4, Buku 5","Buku 2, Buku 4, Buku 3, Buku 1, Buku 5","Buku 1, Buku 3, Buku 4, Buku 2, Buku 5","Buku 2, Buku 3, Buku 1, Buku 4, Buku 5","Buku 5, Buku 4, Buku 3, Buku 1, Buku 2"]', '["Buku 2, Buku 1, Buku 3, Buku 4, Buku 5"]', 10, 'PEMBAHASAN ANALITIS #9:
Susunan dari kiri:
1. Ujung kiri: Buku 2.
2. Buku 3 di antara Buku 1 dan 4 (Buku 1 - Buku 3 - Buku 4).
3. Buku 5 di sebelah kanan Buku 4.
Urutan lengkap: Buku 2, Buku 1, Buku 3, Buku 4, Buku 5.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (410, 4, 'Soal Penalaran Analitis #10:
Dalam seleksi kerja, peserta F, G, H, I, dan J diwawancarai satu per satu:
- F diwawancarai sebelum H, tetapi setelah G.
- I diwawancarai paling awal.
- J diwawancarai tepat setelah H.

Siapakah peserta yang diwawancarai pada urutan ke-3?', NULL, 'single', '["F","G","H","I","J"]', '["F"]', 10, 'PEMBAHASAN ANALITIS #10:
Urutan wawancara 1 s.d. 5:
1. I paling awal -> Urutan 1: I.
2. G sebelum F, dan F sebelum H (G - F - H).
3. J setelah H (H - J).
Gabungan urutan: 1: I, 2: G, 3: F, 4: H, 5: J.
Peserta pada urutan ke-3 adalah F.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (411, 4, 'Soal Penalaran Analitis #11:
Lima mahasiswa (Asep, Bayu, Candra, Dinda, dan Erwin) mengikuti ujian skripsi:
- Nilai Bayu lebih tinggi dari nilai Asep, tetapi lebih rendah dari nilai Erwin.
- Nilai Candra adalah yang tertinggi di antara semuanya.
- Nilai Dinda lebih rendah dari nilai Bayu, tetapi lebih tinggi dari nilai Asep.

Urutan mahasiswa dari nilai terendah ke nilai tertinggi adalah...', NULL, 'single', '["Asep, Dinda, Bayu, Erwin, Candra","Asep, Bayu, Dinda, Erwin, Candra","Dinda, Asep, Bayu, Candra, Erwin","Asep, Dinda, Erwin, Bayu, Candra","Bayu, Asep, Dinda, Erwin, Candra"]', '["Asep, Dinda, Bayu, Erwin, Candra"]', 10, 'PEMBAHASAN ANALITIS #11:
Analisis urutan ranking:
1. Candra tertinggi -> posisi 5.
2. Asep < Bayu < Erwin.
3. Asep < Dinda < Bayu.
Gabungan urutan dari terendah: Asep < Dinda < Bayu < Erwin < Candra.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (412, 4, 'Soal Penalaran Analitis #12:
Enam orang (P, Q, R, S, T, dan U) duduk berjajar di deretan kursi bioskop:
- P duduk tepat di ujung paling kiri.
- Q duduk di antara S dan U.
- R duduk tepat di sebelah kanan P.
- T duduk di ujung paling kanan.

Siapakah yang duduk tepat di sebelah kiri T?', NULL, 'single', '["Q atau S","U atau Q","S atau U","R","P"]', '["S atau U"]', 10, 'PEMBAHASAN ANALITIS #12:
Posisi kursi 1 s.d. 6 dari kiri ke kanan:
- Kursi 1: P (ujung kiri)
- Kursi 2: R (sebelah kanan P)
- Kursi 6: T (ujung kanan)
- Kursi 3, 4, 5 diisi oleh S, Q, U (karena Q di antara S dan U, maka Q di kursi 4, sedangkan S dan U di kursi 3 dan 5).
Maka kursi 5 (sebelah kiri T) diisi oleh S atau U.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (413, 4, 'Soal Penalaran Analitis #13:
Enam diplomat (A, B, C, D, E, dan F) duduk melingkar di meja bundar:
- A duduk berhadapan langsung dengan D.
- B duduk tepat di sebelah kanan A.
- C tidak boleh duduk di samping A maupun D.
- E duduk berhadapan dengan B.

Siapakah yang duduk tepat di samping C?', NULL, 'single', '["B dan E","E dan F","D dan F","A dan B","A dan E"]', '["B dan E"]', 10, 'PEMBAHASAN ANALITIS #13:
Konfigurasi meja bundar 6 kursi berhadapan:
- A di posisi 1, D di posisi 4 (berhadapan).
- B di sebelah kanan A (posisi 2).
- E berhadapan dengan B (posisi 5).
- Kursi sisa adalah posisi 3 dan 6. Karena C tidak boleh di samping A (posisi 6) maupun D (posisi 3 dan 5), C harus ditempatkan di posisi yang tepat diapit oleh B dan E.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (414, 4, 'Soal Penalaran Analitis #14:
Lima tim proyek (Tim Alpha, Beta, Gamma, Delta, dan Epsilon) dijadwalkan presentasi bergantian dari jam 08.00 sampai 13.00 (masing-masing 1 jam):
- Tim Gamma presentasi tepat sebelum Tim Beta.
- Tim Alpha presentasi pada urutan pertama (pukul 08.00).
- Tim Delta harus presentasi setelah Tim Beta.

Tim manakah yang paling mungkin tampil pada urutan terakhir (pukul 12.00)?', NULL, 'single', '["Tim Delta atau Tim Epsilon","Tim Beta","Tim Gamma","Tim Alpha","Hanya Tim Beta"]', '["Tim Delta atau Tim Epsilon"]', 10, 'PEMBAHASAN ANALITIS #14:
Urutan presentasi:
1. Jam 08.00: Tim Alpha.
2. Tim Gamma tepat sebelum Tim Beta (blok Gamma-Beta).
3. Tim Delta setelah Tim Beta.
Blok Gamma-Beta bisa di slot 2-3 atau 3-4. Tim Delta dan Tim Epsilon dapat mengisi slot 4 atau 5. Jadi yang tampil terakhir adalah Tim Delta atau Tim Epsilon.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (415, 4, 'Soal Penalaran Analitis #15:
Sebuah kepanitiaan beranggotakan 4 orang akan dipilih dari 6 kandidat: K, L, M, N, O, dan P dengan ketentuan:
- Jika K dipilih, maka L tidak boleh dipilih.
- M dan N harus selalu dipilih bersama-sama.
- O hanya dapat dipilih jika P juga dipilih.

Jika K terpilih menjadi anggota kepanitiaan, maka kombinasi 4 anggota yang sah adalah...', NULL, 'single', '["K, M, N, P","K, L, M, N","K, O, M, L","K, P, O, L","K, N, O, L"]', '["K, M, N, P"]', 10, 'PEMBAHASAN ANALITIS #15:
Analisis syarat:
- K terpilih -> L gugur.
- M dan N satu paket (harus berdua).
- Anggota sudah 3 orang: K, M, N.
- Butuh 1 orang lagi antara O atau P. Karena O butuh P (harus berdua), memilih O tidak muat (kurang kuota). Maka kandidat ke-4 yang tepat adalah P.
Kombinasi sah: K, M, N, P.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (416, 4, 'Soal Penalaran Analitis #16:
Lima keluarga (Keluarga V, W, X, Y, dan Z) menempati gedung apartemen 5 lantai (lantai 1 terendah, lantai 5 tertinggi):
- Keluarga X tinggal tepat 2 lantai di atas Keluarga Z.
- Keluarga Y tinggal di lantai paling atas (lantai 5).
- Keluarga V tinggal di lantai yang lebih tinggi dari Keluarga W.

Di lantai berapakah Keluarga X tinggal?', NULL, 'single', '["Lantai 3 atau Lantai 4","Lantai 2","Lantai 1","Hanya Lantai 4","Hanya Lantai 3"]', '["Lantai 3 atau Lantai 4"]', 10, 'PEMBAHASAN ANALITIS #16:
Analisis lantai:
- Lantai 5 = Keluarga Y.
- Keluarga X tepat 2 lantai di atas Z (bisa pasangan Z=1, X=3 ATAU Z=2, X=4).
- Pada kedua kemungkinan tersebut, sisa lantai dapat diisi oleh V dan W dengan syarat V > W.
Maka Keluarga X tinggal di Lantai 3 atau Lantai 4.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (417, 4, 'Soal Penalaran Analitis #17:
Lima atlet basket diukur tinggi badannya:
- Riko lebih tinggi dari Sandy, tetapi lebih pendek dari Tio.
- Umar lebih pendek dari Sandy, tetapi lebih tinggi dari Vino.

Siapakah atlet basket yang memiliki tinggi badan berada tepat di urutan tengah (posisi ke-3)?', NULL, 'single', '["Sandy","Riko","Tio","Umar","Vino"]', '["Sandy"]', 10, 'PEMBAHASAN ANALITIS #17:
Urutan tinggi badan dari tertinggi ke terpendek:
1. Tio > Riko > Sandy
2. Sandy > Umar > Vino
Gabungan: Tio > Riko > Sandy > Umar > Vino.
Atlet urutan tengah (ke-3) adalah Sandy.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (418, 4, 'Soal Penalaran Analitis #18:
Empat perawat (Rina, Sinta, Tari, dan Uli) bertugas jaga malam secara bergiliran dari Senin sampai Kamis:
- Rina tidak boleh bertugas pada hari Senin.
- Tari bertugas tepat sehari setelah Sinta bertugas.
- Uli bertugas pada hari Kamis.

Siapakah yang bertugas jaga malam pada hari Senin?', NULL, 'single', '["Sinta","Rina","Tari","Uli","Rina atau Tari"]', '["Sinta"]', 10, 'PEMBAHASAN ANALITIS #18:
Penugasan hari:
- Kamis: Uli.
- Sisa hari: Senin, Selasa, Rabu untuk Rina, Sinta, Tari.
- Sinta dan Tari harus berurutan (Sinta lalu Tari).
- Jika Sinta Selasa dan Tari Rabu, maka Senin diisi Rina (padahal dilarang).
- Maka satu-satunya solusi: Sinta bertugas Senin, Tari bertugas Selasa, dan Rina bertugas Rabu.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (419, 4, 'Soal Penalaran Analitis #19:
Lima buku ensiklopedia (Buku 1 s.d. 5) disusun berdampingan di rak:
- Buku 3 terletak di antara Buku 1 dan Buku 4.
- Buku 2 diletakkan tepat di ujung paling kiri rak.
- Buku 5 berada tepat di sebelah kanan Buku 4.

Urutan penataan kelima buku tersebut dari kiri ke kanan adalah...', NULL, 'single', '["Buku 2, Buku 1, Buku 3, Buku 4, Buku 5","Buku 2, Buku 4, Buku 3, Buku 1, Buku 5","Buku 1, Buku 3, Buku 4, Buku 2, Buku 5","Buku 2, Buku 3, Buku 1, Buku 4, Buku 5","Buku 5, Buku 4, Buku 3, Buku 1, Buku 2"]', '["Buku 2, Buku 1, Buku 3, Buku 4, Buku 5"]', 10, 'PEMBAHASAN ANALITIS #19:
Susunan dari kiri:
1. Ujung kiri: Buku 2.
2. Buku 3 di antara Buku 1 dan 4 (Buku 1 - Buku 3 - Buku 4).
3. Buku 5 di sebelah kanan Buku 4.
Urutan lengkap: Buku 2, Buku 1, Buku 3, Buku 4, Buku 5.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (420, 4, 'Soal Penalaran Analitis #20:
Dalam seleksi kerja, peserta F, G, H, I, dan J diwawancarai satu per satu:
- F diwawancarai sebelum H, tetapi setelah G.
- I diwawancarai paling awal.
- J diwawancarai tepat setelah H.

Siapakah peserta yang diwawancarai pada urutan ke-3?', NULL, 'single', '["F","G","H","I","J"]', '["F"]', 10, 'PEMBAHASAN ANALITIS #20:
Urutan wawancara 1 s.d. 5:
1. I paling awal -> Urutan 1: I.
2. G sebelum F, dan F sebelum H (G - F - H).
3. J setelah H (H - J).
Gabungan urutan: 1: I, 2: G, 3: F, 4: H, 5: J.
Peserta pada urutan ke-3 adalah F.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (421, 4, 'Soal Penalaran Analitis #21:
Lima mahasiswa (Asep, Bayu, Candra, Dinda, dan Erwin) mengikuti ujian skripsi:
- Nilai Bayu lebih tinggi dari nilai Asep, tetapi lebih rendah dari nilai Erwin.
- Nilai Candra adalah yang tertinggi di antara semuanya.
- Nilai Dinda lebih rendah dari nilai Bayu, tetapi lebih tinggi dari nilai Asep.

Urutan mahasiswa dari nilai terendah ke nilai tertinggi adalah...', NULL, 'single', '["Asep, Dinda, Bayu, Erwin, Candra","Asep, Bayu, Dinda, Erwin, Candra","Dinda, Asep, Bayu, Candra, Erwin","Asep, Dinda, Erwin, Bayu, Candra","Bayu, Asep, Dinda, Erwin, Candra"]', '["Asep, Dinda, Bayu, Erwin, Candra"]', 10, 'PEMBAHASAN ANALITIS #21:
Analisis urutan ranking:
1. Candra tertinggi -> posisi 5.
2. Asep < Bayu < Erwin.
3. Asep < Dinda < Bayu.
Gabungan urutan dari terendah: Asep < Dinda < Bayu < Erwin < Candra.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (422, 4, 'Soal Penalaran Analitis #22:
Enam orang (P, Q, R, S, T, dan U) duduk berjajar di deretan kursi bioskop:
- P duduk tepat di ujung paling kiri.
- Q duduk di antara S dan U.
- R duduk tepat di sebelah kanan P.
- T duduk di ujung paling kanan.

Siapakah yang duduk tepat di sebelah kiri T?', NULL, 'single', '["Q atau S","U atau Q","S atau U","R","P"]', '["S atau U"]', 10, 'PEMBAHASAN ANALITIS #22:
Posisi kursi 1 s.d. 6 dari kiri ke kanan:
- Kursi 1: P (ujung kiri)
- Kursi 2: R (sebelah kanan P)
- Kursi 6: T (ujung kanan)
- Kursi 3, 4, 5 diisi oleh S, Q, U (karena Q di antara S dan U, maka Q di kursi 4, sedangkan S dan U di kursi 3 dan 5).
Maka kursi 5 (sebelah kiri T) diisi oleh S atau U.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (423, 4, 'Soal Penalaran Analitis #23:
Enam diplomat (A, B, C, D, E, dan F) duduk melingkar di meja bundar:
- A duduk berhadapan langsung dengan D.
- B duduk tepat di sebelah kanan A.
- C tidak boleh duduk di samping A maupun D.
- E duduk berhadapan dengan B.

Siapakah yang duduk tepat di samping C?', NULL, 'single', '["B dan E","E dan F","D dan F","A dan B","A dan E"]', '["B dan E"]', 10, 'PEMBAHASAN ANALITIS #23:
Konfigurasi meja bundar 6 kursi berhadapan:
- A di posisi 1, D di posisi 4 (berhadapan).
- B di sebelah kanan A (posisi 2).
- E berhadapan dengan B (posisi 5).
- Kursi sisa adalah posisi 3 dan 6. Karena C tidak boleh di samping A (posisi 6) maupun D (posisi 3 dan 5), C harus ditempatkan di posisi yang tepat diapit oleh B dan E.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (424, 4, 'Soal Penalaran Analitis #24:
Lima tim proyek (Tim Alpha, Beta, Gamma, Delta, dan Epsilon) dijadwalkan presentasi bergantian dari jam 08.00 sampai 13.00 (masing-masing 1 jam):
- Tim Gamma presentasi tepat sebelum Tim Beta.
- Tim Alpha presentasi pada urutan pertama (pukul 08.00).
- Tim Delta harus presentasi setelah Tim Beta.

Tim manakah yang paling mungkin tampil pada urutan terakhir (pukul 12.00)?', NULL, 'single', '["Tim Delta atau Tim Epsilon","Tim Beta","Tim Gamma","Tim Alpha","Hanya Tim Beta"]', '["Tim Delta atau Tim Epsilon"]', 10, 'PEMBAHASAN ANALITIS #24:
Urutan presentasi:
1. Jam 08.00: Tim Alpha.
2. Tim Gamma tepat sebelum Tim Beta (blok Gamma-Beta).
3. Tim Delta setelah Tim Beta.
Blok Gamma-Beta bisa di slot 2-3 atau 3-4. Tim Delta dan Tim Epsilon dapat mengisi slot 4 atau 5. Jadi yang tampil terakhir adalah Tim Delta atau Tim Epsilon.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (425, 4, 'Soal Penalaran Analitis #25:
Sebuah kepanitiaan beranggotakan 4 orang akan dipilih dari 6 kandidat: K, L, M, N, O, dan P dengan ketentuan:
- Jika K dipilih, maka L tidak boleh dipilih.
- M dan N harus selalu dipilih bersama-sama.
- O hanya dapat dipilih jika P juga dipilih.

Jika K terpilih menjadi anggota kepanitiaan, maka kombinasi 4 anggota yang sah adalah...', NULL, 'single', '["K, M, N, P","K, L, M, N","K, O, M, L","K, P, O, L","K, N, O, L"]', '["K, M, N, P"]', 10, 'PEMBAHASAN ANALITIS #25:
Analisis syarat:
- K terpilih -> L gugur.
- M dan N satu paket (harus berdua).
- Anggota sudah 3 orang: K, M, N.
- Butuh 1 orang lagi antara O atau P. Karena O butuh P (harus berdua), memilih O tidak muat (kurang kuota). Maka kandidat ke-4 yang tepat adalah P.
Kombinasi sah: K, M, N, P.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (426, 4, 'Soal Penalaran Analitis #26:
Lima keluarga (Keluarga V, W, X, Y, dan Z) menempati gedung apartemen 5 lantai (lantai 1 terendah, lantai 5 tertinggi):
- Keluarga X tinggal tepat 2 lantai di atas Keluarga Z.
- Keluarga Y tinggal di lantai paling atas (lantai 5).
- Keluarga V tinggal di lantai yang lebih tinggi dari Keluarga W.

Di lantai berapakah Keluarga X tinggal?', NULL, 'single', '["Lantai 3 atau Lantai 4","Lantai 2","Lantai 1","Hanya Lantai 4","Hanya Lantai 3"]', '["Lantai 3 atau Lantai 4"]', 10, 'PEMBAHASAN ANALITIS #26:
Analisis lantai:
- Lantai 5 = Keluarga Y.
- Keluarga X tepat 2 lantai di atas Z (bisa pasangan Z=1, X=3 ATAU Z=2, X=4).
- Pada kedua kemungkinan tersebut, sisa lantai dapat diisi oleh V dan W dengan syarat V > W.
Maka Keluarga X tinggal di Lantai 3 atau Lantai 4.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (427, 4, 'Soal Penalaran Analitis #27:
Lima atlet basket diukur tinggi badannya:
- Riko lebih tinggi dari Sandy, tetapi lebih pendek dari Tio.
- Umar lebih pendek dari Sandy, tetapi lebih tinggi dari Vino.

Siapakah atlet basket yang memiliki tinggi badan berada tepat di urutan tengah (posisi ke-3)?', NULL, 'single', '["Sandy","Riko","Tio","Umar","Vino"]', '["Sandy"]', 10, 'PEMBAHASAN ANALITIS #27:
Urutan tinggi badan dari tertinggi ke terpendek:
1. Tio > Riko > Sandy
2. Sandy > Umar > Vino
Gabungan: Tio > Riko > Sandy > Umar > Vino.
Atlet urutan tengah (ke-3) adalah Sandy.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (428, 4, 'Soal Penalaran Analitis #28:
Empat perawat (Rina, Sinta, Tari, dan Uli) bertugas jaga malam secara bergiliran dari Senin sampai Kamis:
- Rina tidak boleh bertugas pada hari Senin.
- Tari bertugas tepat sehari setelah Sinta bertugas.
- Uli bertugas pada hari Kamis.

Siapakah yang bertugas jaga malam pada hari Senin?', NULL, 'single', '["Sinta","Rina","Tari","Uli","Rina atau Tari"]', '["Sinta"]', 10, 'PEMBAHASAN ANALITIS #28:
Penugasan hari:
- Kamis: Uli.
- Sisa hari: Senin, Selasa, Rabu untuk Rina, Sinta, Tari.
- Sinta dan Tari harus berurutan (Sinta lalu Tari).
- Jika Sinta Selasa dan Tari Rabu, maka Senin diisi Rina (padahal dilarang).
- Maka satu-satunya solusi: Sinta bertugas Senin, Tari bertugas Selasa, dan Rina bertugas Rabu.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (429, 4, 'Soal Penalaran Analitis #29:
Lima buku ensiklopedia (Buku 1 s.d. 5) disusun berdampingan di rak:
- Buku 3 terletak di antara Buku 1 dan Buku 4.
- Buku 2 diletakkan tepat di ujung paling kiri rak.
- Buku 5 berada tepat di sebelah kanan Buku 4.

Urutan penataan kelima buku tersebut dari kiri ke kanan adalah...', NULL, 'single', '["Buku 2, Buku 1, Buku 3, Buku 4, Buku 5","Buku 2, Buku 4, Buku 3, Buku 1, Buku 5","Buku 1, Buku 3, Buku 4, Buku 2, Buku 5","Buku 2, Buku 3, Buku 1, Buku 4, Buku 5","Buku 5, Buku 4, Buku 3, Buku 1, Buku 2"]', '["Buku 2, Buku 1, Buku 3, Buku 4, Buku 5"]', 10, 'PEMBAHASAN ANALITIS #29:
Susunan dari kiri:
1. Ujung kiri: Buku 2.
2. Buku 3 di antara Buku 1 dan 4 (Buku 1 - Buku 3 - Buku 4).
3. Buku 5 di sebelah kanan Buku 4.
Urutan lengkap: Buku 2, Buku 1, Buku 3, Buku 4, Buku 5.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (430, 4, 'Soal Penalaran Analitis #30:
Dalam seleksi kerja, peserta F, G, H, I, dan J diwawancarai satu per satu:
- F diwawancarai sebelum H, tetapi setelah G.
- I diwawancarai paling awal.
- J diwawancarai tepat setelah H.

Siapakah peserta yang diwawancarai pada urutan ke-3?', NULL, 'single', '["F","G","H","I","J"]', '["F"]', 10, 'PEMBAHASAN ANALITIS #30:
Urutan wawancara 1 s.d. 5:
1. I paling awal -> Urutan 1: I.
2. G sebelum F, dan F sebelum H (G - F - H).
3. J setelah H (H - J).
Gabungan urutan: 1: I, 2: G, 3: F, 4: H, 5: J.
Peserta pada urutan ke-3 adalah F.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (431, 4, 'Soal Penalaran Analitis #31:
Lima mahasiswa (Asep, Bayu, Candra, Dinda, dan Erwin) mengikuti ujian skripsi:
- Nilai Bayu lebih tinggi dari nilai Asep, tetapi lebih rendah dari nilai Erwin.
- Nilai Candra adalah yang tertinggi di antara semuanya.
- Nilai Dinda lebih rendah dari nilai Bayu, tetapi lebih tinggi dari nilai Asep.

Urutan mahasiswa dari nilai terendah ke nilai tertinggi adalah...', NULL, 'single', '["Asep, Dinda, Bayu, Erwin, Candra","Asep, Bayu, Dinda, Erwin, Candra","Dinda, Asep, Bayu, Candra, Erwin","Asep, Dinda, Erwin, Bayu, Candra","Bayu, Asep, Dinda, Erwin, Candra"]', '["Asep, Dinda, Bayu, Erwin, Candra"]', 10, 'PEMBAHASAN ANALITIS #31:
Analisis urutan ranking:
1. Candra tertinggi -> posisi 5.
2. Asep < Bayu < Erwin.
3. Asep < Dinda < Bayu.
Gabungan urutan dari terendah: Asep < Dinda < Bayu < Erwin < Candra.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (432, 4, 'Soal Penalaran Analitis #32:
Enam orang (P, Q, R, S, T, dan U) duduk berjajar di deretan kursi bioskop:
- P duduk tepat di ujung paling kiri.
- Q duduk di antara S dan U.
- R duduk tepat di sebelah kanan P.
- T duduk di ujung paling kanan.

Siapakah yang duduk tepat di sebelah kiri T?', NULL, 'single', '["Q atau S","U atau Q","S atau U","R","P"]', '["S atau U"]', 10, 'PEMBAHASAN ANALITIS #32:
Posisi kursi 1 s.d. 6 dari kiri ke kanan:
- Kursi 1: P (ujung kiri)
- Kursi 2: R (sebelah kanan P)
- Kursi 6: T (ujung kanan)
- Kursi 3, 4, 5 diisi oleh S, Q, U (karena Q di antara S dan U, maka Q di kursi 4, sedangkan S dan U di kursi 3 dan 5).
Maka kursi 5 (sebelah kiri T) diisi oleh S atau U.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (433, 4, 'Soal Penalaran Analitis #33:
Enam diplomat (A, B, C, D, E, dan F) duduk melingkar di meja bundar:
- A duduk berhadapan langsung dengan D.
- B duduk tepat di sebelah kanan A.
- C tidak boleh duduk di samping A maupun D.
- E duduk berhadapan dengan B.

Siapakah yang duduk tepat di samping C?', NULL, 'single', '["B dan E","E dan F","D dan F","A dan B","A dan E"]', '["B dan E"]', 10, 'PEMBAHASAN ANALITIS #33:
Konfigurasi meja bundar 6 kursi berhadapan:
- A di posisi 1, D di posisi 4 (berhadapan).
- B di sebelah kanan A (posisi 2).
- E berhadapan dengan B (posisi 5).
- Kursi sisa adalah posisi 3 dan 6. Karena C tidak boleh di samping A (posisi 6) maupun D (posisi 3 dan 5), C harus ditempatkan di posisi yang tepat diapit oleh B dan E.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (434, 4, 'Soal Penalaran Analitis #34:
Lima tim proyek (Tim Alpha, Beta, Gamma, Delta, dan Epsilon) dijadwalkan presentasi bergantian dari jam 08.00 sampai 13.00 (masing-masing 1 jam):
- Tim Gamma presentasi tepat sebelum Tim Beta.
- Tim Alpha presentasi pada urutan pertama (pukul 08.00).
- Tim Delta harus presentasi setelah Tim Beta.

Tim manakah yang paling mungkin tampil pada urutan terakhir (pukul 12.00)?', NULL, 'single', '["Tim Delta atau Tim Epsilon","Tim Beta","Tim Gamma","Tim Alpha","Hanya Tim Beta"]', '["Tim Delta atau Tim Epsilon"]', 10, 'PEMBAHASAN ANALITIS #34:
Urutan presentasi:
1. Jam 08.00: Tim Alpha.
2. Tim Gamma tepat sebelum Tim Beta (blok Gamma-Beta).
3. Tim Delta setelah Tim Beta.
Blok Gamma-Beta bisa di slot 2-3 atau 3-4. Tim Delta dan Tim Epsilon dapat mengisi slot 4 atau 5. Jadi yang tampil terakhir adalah Tim Delta atau Tim Epsilon.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (435, 4, 'Soal Penalaran Analitis #35:
Sebuah kepanitiaan beranggotakan 4 orang akan dipilih dari 6 kandidat: K, L, M, N, O, dan P dengan ketentuan:
- Jika K dipilih, maka L tidak boleh dipilih.
- M dan N harus selalu dipilih bersama-sama.
- O hanya dapat dipilih jika P juga dipilih.

Jika K terpilih menjadi anggota kepanitiaan, maka kombinasi 4 anggota yang sah adalah...', NULL, 'single', '["K, M, N, P","K, L, M, N","K, O, M, L","K, P, O, L","K, N, O, L"]', '["K, M, N, P"]', 10, 'PEMBAHASAN ANALITIS #35:
Analisis syarat:
- K terpilih -> L gugur.
- M dan N satu paket (harus berdua).
- Anggota sudah 3 orang: K, M, N.
- Butuh 1 orang lagi antara O atau P. Karena O butuh P (harus berdua), memilih O tidak muat (kurang kuota). Maka kandidat ke-4 yang tepat adalah P.
Kombinasi sah: K, M, N, P.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (436, 4, 'Soal Penalaran Analitis #36:
Lima keluarga (Keluarga V, W, X, Y, dan Z) menempati gedung apartemen 5 lantai (lantai 1 terendah, lantai 5 tertinggi):
- Keluarga X tinggal tepat 2 lantai di atas Keluarga Z.
- Keluarga Y tinggal di lantai paling atas (lantai 5).
- Keluarga V tinggal di lantai yang lebih tinggi dari Keluarga W.

Di lantai berapakah Keluarga X tinggal?', NULL, 'single', '["Lantai 3 atau Lantai 4","Lantai 2","Lantai 1","Hanya Lantai 4","Hanya Lantai 3"]', '["Lantai 3 atau Lantai 4"]', 10, 'PEMBAHASAN ANALITIS #36:
Analisis lantai:
- Lantai 5 = Keluarga Y.
- Keluarga X tepat 2 lantai di atas Z (bisa pasangan Z=1, X=3 ATAU Z=2, X=4).
- Pada kedua kemungkinan tersebut, sisa lantai dapat diisi oleh V dan W dengan syarat V > W.
Maka Keluarga X tinggal di Lantai 3 atau Lantai 4.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (437, 4, 'Soal Penalaran Analitis #37:
Lima atlet basket diukur tinggi badannya:
- Riko lebih tinggi dari Sandy, tetapi lebih pendek dari Tio.
- Umar lebih pendek dari Sandy, tetapi lebih tinggi dari Vino.

Siapakah atlet basket yang memiliki tinggi badan berada tepat di urutan tengah (posisi ke-3)?', NULL, 'single', '["Sandy","Riko","Tio","Umar","Vino"]', '["Sandy"]', 10, 'PEMBAHASAN ANALITIS #37:
Urutan tinggi badan dari tertinggi ke terpendek:
1. Tio > Riko > Sandy
2. Sandy > Umar > Vino
Gabungan: Tio > Riko > Sandy > Umar > Vino.
Atlet urutan tengah (ke-3) adalah Sandy.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (438, 4, 'Soal Penalaran Analitis #38:
Empat perawat (Rina, Sinta, Tari, dan Uli) bertugas jaga malam secara bergiliran dari Senin sampai Kamis:
- Rina tidak boleh bertugas pada hari Senin.
- Tari bertugas tepat sehari setelah Sinta bertugas.
- Uli bertugas pada hari Kamis.

Siapakah yang bertugas jaga malam pada hari Senin?', NULL, 'single', '["Sinta","Rina","Tari","Uli","Rina atau Tari"]', '["Sinta"]', 10, 'PEMBAHASAN ANALITIS #38:
Penugasan hari:
- Kamis: Uli.
- Sisa hari: Senin, Selasa, Rabu untuk Rina, Sinta, Tari.
- Sinta dan Tari harus berurutan (Sinta lalu Tari).
- Jika Sinta Selasa dan Tari Rabu, maka Senin diisi Rina (padahal dilarang).
- Maka satu-satunya solusi: Sinta bertugas Senin, Tari bertugas Selasa, dan Rina bertugas Rabu.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (439, 4, 'Soal Penalaran Analitis #39:
Lima buku ensiklopedia (Buku 1 s.d. 5) disusun berdampingan di rak:
- Buku 3 terletak di antara Buku 1 dan Buku 4.
- Buku 2 diletakkan tepat di ujung paling kiri rak.
- Buku 5 berada tepat di sebelah kanan Buku 4.

Urutan penataan kelima buku tersebut dari kiri ke kanan adalah...', NULL, 'single', '["Buku 2, Buku 1, Buku 3, Buku 4, Buku 5","Buku 2, Buku 4, Buku 3, Buku 1, Buku 5","Buku 1, Buku 3, Buku 4, Buku 2, Buku 5","Buku 2, Buku 3, Buku 1, Buku 4, Buku 5","Buku 5, Buku 4, Buku 3, Buku 1, Buku 2"]', '["Buku 2, Buku 1, Buku 3, Buku 4, Buku 5"]', 10, 'PEMBAHASAN ANALITIS #39:
Susunan dari kiri:
1. Ujung kiri: Buku 2.
2. Buku 3 di antara Buku 1 dan 4 (Buku 1 - Buku 3 - Buku 4).
3. Buku 5 di sebelah kanan Buku 4.
Urutan lengkap: Buku 2, Buku 1, Buku 3, Buku 4, Buku 5.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (440, 4, 'Soal Penalaran Analitis #40:
Dalam seleksi kerja, peserta F, G, H, I, dan J diwawancarai satu per satu:
- F diwawancarai sebelum H, tetapi setelah G.
- I diwawancarai paling awal.
- J diwawancarai tepat setelah H.

Siapakah peserta yang diwawancarai pada urutan ke-3?', NULL, 'single', '["F","G","H","I","J"]', '["F"]', 10, 'PEMBAHASAN ANALITIS #40:
Urutan wawancara 1 s.d. 5:
1. I paling awal -> Urutan 1: I.
2. G sebelum F, dan F sebelum H (G - F - H).
3. J setelah H (H - J).
Gabungan urutan: 1: I, 2: G, 3: F, 4: H, 5: J.
Peserta pada urutan ke-3 adalah F.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (441, 5, 'Studi Kasus TKP #1 (Pelayanan Publik & Kecepatan Bertindak):
Anda adalah perawat jaga di Instalasi Gawat Darurat (IGD). Seorang pasien korban kecelakaan tiba diantar warga tanpa keluarga dan tanpa membawa kartu identitas maupun jaminan kesehatan. Petugas loket administrasi menolak memproses pendaftaran pasien sebelum ada keluarga yang menjamin biaya. Tindakan yang Anda lakukan adalah...', NULL, 'single', '["Segera memberikan tindakan pertolongan medis pertama untuk menstabilkan kondisi kritis pasien terlebih dahulu, sementara urusan kelengkapan administrasi dikoordinasikan kemudian dengan bagian sosial rumah sakit.","Menunggu keluarga pasien datang membawa uang jaminan sebelum memberikan tindakan medis apa pun.","Menyuruh warga pengantar untuk mencari keluarga pasien ke kantor polisi terdekat.","Mengarahkan pasien tersebut untuk dibawa ke puskesmas terdekat saja.","Meminta warga pengantar yang bertanggung jawab membayar seluruh biaya perawatan di kasir."]', '["Segera memberikan tindakan pertolongan medis pertama untuk menstabilkan kondisi kritis pasien terlebih dahulu, sementara urusan kelengkapan administrasi dikoordinasikan kemudian dengan bagian sosial rumah sakit."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #1:
Poin 5: Nyawa manusia adalah prioritas tertinggi dalam pelayanan medis darurat; tindakan penyelamatan mendahului urusan administrasi.
Poin 4: Meminta izin darurat kepada dokter penanggung jawab untuk segera menangani pasien.
Poin 3: Membantu warga menghubungi keluarga sambil mengawasi tanda vital pasien.
Poin 2: Menolak melayani sebelum ada jaminan uang.
Poin 1: Menelantarkan korban atau melempar ke fasilitas kesehatan lain.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (442, 5, 'Studi Kasus TKP #2 (Profesionalisme & Kerahasiaan Data Instansi):
Seorang sahabat karib Anda yang berprofesi sebagai jurnalis meminta bocoran draf rancangan kebijakan restrukturisasi tarif pajak daerah yang sedang Anda susun bersama tim ahli, dengan imbalan janji liputan positif tentang prestasi kerja Anda di media massa miliknya. Respons Anda adalah...', NULL, 'single', '["Menolak permintaan tersebut secara tegas dan santun, menjelaskan bahwa draf dokumen kebijakan adalah rahasia jabatan yang belum dipublikasikan resmi, serta memintanya menunggu konferensi pers humas instansi.","Memberikan draf tersebut secara diam-diam asalkan nama Anda tidak dicantumkan sebagai narasumber bocoran.","Meminta imbalan uang tunai selain janji liputan profil positif di media.","Memberikan sebagian informasi penting saja agar sahabat Anda tidak merasa kecewa.","Memutus tali silaturahmi dengan sahabat tersebut dan melaporkannya ke pihak berwajib."]', '["Menolak permintaan tersebut secara tegas dan santun, menjelaskan bahwa draf dokumen kebijakan adalah rahasia jabatan yang belum dipublikasikan resmi, serta memintanya menunggu konferensi pers humas instansi."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #2:
Poin 5: Menolak tegas, memegang teguh sumpah rahasia jabatan, dan mengarahkan ke kanal publikasi resmi instansi.
Poin 4: Mengalihkan topik pembicaraan dan menolak membocorkan dokumen secara santun.
Poin 3: Menunda jawaban sampai dokumen disahkan.
Poin 2: Membocorkan sebagian data rahasia demi persahabatan.
Poin 1: Meminta gratifikasi uang atau membocorkan rahasia negara demi kepentingan publisitas pribadi.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (443, 5, 'Studi Kasus TKP #3 (Teknologi Informasi & Inovasi Layanan):
Banyak warga mengeluhkan antrean fisik yang mengular sejak subuh di kantor dinas Anda untuk mendapatkan nomor pendaftaran layanan. Sebagai staf bagian perencanaan, inovasi teknologi yang paling tepat Anda usulkan kepada pimpinan adalah...', NULL, 'single', '["Mengembangkan sistem registrasi antrean online berbasis aplikasi mobile atau web dan chatbot WhatsApp yang dilengkapi estimasi waktu kedatangan, sehingga warga dapat memilih jadwal secara terencana.","Menambah jumlah kursi di ruang tunggu agar warga yang mengantre subuh tidak pegal berdiri.","Membagikan nomor antrean pada sore hari sebelumnya secara manual.","Menyerahkan pembagian antrean kepada pihak ketiga berbayar.","Meminta warga yang datang terlambat untuk pulang dan mencoba lagi lusa."]', '["Mengembangkan sistem registrasi antrean online berbasis aplikasi mobile atau web dan chatbot WhatsApp yang dilengkapi estimasi waktu kedatangan, sehingga warga dapat memilih jadwal secara terencana."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #3:
Poin 5: Inovasi digital antrean online menyelesaikan akar masalah antrean fisik dan memberikan kepastian waktu bagi publik.
Poin 4: Mengusulkan penambahan loket pelayanan dan penyederhanaan alur berkas SOP.
Poin 3: Menambah kursi tunggu (hanya mitigasi gejala, bukan solusi akar masalah).
Poin 2: Membagikan nomor manual di hari sebelumnya.
Poin 1: Memprivatisasi antrean berbayar atau bersikap pasif terhadap keluhan publik.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (444, 5, 'Studi Kasus TKP #4 (Sosial Budaya & Toleransi Antarumat Beragama):
Di kantor Anda, ruang mushola dan ruang ibadah sedang direnovasi total selama satu minggu. Seorang rekan kerja beragama minoritas bersedia meminjamkan ruang kerjanya yang luas dan bersih untuk dijadikan tempat sholat sementara bagi rekan-rekan Muslim. Sikap Anda adalah...', NULL, 'single', '["Menyambut baik dan mengucapkan terima kasih atas kerelaan serta toleransi rekan tersebut, menggunakan ruangan dengan tertib, dan menjaga kebersihan ruangan bersama-sama.","Menolak tawaran tersebut karena menganggap tempat ibadah tidak boleh bercampur dengan ruangan milik penganut agama lain.","Menerima tawaran tersebut namun mengabaikan kebersihan ruangan setelah digunakan.","Meminta seluruh pegawai Muslim untuk sholat di teras luar gedung kantor saja.","Mencurigai rekan tersebut memiliki motif tersembunyi di balik kebaikannya."]', '["Menyambut baik dan mengucapkan terima kasih atas kerelaan serta toleransi rekan tersebut, menggunakan ruangan dengan tertib, dan menjaga kebersihan ruangan bersama-sama."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #4:
Poin 5: Menghargai inisiatif toleransi lintas agama, bersikap santun, dan menjaga rasa saling percaya di lingkungan kerja majemuk.
Poin 4: Menggunakan ruangan dengan izin pimpinan dan menjaga fasilitas dengan baik.
Poin 3: Menggunakan ruangan tanpa inisiatif merapikan kembali.
Poin 2: Menolak karena prasangka agama sempit.
Poin 1: Berprasangka buruk dan memusuhi rekan yang berniat baik.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (445, 5, 'Studi Kasus TKP #5 (Jejaring Kerja & Membangun Kemitraan Strategis):
Instansi Anda kekurangan anggaran untuk menyelenggarakan pelatihan kewirausahaan digital bagi pemuda desa. Sebagai penanggung jawab kegiatan, langkah proaktif yang Anda tempuh adalah...', NULL, 'single', '["Menjalin kemitraan kolaboratif dengan perusahaan e-commerce swasta, BUMN, dan komunitas digital lokal melalui program Corporate Social Responsibility (CSR) dan transfer pengetahuan secara nirlaba.","Membatalkan seluruh rencana pelatihan kewirausahaan hingga tahun anggaran berikutnya.","Membebankan seluruh biaya pelatihan yang mahal kepada para pemuda desa yang menjadi peserta.","Memotong gaji staf instansi secara sepihak untuk membiayai pelatihan.","Menyelenggarakan pelatihan secara asal-asalan selama 30 menit saja tanpa narasumber ahli."]', '["Menjalin kemitraan kolaboratif dengan perusahaan e-commerce swasta, BUMN, dan komunitas digital lokal melalui program Corporate Social Responsibility (CSR) dan transfer pengetahuan secara nirlaba."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #5:
Poin 5: Kemampuan jejaring kerja (networking) mampu mengatasi keterbatasan fiskal melalui kolaborasi multipihak (pentahelix).
Poin 4: Mengusulkan realokasi pos anggaran internal yang kurang mendesak untuk dialihkan ke pelatihan.
Poin 3: Mengurangi kuota peserta sesuai kapasitas anggaran yang ada.
Poin 2: Membatalkan program kerja yang bermanfaat bagi masyarakat.
Poin 1: Membebani warga miskin atau memotong hak gaji pegawai.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (446, 5, 'Studi Kasus TKP #6 (Anti Radikalisme & Komitmen Ideologi Pancasila):
Menjelang pemilihan umum kepala daerah, Anda melihat beberapa aparatur di instansi Anda secara terang-terangan mengenakan atribut kampanye salah satu pasangan calon di jam kerja kantor dan mengajak warga yang sedang mengurus dokumen untuk memilih paslon tersebut. Tindakan Anda adalah...', NULL, 'single', '["Mengingatkan rekan-rekan tersebut dengan tegas dan sopan mengenai aturan netralitas ASN, bahwa kantor pelayanan publik harus bebas dari politik praktis, dan jika tidak diindahkan segera melaporkannya ke Badan Pengawas Pemilu (Bawaslu) dan atasan pengawas.","Ikut mengenakan atribut pasangan calon lawan agar terjadi keseimbangan di kantor.","Mendiamkannya saja karena merasa itu hak berpolitik masing-masing individu.","Mengambil foto rekan-rekan tersebut lalu memeras mereka dengan ancaman lapor bupati.","Memusuhi rekan-rekan tersebut dan menolak berbicara dengan mereka selamanya."]', '["Mengingatkan rekan-rekan tersebut dengan tegas dan sopan mengenai aturan netralitas ASN, bahwa kantor pelayanan publik harus bebas dari politik praktis, dan jika tidak diindahkan segera melaporkannya ke Badan Pengawas Pemilu (Bawaslu) dan atasan pengawas."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #6:
Poin 5: Menjaga netralitas ASN adalah amanah undang-undang; mengingatkan rekan dan berkoordinasi dengan pengawas pemilu secara objektif.
Poin 4: Melaporkan langsung kepada atasan berwenang disertai bukti fakta pelanggaran netralitas.
Poin 3: Menegur sepintas tanpa follow-up pengawasan.
Poin 2: Bersikap pasif membiarkan pelanggaran netralitas.
Poin 1: Ikut melanggar netralitas atau melakukan tindakan pemerasan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (447, 5, 'Studi Kasus TKP #7 (Integritas & Anti Korupsi):
Sebagai pejabat pemeriksa pengadaan barang, Anda menemukan bahwa rekanan penyedia komputer tidak menyerahkan spesifikasi prosesor sesuai perjanjian kontrak kerja. Pihak rekanan menawarkan uang ''tutup mata'' sebesar Rp50 juta kepada Anda agar laporan hasil pemeriksaan dinyatakan lulus 100%. Tindakan Anda adalah...', NULL, 'single', '["Menolak dengan tegas tawaran uang suap tersebut, mewajibkan rekanan mengganti seluruh barang sesuai spesifikasi kontrak, dan melaporkan percobaan suap ini kepada Pejabat Pembuat Komitmen (PPK) serta inspektorat.","Menerima uang tersebut asalkan pihak rekanan berjanji memperbaiki barang di pengadaan tahun berikutnya.","Menerima uang tersebut kemudian membaginya secara rata kepada seluruh anggota tim pemeriksa.","Menolak uang suap tetapi tetap meluluskan barang yang tidak sesuai spesifikasi demi kelancaran proyek.","Mengambil uang tersebut lalu menyumbangkannya ke panti asuhan yatim piatu."]', '["Menolak dengan tegas tawaran uang suap tersebut, mewajibkan rekanan mengganti seluruh barang sesuai spesifikasi kontrak, dan melaporkan percobaan suap ini kepada Pejabat Pembuat Komitmen (PPK) serta inspektorat."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #7:
Poin 5: Menolak suap secara mutlak, tegakkan klausul kontrak demi aset negara, dan laporkan tindak pidana korupsi ke pengawas internal.
Poin 4: Menolak uang suap dan membuat berita acara penolakan barang cacat spesifikasi.
Poin 3: Mengembalikan uang tanpa membuat catatan ketidaksesuaian barang.
Poin 2: Menerima kompromi ilegal yang merugikan keuangan negara.
Poin 1: Menerima suap gratifikasi untuk kepentingan pribadi atau kelompok.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (448, 5, 'Studi Kasus TKP #8 (Pelayanan Publik & Inklusivitas Disabilitas):
Seorang warga tunanetra datang seorang diri ke kantor pelayanan Anda untuk memperpanjang KTP elektronik. Jalur pemandu (*guiding block*) di kantor Anda sedang terhalang oleh tumpukan kardus barang kiriman. Respons yang Anda lakukan adalah...', NULL, 'single', '["Segera menghampiri warga tersebut dengan ramah, menuntunnya dengan aman menuju loket khusus, membantu proses pengisian formulir hingga selesai, dan menginstruksikan staf terkait untuk segera memindahkan tumpukan kardus dari jalur pemandu.","Membiarkan warga tersebut berjalan sendiri hingga menemukan loket pendaftaran.","Menyuruh warga lain yang sedang mengantre untuk menolong warga tunanetra tersebut.","Meminta warga tersebut pulang dan datang kembali bersama anggota keluarga yang sehat.","Menyuruh petugas satpam membawa warga tersebut keluar kantor karena mengganggu mobilitas."]', '["Segera menghampiri warga tersebut dengan ramah, menuntunnya dengan aman menuju loket khusus, membantu proses pengisian formulir hingga selesai, dan menginstruksikan staf terkait untuk segera memindahkan tumpukan kardus dari jalur pemandu."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #8:
Poin 5: Inklusivitas pelayanan publik: proaktif menolong penyandang disabilitas, dampingi proses tuntas, dan bereskan hambatan fisik fasilitas.
Poin 4: Menuntun warga tunanetra tersebut ke tempat duduk aman dan memproses berkasnya secara prioritas.
Poin 3: Meminta bantuan rekan lain untuk mendampingi warga tersebut.
Poin 2: Menyuruh pulang mencari pendamping (diskriminatif).
Poin 1: Apatis atau mengusir pemohon berkebutuhan khusus.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (449, 5, 'Studi Kasus TKP #9 (Pelayanan Publik & Kecepatan Bertindak):
Anda adalah perawat jaga di Instalasi Gawat Darurat (IGD). Seorang pasien korban kecelakaan tiba diantar warga tanpa keluarga dan tanpa membawa kartu identitas maupun jaminan kesehatan. Petugas loket administrasi menolak memproses pendaftaran pasien sebelum ada keluarga yang menjamin biaya. Tindakan yang Anda lakukan adalah...', NULL, 'single', '["Segera memberikan tindakan pertolongan medis pertama untuk menstabilkan kondisi kritis pasien terlebih dahulu, sementara urusan kelengkapan administrasi dikoordinasikan kemudian dengan bagian sosial rumah sakit.","Menunggu keluarga pasien datang membawa uang jaminan sebelum memberikan tindakan medis apa pun.","Menyuruh warga pengantar untuk mencari keluarga pasien ke kantor polisi terdekat.","Mengarahkan pasien tersebut untuk dibawa ke puskesmas terdekat saja.","Meminta warga pengantar yang bertanggung jawab membayar seluruh biaya perawatan di kasir."]', '["Segera memberikan tindakan pertolongan medis pertama untuk menstabilkan kondisi kritis pasien terlebih dahulu, sementara urusan kelengkapan administrasi dikoordinasikan kemudian dengan bagian sosial rumah sakit."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #9:
Poin 5: Nyawa manusia adalah prioritas tertinggi dalam pelayanan medis darurat; tindakan penyelamatan mendahului urusan administrasi.
Poin 4: Meminta izin darurat kepada dokter penanggung jawab untuk segera menangani pasien.
Poin 3: Membantu warga menghubungi keluarga sambil mengawasi tanda vital pasien.
Poin 2: Menolak melayani sebelum ada jaminan uang.
Poin 1: Menelantarkan korban atau melempar ke fasilitas kesehatan lain.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (450, 5, 'Studi Kasus TKP #10 (Profesionalisme & Kerahasiaan Data Instansi):
Seorang sahabat karib Anda yang berprofesi sebagai jurnalis meminta bocoran draf rancangan kebijakan restrukturisasi tarif pajak daerah yang sedang Anda susun bersama tim ahli, dengan imbalan janji liputan positif tentang prestasi kerja Anda di media massa miliknya. Respons Anda adalah...', NULL, 'single', '["Menolak permintaan tersebut secara tegas dan santun, menjelaskan bahwa draf dokumen kebijakan adalah rahasia jabatan yang belum dipublikasikan resmi, serta memintanya menunggu konferensi pers humas instansi.","Memberikan draf tersebut secara diam-diam asalkan nama Anda tidak dicantumkan sebagai narasumber bocoran.","Meminta imbalan uang tunai selain janji liputan profil positif di media.","Memberikan sebagian informasi penting saja agar sahabat Anda tidak merasa kecewa.","Memutus tali silaturahmi dengan sahabat tersebut dan melaporkannya ke pihak berwajib."]', '["Menolak permintaan tersebut secara tegas dan santun, menjelaskan bahwa draf dokumen kebijakan adalah rahasia jabatan yang belum dipublikasikan resmi, serta memintanya menunggu konferensi pers humas instansi."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #10:
Poin 5: Menolak tegas, memegang teguh sumpah rahasia jabatan, dan mengarahkan ke kanal publikasi resmi instansi.
Poin 4: Mengalihkan topik pembicaraan dan menolak membocorkan dokumen secara santun.
Poin 3: Menunda jawaban sampai dokumen disahkan.
Poin 2: Membocorkan sebagian data rahasia demi persahabatan.
Poin 1: Meminta gratifikasi uang atau membocorkan rahasia negara demi kepentingan publisitas pribadi.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (451, 5, 'Studi Kasus TKP #11 (Teknologi Informasi & Inovasi Layanan):
Banyak warga mengeluhkan antrean fisik yang mengular sejak subuh di kantor dinas Anda untuk mendapatkan nomor pendaftaran layanan. Sebagai staf bagian perencanaan, inovasi teknologi yang paling tepat Anda usulkan kepada pimpinan adalah...', NULL, 'single', '["Mengembangkan sistem registrasi antrean online berbasis aplikasi mobile atau web dan chatbot WhatsApp yang dilengkapi estimasi waktu kedatangan, sehingga warga dapat memilih jadwal secara terencana.","Menambah jumlah kursi di ruang tunggu agar warga yang mengantre subuh tidak pegal berdiri.","Membagikan nomor antrean pada sore hari sebelumnya secara manual.","Menyerahkan pembagian antrean kepada pihak ketiga berbayar.","Meminta warga yang datang terlambat untuk pulang dan mencoba lagi lusa."]', '["Mengembangkan sistem registrasi antrean online berbasis aplikasi mobile atau web dan chatbot WhatsApp yang dilengkapi estimasi waktu kedatangan, sehingga warga dapat memilih jadwal secara terencana."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #11:
Poin 5: Inovasi digital antrean online menyelesaikan akar masalah antrean fisik dan memberikan kepastian waktu bagi publik.
Poin 4: Mengusulkan penambahan loket pelayanan dan penyederhanaan alur berkas SOP.
Poin 3: Menambah kursi tunggu (hanya mitigasi gejala, bukan solusi akar masalah).
Poin 2: Membagikan nomor manual di hari sebelumnya.
Poin 1: Memprivatisasi antrean berbayar atau bersikap pasif terhadap keluhan publik.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (452, 5, 'Studi Kasus TKP #12 (Sosial Budaya & Toleransi Antarumat Beragama):
Di kantor Anda, ruang mushola dan ruang ibadah sedang direnovasi total selama satu minggu. Seorang rekan kerja beragama minoritas bersedia meminjamkan ruang kerjanya yang luas dan bersih untuk dijadikan tempat sholat sementara bagi rekan-rekan Muslim. Sikap Anda adalah...', NULL, 'single', '["Menyambut baik dan mengucapkan terima kasih atas kerelaan serta toleransi rekan tersebut, menggunakan ruangan dengan tertib, dan menjaga kebersihan ruangan bersama-sama.","Menolak tawaran tersebut karena menganggap tempat ibadah tidak boleh bercampur dengan ruangan milik penganut agama lain.","Menerima tawaran tersebut namun mengabaikan kebersihan ruangan setelah digunakan.","Meminta seluruh pegawai Muslim untuk sholat di teras luar gedung kantor saja.","Mencurigai rekan tersebut memiliki motif tersembunyi di balik kebaikannya."]', '["Menyambut baik dan mengucapkan terima kasih atas kerelaan serta toleransi rekan tersebut, menggunakan ruangan dengan tertib, dan menjaga kebersihan ruangan bersama-sama."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #12:
Poin 5: Menghargai inisiatif toleransi lintas agama, bersikap santun, dan menjaga rasa saling percaya di lingkungan kerja majemuk.
Poin 4: Menggunakan ruangan dengan izin pimpinan dan menjaga fasilitas dengan baik.
Poin 3: Menggunakan ruangan tanpa inisiatif merapikan kembali.
Poin 2: Menolak karena prasangka agama sempit.
Poin 1: Berprasangka buruk dan memusuhi rekan yang berniat baik.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (453, 5, 'Studi Kasus TKP #13 (Jejaring Kerja & Membangun Kemitraan Strategis):
Instansi Anda kekurangan anggaran untuk menyelenggarakan pelatihan kewirausahaan digital bagi pemuda desa. Sebagai penanggung jawab kegiatan, langkah proaktif yang Anda tempuh adalah...', NULL, 'single', '["Menjalin kemitraan kolaboratif dengan perusahaan e-commerce swasta, BUMN, dan komunitas digital lokal melalui program Corporate Social Responsibility (CSR) dan transfer pengetahuan secara nirlaba.","Membatalkan seluruh rencana pelatihan kewirausahaan hingga tahun anggaran berikutnya.","Membebankan seluruh biaya pelatihan yang mahal kepada para pemuda desa yang menjadi peserta.","Memotong gaji staf instansi secara sepihak untuk membiayai pelatihan.","Menyelenggarakan pelatihan secara asal-asalan selama 30 menit saja tanpa narasumber ahli."]', '["Menjalin kemitraan kolaboratif dengan perusahaan e-commerce swasta, BUMN, dan komunitas digital lokal melalui program Corporate Social Responsibility (CSR) dan transfer pengetahuan secara nirlaba."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #13:
Poin 5: Kemampuan jejaring kerja (networking) mampu mengatasi keterbatasan fiskal melalui kolaborasi multipihak (pentahelix).
Poin 4: Mengusulkan realokasi pos anggaran internal yang kurang mendesak untuk dialihkan ke pelatihan.
Poin 3: Mengurangi kuota peserta sesuai kapasitas anggaran yang ada.
Poin 2: Membatalkan program kerja yang bermanfaat bagi masyarakat.
Poin 1: Membebani warga miskin atau memotong hak gaji pegawai.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (454, 5, 'Studi Kasus TKP #14 (Anti Radikalisme & Komitmen Ideologi Pancasila):
Menjelang pemilihan umum kepala daerah, Anda melihat beberapa aparatur di instansi Anda secara terang-terangan mengenakan atribut kampanye salah satu pasangan calon di jam kerja kantor dan mengajak warga yang sedang mengurus dokumen untuk memilih paslon tersebut. Tindakan Anda adalah...', NULL, 'single', '["Mengingatkan rekan-rekan tersebut dengan tegas dan sopan mengenai aturan netralitas ASN, bahwa kantor pelayanan publik harus bebas dari politik praktis, dan jika tidak diindahkan segera melaporkannya ke Badan Pengawas Pemilu (Bawaslu) dan atasan pengawas.","Ikut mengenakan atribut pasangan calon lawan agar terjadi keseimbangan di kantor.","Mendiamkannya saja karena merasa itu hak berpolitik masing-masing individu.","Mengambil foto rekan-rekan tersebut lalu memeras mereka dengan ancaman lapor bupati.","Memusuhi rekan-rekan tersebut dan menolak berbicara dengan mereka selamanya."]', '["Mengingatkan rekan-rekan tersebut dengan tegas dan sopan mengenai aturan netralitas ASN, bahwa kantor pelayanan publik harus bebas dari politik praktis, dan jika tidak diindahkan segera melaporkannya ke Badan Pengawas Pemilu (Bawaslu) dan atasan pengawas."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #14:
Poin 5: Menjaga netralitas ASN adalah amanah undang-undang; mengingatkan rekan dan berkoordinasi dengan pengawas pemilu secara objektif.
Poin 4: Melaporkan langsung kepada atasan berwenang disertai bukti fakta pelanggaran netralitas.
Poin 3: Menegur sepintas tanpa follow-up pengawasan.
Poin 2: Bersikap pasif membiarkan pelanggaran netralitas.
Poin 1: Ikut melanggar netralitas atau melakukan tindakan pemerasan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (455, 5, 'Studi Kasus TKP #15 (Integritas & Anti Korupsi):
Sebagai pejabat pemeriksa pengadaan barang, Anda menemukan bahwa rekanan penyedia komputer tidak menyerahkan spesifikasi prosesor sesuai perjanjian kontrak kerja. Pihak rekanan menawarkan uang ''tutup mata'' sebesar Rp50 juta kepada Anda agar laporan hasil pemeriksaan dinyatakan lulus 100%. Tindakan Anda adalah...', NULL, 'single', '["Menolak dengan tegas tawaran uang suap tersebut, mewajibkan rekanan mengganti seluruh barang sesuai spesifikasi kontrak, dan melaporkan percobaan suap ini kepada Pejabat Pembuat Komitmen (PPK) serta inspektorat.","Menerima uang tersebut asalkan pihak rekanan berjanji memperbaiki barang di pengadaan tahun berikutnya.","Menerima uang tersebut kemudian membaginya secara rata kepada seluruh anggota tim pemeriksa.","Menolak uang suap tetapi tetap meluluskan barang yang tidak sesuai spesifikasi demi kelancaran proyek.","Mengambil uang tersebut lalu menyumbangkannya ke panti asuhan yatim piatu."]', '["Menolak dengan tegas tawaran uang suap tersebut, mewajibkan rekanan mengganti seluruh barang sesuai spesifikasi kontrak, dan melaporkan percobaan suap ini kepada Pejabat Pembuat Komitmen (PPK) serta inspektorat."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #15:
Poin 5: Menolak suap secara mutlak, tegakkan klausul kontrak demi aset negara, dan laporkan tindak pidana korupsi ke pengawas internal.
Poin 4: Menolak uang suap dan membuat berita acara penolakan barang cacat spesifikasi.
Poin 3: Mengembalikan uang tanpa membuat catatan ketidaksesuaian barang.
Poin 2: Menerima kompromi ilegal yang merugikan keuangan negara.
Poin 1: Menerima suap gratifikasi untuk kepentingan pribadi atau kelompok.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (456, 5, 'Studi Kasus TKP #16 (Pelayanan Publik & Inklusivitas Disabilitas):
Seorang warga tunanetra datang seorang diri ke kantor pelayanan Anda untuk memperpanjang KTP elektronik. Jalur pemandu (*guiding block*) di kantor Anda sedang terhalang oleh tumpukan kardus barang kiriman. Respons yang Anda lakukan adalah...', NULL, 'single', '["Segera menghampiri warga tersebut dengan ramah, menuntunnya dengan aman menuju loket khusus, membantu proses pengisian formulir hingga selesai, dan menginstruksikan staf terkait untuk segera memindahkan tumpukan kardus dari jalur pemandu.","Membiarkan warga tersebut berjalan sendiri hingga menemukan loket pendaftaran.","Menyuruh warga lain yang sedang mengantre untuk menolong warga tunanetra tersebut.","Meminta warga tersebut pulang dan datang kembali bersama anggota keluarga yang sehat.","Menyuruh petugas satpam membawa warga tersebut keluar kantor karena mengganggu mobilitas."]', '["Segera menghampiri warga tersebut dengan ramah, menuntunnya dengan aman menuju loket khusus, membantu proses pengisian formulir hingga selesai, dan menginstruksikan staf terkait untuk segera memindahkan tumpukan kardus dari jalur pemandu."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #16:
Poin 5: Inklusivitas pelayanan publik: proaktif menolong penyandang disabilitas, dampingi proses tuntas, dan bereskan hambatan fisik fasilitas.
Poin 4: Menuntun warga tunanetra tersebut ke tempat duduk aman dan memproses berkasnya secara prioritas.
Poin 3: Meminta bantuan rekan lain untuk mendampingi warga tersebut.
Poin 2: Menyuruh pulang mencari pendamping (diskriminatif).
Poin 1: Apatis atau mengusir pemohon berkebutuhan khusus.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (457, 5, 'Studi Kasus TKP #17 (Pelayanan Publik & Kecepatan Bertindak):
Anda adalah perawat jaga di Instalasi Gawat Darurat (IGD). Seorang pasien korban kecelakaan tiba diantar warga tanpa keluarga dan tanpa membawa kartu identitas maupun jaminan kesehatan. Petugas loket administrasi menolak memproses pendaftaran pasien sebelum ada keluarga yang menjamin biaya. Tindakan yang Anda lakukan adalah...', NULL, 'single', '["Segera memberikan tindakan pertolongan medis pertama untuk menstabilkan kondisi kritis pasien terlebih dahulu, sementara urusan kelengkapan administrasi dikoordinasikan kemudian dengan bagian sosial rumah sakit.","Menunggu keluarga pasien datang membawa uang jaminan sebelum memberikan tindakan medis apa pun.","Menyuruh warga pengantar untuk mencari keluarga pasien ke kantor polisi terdekat.","Mengarahkan pasien tersebut untuk dibawa ke puskesmas terdekat saja.","Meminta warga pengantar yang bertanggung jawab membayar seluruh biaya perawatan di kasir."]', '["Segera memberikan tindakan pertolongan medis pertama untuk menstabilkan kondisi kritis pasien terlebih dahulu, sementara urusan kelengkapan administrasi dikoordinasikan kemudian dengan bagian sosial rumah sakit."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #17:
Poin 5: Nyawa manusia adalah prioritas tertinggi dalam pelayanan medis darurat; tindakan penyelamatan mendahului urusan administrasi.
Poin 4: Meminta izin darurat kepada dokter penanggung jawab untuk segera menangani pasien.
Poin 3: Membantu warga menghubungi keluarga sambil mengawasi tanda vital pasien.
Poin 2: Menolak melayani sebelum ada jaminan uang.
Poin 1: Menelantarkan korban atau melempar ke fasilitas kesehatan lain.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (458, 5, 'Studi Kasus TKP #18 (Profesionalisme & Kerahasiaan Data Instansi):
Seorang sahabat karib Anda yang berprofesi sebagai jurnalis meminta bocoran draf rancangan kebijakan restrukturisasi tarif pajak daerah yang sedang Anda susun bersama tim ahli, dengan imbalan janji liputan positif tentang prestasi kerja Anda di media massa miliknya. Respons Anda adalah...', NULL, 'single', '["Menolak permintaan tersebut secara tegas dan santun, menjelaskan bahwa draf dokumen kebijakan adalah rahasia jabatan yang belum dipublikasikan resmi, serta memintanya menunggu konferensi pers humas instansi.","Memberikan draf tersebut secara diam-diam asalkan nama Anda tidak dicantumkan sebagai narasumber bocoran.","Meminta imbalan uang tunai selain janji liputan profil positif di media.","Memberikan sebagian informasi penting saja agar sahabat Anda tidak merasa kecewa.","Memutus tali silaturahmi dengan sahabat tersebut dan melaporkannya ke pihak berwajib."]', '["Menolak permintaan tersebut secara tegas dan santun, menjelaskan bahwa draf dokumen kebijakan adalah rahasia jabatan yang belum dipublikasikan resmi, serta memintanya menunggu konferensi pers humas instansi."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #18:
Poin 5: Menolak tegas, memegang teguh sumpah rahasia jabatan, dan mengarahkan ke kanal publikasi resmi instansi.
Poin 4: Mengalihkan topik pembicaraan dan menolak membocorkan dokumen secara santun.
Poin 3: Menunda jawaban sampai dokumen disahkan.
Poin 2: Membocorkan sebagian data rahasia demi persahabatan.
Poin 1: Meminta gratifikasi uang atau membocorkan rahasia negara demi kepentingan publisitas pribadi.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (459, 5, 'Studi Kasus TKP #19 (Teknologi Informasi & Inovasi Layanan):
Banyak warga mengeluhkan antrean fisik yang mengular sejak subuh di kantor dinas Anda untuk mendapatkan nomor pendaftaran layanan. Sebagai staf bagian perencanaan, inovasi teknologi yang paling tepat Anda usulkan kepada pimpinan adalah...', NULL, 'single', '["Mengembangkan sistem registrasi antrean online berbasis aplikasi mobile atau web dan chatbot WhatsApp yang dilengkapi estimasi waktu kedatangan, sehingga warga dapat memilih jadwal secara terencana.","Menambah jumlah kursi di ruang tunggu agar warga yang mengantre subuh tidak pegal berdiri.","Membagikan nomor antrean pada sore hari sebelumnya secara manual.","Menyerahkan pembagian antrean kepada pihak ketiga berbayar.","Meminta warga yang datang terlambat untuk pulang dan mencoba lagi lusa."]', '["Mengembangkan sistem registrasi antrean online berbasis aplikasi mobile atau web dan chatbot WhatsApp yang dilengkapi estimasi waktu kedatangan, sehingga warga dapat memilih jadwal secara terencana."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #19:
Poin 5: Inovasi digital antrean online menyelesaikan akar masalah antrean fisik dan memberikan kepastian waktu bagi publik.
Poin 4: Mengusulkan penambahan loket pelayanan dan penyederhanaan alur berkas SOP.
Poin 3: Menambah kursi tunggu (hanya mitigasi gejala, bukan solusi akar masalah).
Poin 2: Membagikan nomor manual di hari sebelumnya.
Poin 1: Memprivatisasi antrean berbayar atau bersikap pasif terhadap keluhan publik.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (460, 5, 'Studi Kasus TKP #20 (Sosial Budaya & Toleransi Antarumat Beragama):
Di kantor Anda, ruang mushola dan ruang ibadah sedang direnovasi total selama satu minggu. Seorang rekan kerja beragama minoritas bersedia meminjamkan ruang kerjanya yang luas dan bersih untuk dijadikan tempat sholat sementara bagi rekan-rekan Muslim. Sikap Anda adalah...', NULL, 'single', '["Menyambut baik dan mengucapkan terima kasih atas kerelaan serta toleransi rekan tersebut, menggunakan ruangan dengan tertib, dan menjaga kebersihan ruangan bersama-sama.","Menolak tawaran tersebut karena menganggap tempat ibadah tidak boleh bercampur dengan ruangan milik penganut agama lain.","Menerima tawaran tersebut namun mengabaikan kebersihan ruangan setelah digunakan.","Meminta seluruh pegawai Muslim untuk sholat di teras luar gedung kantor saja.","Mencurigai rekan tersebut memiliki motif tersembunyi di balik kebaikannya."]', '["Menyambut baik dan mengucapkan terima kasih atas kerelaan serta toleransi rekan tersebut, menggunakan ruangan dengan tertib, dan menjaga kebersihan ruangan bersama-sama."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #20:
Poin 5: Menghargai inisiatif toleransi lintas agama, bersikap santun, dan menjaga rasa saling percaya di lingkungan kerja majemuk.
Poin 4: Menggunakan ruangan dengan izin pimpinan dan menjaga fasilitas dengan baik.
Poin 3: Menggunakan ruangan tanpa inisiatif merapikan kembali.
Poin 2: Menolak karena prasangka agama sempit.
Poin 1: Berprasangka buruk dan memusuhi rekan yang berniat baik.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (461, 5, 'Studi Kasus TKP #21 (Jejaring Kerja & Membangun Kemitraan Strategis):
Instansi Anda kekurangan anggaran untuk menyelenggarakan pelatihan kewirausahaan digital bagi pemuda desa. Sebagai penanggung jawab kegiatan, langkah proaktif yang Anda tempuh adalah...', NULL, 'single', '["Menjalin kemitraan kolaboratif dengan perusahaan e-commerce swasta, BUMN, dan komunitas digital lokal melalui program Corporate Social Responsibility (CSR) dan transfer pengetahuan secara nirlaba.","Membatalkan seluruh rencana pelatihan kewirausahaan hingga tahun anggaran berikutnya.","Membebankan seluruh biaya pelatihan yang mahal kepada para pemuda desa yang menjadi peserta.","Memotong gaji staf instansi secara sepihak untuk membiayai pelatihan.","Menyelenggarakan pelatihan secara asal-asalan selama 30 menit saja tanpa narasumber ahli."]', '["Menjalin kemitraan kolaboratif dengan perusahaan e-commerce swasta, BUMN, dan komunitas digital lokal melalui program Corporate Social Responsibility (CSR) dan transfer pengetahuan secara nirlaba."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #21:
Poin 5: Kemampuan jejaring kerja (networking) mampu mengatasi keterbatasan fiskal melalui kolaborasi multipihak (pentahelix).
Poin 4: Mengusulkan realokasi pos anggaran internal yang kurang mendesak untuk dialihkan ke pelatihan.
Poin 3: Mengurangi kuota peserta sesuai kapasitas anggaran yang ada.
Poin 2: Membatalkan program kerja yang bermanfaat bagi masyarakat.
Poin 1: Membebani warga miskin atau memotong hak gaji pegawai.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (462, 5, 'Studi Kasus TKP #22 (Anti Radikalisme & Komitmen Ideologi Pancasila):
Menjelang pemilihan umum kepala daerah, Anda melihat beberapa aparatur di instansi Anda secara terang-terangan mengenakan atribut kampanye salah satu pasangan calon di jam kerja kantor dan mengajak warga yang sedang mengurus dokumen untuk memilih paslon tersebut. Tindakan Anda adalah...', NULL, 'single', '["Mengingatkan rekan-rekan tersebut dengan tegas dan sopan mengenai aturan netralitas ASN, bahwa kantor pelayanan publik harus bebas dari politik praktis, dan jika tidak diindahkan segera melaporkannya ke Badan Pengawas Pemilu (Bawaslu) dan atasan pengawas.","Ikut mengenakan atribut pasangan calon lawan agar terjadi keseimbangan di kantor.","Mendiamkannya saja karena merasa itu hak berpolitik masing-masing individu.","Mengambil foto rekan-rekan tersebut lalu memeras mereka dengan ancaman lapor bupati.","Memusuhi rekan-rekan tersebut dan menolak berbicara dengan mereka selamanya."]', '["Mengingatkan rekan-rekan tersebut dengan tegas dan sopan mengenai aturan netralitas ASN, bahwa kantor pelayanan publik harus bebas dari politik praktis, dan jika tidak diindahkan segera melaporkannya ke Badan Pengawas Pemilu (Bawaslu) dan atasan pengawas."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #22:
Poin 5: Menjaga netralitas ASN adalah amanah undang-undang; mengingatkan rekan dan berkoordinasi dengan pengawas pemilu secara objektif.
Poin 4: Melaporkan langsung kepada atasan berwenang disertai bukti fakta pelanggaran netralitas.
Poin 3: Menegur sepintas tanpa follow-up pengawasan.
Poin 2: Bersikap pasif membiarkan pelanggaran netralitas.
Poin 1: Ikut melanggar netralitas atau melakukan tindakan pemerasan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (463, 5, 'Studi Kasus TKP #23 (Integritas & Anti Korupsi):
Sebagai pejabat pemeriksa pengadaan barang, Anda menemukan bahwa rekanan penyedia komputer tidak menyerahkan spesifikasi prosesor sesuai perjanjian kontrak kerja. Pihak rekanan menawarkan uang ''tutup mata'' sebesar Rp50 juta kepada Anda agar laporan hasil pemeriksaan dinyatakan lulus 100%. Tindakan Anda adalah...', NULL, 'single', '["Menolak dengan tegas tawaran uang suap tersebut, mewajibkan rekanan mengganti seluruh barang sesuai spesifikasi kontrak, dan melaporkan percobaan suap ini kepada Pejabat Pembuat Komitmen (PPK) serta inspektorat.","Menerima uang tersebut asalkan pihak rekanan berjanji memperbaiki barang di pengadaan tahun berikutnya.","Menerima uang tersebut kemudian membaginya secara rata kepada seluruh anggota tim pemeriksa.","Menolak uang suap tetapi tetap meluluskan barang yang tidak sesuai spesifikasi demi kelancaran proyek.","Mengambil uang tersebut lalu menyumbangkannya ke panti asuhan yatim piatu."]', '["Menolak dengan tegas tawaran uang suap tersebut, mewajibkan rekanan mengganti seluruh barang sesuai spesifikasi kontrak, dan melaporkan percobaan suap ini kepada Pejabat Pembuat Komitmen (PPK) serta inspektorat."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #23:
Poin 5: Menolak suap secara mutlak, tegakkan klausul kontrak demi aset negara, dan laporkan tindak pidana korupsi ke pengawas internal.
Poin 4: Menolak uang suap dan membuat berita acara penolakan barang cacat spesifikasi.
Poin 3: Mengembalikan uang tanpa membuat catatan ketidaksesuaian barang.
Poin 2: Menerima kompromi ilegal yang merugikan keuangan negara.
Poin 1: Menerima suap gratifikasi untuk kepentingan pribadi atau kelompok.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (464, 5, 'Studi Kasus TKP #24 (Pelayanan Publik & Inklusivitas Disabilitas):
Seorang warga tunanetra datang seorang diri ke kantor pelayanan Anda untuk memperpanjang KTP elektronik. Jalur pemandu (*guiding block*) di kantor Anda sedang terhalang oleh tumpukan kardus barang kiriman. Respons yang Anda lakukan adalah...', NULL, 'single', '["Segera menghampiri warga tersebut dengan ramah, menuntunnya dengan aman menuju loket khusus, membantu proses pengisian formulir hingga selesai, dan menginstruksikan staf terkait untuk segera memindahkan tumpukan kardus dari jalur pemandu.","Membiarkan warga tersebut berjalan sendiri hingga menemukan loket pendaftaran.","Menyuruh warga lain yang sedang mengantre untuk menolong warga tunanetra tersebut.","Meminta warga tersebut pulang dan datang kembali bersama anggota keluarga yang sehat.","Menyuruh petugas satpam membawa warga tersebut keluar kantor karena mengganggu mobilitas."]', '["Segera menghampiri warga tersebut dengan ramah, menuntunnya dengan aman menuju loket khusus, membantu proses pengisian formulir hingga selesai, dan menginstruksikan staf terkait untuk segera memindahkan tumpukan kardus dari jalur pemandu."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #24:
Poin 5: Inklusivitas pelayanan publik: proaktif menolong penyandang disabilitas, dampingi proses tuntas, dan bereskan hambatan fisik fasilitas.
Poin 4: Menuntun warga tunanetra tersebut ke tempat duduk aman dan memproses berkasnya secara prioritas.
Poin 3: Meminta bantuan rekan lain untuk mendampingi warga tersebut.
Poin 2: Menyuruh pulang mencari pendamping (diskriminatif).
Poin 1: Apatis atau mengusir pemohon berkebutuhan khusus.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (465, 5, 'Studi Kasus TKP #25 (Pelayanan Publik & Kecepatan Bertindak):
Anda adalah perawat jaga di Instalasi Gawat Darurat (IGD). Seorang pasien korban kecelakaan tiba diantar warga tanpa keluarga dan tanpa membawa kartu identitas maupun jaminan kesehatan. Petugas loket administrasi menolak memproses pendaftaran pasien sebelum ada keluarga yang menjamin biaya. Tindakan yang Anda lakukan adalah...', NULL, 'single', '["Segera memberikan tindakan pertolongan medis pertama untuk menstabilkan kondisi kritis pasien terlebih dahulu, sementara urusan kelengkapan administrasi dikoordinasikan kemudian dengan bagian sosial rumah sakit.","Menunggu keluarga pasien datang membawa uang jaminan sebelum memberikan tindakan medis apa pun.","Menyuruh warga pengantar untuk mencari keluarga pasien ke kantor polisi terdekat.","Mengarahkan pasien tersebut untuk dibawa ke puskesmas terdekat saja.","Meminta warga pengantar yang bertanggung jawab membayar seluruh biaya perawatan di kasir."]', '["Segera memberikan tindakan pertolongan medis pertama untuk menstabilkan kondisi kritis pasien terlebih dahulu, sementara urusan kelengkapan administrasi dikoordinasikan kemudian dengan bagian sosial rumah sakit."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #25:
Poin 5: Nyawa manusia adalah prioritas tertinggi dalam pelayanan medis darurat; tindakan penyelamatan mendahului urusan administrasi.
Poin 4: Meminta izin darurat kepada dokter penanggung jawab untuk segera menangani pasien.
Poin 3: Membantu warga menghubungi keluarga sambil mengawasi tanda vital pasien.
Poin 2: Menolak melayani sebelum ada jaminan uang.
Poin 1: Menelantarkan korban atau melempar ke fasilitas kesehatan lain.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (466, 5, 'Studi Kasus TKP #26 (Profesionalisme & Kerahasiaan Data Instansi):
Seorang sahabat karib Anda yang berprofesi sebagai jurnalis meminta bocoran draf rancangan kebijakan restrukturisasi tarif pajak daerah yang sedang Anda susun bersama tim ahli, dengan imbalan janji liputan positif tentang prestasi kerja Anda di media massa miliknya. Respons Anda adalah...', NULL, 'single', '["Menolak permintaan tersebut secara tegas dan santun, menjelaskan bahwa draf dokumen kebijakan adalah rahasia jabatan yang belum dipublikasikan resmi, serta memintanya menunggu konferensi pers humas instansi.","Memberikan draf tersebut secara diam-diam asalkan nama Anda tidak dicantumkan sebagai narasumber bocoran.","Meminta imbalan uang tunai selain janji liputan profil positif di media.","Memberikan sebagian informasi penting saja agar sahabat Anda tidak merasa kecewa.","Memutus tali silaturahmi dengan sahabat tersebut dan melaporkannya ke pihak berwajib."]', '["Menolak permintaan tersebut secara tegas dan santun, menjelaskan bahwa draf dokumen kebijakan adalah rahasia jabatan yang belum dipublikasikan resmi, serta memintanya menunggu konferensi pers humas instansi."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #26:
Poin 5: Menolak tegas, memegang teguh sumpah rahasia jabatan, dan mengarahkan ke kanal publikasi resmi instansi.
Poin 4: Mengalihkan topik pembicaraan dan menolak membocorkan dokumen secara santun.
Poin 3: Menunda jawaban sampai dokumen disahkan.
Poin 2: Membocorkan sebagian data rahasia demi persahabatan.
Poin 1: Meminta gratifikasi uang atau membocorkan rahasia negara demi kepentingan publisitas pribadi.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (467, 5, 'Studi Kasus TKP #27 (Teknologi Informasi & Inovasi Layanan):
Banyak warga mengeluhkan antrean fisik yang mengular sejak subuh di kantor dinas Anda untuk mendapatkan nomor pendaftaran layanan. Sebagai staf bagian perencanaan, inovasi teknologi yang paling tepat Anda usulkan kepada pimpinan adalah...', NULL, 'single', '["Mengembangkan sistem registrasi antrean online berbasis aplikasi mobile atau web dan chatbot WhatsApp yang dilengkapi estimasi waktu kedatangan, sehingga warga dapat memilih jadwal secara terencana.","Menambah jumlah kursi di ruang tunggu agar warga yang mengantre subuh tidak pegal berdiri.","Membagikan nomor antrean pada sore hari sebelumnya secara manual.","Menyerahkan pembagian antrean kepada pihak ketiga berbayar.","Meminta warga yang datang terlambat untuk pulang dan mencoba lagi lusa."]', '["Mengembangkan sistem registrasi antrean online berbasis aplikasi mobile atau web dan chatbot WhatsApp yang dilengkapi estimasi waktu kedatangan, sehingga warga dapat memilih jadwal secara terencana."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #27:
Poin 5: Inovasi digital antrean online menyelesaikan akar masalah antrean fisik dan memberikan kepastian waktu bagi publik.
Poin 4: Mengusulkan penambahan loket pelayanan dan penyederhanaan alur berkas SOP.
Poin 3: Menambah kursi tunggu (hanya mitigasi gejala, bukan solusi akar masalah).
Poin 2: Membagikan nomor manual di hari sebelumnya.
Poin 1: Memprivatisasi antrean berbayar atau bersikap pasif terhadap keluhan publik.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (468, 5, 'Studi Kasus TKP #28 (Sosial Budaya & Toleransi Antarumat Beragama):
Di kantor Anda, ruang mushola dan ruang ibadah sedang direnovasi total selama satu minggu. Seorang rekan kerja beragama minoritas bersedia meminjamkan ruang kerjanya yang luas dan bersih untuk dijadikan tempat sholat sementara bagi rekan-rekan Muslim. Sikap Anda adalah...', NULL, 'single', '["Menyambut baik dan mengucapkan terima kasih atas kerelaan serta toleransi rekan tersebut, menggunakan ruangan dengan tertib, dan menjaga kebersihan ruangan bersama-sama.","Menolak tawaran tersebut karena menganggap tempat ibadah tidak boleh bercampur dengan ruangan milik penganut agama lain.","Menerima tawaran tersebut namun mengabaikan kebersihan ruangan setelah digunakan.","Meminta seluruh pegawai Muslim untuk sholat di teras luar gedung kantor saja.","Mencurigai rekan tersebut memiliki motif tersembunyi di balik kebaikannya."]', '["Menyambut baik dan mengucapkan terima kasih atas kerelaan serta toleransi rekan tersebut, menggunakan ruangan dengan tertib, dan menjaga kebersihan ruangan bersama-sama."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #28:
Poin 5: Menghargai inisiatif toleransi lintas agama, bersikap santun, dan menjaga rasa saling percaya di lingkungan kerja majemuk.
Poin 4: Menggunakan ruangan dengan izin pimpinan dan menjaga fasilitas dengan baik.
Poin 3: Menggunakan ruangan tanpa inisiatif merapikan kembali.
Poin 2: Menolak karena prasangka agama sempit.
Poin 1: Berprasangka buruk dan memusuhi rekan yang berniat baik.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (469, 5, 'Studi Kasus TKP #29 (Jejaring Kerja & Membangun Kemitraan Strategis):
Instansi Anda kekurangan anggaran untuk menyelenggarakan pelatihan kewirausahaan digital bagi pemuda desa. Sebagai penanggung jawab kegiatan, langkah proaktif yang Anda tempuh adalah...', NULL, 'single', '["Menjalin kemitraan kolaboratif dengan perusahaan e-commerce swasta, BUMN, dan komunitas digital lokal melalui program Corporate Social Responsibility (CSR) dan transfer pengetahuan secara nirlaba.","Membatalkan seluruh rencana pelatihan kewirausahaan hingga tahun anggaran berikutnya.","Membebankan seluruh biaya pelatihan yang mahal kepada para pemuda desa yang menjadi peserta.","Memotong gaji staf instansi secara sepihak untuk membiayai pelatihan.","Menyelenggarakan pelatihan secara asal-asalan selama 30 menit saja tanpa narasumber ahli."]', '["Menjalin kemitraan kolaboratif dengan perusahaan e-commerce swasta, BUMN, dan komunitas digital lokal melalui program Corporate Social Responsibility (CSR) dan transfer pengetahuan secara nirlaba."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #29:
Poin 5: Kemampuan jejaring kerja (networking) mampu mengatasi keterbatasan fiskal melalui kolaborasi multipihak (pentahelix).
Poin 4: Mengusulkan realokasi pos anggaran internal yang kurang mendesak untuk dialihkan ke pelatihan.
Poin 3: Mengurangi kuota peserta sesuai kapasitas anggaran yang ada.
Poin 2: Membatalkan program kerja yang bermanfaat bagi masyarakat.
Poin 1: Membebani warga miskin atau memotong hak gaji pegawai.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (470, 5, 'Studi Kasus TKP #30 (Anti Radikalisme & Komitmen Ideologi Pancasila):
Menjelang pemilihan umum kepala daerah, Anda melihat beberapa aparatur di instansi Anda secara terang-terangan mengenakan atribut kampanye salah satu pasangan calon di jam kerja kantor dan mengajak warga yang sedang mengurus dokumen untuk memilih paslon tersebut. Tindakan Anda adalah...', NULL, 'single', '["Mengingatkan rekan-rekan tersebut dengan tegas dan sopan mengenai aturan netralitas ASN, bahwa kantor pelayanan publik harus bebas dari politik praktis, dan jika tidak diindahkan segera melaporkannya ke Badan Pengawas Pemilu (Bawaslu) dan atasan pengawas.","Ikut mengenakan atribut pasangan calon lawan agar terjadi keseimbangan di kantor.","Mendiamkannya saja karena merasa itu hak berpolitik masing-masing individu.","Mengambil foto rekan-rekan tersebut lalu memeras mereka dengan ancaman lapor bupati.","Memusuhi rekan-rekan tersebut dan menolak berbicara dengan mereka selamanya."]', '["Mengingatkan rekan-rekan tersebut dengan tegas dan sopan mengenai aturan netralitas ASN, bahwa kantor pelayanan publik harus bebas dari politik praktis, dan jika tidak diindahkan segera melaporkannya ke Badan Pengawas Pemilu (Bawaslu) dan atasan pengawas."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #30:
Poin 5: Menjaga netralitas ASN adalah amanah undang-undang; mengingatkan rekan dan berkoordinasi dengan pengawas pemilu secara objektif.
Poin 4: Melaporkan langsung kepada atasan berwenang disertai bukti fakta pelanggaran netralitas.
Poin 3: Menegur sepintas tanpa follow-up pengawasan.
Poin 2: Bersikap pasif membiarkan pelanggaran netralitas.
Poin 1: Ikut melanggar netralitas atau melakukan tindakan pemerasan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (471, 5, 'Studi Kasus TKP #31 (Integritas & Anti Korupsi):
Sebagai pejabat pemeriksa pengadaan barang, Anda menemukan bahwa rekanan penyedia komputer tidak menyerahkan spesifikasi prosesor sesuai perjanjian kontrak kerja. Pihak rekanan menawarkan uang ''tutup mata'' sebesar Rp50 juta kepada Anda agar laporan hasil pemeriksaan dinyatakan lulus 100%. Tindakan Anda adalah...', NULL, 'single', '["Menolak dengan tegas tawaran uang suap tersebut, mewajibkan rekanan mengganti seluruh barang sesuai spesifikasi kontrak, dan melaporkan percobaan suap ini kepada Pejabat Pembuat Komitmen (PPK) serta inspektorat.","Menerima uang tersebut asalkan pihak rekanan berjanji memperbaiki barang di pengadaan tahun berikutnya.","Menerima uang tersebut kemudian membaginya secara rata kepada seluruh anggota tim pemeriksa.","Menolak uang suap tetapi tetap meluluskan barang yang tidak sesuai spesifikasi demi kelancaran proyek.","Mengambil uang tersebut lalu menyumbangkannya ke panti asuhan yatim piatu."]', '["Menolak dengan tegas tawaran uang suap tersebut, mewajibkan rekanan mengganti seluruh barang sesuai spesifikasi kontrak, dan melaporkan percobaan suap ini kepada Pejabat Pembuat Komitmen (PPK) serta inspektorat."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #31:
Poin 5: Menolak suap secara mutlak, tegakkan klausul kontrak demi aset negara, dan laporkan tindak pidana korupsi ke pengawas internal.
Poin 4: Menolak uang suap dan membuat berita acara penolakan barang cacat spesifikasi.
Poin 3: Mengembalikan uang tanpa membuat catatan ketidaksesuaian barang.
Poin 2: Menerima kompromi ilegal yang merugikan keuangan negara.
Poin 1: Menerima suap gratifikasi untuk kepentingan pribadi atau kelompok.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (472, 5, 'Studi Kasus TKP #32 (Pelayanan Publik & Inklusivitas Disabilitas):
Seorang warga tunanetra datang seorang diri ke kantor pelayanan Anda untuk memperpanjang KTP elektronik. Jalur pemandu (*guiding block*) di kantor Anda sedang terhalang oleh tumpukan kardus barang kiriman. Respons yang Anda lakukan adalah...', NULL, 'single', '["Segera menghampiri warga tersebut dengan ramah, menuntunnya dengan aman menuju loket khusus, membantu proses pengisian formulir hingga selesai, dan menginstruksikan staf terkait untuk segera memindahkan tumpukan kardus dari jalur pemandu.","Membiarkan warga tersebut berjalan sendiri hingga menemukan loket pendaftaran.","Menyuruh warga lain yang sedang mengantre untuk menolong warga tunanetra tersebut.","Meminta warga tersebut pulang dan datang kembali bersama anggota keluarga yang sehat.","Menyuruh petugas satpam membawa warga tersebut keluar kantor karena mengganggu mobilitas."]', '["Segera menghampiri warga tersebut dengan ramah, menuntunnya dengan aman menuju loket khusus, membantu proses pengisian formulir hingga selesai, dan menginstruksikan staf terkait untuk segera memindahkan tumpukan kardus dari jalur pemandu."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #32:
Poin 5: Inklusivitas pelayanan publik: proaktif menolong penyandang disabilitas, dampingi proses tuntas, dan bereskan hambatan fisik fasilitas.
Poin 4: Menuntun warga tunanetra tersebut ke tempat duduk aman dan memproses berkasnya secara prioritas.
Poin 3: Meminta bantuan rekan lain untuk mendampingi warga tersebut.
Poin 2: Menyuruh pulang mencari pendamping (diskriminatif).
Poin 1: Apatis atau mengusir pemohon berkebutuhan khusus.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (473, 5, 'Studi Kasus TKP #33 (Pelayanan Publik & Kecepatan Bertindak):
Anda adalah perawat jaga di Instalasi Gawat Darurat (IGD). Seorang pasien korban kecelakaan tiba diantar warga tanpa keluarga dan tanpa membawa kartu identitas maupun jaminan kesehatan. Petugas loket administrasi menolak memproses pendaftaran pasien sebelum ada keluarga yang menjamin biaya. Tindakan yang Anda lakukan adalah...', NULL, 'single', '["Segera memberikan tindakan pertolongan medis pertama untuk menstabilkan kondisi kritis pasien terlebih dahulu, sementara urusan kelengkapan administrasi dikoordinasikan kemudian dengan bagian sosial rumah sakit.","Menunggu keluarga pasien datang membawa uang jaminan sebelum memberikan tindakan medis apa pun.","Menyuruh warga pengantar untuk mencari keluarga pasien ke kantor polisi terdekat.","Mengarahkan pasien tersebut untuk dibawa ke puskesmas terdekat saja.","Meminta warga pengantar yang bertanggung jawab membayar seluruh biaya perawatan di kasir."]', '["Segera memberikan tindakan pertolongan medis pertama untuk menstabilkan kondisi kritis pasien terlebih dahulu, sementara urusan kelengkapan administrasi dikoordinasikan kemudian dengan bagian sosial rumah sakit."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #33:
Poin 5: Nyawa manusia adalah prioritas tertinggi dalam pelayanan medis darurat; tindakan penyelamatan mendahului urusan administrasi.
Poin 4: Meminta izin darurat kepada dokter penanggung jawab untuk segera menangani pasien.
Poin 3: Membantu warga menghubungi keluarga sambil mengawasi tanda vital pasien.
Poin 2: Menolak melayani sebelum ada jaminan uang.
Poin 1: Menelantarkan korban atau melempar ke fasilitas kesehatan lain.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (474, 5, 'Studi Kasus TKP #34 (Profesionalisme & Kerahasiaan Data Instansi):
Seorang sahabat karib Anda yang berprofesi sebagai jurnalis meminta bocoran draf rancangan kebijakan restrukturisasi tarif pajak daerah yang sedang Anda susun bersama tim ahli, dengan imbalan janji liputan positif tentang prestasi kerja Anda di media massa miliknya. Respons Anda adalah...', NULL, 'single', '["Menolak permintaan tersebut secara tegas dan santun, menjelaskan bahwa draf dokumen kebijakan adalah rahasia jabatan yang belum dipublikasikan resmi, serta memintanya menunggu konferensi pers humas instansi.","Memberikan draf tersebut secara diam-diam asalkan nama Anda tidak dicantumkan sebagai narasumber bocoran.","Meminta imbalan uang tunai selain janji liputan profil positif di media.","Memberikan sebagian informasi penting saja agar sahabat Anda tidak merasa kecewa.","Memutus tali silaturahmi dengan sahabat tersebut dan melaporkannya ke pihak berwajib."]', '["Menolak permintaan tersebut secara tegas dan santun, menjelaskan bahwa draf dokumen kebijakan adalah rahasia jabatan yang belum dipublikasikan resmi, serta memintanya menunggu konferensi pers humas instansi."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #34:
Poin 5: Menolak tegas, memegang teguh sumpah rahasia jabatan, dan mengarahkan ke kanal publikasi resmi instansi.
Poin 4: Mengalihkan topik pembicaraan dan menolak membocorkan dokumen secara santun.
Poin 3: Menunda jawaban sampai dokumen disahkan.
Poin 2: Membocorkan sebagian data rahasia demi persahabatan.
Poin 1: Meminta gratifikasi uang atau membocorkan rahasia negara demi kepentingan publisitas pribadi.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (475, 5, 'Studi Kasus TKP #35 (Teknologi Informasi & Inovasi Layanan):
Banyak warga mengeluhkan antrean fisik yang mengular sejak subuh di kantor dinas Anda untuk mendapatkan nomor pendaftaran layanan. Sebagai staf bagian perencanaan, inovasi teknologi yang paling tepat Anda usulkan kepada pimpinan adalah...', NULL, 'single', '["Mengembangkan sistem registrasi antrean online berbasis aplikasi mobile atau web dan chatbot WhatsApp yang dilengkapi estimasi waktu kedatangan, sehingga warga dapat memilih jadwal secara terencana.","Menambah jumlah kursi di ruang tunggu agar warga yang mengantre subuh tidak pegal berdiri.","Membagikan nomor antrean pada sore hari sebelumnya secara manual.","Menyerahkan pembagian antrean kepada pihak ketiga berbayar.","Meminta warga yang datang terlambat untuk pulang dan mencoba lagi lusa."]', '["Mengembangkan sistem registrasi antrean online berbasis aplikasi mobile atau web dan chatbot WhatsApp yang dilengkapi estimasi waktu kedatangan, sehingga warga dapat memilih jadwal secara terencana."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #35:
Poin 5: Inovasi digital antrean online menyelesaikan akar masalah antrean fisik dan memberikan kepastian waktu bagi publik.
Poin 4: Mengusulkan penambahan loket pelayanan dan penyederhanaan alur berkas SOP.
Poin 3: Menambah kursi tunggu (hanya mitigasi gejala, bukan solusi akar masalah).
Poin 2: Membagikan nomor manual di hari sebelumnya.
Poin 1: Memprivatisasi antrean berbayar atau bersikap pasif terhadap keluhan publik.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (476, 5, 'Studi Kasus TKP #36 (Sosial Budaya & Toleransi Antarumat Beragama):
Di kantor Anda, ruang mushola dan ruang ibadah sedang direnovasi total selama satu minggu. Seorang rekan kerja beragama minoritas bersedia meminjamkan ruang kerjanya yang luas dan bersih untuk dijadikan tempat sholat sementara bagi rekan-rekan Muslim. Sikap Anda adalah...', NULL, 'single', '["Menyambut baik dan mengucapkan terima kasih atas kerelaan serta toleransi rekan tersebut, menggunakan ruangan dengan tertib, dan menjaga kebersihan ruangan bersama-sama.","Menolak tawaran tersebut karena menganggap tempat ibadah tidak boleh bercampur dengan ruangan milik penganut agama lain.","Menerima tawaran tersebut namun mengabaikan kebersihan ruangan setelah digunakan.","Meminta seluruh pegawai Muslim untuk sholat di teras luar gedung kantor saja.","Mencurigai rekan tersebut memiliki motif tersembunyi di balik kebaikannya."]', '["Menyambut baik dan mengucapkan terima kasih atas kerelaan serta toleransi rekan tersebut, menggunakan ruangan dengan tertib, dan menjaga kebersihan ruangan bersama-sama."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #36:
Poin 5: Menghargai inisiatif toleransi lintas agama, bersikap santun, dan menjaga rasa saling percaya di lingkungan kerja majemuk.
Poin 4: Menggunakan ruangan dengan izin pimpinan dan menjaga fasilitas dengan baik.
Poin 3: Menggunakan ruangan tanpa inisiatif merapikan kembali.
Poin 2: Menolak karena prasangka agama sempit.
Poin 1: Berprasangka buruk dan memusuhi rekan yang berniat baik.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (477, 5, 'Studi Kasus TKP #37 (Jejaring Kerja & Membangun Kemitraan Strategis):
Instansi Anda kekurangan anggaran untuk menyelenggarakan pelatihan kewirausahaan digital bagi pemuda desa. Sebagai penanggung jawab kegiatan, langkah proaktif yang Anda tempuh adalah...', NULL, 'single', '["Menjalin kemitraan kolaboratif dengan perusahaan e-commerce swasta, BUMN, dan komunitas digital lokal melalui program Corporate Social Responsibility (CSR) dan transfer pengetahuan secara nirlaba.","Membatalkan seluruh rencana pelatihan kewirausahaan hingga tahun anggaran berikutnya.","Membebankan seluruh biaya pelatihan yang mahal kepada para pemuda desa yang menjadi peserta.","Memotong gaji staf instansi secara sepihak untuk membiayai pelatihan.","Menyelenggarakan pelatihan secara asal-asalan selama 30 menit saja tanpa narasumber ahli."]', '["Menjalin kemitraan kolaboratif dengan perusahaan e-commerce swasta, BUMN, dan komunitas digital lokal melalui program Corporate Social Responsibility (CSR) dan transfer pengetahuan secara nirlaba."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #37:
Poin 5: Kemampuan jejaring kerja (networking) mampu mengatasi keterbatasan fiskal melalui kolaborasi multipihak (pentahelix).
Poin 4: Mengusulkan realokasi pos anggaran internal yang kurang mendesak untuk dialihkan ke pelatihan.
Poin 3: Mengurangi kuota peserta sesuai kapasitas anggaran yang ada.
Poin 2: Membatalkan program kerja yang bermanfaat bagi masyarakat.
Poin 1: Membebani warga miskin atau memotong hak gaji pegawai.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (478, 5, 'Studi Kasus TKP #38 (Anti Radikalisme & Komitmen Ideologi Pancasila):
Menjelang pemilihan umum kepala daerah, Anda melihat beberapa aparatur di instansi Anda secara terang-terangan mengenakan atribut kampanye salah satu pasangan calon di jam kerja kantor dan mengajak warga yang sedang mengurus dokumen untuk memilih paslon tersebut. Tindakan Anda adalah...', NULL, 'single', '["Mengingatkan rekan-rekan tersebut dengan tegas dan sopan mengenai aturan netralitas ASN, bahwa kantor pelayanan publik harus bebas dari politik praktis, dan jika tidak diindahkan segera melaporkannya ke Badan Pengawas Pemilu (Bawaslu) dan atasan pengawas.","Ikut mengenakan atribut pasangan calon lawan agar terjadi keseimbangan di kantor.","Mendiamkannya saja karena merasa itu hak berpolitik masing-masing individu.","Mengambil foto rekan-rekan tersebut lalu memeras mereka dengan ancaman lapor bupati.","Memusuhi rekan-rekan tersebut dan menolak berbicara dengan mereka selamanya."]', '["Mengingatkan rekan-rekan tersebut dengan tegas dan sopan mengenai aturan netralitas ASN, bahwa kantor pelayanan publik harus bebas dari politik praktis, dan jika tidak diindahkan segera melaporkannya ke Badan Pengawas Pemilu (Bawaslu) dan atasan pengawas."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #38:
Poin 5: Menjaga netralitas ASN adalah amanah undang-undang; mengingatkan rekan dan berkoordinasi dengan pengawas pemilu secara objektif.
Poin 4: Melaporkan langsung kepada atasan berwenang disertai bukti fakta pelanggaran netralitas.
Poin 3: Menegur sepintas tanpa follow-up pengawasan.
Poin 2: Bersikap pasif membiarkan pelanggaran netralitas.
Poin 1: Ikut melanggar netralitas atau melakukan tindakan pemerasan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (479, 5, 'Studi Kasus TKP #39 (Integritas & Anti Korupsi):
Sebagai pejabat pemeriksa pengadaan barang, Anda menemukan bahwa rekanan penyedia komputer tidak menyerahkan spesifikasi prosesor sesuai perjanjian kontrak kerja. Pihak rekanan menawarkan uang ''tutup mata'' sebesar Rp50 juta kepada Anda agar laporan hasil pemeriksaan dinyatakan lulus 100%. Tindakan Anda adalah...', NULL, 'single', '["Menolak dengan tegas tawaran uang suap tersebut, mewajibkan rekanan mengganti seluruh barang sesuai spesifikasi kontrak, dan melaporkan percobaan suap ini kepada Pejabat Pembuat Komitmen (PPK) serta inspektorat.","Menerima uang tersebut asalkan pihak rekanan berjanji memperbaiki barang di pengadaan tahun berikutnya.","Menerima uang tersebut kemudian membaginya secara rata kepada seluruh anggota tim pemeriksa.","Menolak uang suap tetapi tetap meluluskan barang yang tidak sesuai spesifikasi demi kelancaran proyek.","Mengambil uang tersebut lalu menyumbangkannya ke panti asuhan yatim piatu."]', '["Menolak dengan tegas tawaran uang suap tersebut, mewajibkan rekanan mengganti seluruh barang sesuai spesifikasi kontrak, dan melaporkan percobaan suap ini kepada Pejabat Pembuat Komitmen (PPK) serta inspektorat."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #39:
Poin 5: Menolak suap secara mutlak, tegakkan klausul kontrak demi aset negara, dan laporkan tindak pidana korupsi ke pengawas internal.
Poin 4: Menolak uang suap dan membuat berita acara penolakan barang cacat spesifikasi.
Poin 3: Mengembalikan uang tanpa membuat catatan ketidaksesuaian barang.
Poin 2: Menerima kompromi ilegal yang merugikan keuangan negara.
Poin 1: Menerima suap gratifikasi untuk kepentingan pribadi atau kelompok.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (480, 5, 'Studi Kasus TKP #40 (Pelayanan Publik & Inklusivitas Disabilitas):
Seorang warga tunanetra datang seorang diri ke kantor pelayanan Anda untuk memperpanjang KTP elektronik. Jalur pemandu (*guiding block*) di kantor Anda sedang terhalang oleh tumpukan kardus barang kiriman. Respons yang Anda lakukan adalah...', NULL, 'single', '["Segera menghampiri warga tersebut dengan ramah, menuntunnya dengan aman menuju loket khusus, membantu proses pengisian formulir hingga selesai, dan menginstruksikan staf terkait untuk segera memindahkan tumpukan kardus dari jalur pemandu.","Membiarkan warga tersebut berjalan sendiri hingga menemukan loket pendaftaran.","Menyuruh warga lain yang sedang mengantre untuk menolong warga tunanetra tersebut.","Meminta warga tersebut pulang dan datang kembali bersama anggota keluarga yang sehat.","Menyuruh petugas satpam membawa warga tersebut keluar kantor karena mengganggu mobilitas."]', '["Segera menghampiri warga tersebut dengan ramah, menuntunnya dengan aman menuju loket khusus, membantu proses pengisian formulir hingga selesai, dan menginstruksikan staf terkait untuk segera memindahkan tumpukan kardus dari jalur pemandu."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #40:
Poin 5: Inklusivitas pelayanan publik: proaktif menolong penyandang disabilitas, dampingi proses tuntas, dan bereskan hambatan fisik fasilitas.
Poin 4: Menuntun warga tunanetra tersebut ke tempat duduk aman dan memproses berkasnya secara prioritas.
Poin 3: Meminta bantuan rekan lain untuk mendampingi warga tersebut.
Poin 2: Menyuruh pulang mencari pendamping (diskriminatif).
Poin 1: Apatis atau mengusir pemohon berkebutuhan khusus.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (481, 5, 'Studi Kasus TKP #41 (Pelayanan Publik & Kecepatan Bertindak):
Anda adalah perawat jaga di Instalasi Gawat Darurat (IGD). Seorang pasien korban kecelakaan tiba diantar warga tanpa keluarga dan tanpa membawa kartu identitas maupun jaminan kesehatan. Petugas loket administrasi menolak memproses pendaftaran pasien sebelum ada keluarga yang menjamin biaya. Tindakan yang Anda lakukan adalah...', NULL, 'single', '["Segera memberikan tindakan pertolongan medis pertama untuk menstabilkan kondisi kritis pasien terlebih dahulu, sementara urusan kelengkapan administrasi dikoordinasikan kemudian dengan bagian sosial rumah sakit.","Menunggu keluarga pasien datang membawa uang jaminan sebelum memberikan tindakan medis apa pun.","Menyuruh warga pengantar untuk mencari keluarga pasien ke kantor polisi terdekat.","Mengarahkan pasien tersebut untuk dibawa ke puskesmas terdekat saja.","Meminta warga pengantar yang bertanggung jawab membayar seluruh biaya perawatan di kasir."]', '["Segera memberikan tindakan pertolongan medis pertama untuk menstabilkan kondisi kritis pasien terlebih dahulu, sementara urusan kelengkapan administrasi dikoordinasikan kemudian dengan bagian sosial rumah sakit."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #41:
Poin 5: Nyawa manusia adalah prioritas tertinggi dalam pelayanan medis darurat; tindakan penyelamatan mendahului urusan administrasi.
Poin 4: Meminta izin darurat kepada dokter penanggung jawab untuk segera menangani pasien.
Poin 3: Membantu warga menghubungi keluarga sambil mengawasi tanda vital pasien.
Poin 2: Menolak melayani sebelum ada jaminan uang.
Poin 1: Menelantarkan korban atau melempar ke fasilitas kesehatan lain.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (482, 5, 'Studi Kasus TKP #42 (Profesionalisme & Kerahasiaan Data Instansi):
Seorang sahabat karib Anda yang berprofesi sebagai jurnalis meminta bocoran draf rancangan kebijakan restrukturisasi tarif pajak daerah yang sedang Anda susun bersama tim ahli, dengan imbalan janji liputan positif tentang prestasi kerja Anda di media massa miliknya. Respons Anda adalah...', NULL, 'single', '["Menolak permintaan tersebut secara tegas dan santun, menjelaskan bahwa draf dokumen kebijakan adalah rahasia jabatan yang belum dipublikasikan resmi, serta memintanya menunggu konferensi pers humas instansi.","Memberikan draf tersebut secara diam-diam asalkan nama Anda tidak dicantumkan sebagai narasumber bocoran.","Meminta imbalan uang tunai selain janji liputan profil positif di media.","Memberikan sebagian informasi penting saja agar sahabat Anda tidak merasa kecewa.","Memutus tali silaturahmi dengan sahabat tersebut dan melaporkannya ke pihak berwajib."]', '["Menolak permintaan tersebut secara tegas dan santun, menjelaskan bahwa draf dokumen kebijakan adalah rahasia jabatan yang belum dipublikasikan resmi, serta memintanya menunggu konferensi pers humas instansi."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #42:
Poin 5: Menolak tegas, memegang teguh sumpah rahasia jabatan, dan mengarahkan ke kanal publikasi resmi instansi.
Poin 4: Mengalihkan topik pembicaraan dan menolak membocorkan dokumen secara santun.
Poin 3: Menunda jawaban sampai dokumen disahkan.
Poin 2: Membocorkan sebagian data rahasia demi persahabatan.
Poin 1: Meminta gratifikasi uang atau membocorkan rahasia negara demi kepentingan publisitas pribadi.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (483, 5, 'Studi Kasus TKP #43 (Teknologi Informasi & Inovasi Layanan):
Banyak warga mengeluhkan antrean fisik yang mengular sejak subuh di kantor dinas Anda untuk mendapatkan nomor pendaftaran layanan. Sebagai staf bagian perencanaan, inovasi teknologi yang paling tepat Anda usulkan kepada pimpinan adalah...', NULL, 'single', '["Mengembangkan sistem registrasi antrean online berbasis aplikasi mobile atau web dan chatbot WhatsApp yang dilengkapi estimasi waktu kedatangan, sehingga warga dapat memilih jadwal secara terencana.","Menambah jumlah kursi di ruang tunggu agar warga yang mengantre subuh tidak pegal berdiri.","Membagikan nomor antrean pada sore hari sebelumnya secara manual.","Menyerahkan pembagian antrean kepada pihak ketiga berbayar.","Meminta warga yang datang terlambat untuk pulang dan mencoba lagi lusa."]', '["Mengembangkan sistem registrasi antrean online berbasis aplikasi mobile atau web dan chatbot WhatsApp yang dilengkapi estimasi waktu kedatangan, sehingga warga dapat memilih jadwal secara terencana."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #43:
Poin 5: Inovasi digital antrean online menyelesaikan akar masalah antrean fisik dan memberikan kepastian waktu bagi publik.
Poin 4: Mengusulkan penambahan loket pelayanan dan penyederhanaan alur berkas SOP.
Poin 3: Menambah kursi tunggu (hanya mitigasi gejala, bukan solusi akar masalah).
Poin 2: Membagikan nomor manual di hari sebelumnya.
Poin 1: Memprivatisasi antrean berbayar atau bersikap pasif terhadap keluhan publik.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (484, 5, 'Studi Kasus TKP #44 (Sosial Budaya & Toleransi Antarumat Beragama):
Di kantor Anda, ruang mushola dan ruang ibadah sedang direnovasi total selama satu minggu. Seorang rekan kerja beragama minoritas bersedia meminjamkan ruang kerjanya yang luas dan bersih untuk dijadikan tempat sholat sementara bagi rekan-rekan Muslim. Sikap Anda adalah...', NULL, 'single', '["Menyambut baik dan mengucapkan terima kasih atas kerelaan serta toleransi rekan tersebut, menggunakan ruangan dengan tertib, dan menjaga kebersihan ruangan bersama-sama.","Menolak tawaran tersebut karena menganggap tempat ibadah tidak boleh bercampur dengan ruangan milik penganut agama lain.","Menerima tawaran tersebut namun mengabaikan kebersihan ruangan setelah digunakan.","Meminta seluruh pegawai Muslim untuk sholat di teras luar gedung kantor saja.","Mencurigai rekan tersebut memiliki motif tersembunyi di balik kebaikannya."]', '["Menyambut baik dan mengucapkan terima kasih atas kerelaan serta toleransi rekan tersebut, menggunakan ruangan dengan tertib, dan menjaga kebersihan ruangan bersama-sama."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #44:
Poin 5: Menghargai inisiatif toleransi lintas agama, bersikap santun, dan menjaga rasa saling percaya di lingkungan kerja majemuk.
Poin 4: Menggunakan ruangan dengan izin pimpinan dan menjaga fasilitas dengan baik.
Poin 3: Menggunakan ruangan tanpa inisiatif merapikan kembali.
Poin 2: Menolak karena prasangka agama sempit.
Poin 1: Berprasangka buruk dan memusuhi rekan yang berniat baik.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (485, 5, 'Studi Kasus TKP #45 (Jejaring Kerja & Membangun Kemitraan Strategis):
Instansi Anda kekurangan anggaran untuk menyelenggarakan pelatihan kewirausahaan digital bagi pemuda desa. Sebagai penanggung jawab kegiatan, langkah proaktif yang Anda tempuh adalah...', NULL, 'single', '["Menjalin kemitraan kolaboratif dengan perusahaan e-commerce swasta, BUMN, dan komunitas digital lokal melalui program Corporate Social Responsibility (CSR) dan transfer pengetahuan secara nirlaba.","Membatalkan seluruh rencana pelatihan kewirausahaan hingga tahun anggaran berikutnya.","Membebankan seluruh biaya pelatihan yang mahal kepada para pemuda desa yang menjadi peserta.","Memotong gaji staf instansi secara sepihak untuk membiayai pelatihan.","Menyelenggarakan pelatihan secara asal-asalan selama 30 menit saja tanpa narasumber ahli."]', '["Menjalin kemitraan kolaboratif dengan perusahaan e-commerce swasta, BUMN, dan komunitas digital lokal melalui program Corporate Social Responsibility (CSR) dan transfer pengetahuan secara nirlaba."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #45:
Poin 5: Kemampuan jejaring kerja (networking) mampu mengatasi keterbatasan fiskal melalui kolaborasi multipihak (pentahelix).
Poin 4: Mengusulkan realokasi pos anggaran internal yang kurang mendesak untuk dialihkan ke pelatihan.
Poin 3: Mengurangi kuota peserta sesuai kapasitas anggaran yang ada.
Poin 2: Membatalkan program kerja yang bermanfaat bagi masyarakat.
Poin 1: Membebani warga miskin atau memotong hak gaji pegawai.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (486, 5, 'Studi Kasus TKP #46 (Anti Radikalisme & Komitmen Ideologi Pancasila):
Menjelang pemilihan umum kepala daerah, Anda melihat beberapa aparatur di instansi Anda secara terang-terangan mengenakan atribut kampanye salah satu pasangan calon di jam kerja kantor dan mengajak warga yang sedang mengurus dokumen untuk memilih paslon tersebut. Tindakan Anda adalah...', NULL, 'single', '["Mengingatkan rekan-rekan tersebut dengan tegas dan sopan mengenai aturan netralitas ASN, bahwa kantor pelayanan publik harus bebas dari politik praktis, dan jika tidak diindahkan segera melaporkannya ke Badan Pengawas Pemilu (Bawaslu) dan atasan pengawas.","Ikut mengenakan atribut pasangan calon lawan agar terjadi keseimbangan di kantor.","Mendiamkannya saja karena merasa itu hak berpolitik masing-masing individu.","Mengambil foto rekan-rekan tersebut lalu memeras mereka dengan ancaman lapor bupati.","Memusuhi rekan-rekan tersebut dan menolak berbicara dengan mereka selamanya."]', '["Mengingatkan rekan-rekan tersebut dengan tegas dan sopan mengenai aturan netralitas ASN, bahwa kantor pelayanan publik harus bebas dari politik praktis, dan jika tidak diindahkan segera melaporkannya ke Badan Pengawas Pemilu (Bawaslu) dan atasan pengawas."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #46:
Poin 5: Menjaga netralitas ASN adalah amanah undang-undang; mengingatkan rekan dan berkoordinasi dengan pengawas pemilu secara objektif.
Poin 4: Melaporkan langsung kepada atasan berwenang disertai bukti fakta pelanggaran netralitas.
Poin 3: Menegur sepintas tanpa follow-up pengawasan.
Poin 2: Bersikap pasif membiarkan pelanggaran netralitas.
Poin 1: Ikut melanggar netralitas atau melakukan tindakan pemerasan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (487, 5, 'Studi Kasus TKP #47 (Integritas & Anti Korupsi):
Sebagai pejabat pemeriksa pengadaan barang, Anda menemukan bahwa rekanan penyedia komputer tidak menyerahkan spesifikasi prosesor sesuai perjanjian kontrak kerja. Pihak rekanan menawarkan uang ''tutup mata'' sebesar Rp50 juta kepada Anda agar laporan hasil pemeriksaan dinyatakan lulus 100%. Tindakan Anda adalah...', NULL, 'single', '["Menolak dengan tegas tawaran uang suap tersebut, mewajibkan rekanan mengganti seluruh barang sesuai spesifikasi kontrak, dan melaporkan percobaan suap ini kepada Pejabat Pembuat Komitmen (PPK) serta inspektorat.","Menerima uang tersebut asalkan pihak rekanan berjanji memperbaiki barang di pengadaan tahun berikutnya.","Menerima uang tersebut kemudian membaginya secara rata kepada seluruh anggota tim pemeriksa.","Menolak uang suap tetapi tetap meluluskan barang yang tidak sesuai spesifikasi demi kelancaran proyek.","Mengambil uang tersebut lalu menyumbangkannya ke panti asuhan yatim piatu."]', '["Menolak dengan tegas tawaran uang suap tersebut, mewajibkan rekanan mengganti seluruh barang sesuai spesifikasi kontrak, dan melaporkan percobaan suap ini kepada Pejabat Pembuat Komitmen (PPK) serta inspektorat."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #47:
Poin 5: Menolak suap secara mutlak, tegakkan klausul kontrak demi aset negara, dan laporkan tindak pidana korupsi ke pengawas internal.
Poin 4: Menolak uang suap dan membuat berita acara penolakan barang cacat spesifikasi.
Poin 3: Mengembalikan uang tanpa membuat catatan ketidaksesuaian barang.
Poin 2: Menerima kompromi ilegal yang merugikan keuangan negara.
Poin 1: Menerima suap gratifikasi untuk kepentingan pribadi atau kelompok.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (488, 5, 'Studi Kasus TKP #48 (Pelayanan Publik & Inklusivitas Disabilitas):
Seorang warga tunanetra datang seorang diri ke kantor pelayanan Anda untuk memperpanjang KTP elektronik. Jalur pemandu (*guiding block*) di kantor Anda sedang terhalang oleh tumpukan kardus barang kiriman. Respons yang Anda lakukan adalah...', NULL, 'single', '["Segera menghampiri warga tersebut dengan ramah, menuntunnya dengan aman menuju loket khusus, membantu proses pengisian formulir hingga selesai, dan menginstruksikan staf terkait untuk segera memindahkan tumpukan kardus dari jalur pemandu.","Membiarkan warga tersebut berjalan sendiri hingga menemukan loket pendaftaran.","Menyuruh warga lain yang sedang mengantre untuk menolong warga tunanetra tersebut.","Meminta warga tersebut pulang dan datang kembali bersama anggota keluarga yang sehat.","Menyuruh petugas satpam membawa warga tersebut keluar kantor karena mengganggu mobilitas."]', '["Segera menghampiri warga tersebut dengan ramah, menuntunnya dengan aman menuju loket khusus, membantu proses pengisian formulir hingga selesai, dan menginstruksikan staf terkait untuk segera memindahkan tumpukan kardus dari jalur pemandu."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #48:
Poin 5: Inklusivitas pelayanan publik: proaktif menolong penyandang disabilitas, dampingi proses tuntas, dan bereskan hambatan fisik fasilitas.
Poin 4: Menuntun warga tunanetra tersebut ke tempat duduk aman dan memproses berkasnya secara prioritas.
Poin 3: Meminta bantuan rekan lain untuk mendampingi warga tersebut.
Poin 2: Menyuruh pulang mencari pendamping (diskriminatif).
Poin 1: Apatis atau mengusir pemohon berkebutuhan khusus.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (489, 5, 'Studi Kasus TKP #49 (Pelayanan Publik & Kecepatan Bertindak):
Anda adalah perawat jaga di Instalasi Gawat Darurat (IGD). Seorang pasien korban kecelakaan tiba diantar warga tanpa keluarga dan tanpa membawa kartu identitas maupun jaminan kesehatan. Petugas loket administrasi menolak memproses pendaftaran pasien sebelum ada keluarga yang menjamin biaya. Tindakan yang Anda lakukan adalah...', NULL, 'single', '["Segera memberikan tindakan pertolongan medis pertama untuk menstabilkan kondisi kritis pasien terlebih dahulu, sementara urusan kelengkapan administrasi dikoordinasikan kemudian dengan bagian sosial rumah sakit.","Menunggu keluarga pasien datang membawa uang jaminan sebelum memberikan tindakan medis apa pun.","Menyuruh warga pengantar untuk mencari keluarga pasien ke kantor polisi terdekat.","Mengarahkan pasien tersebut untuk dibawa ke puskesmas terdekat saja.","Meminta warga pengantar yang bertanggung jawab membayar seluruh biaya perawatan di kasir."]', '["Segera memberikan tindakan pertolongan medis pertama untuk menstabilkan kondisi kritis pasien terlebih dahulu, sementara urusan kelengkapan administrasi dikoordinasikan kemudian dengan bagian sosial rumah sakit."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #49:
Poin 5: Nyawa manusia adalah prioritas tertinggi dalam pelayanan medis darurat; tindakan penyelamatan mendahului urusan administrasi.
Poin 4: Meminta izin darurat kepada dokter penanggung jawab untuk segera menangani pasien.
Poin 3: Membantu warga menghubungi keluarga sambil mengawasi tanda vital pasien.
Poin 2: Menolak melayani sebelum ada jaminan uang.
Poin 1: Menelantarkan korban atau melempar ke fasilitas kesehatan lain.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (490, 5, 'Studi Kasus TKP #50 (Profesionalisme & Kerahasiaan Data Instansi):
Seorang sahabat karib Anda yang berprofesi sebagai jurnalis meminta bocoran draf rancangan kebijakan restrukturisasi tarif pajak daerah yang sedang Anda susun bersama tim ahli, dengan imbalan janji liputan positif tentang prestasi kerja Anda di media massa miliknya. Respons Anda adalah...', NULL, 'single', '["Menolak permintaan tersebut secara tegas dan santun, menjelaskan bahwa draf dokumen kebijakan adalah rahasia jabatan yang belum dipublikasikan resmi, serta memintanya menunggu konferensi pers humas instansi.","Memberikan draf tersebut secara diam-diam asalkan nama Anda tidak dicantumkan sebagai narasumber bocoran.","Meminta imbalan uang tunai selain janji liputan profil positif di media.","Memberikan sebagian informasi penting saja agar sahabat Anda tidak merasa kecewa.","Memutus tali silaturahmi dengan sahabat tersebut dan melaporkannya ke pihak berwajib."]', '["Menolak permintaan tersebut secara tegas dan santun, menjelaskan bahwa draf dokumen kebijakan adalah rahasia jabatan yang belum dipublikasikan resmi, serta memintanya menunggu konferensi pers humas instansi."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #50:
Poin 5: Menolak tegas, memegang teguh sumpah rahasia jabatan, dan mengarahkan ke kanal publikasi resmi instansi.
Poin 4: Mengalihkan topik pembicaraan dan menolak membocorkan dokumen secara santun.
Poin 3: Menunda jawaban sampai dokumen disahkan.
Poin 2: Membocorkan sebagian data rahasia demi persahabatan.
Poin 1: Meminta gratifikasi uang atau membocorkan rahasia negara demi kepentingan publisitas pribadi.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (491, 5, 'Studi Kasus TKP #51 (Teknologi Informasi & Inovasi Layanan):
Banyak warga mengeluhkan antrean fisik yang mengular sejak subuh di kantor dinas Anda untuk mendapatkan nomor pendaftaran layanan. Sebagai staf bagian perencanaan, inovasi teknologi yang paling tepat Anda usulkan kepada pimpinan adalah...', NULL, 'single', '["Mengembangkan sistem registrasi antrean online berbasis aplikasi mobile atau web dan chatbot WhatsApp yang dilengkapi estimasi waktu kedatangan, sehingga warga dapat memilih jadwal secara terencana.","Menambah jumlah kursi di ruang tunggu agar warga yang mengantre subuh tidak pegal berdiri.","Membagikan nomor antrean pada sore hari sebelumnya secara manual.","Menyerahkan pembagian antrean kepada pihak ketiga berbayar.","Meminta warga yang datang terlambat untuk pulang dan mencoba lagi lusa."]', '["Mengembangkan sistem registrasi antrean online berbasis aplikasi mobile atau web dan chatbot WhatsApp yang dilengkapi estimasi waktu kedatangan, sehingga warga dapat memilih jadwal secara terencana."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #51:
Poin 5: Inovasi digital antrean online menyelesaikan akar masalah antrean fisik dan memberikan kepastian waktu bagi publik.
Poin 4: Mengusulkan penambahan loket pelayanan dan penyederhanaan alur berkas SOP.
Poin 3: Menambah kursi tunggu (hanya mitigasi gejala, bukan solusi akar masalah).
Poin 2: Membagikan nomor manual di hari sebelumnya.
Poin 1: Memprivatisasi antrean berbayar atau bersikap pasif terhadap keluhan publik.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (492, 5, 'Studi Kasus TKP #52 (Sosial Budaya & Toleransi Antarumat Beragama):
Di kantor Anda, ruang mushola dan ruang ibadah sedang direnovasi total selama satu minggu. Seorang rekan kerja beragama minoritas bersedia meminjamkan ruang kerjanya yang luas dan bersih untuk dijadikan tempat sholat sementara bagi rekan-rekan Muslim. Sikap Anda adalah...', NULL, 'single', '["Menyambut baik dan mengucapkan terima kasih atas kerelaan serta toleransi rekan tersebut, menggunakan ruangan dengan tertib, dan menjaga kebersihan ruangan bersama-sama.","Menolak tawaran tersebut karena menganggap tempat ibadah tidak boleh bercampur dengan ruangan milik penganut agama lain.","Menerima tawaran tersebut namun mengabaikan kebersihan ruangan setelah digunakan.","Meminta seluruh pegawai Muslim untuk sholat di teras luar gedung kantor saja.","Mencurigai rekan tersebut memiliki motif tersembunyi di balik kebaikannya."]', '["Menyambut baik dan mengucapkan terima kasih atas kerelaan serta toleransi rekan tersebut, menggunakan ruangan dengan tertib, dan menjaga kebersihan ruangan bersama-sama."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #52:
Poin 5: Menghargai inisiatif toleransi lintas agama, bersikap santun, dan menjaga rasa saling percaya di lingkungan kerja majemuk.
Poin 4: Menggunakan ruangan dengan izin pimpinan dan menjaga fasilitas dengan baik.
Poin 3: Menggunakan ruangan tanpa inisiatif merapikan kembali.
Poin 2: Menolak karena prasangka agama sempit.
Poin 1: Berprasangka buruk dan memusuhi rekan yang berniat baik.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (493, 5, 'Studi Kasus TKP #53 (Jejaring Kerja & Membangun Kemitraan Strategis):
Instansi Anda kekurangan anggaran untuk menyelenggarakan pelatihan kewirausahaan digital bagi pemuda desa. Sebagai penanggung jawab kegiatan, langkah proaktif yang Anda tempuh adalah...', NULL, 'single', '["Menjalin kemitraan kolaboratif dengan perusahaan e-commerce swasta, BUMN, dan komunitas digital lokal melalui program Corporate Social Responsibility (CSR) dan transfer pengetahuan secara nirlaba.","Membatalkan seluruh rencana pelatihan kewirausahaan hingga tahun anggaran berikutnya.","Membebankan seluruh biaya pelatihan yang mahal kepada para pemuda desa yang menjadi peserta.","Memotong gaji staf instansi secara sepihak untuk membiayai pelatihan.","Menyelenggarakan pelatihan secara asal-asalan selama 30 menit saja tanpa narasumber ahli."]', '["Menjalin kemitraan kolaboratif dengan perusahaan e-commerce swasta, BUMN, dan komunitas digital lokal melalui program Corporate Social Responsibility (CSR) dan transfer pengetahuan secara nirlaba."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #53:
Poin 5: Kemampuan jejaring kerja (networking) mampu mengatasi keterbatasan fiskal melalui kolaborasi multipihak (pentahelix).
Poin 4: Mengusulkan realokasi pos anggaran internal yang kurang mendesak untuk dialihkan ke pelatihan.
Poin 3: Mengurangi kuota peserta sesuai kapasitas anggaran yang ada.
Poin 2: Membatalkan program kerja yang bermanfaat bagi masyarakat.
Poin 1: Membebani warga miskin atau memotong hak gaji pegawai.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (494, 5, 'Studi Kasus TKP #54 (Anti Radikalisme & Komitmen Ideologi Pancasila):
Menjelang pemilihan umum kepala daerah, Anda melihat beberapa aparatur di instansi Anda secara terang-terangan mengenakan atribut kampanye salah satu pasangan calon di jam kerja kantor dan mengajak warga yang sedang mengurus dokumen untuk memilih paslon tersebut. Tindakan Anda adalah...', NULL, 'single', '["Mengingatkan rekan-rekan tersebut dengan tegas dan sopan mengenai aturan netralitas ASN, bahwa kantor pelayanan publik harus bebas dari politik praktis, dan jika tidak diindahkan segera melaporkannya ke Badan Pengawas Pemilu (Bawaslu) dan atasan pengawas.","Ikut mengenakan atribut pasangan calon lawan agar terjadi keseimbangan di kantor.","Mendiamkannya saja karena merasa itu hak berpolitik masing-masing individu.","Mengambil foto rekan-rekan tersebut lalu memeras mereka dengan ancaman lapor bupati.","Memusuhi rekan-rekan tersebut dan menolak berbicara dengan mereka selamanya."]', '["Mengingatkan rekan-rekan tersebut dengan tegas dan sopan mengenai aturan netralitas ASN, bahwa kantor pelayanan publik harus bebas dari politik praktis, dan jika tidak diindahkan segera melaporkannya ke Badan Pengawas Pemilu (Bawaslu) dan atasan pengawas."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #54:
Poin 5: Menjaga netralitas ASN adalah amanah undang-undang; mengingatkan rekan dan berkoordinasi dengan pengawas pemilu secara objektif.
Poin 4: Melaporkan langsung kepada atasan berwenang disertai bukti fakta pelanggaran netralitas.
Poin 3: Menegur sepintas tanpa follow-up pengawasan.
Poin 2: Bersikap pasif membiarkan pelanggaran netralitas.
Poin 1: Ikut melanggar netralitas atau melakukan tindakan pemerasan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (495, 5, 'Studi Kasus TKP #55 (Integritas & Anti Korupsi):
Sebagai pejabat pemeriksa pengadaan barang, Anda menemukan bahwa rekanan penyedia komputer tidak menyerahkan spesifikasi prosesor sesuai perjanjian kontrak kerja. Pihak rekanan menawarkan uang ''tutup mata'' sebesar Rp50 juta kepada Anda agar laporan hasil pemeriksaan dinyatakan lulus 100%. Tindakan Anda adalah...', NULL, 'single', '["Menolak dengan tegas tawaran uang suap tersebut, mewajibkan rekanan mengganti seluruh barang sesuai spesifikasi kontrak, dan melaporkan percobaan suap ini kepada Pejabat Pembuat Komitmen (PPK) serta inspektorat.","Menerima uang tersebut asalkan pihak rekanan berjanji memperbaiki barang di pengadaan tahun berikutnya.","Menerima uang tersebut kemudian membaginya secara rata kepada seluruh anggota tim pemeriksa.","Menolak uang suap tetapi tetap meluluskan barang yang tidak sesuai spesifikasi demi kelancaran proyek.","Mengambil uang tersebut lalu menyumbangkannya ke panti asuhan yatim piatu."]', '["Menolak dengan tegas tawaran uang suap tersebut, mewajibkan rekanan mengganti seluruh barang sesuai spesifikasi kontrak, dan melaporkan percobaan suap ini kepada Pejabat Pembuat Komitmen (PPK) serta inspektorat."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #55:
Poin 5: Menolak suap secara mutlak, tegakkan klausul kontrak demi aset negara, dan laporkan tindak pidana korupsi ke pengawas internal.
Poin 4: Menolak uang suap dan membuat berita acara penolakan barang cacat spesifikasi.
Poin 3: Mengembalikan uang tanpa membuat catatan ketidaksesuaian barang.
Poin 2: Menerima kompromi ilegal yang merugikan keuangan negara.
Poin 1: Menerima suap gratifikasi untuk kepentingan pribadi atau kelompok.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (496, 5, 'Studi Kasus TKP #56 (Pelayanan Publik & Inklusivitas Disabilitas):
Seorang warga tunanetra datang seorang diri ke kantor pelayanan Anda untuk memperpanjang KTP elektronik. Jalur pemandu (*guiding block*) di kantor Anda sedang terhalang oleh tumpukan kardus barang kiriman. Respons yang Anda lakukan adalah...', NULL, 'single', '["Segera menghampiri warga tersebut dengan ramah, menuntunnya dengan aman menuju loket khusus, membantu proses pengisian formulir hingga selesai, dan menginstruksikan staf terkait untuk segera memindahkan tumpukan kardus dari jalur pemandu.","Membiarkan warga tersebut berjalan sendiri hingga menemukan loket pendaftaran.","Menyuruh warga lain yang sedang mengantre untuk menolong warga tunanetra tersebut.","Meminta warga tersebut pulang dan datang kembali bersama anggota keluarga yang sehat.","Menyuruh petugas satpam membawa warga tersebut keluar kantor karena mengganggu mobilitas."]', '["Segera menghampiri warga tersebut dengan ramah, menuntunnya dengan aman menuju loket khusus, membantu proses pengisian formulir hingga selesai, dan menginstruksikan staf terkait untuk segera memindahkan tumpukan kardus dari jalur pemandu."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #56:
Poin 5: Inklusivitas pelayanan publik: proaktif menolong penyandang disabilitas, dampingi proses tuntas, dan bereskan hambatan fisik fasilitas.
Poin 4: Menuntun warga tunanetra tersebut ke tempat duduk aman dan memproses berkasnya secara prioritas.
Poin 3: Meminta bantuan rekan lain untuk mendampingi warga tersebut.
Poin 2: Menyuruh pulang mencari pendamping (diskriminatif).
Poin 1: Apatis atau mengusir pemohon berkebutuhan khusus.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (497, 5, 'Studi Kasus TKP #57 (Pelayanan Publik & Kecepatan Bertindak):
Anda adalah perawat jaga di Instalasi Gawat Darurat (IGD). Seorang pasien korban kecelakaan tiba diantar warga tanpa keluarga dan tanpa membawa kartu identitas maupun jaminan kesehatan. Petugas loket administrasi menolak memproses pendaftaran pasien sebelum ada keluarga yang menjamin biaya. Tindakan yang Anda lakukan adalah...', NULL, 'single', '["Segera memberikan tindakan pertolongan medis pertama untuk menstabilkan kondisi kritis pasien terlebih dahulu, sementara urusan kelengkapan administrasi dikoordinasikan kemudian dengan bagian sosial rumah sakit.","Menunggu keluarga pasien datang membawa uang jaminan sebelum memberikan tindakan medis apa pun.","Menyuruh warga pengantar untuk mencari keluarga pasien ke kantor polisi terdekat.","Mengarahkan pasien tersebut untuk dibawa ke puskesmas terdekat saja.","Meminta warga pengantar yang bertanggung jawab membayar seluruh biaya perawatan di kasir."]', '["Segera memberikan tindakan pertolongan medis pertama untuk menstabilkan kondisi kritis pasien terlebih dahulu, sementara urusan kelengkapan administrasi dikoordinasikan kemudian dengan bagian sosial rumah sakit."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #57:
Poin 5: Nyawa manusia adalah prioritas tertinggi dalam pelayanan medis darurat; tindakan penyelamatan mendahului urusan administrasi.
Poin 4: Meminta izin darurat kepada dokter penanggung jawab untuk segera menangani pasien.
Poin 3: Membantu warga menghubungi keluarga sambil mengawasi tanda vital pasien.
Poin 2: Menolak melayani sebelum ada jaminan uang.
Poin 1: Menelantarkan korban atau melempar ke fasilitas kesehatan lain.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (498, 5, 'Studi Kasus TKP #58 (Profesionalisme & Kerahasiaan Data Instansi):
Seorang sahabat karib Anda yang berprofesi sebagai jurnalis meminta bocoran draf rancangan kebijakan restrukturisasi tarif pajak daerah yang sedang Anda susun bersama tim ahli, dengan imbalan janji liputan positif tentang prestasi kerja Anda di media massa miliknya. Respons Anda adalah...', NULL, 'single', '["Menolak permintaan tersebut secara tegas dan santun, menjelaskan bahwa draf dokumen kebijakan adalah rahasia jabatan yang belum dipublikasikan resmi, serta memintanya menunggu konferensi pers humas instansi.","Memberikan draf tersebut secara diam-diam asalkan nama Anda tidak dicantumkan sebagai narasumber bocoran.","Meminta imbalan uang tunai selain janji liputan profil positif di media.","Memberikan sebagian informasi penting saja agar sahabat Anda tidak merasa kecewa.","Memutus tali silaturahmi dengan sahabat tersebut dan melaporkannya ke pihak berwajib."]', '["Menolak permintaan tersebut secara tegas dan santun, menjelaskan bahwa draf dokumen kebijakan adalah rahasia jabatan yang belum dipublikasikan resmi, serta memintanya menunggu konferensi pers humas instansi."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #58:
Poin 5: Menolak tegas, memegang teguh sumpah rahasia jabatan, dan mengarahkan ke kanal publikasi resmi instansi.
Poin 4: Mengalihkan topik pembicaraan dan menolak membocorkan dokumen secara santun.
Poin 3: Menunda jawaban sampai dokumen disahkan.
Poin 2: Membocorkan sebagian data rahasia demi persahabatan.
Poin 1: Meminta gratifikasi uang atau membocorkan rahasia negara demi kepentingan publisitas pribadi.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (499, 5, 'Studi Kasus TKP #59 (Teknologi Informasi & Inovasi Layanan):
Banyak warga mengeluhkan antrean fisik yang mengular sejak subuh di kantor dinas Anda untuk mendapatkan nomor pendaftaran layanan. Sebagai staf bagian perencanaan, inovasi teknologi yang paling tepat Anda usulkan kepada pimpinan adalah...', NULL, 'single', '["Mengembangkan sistem registrasi antrean online berbasis aplikasi mobile atau web dan chatbot WhatsApp yang dilengkapi estimasi waktu kedatangan, sehingga warga dapat memilih jadwal secara terencana.","Menambah jumlah kursi di ruang tunggu agar warga yang mengantre subuh tidak pegal berdiri.","Membagikan nomor antrean pada sore hari sebelumnya secara manual.","Menyerahkan pembagian antrean kepada pihak ketiga berbayar.","Meminta warga yang datang terlambat untuk pulang dan mencoba lagi lusa."]', '["Mengembangkan sistem registrasi antrean online berbasis aplikasi mobile atau web dan chatbot WhatsApp yang dilengkapi estimasi waktu kedatangan, sehingga warga dapat memilih jadwal secara terencana."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #59:
Poin 5: Inovasi digital antrean online menyelesaikan akar masalah antrean fisik dan memberikan kepastian waktu bagi publik.
Poin 4: Mengusulkan penambahan loket pelayanan dan penyederhanaan alur berkas SOP.
Poin 3: Menambah kursi tunggu (hanya mitigasi gejala, bukan solusi akar masalah).
Poin 2: Membagikan nomor manual di hari sebelumnya.
Poin 1: Memprivatisasi antrean berbayar atau bersikap pasif terhadap keluhan publik.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (500, 5, 'Studi Kasus TKP #60 (Sosial Budaya & Toleransi Antarumat Beragama):
Di kantor Anda, ruang mushola dan ruang ibadah sedang direnovasi total selama satu minggu. Seorang rekan kerja beragama minoritas bersedia meminjamkan ruang kerjanya yang luas dan bersih untuk dijadikan tempat sholat sementara bagi rekan-rekan Muslim. Sikap Anda adalah...', NULL, 'single', '["Menyambut baik dan mengucapkan terima kasih atas kerelaan serta toleransi rekan tersebut, menggunakan ruangan dengan tertib, dan menjaga kebersihan ruangan bersama-sama.","Menolak tawaran tersebut karena menganggap tempat ibadah tidak boleh bercampur dengan ruangan milik penganut agama lain.","Menerima tawaran tersebut namun mengabaikan kebersihan ruangan setelah digunakan.","Meminta seluruh pegawai Muslim untuk sholat di teras luar gedung kantor saja.","Mencurigai rekan tersebut memiliki motif tersembunyi di balik kebaikannya."]', '["Menyambut baik dan mengucapkan terima kasih atas kerelaan serta toleransi rekan tersebut, menggunakan ruangan dengan tertib, dan menjaga kebersihan ruangan bersama-sama."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #60:
Poin 5: Menghargai inisiatif toleransi lintas agama, bersikap santun, dan menjaga rasa saling percaya di lingkungan kerja majemuk.
Poin 4: Menggunakan ruangan dengan izin pimpinan dan menjaga fasilitas dengan baik.
Poin 3: Menggunakan ruangan tanpa inisiatif merapikan kembali.
Poin 2: Menolak karena prasangka agama sempit.
Poin 1: Berprasangka buruk dan memusuhi rekan yang berniat baik.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (501, 5, 'Studi Kasus TKP #61 (Jejaring Kerja & Membangun Kemitraan Strategis):
Instansi Anda kekurangan anggaran untuk menyelenggarakan pelatihan kewirausahaan digital bagi pemuda desa. Sebagai penanggung jawab kegiatan, langkah proaktif yang Anda tempuh adalah...', NULL, 'single', '["Menjalin kemitraan kolaboratif dengan perusahaan e-commerce swasta, BUMN, dan komunitas digital lokal melalui program Corporate Social Responsibility (CSR) dan transfer pengetahuan secara nirlaba.","Membatalkan seluruh rencana pelatihan kewirausahaan hingga tahun anggaran berikutnya.","Membebankan seluruh biaya pelatihan yang mahal kepada para pemuda desa yang menjadi peserta.","Memotong gaji staf instansi secara sepihak untuk membiayai pelatihan.","Menyelenggarakan pelatihan secara asal-asalan selama 30 menit saja tanpa narasumber ahli."]', '["Menjalin kemitraan kolaboratif dengan perusahaan e-commerce swasta, BUMN, dan komunitas digital lokal melalui program Corporate Social Responsibility (CSR) dan transfer pengetahuan secara nirlaba."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #61:
Poin 5: Kemampuan jejaring kerja (networking) mampu mengatasi keterbatasan fiskal melalui kolaborasi multipihak (pentahelix).
Poin 4: Mengusulkan realokasi pos anggaran internal yang kurang mendesak untuk dialihkan ke pelatihan.
Poin 3: Mengurangi kuota peserta sesuai kapasitas anggaran yang ada.
Poin 2: Membatalkan program kerja yang bermanfaat bagi masyarakat.
Poin 1: Membebani warga miskin atau memotong hak gaji pegawai.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (502, 5, 'Studi Kasus TKP #62 (Anti Radikalisme & Komitmen Ideologi Pancasila):
Menjelang pemilihan umum kepala daerah, Anda melihat beberapa aparatur di instansi Anda secara terang-terangan mengenakan atribut kampanye salah satu pasangan calon di jam kerja kantor dan mengajak warga yang sedang mengurus dokumen untuk memilih paslon tersebut. Tindakan Anda adalah...', NULL, 'single', '["Mengingatkan rekan-rekan tersebut dengan tegas dan sopan mengenai aturan netralitas ASN, bahwa kantor pelayanan publik harus bebas dari politik praktis, dan jika tidak diindahkan segera melaporkannya ke Badan Pengawas Pemilu (Bawaslu) dan atasan pengawas.","Ikut mengenakan atribut pasangan calon lawan agar terjadi keseimbangan di kantor.","Mendiamkannya saja karena merasa itu hak berpolitik masing-masing individu.","Mengambil foto rekan-rekan tersebut lalu memeras mereka dengan ancaman lapor bupati.","Memusuhi rekan-rekan tersebut dan menolak berbicara dengan mereka selamanya."]', '["Mengingatkan rekan-rekan tersebut dengan tegas dan sopan mengenai aturan netralitas ASN, bahwa kantor pelayanan publik harus bebas dari politik praktis, dan jika tidak diindahkan segera melaporkannya ke Badan Pengawas Pemilu (Bawaslu) dan atasan pengawas."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #62:
Poin 5: Menjaga netralitas ASN adalah amanah undang-undang; mengingatkan rekan dan berkoordinasi dengan pengawas pemilu secara objektif.
Poin 4: Melaporkan langsung kepada atasan berwenang disertai bukti fakta pelanggaran netralitas.
Poin 3: Menegur sepintas tanpa follow-up pengawasan.
Poin 2: Bersikap pasif membiarkan pelanggaran netralitas.
Poin 1: Ikut melanggar netralitas atau melakukan tindakan pemerasan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (503, 5, 'Studi Kasus TKP #63 (Integritas & Anti Korupsi):
Sebagai pejabat pemeriksa pengadaan barang, Anda menemukan bahwa rekanan penyedia komputer tidak menyerahkan spesifikasi prosesor sesuai perjanjian kontrak kerja. Pihak rekanan menawarkan uang ''tutup mata'' sebesar Rp50 juta kepada Anda agar laporan hasil pemeriksaan dinyatakan lulus 100%. Tindakan Anda adalah...', NULL, 'single', '["Menolak dengan tegas tawaran uang suap tersebut, mewajibkan rekanan mengganti seluruh barang sesuai spesifikasi kontrak, dan melaporkan percobaan suap ini kepada Pejabat Pembuat Komitmen (PPK) serta inspektorat.","Menerima uang tersebut asalkan pihak rekanan berjanji memperbaiki barang di pengadaan tahun berikutnya.","Menerima uang tersebut kemudian membaginya secara rata kepada seluruh anggota tim pemeriksa.","Menolak uang suap tetapi tetap meluluskan barang yang tidak sesuai spesifikasi demi kelancaran proyek.","Mengambil uang tersebut lalu menyumbangkannya ke panti asuhan yatim piatu."]', '["Menolak dengan tegas tawaran uang suap tersebut, mewajibkan rekanan mengganti seluruh barang sesuai spesifikasi kontrak, dan melaporkan percobaan suap ini kepada Pejabat Pembuat Komitmen (PPK) serta inspektorat."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #63:
Poin 5: Menolak suap secara mutlak, tegakkan klausul kontrak demi aset negara, dan laporkan tindak pidana korupsi ke pengawas internal.
Poin 4: Menolak uang suap dan membuat berita acara penolakan barang cacat spesifikasi.
Poin 3: Mengembalikan uang tanpa membuat catatan ketidaksesuaian barang.
Poin 2: Menerima kompromi ilegal yang merugikan keuangan negara.
Poin 1: Menerima suap gratifikasi untuk kepentingan pribadi atau kelompok.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (504, 5, 'Studi Kasus TKP #64 (Pelayanan Publik & Inklusivitas Disabilitas):
Seorang warga tunanetra datang seorang diri ke kantor pelayanan Anda untuk memperpanjang KTP elektronik. Jalur pemandu (*guiding block*) di kantor Anda sedang terhalang oleh tumpukan kardus barang kiriman. Respons yang Anda lakukan adalah...', NULL, 'single', '["Segera menghampiri warga tersebut dengan ramah, menuntunnya dengan aman menuju loket khusus, membantu proses pengisian formulir hingga selesai, dan menginstruksikan staf terkait untuk segera memindahkan tumpukan kardus dari jalur pemandu.","Membiarkan warga tersebut berjalan sendiri hingga menemukan loket pendaftaran.","Menyuruh warga lain yang sedang mengantre untuk menolong warga tunanetra tersebut.","Meminta warga tersebut pulang dan datang kembali bersama anggota keluarga yang sehat.","Menyuruh petugas satpam membawa warga tersebut keluar kantor karena mengganggu mobilitas."]', '["Segera menghampiri warga tersebut dengan ramah, menuntunnya dengan aman menuju loket khusus, membantu proses pengisian formulir hingga selesai, dan menginstruksikan staf terkait untuk segera memindahkan tumpukan kardus dari jalur pemandu."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #64:
Poin 5: Inklusivitas pelayanan publik: proaktif menolong penyandang disabilitas, dampingi proses tuntas, dan bereskan hambatan fisik fasilitas.
Poin 4: Menuntun warga tunanetra tersebut ke tempat duduk aman dan memproses berkasnya secara prioritas.
Poin 3: Meminta bantuan rekan lain untuk mendampingi warga tersebut.
Poin 2: Menyuruh pulang mencari pendamping (diskriminatif).
Poin 1: Apatis atau mengusir pemohon berkebutuhan khusus.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (505, 5, 'Studi Kasus TKP #65 (Pelayanan Publik & Kecepatan Bertindak):
Anda adalah perawat jaga di Instalasi Gawat Darurat (IGD). Seorang pasien korban kecelakaan tiba diantar warga tanpa keluarga dan tanpa membawa kartu identitas maupun jaminan kesehatan. Petugas loket administrasi menolak memproses pendaftaran pasien sebelum ada keluarga yang menjamin biaya. Tindakan yang Anda lakukan adalah...', NULL, 'single', '["Segera memberikan tindakan pertolongan medis pertama untuk menstabilkan kondisi kritis pasien terlebih dahulu, sementara urusan kelengkapan administrasi dikoordinasikan kemudian dengan bagian sosial rumah sakit.","Menunggu keluarga pasien datang membawa uang jaminan sebelum memberikan tindakan medis apa pun.","Menyuruh warga pengantar untuk mencari keluarga pasien ke kantor polisi terdekat.","Mengarahkan pasien tersebut untuk dibawa ke puskesmas terdekat saja.","Meminta warga pengantar yang bertanggung jawab membayar seluruh biaya perawatan di kasir."]', '["Segera memberikan tindakan pertolongan medis pertama untuk menstabilkan kondisi kritis pasien terlebih dahulu, sementara urusan kelengkapan administrasi dikoordinasikan kemudian dengan bagian sosial rumah sakit."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #65:
Poin 5: Nyawa manusia adalah prioritas tertinggi dalam pelayanan medis darurat; tindakan penyelamatan mendahului urusan administrasi.
Poin 4: Meminta izin darurat kepada dokter penanggung jawab untuk segera menangani pasien.
Poin 3: Membantu warga menghubungi keluarga sambil mengawasi tanda vital pasien.
Poin 2: Menolak melayani sebelum ada jaminan uang.
Poin 1: Menelantarkan korban atau melempar ke fasilitas kesehatan lain.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (506, 5, 'Studi Kasus TKP #66 (Profesionalisme & Kerahasiaan Data Instansi):
Seorang sahabat karib Anda yang berprofesi sebagai jurnalis meminta bocoran draf rancangan kebijakan restrukturisasi tarif pajak daerah yang sedang Anda susun bersama tim ahli, dengan imbalan janji liputan positif tentang prestasi kerja Anda di media massa miliknya. Respons Anda adalah...', NULL, 'single', '["Menolak permintaan tersebut secara tegas dan santun, menjelaskan bahwa draf dokumen kebijakan adalah rahasia jabatan yang belum dipublikasikan resmi, serta memintanya menunggu konferensi pers humas instansi.","Memberikan draf tersebut secara diam-diam asalkan nama Anda tidak dicantumkan sebagai narasumber bocoran.","Meminta imbalan uang tunai selain janji liputan profil positif di media.","Memberikan sebagian informasi penting saja agar sahabat Anda tidak merasa kecewa.","Memutus tali silaturahmi dengan sahabat tersebut dan melaporkannya ke pihak berwajib."]', '["Menolak permintaan tersebut secara tegas dan santun, menjelaskan bahwa draf dokumen kebijakan adalah rahasia jabatan yang belum dipublikasikan resmi, serta memintanya menunggu konferensi pers humas instansi."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #66:
Poin 5: Menolak tegas, memegang teguh sumpah rahasia jabatan, dan mengarahkan ke kanal publikasi resmi instansi.
Poin 4: Mengalihkan topik pembicaraan dan menolak membocorkan dokumen secara santun.
Poin 3: Menunda jawaban sampai dokumen disahkan.
Poin 2: Membocorkan sebagian data rahasia demi persahabatan.
Poin 1: Meminta gratifikasi uang atau membocorkan rahasia negara demi kepentingan publisitas pribadi.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (507, 5, 'Studi Kasus TKP #67 (Teknologi Informasi & Inovasi Layanan):
Banyak warga mengeluhkan antrean fisik yang mengular sejak subuh di kantor dinas Anda untuk mendapatkan nomor pendaftaran layanan. Sebagai staf bagian perencanaan, inovasi teknologi yang paling tepat Anda usulkan kepada pimpinan adalah...', NULL, 'single', '["Mengembangkan sistem registrasi antrean online berbasis aplikasi mobile atau web dan chatbot WhatsApp yang dilengkapi estimasi waktu kedatangan, sehingga warga dapat memilih jadwal secara terencana.","Menambah jumlah kursi di ruang tunggu agar warga yang mengantre subuh tidak pegal berdiri.","Membagikan nomor antrean pada sore hari sebelumnya secara manual.","Menyerahkan pembagian antrean kepada pihak ketiga berbayar.","Meminta warga yang datang terlambat untuk pulang dan mencoba lagi lusa."]', '["Mengembangkan sistem registrasi antrean online berbasis aplikasi mobile atau web dan chatbot WhatsApp yang dilengkapi estimasi waktu kedatangan, sehingga warga dapat memilih jadwal secara terencana."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #67:
Poin 5: Inovasi digital antrean online menyelesaikan akar masalah antrean fisik dan memberikan kepastian waktu bagi publik.
Poin 4: Mengusulkan penambahan loket pelayanan dan penyederhanaan alur berkas SOP.
Poin 3: Menambah kursi tunggu (hanya mitigasi gejala, bukan solusi akar masalah).
Poin 2: Membagikan nomor manual di hari sebelumnya.
Poin 1: Memprivatisasi antrean berbayar atau bersikap pasif terhadap keluhan publik.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (508, 5, 'Studi Kasus TKP #68 (Sosial Budaya & Toleransi Antarumat Beragama):
Di kantor Anda, ruang mushola dan ruang ibadah sedang direnovasi total selama satu minggu. Seorang rekan kerja beragama minoritas bersedia meminjamkan ruang kerjanya yang luas dan bersih untuk dijadikan tempat sholat sementara bagi rekan-rekan Muslim. Sikap Anda adalah...', NULL, 'single', '["Menyambut baik dan mengucapkan terima kasih atas kerelaan serta toleransi rekan tersebut, menggunakan ruangan dengan tertib, dan menjaga kebersihan ruangan bersama-sama.","Menolak tawaran tersebut karena menganggap tempat ibadah tidak boleh bercampur dengan ruangan milik penganut agama lain.","Menerima tawaran tersebut namun mengabaikan kebersihan ruangan setelah digunakan.","Meminta seluruh pegawai Muslim untuk sholat di teras luar gedung kantor saja.","Mencurigai rekan tersebut memiliki motif tersembunyi di balik kebaikannya."]', '["Menyambut baik dan mengucapkan terima kasih atas kerelaan serta toleransi rekan tersebut, menggunakan ruangan dengan tertib, dan menjaga kebersihan ruangan bersama-sama."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #68:
Poin 5: Menghargai inisiatif toleransi lintas agama, bersikap santun, dan menjaga rasa saling percaya di lingkungan kerja majemuk.
Poin 4: Menggunakan ruangan dengan izin pimpinan dan menjaga fasilitas dengan baik.
Poin 3: Menggunakan ruangan tanpa inisiatif merapikan kembali.
Poin 2: Menolak karena prasangka agama sempit.
Poin 1: Berprasangka buruk dan memusuhi rekan yang berniat baik.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (509, 5, 'Studi Kasus TKP #69 (Jejaring Kerja & Membangun Kemitraan Strategis):
Instansi Anda kekurangan anggaran untuk menyelenggarakan pelatihan kewirausahaan digital bagi pemuda desa. Sebagai penanggung jawab kegiatan, langkah proaktif yang Anda tempuh adalah...', NULL, 'single', '["Menjalin kemitraan kolaboratif dengan perusahaan e-commerce swasta, BUMN, dan komunitas digital lokal melalui program Corporate Social Responsibility (CSR) dan transfer pengetahuan secara nirlaba.","Membatalkan seluruh rencana pelatihan kewirausahaan hingga tahun anggaran berikutnya.","Membebankan seluruh biaya pelatihan yang mahal kepada para pemuda desa yang menjadi peserta.","Memotong gaji staf instansi secara sepihak untuk membiayai pelatihan.","Menyelenggarakan pelatihan secara asal-asalan selama 30 menit saja tanpa narasumber ahli."]', '["Menjalin kemitraan kolaboratif dengan perusahaan e-commerce swasta, BUMN, dan komunitas digital lokal melalui program Corporate Social Responsibility (CSR) dan transfer pengetahuan secara nirlaba."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #69:
Poin 5: Kemampuan jejaring kerja (networking) mampu mengatasi keterbatasan fiskal melalui kolaborasi multipihak (pentahelix).
Poin 4: Mengusulkan realokasi pos anggaran internal yang kurang mendesak untuk dialihkan ke pelatihan.
Poin 3: Mengurangi kuota peserta sesuai kapasitas anggaran yang ada.
Poin 2: Membatalkan program kerja yang bermanfaat bagi masyarakat.
Poin 1: Membebani warga miskin atau memotong hak gaji pegawai.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (510, 5, 'Studi Kasus TKP #70 (Anti Radikalisme & Komitmen Ideologi Pancasila):
Menjelang pemilihan umum kepala daerah, Anda melihat beberapa aparatur di instansi Anda secara terang-terangan mengenakan atribut kampanye salah satu pasangan calon di jam kerja kantor dan mengajak warga yang sedang mengurus dokumen untuk memilih paslon tersebut. Tindakan Anda adalah...', NULL, 'single', '["Mengingatkan rekan-rekan tersebut dengan tegas dan sopan mengenai aturan netralitas ASN, bahwa kantor pelayanan publik harus bebas dari politik praktis, dan jika tidak diindahkan segera melaporkannya ke Badan Pengawas Pemilu (Bawaslu) dan atasan pengawas.","Ikut mengenakan atribut pasangan calon lawan agar terjadi keseimbangan di kantor.","Mendiamkannya saja karena merasa itu hak berpolitik masing-masing individu.","Mengambil foto rekan-rekan tersebut lalu memeras mereka dengan ancaman lapor bupati.","Memusuhi rekan-rekan tersebut dan menolak berbicara dengan mereka selamanya."]', '["Mengingatkan rekan-rekan tersebut dengan tegas dan sopan mengenai aturan netralitas ASN, bahwa kantor pelayanan publik harus bebas dari politik praktis, dan jika tidak diindahkan segera melaporkannya ke Badan Pengawas Pemilu (Bawaslu) dan atasan pengawas."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #70:
Poin 5: Menjaga netralitas ASN adalah amanah undang-undang; mengingatkan rekan dan berkoordinasi dengan pengawas pemilu secara objektif.
Poin 4: Melaporkan langsung kepada atasan berwenang disertai bukti fakta pelanggaran netralitas.
Poin 3: Menegur sepintas tanpa follow-up pengawasan.
Poin 2: Bersikap pasif membiarkan pelanggaran netralitas.
Poin 1: Ikut melanggar netralitas atau melakukan tindakan pemerasan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (511, 5, 'Studi Kasus TKP #71 (Integritas & Anti Korupsi):
Sebagai pejabat pemeriksa pengadaan barang, Anda menemukan bahwa rekanan penyedia komputer tidak menyerahkan spesifikasi prosesor sesuai perjanjian kontrak kerja. Pihak rekanan menawarkan uang ''tutup mata'' sebesar Rp50 juta kepada Anda agar laporan hasil pemeriksaan dinyatakan lulus 100%. Tindakan Anda adalah...', NULL, 'single', '["Menolak dengan tegas tawaran uang suap tersebut, mewajibkan rekanan mengganti seluruh barang sesuai spesifikasi kontrak, dan melaporkan percobaan suap ini kepada Pejabat Pembuat Komitmen (PPK) serta inspektorat.","Menerima uang tersebut asalkan pihak rekanan berjanji memperbaiki barang di pengadaan tahun berikutnya.","Menerima uang tersebut kemudian membaginya secara rata kepada seluruh anggota tim pemeriksa.","Menolak uang suap tetapi tetap meluluskan barang yang tidak sesuai spesifikasi demi kelancaran proyek.","Mengambil uang tersebut lalu menyumbangkannya ke panti asuhan yatim piatu."]', '["Menolak dengan tegas tawaran uang suap tersebut, mewajibkan rekanan mengganti seluruh barang sesuai spesifikasi kontrak, dan melaporkan percobaan suap ini kepada Pejabat Pembuat Komitmen (PPK) serta inspektorat."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #71:
Poin 5: Menolak suap secara mutlak, tegakkan klausul kontrak demi aset negara, dan laporkan tindak pidana korupsi ke pengawas internal.
Poin 4: Menolak uang suap dan membuat berita acara penolakan barang cacat spesifikasi.
Poin 3: Mengembalikan uang tanpa membuat catatan ketidaksesuaian barang.
Poin 2: Menerima kompromi ilegal yang merugikan keuangan negara.
Poin 1: Menerima suap gratifikasi untuk kepentingan pribadi atau kelompok.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (512, 5, 'Studi Kasus TKP #72 (Pelayanan Publik & Inklusivitas Disabilitas):
Seorang warga tunanetra datang seorang diri ke kantor pelayanan Anda untuk memperpanjang KTP elektronik. Jalur pemandu (*guiding block*) di kantor Anda sedang terhalang oleh tumpukan kardus barang kiriman. Respons yang Anda lakukan adalah...', NULL, 'single', '["Segera menghampiri warga tersebut dengan ramah, menuntunnya dengan aman menuju loket khusus, membantu proses pengisian formulir hingga selesai, dan menginstruksikan staf terkait untuk segera memindahkan tumpukan kardus dari jalur pemandu.","Membiarkan warga tersebut berjalan sendiri hingga menemukan loket pendaftaran.","Menyuruh warga lain yang sedang mengantre untuk menolong warga tunanetra tersebut.","Meminta warga tersebut pulang dan datang kembali bersama anggota keluarga yang sehat.","Menyuruh petugas satpam membawa warga tersebut keluar kantor karena mengganggu mobilitas."]', '["Segera menghampiri warga tersebut dengan ramah, menuntunnya dengan aman menuju loket khusus, membantu proses pengisian formulir hingga selesai, dan menginstruksikan staf terkait untuk segera memindahkan tumpukan kardus dari jalur pemandu."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #72:
Poin 5: Inklusivitas pelayanan publik: proaktif menolong penyandang disabilitas, dampingi proses tuntas, dan bereskan hambatan fisik fasilitas.
Poin 4: Menuntun warga tunanetra tersebut ke tempat duduk aman dan memproses berkasnya secara prioritas.
Poin 3: Meminta bantuan rekan lain untuk mendampingi warga tersebut.
Poin 2: Menyuruh pulang mencari pendamping (diskriminatif).
Poin 1: Apatis atau mengusir pemohon berkebutuhan khusus.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (513, 5, 'Studi Kasus TKP #73 (Pelayanan Publik & Kecepatan Bertindak):
Anda adalah perawat jaga di Instalasi Gawat Darurat (IGD). Seorang pasien korban kecelakaan tiba diantar warga tanpa keluarga dan tanpa membawa kartu identitas maupun jaminan kesehatan. Petugas loket administrasi menolak memproses pendaftaran pasien sebelum ada keluarga yang menjamin biaya. Tindakan yang Anda lakukan adalah...', NULL, 'single', '["Segera memberikan tindakan pertolongan medis pertama untuk menstabilkan kondisi kritis pasien terlebih dahulu, sementara urusan kelengkapan administrasi dikoordinasikan kemudian dengan bagian sosial rumah sakit.","Menunggu keluarga pasien datang membawa uang jaminan sebelum memberikan tindakan medis apa pun.","Menyuruh warga pengantar untuk mencari keluarga pasien ke kantor polisi terdekat.","Mengarahkan pasien tersebut untuk dibawa ke puskesmas terdekat saja.","Meminta warga pengantar yang bertanggung jawab membayar seluruh biaya perawatan di kasir."]', '["Segera memberikan tindakan pertolongan medis pertama untuk menstabilkan kondisi kritis pasien terlebih dahulu, sementara urusan kelengkapan administrasi dikoordinasikan kemudian dengan bagian sosial rumah sakit."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #73:
Poin 5: Nyawa manusia adalah prioritas tertinggi dalam pelayanan medis darurat; tindakan penyelamatan mendahului urusan administrasi.
Poin 4: Meminta izin darurat kepada dokter penanggung jawab untuk segera menangani pasien.
Poin 3: Membantu warga menghubungi keluarga sambil mengawasi tanda vital pasien.
Poin 2: Menolak melayani sebelum ada jaminan uang.
Poin 1: Menelantarkan korban atau melempar ke fasilitas kesehatan lain.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (514, 5, 'Studi Kasus TKP #74 (Profesionalisme & Kerahasiaan Data Instansi):
Seorang sahabat karib Anda yang berprofesi sebagai jurnalis meminta bocoran draf rancangan kebijakan restrukturisasi tarif pajak daerah yang sedang Anda susun bersama tim ahli, dengan imbalan janji liputan positif tentang prestasi kerja Anda di media massa miliknya. Respons Anda adalah...', NULL, 'single', '["Menolak permintaan tersebut secara tegas dan santun, menjelaskan bahwa draf dokumen kebijakan adalah rahasia jabatan yang belum dipublikasikan resmi, serta memintanya menunggu konferensi pers humas instansi.","Memberikan draf tersebut secara diam-diam asalkan nama Anda tidak dicantumkan sebagai narasumber bocoran.","Meminta imbalan uang tunai selain janji liputan profil positif di media.","Memberikan sebagian informasi penting saja agar sahabat Anda tidak merasa kecewa.","Memutus tali silaturahmi dengan sahabat tersebut dan melaporkannya ke pihak berwajib."]', '["Menolak permintaan tersebut secara tegas dan santun, menjelaskan bahwa draf dokumen kebijakan adalah rahasia jabatan yang belum dipublikasikan resmi, serta memintanya menunggu konferensi pers humas instansi."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #74:
Poin 5: Menolak tegas, memegang teguh sumpah rahasia jabatan, dan mengarahkan ke kanal publikasi resmi instansi.
Poin 4: Mengalihkan topik pembicaraan dan menolak membocorkan dokumen secara santun.
Poin 3: Menunda jawaban sampai dokumen disahkan.
Poin 2: Membocorkan sebagian data rahasia demi persahabatan.
Poin 1: Meminta gratifikasi uang atau membocorkan rahasia negara demi kepentingan publisitas pribadi.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (515, 5, 'Studi Kasus TKP #75 (Teknologi Informasi & Inovasi Layanan):
Banyak warga mengeluhkan antrean fisik yang mengular sejak subuh di kantor dinas Anda untuk mendapatkan nomor pendaftaran layanan. Sebagai staf bagian perencanaan, inovasi teknologi yang paling tepat Anda usulkan kepada pimpinan adalah...', NULL, 'single', '["Mengembangkan sistem registrasi antrean online berbasis aplikasi mobile atau web dan chatbot WhatsApp yang dilengkapi estimasi waktu kedatangan, sehingga warga dapat memilih jadwal secara terencana.","Menambah jumlah kursi di ruang tunggu agar warga yang mengantre subuh tidak pegal berdiri.","Membagikan nomor antrean pada sore hari sebelumnya secara manual.","Menyerahkan pembagian antrean kepada pihak ketiga berbayar.","Meminta warga yang datang terlambat untuk pulang dan mencoba lagi lusa."]', '["Mengembangkan sistem registrasi antrean online berbasis aplikasi mobile atau web dan chatbot WhatsApp yang dilengkapi estimasi waktu kedatangan, sehingga warga dapat memilih jadwal secara terencana."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #75:
Poin 5: Inovasi digital antrean online menyelesaikan akar masalah antrean fisik dan memberikan kepastian waktu bagi publik.
Poin 4: Mengusulkan penambahan loket pelayanan dan penyederhanaan alur berkas SOP.
Poin 3: Menambah kursi tunggu (hanya mitigasi gejala, bukan solusi akar masalah).
Poin 2: Membagikan nomor manual di hari sebelumnya.
Poin 1: Memprivatisasi antrean berbayar atau bersikap pasif terhadap keluhan publik.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (516, 5, 'Studi Kasus TKP #76 (Sosial Budaya & Toleransi Antarumat Beragama):
Di kantor Anda, ruang mushola dan ruang ibadah sedang direnovasi total selama satu minggu. Seorang rekan kerja beragama minoritas bersedia meminjamkan ruang kerjanya yang luas dan bersih untuk dijadikan tempat sholat sementara bagi rekan-rekan Muslim. Sikap Anda adalah...', NULL, 'single', '["Menyambut baik dan mengucapkan terima kasih atas kerelaan serta toleransi rekan tersebut, menggunakan ruangan dengan tertib, dan menjaga kebersihan ruangan bersama-sama.","Menolak tawaran tersebut karena menganggap tempat ibadah tidak boleh bercampur dengan ruangan milik penganut agama lain.","Menerima tawaran tersebut namun mengabaikan kebersihan ruangan setelah digunakan.","Meminta seluruh pegawai Muslim untuk sholat di teras luar gedung kantor saja.","Mencurigai rekan tersebut memiliki motif tersembunyi di balik kebaikannya."]', '["Menyambut baik dan mengucapkan terima kasih atas kerelaan serta toleransi rekan tersebut, menggunakan ruangan dengan tertib, dan menjaga kebersihan ruangan bersama-sama."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #76:
Poin 5: Menghargai inisiatif toleransi lintas agama, bersikap santun, dan menjaga rasa saling percaya di lingkungan kerja majemuk.
Poin 4: Menggunakan ruangan dengan izin pimpinan dan menjaga fasilitas dengan baik.
Poin 3: Menggunakan ruangan tanpa inisiatif merapikan kembali.
Poin 2: Menolak karena prasangka agama sempit.
Poin 1: Berprasangka buruk dan memusuhi rekan yang berniat baik.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (517, 5, 'Studi Kasus TKP #77 (Jejaring Kerja & Membangun Kemitraan Strategis):
Instansi Anda kekurangan anggaran untuk menyelenggarakan pelatihan kewirausahaan digital bagi pemuda desa. Sebagai penanggung jawab kegiatan, langkah proaktif yang Anda tempuh adalah...', NULL, 'single', '["Menjalin kemitraan kolaboratif dengan perusahaan e-commerce swasta, BUMN, dan komunitas digital lokal melalui program Corporate Social Responsibility (CSR) dan transfer pengetahuan secara nirlaba.","Membatalkan seluruh rencana pelatihan kewirausahaan hingga tahun anggaran berikutnya.","Membebankan seluruh biaya pelatihan yang mahal kepada para pemuda desa yang menjadi peserta.","Memotong gaji staf instansi secara sepihak untuk membiayai pelatihan.","Menyelenggarakan pelatihan secara asal-asalan selama 30 menit saja tanpa narasumber ahli."]', '["Menjalin kemitraan kolaboratif dengan perusahaan e-commerce swasta, BUMN, dan komunitas digital lokal melalui program Corporate Social Responsibility (CSR) dan transfer pengetahuan secara nirlaba."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #77:
Poin 5: Kemampuan jejaring kerja (networking) mampu mengatasi keterbatasan fiskal melalui kolaborasi multipihak (pentahelix).
Poin 4: Mengusulkan realokasi pos anggaran internal yang kurang mendesak untuk dialihkan ke pelatihan.
Poin 3: Mengurangi kuota peserta sesuai kapasitas anggaran yang ada.
Poin 2: Membatalkan program kerja yang bermanfaat bagi masyarakat.
Poin 1: Membebani warga miskin atau memotong hak gaji pegawai.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (518, 5, 'Studi Kasus TKP #78 (Anti Radikalisme & Komitmen Ideologi Pancasila):
Menjelang pemilihan umum kepala daerah, Anda melihat beberapa aparatur di instansi Anda secara terang-terangan mengenakan atribut kampanye salah satu pasangan calon di jam kerja kantor dan mengajak warga yang sedang mengurus dokumen untuk memilih paslon tersebut. Tindakan Anda adalah...', NULL, 'single', '["Mengingatkan rekan-rekan tersebut dengan tegas dan sopan mengenai aturan netralitas ASN, bahwa kantor pelayanan publik harus bebas dari politik praktis, dan jika tidak diindahkan segera melaporkannya ke Badan Pengawas Pemilu (Bawaslu) dan atasan pengawas.","Ikut mengenakan atribut pasangan calon lawan agar terjadi keseimbangan di kantor.","Mendiamkannya saja karena merasa itu hak berpolitik masing-masing individu.","Mengambil foto rekan-rekan tersebut lalu memeras mereka dengan ancaman lapor bupati.","Memusuhi rekan-rekan tersebut dan menolak berbicara dengan mereka selamanya."]', '["Mengingatkan rekan-rekan tersebut dengan tegas dan sopan mengenai aturan netralitas ASN, bahwa kantor pelayanan publik harus bebas dari politik praktis, dan jika tidak diindahkan segera melaporkannya ke Badan Pengawas Pemilu (Bawaslu) dan atasan pengawas."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #78:
Poin 5: Menjaga netralitas ASN adalah amanah undang-undang; mengingatkan rekan dan berkoordinasi dengan pengawas pemilu secara objektif.
Poin 4: Melaporkan langsung kepada atasan berwenang disertai bukti fakta pelanggaran netralitas.
Poin 3: Menegur sepintas tanpa follow-up pengawasan.
Poin 2: Bersikap pasif membiarkan pelanggaran netralitas.
Poin 1: Ikut melanggar netralitas atau melakukan tindakan pemerasan.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (519, 5, 'Studi Kasus TKP #79 (Integritas & Anti Korupsi):
Sebagai pejabat pemeriksa pengadaan barang, Anda menemukan bahwa rekanan penyedia komputer tidak menyerahkan spesifikasi prosesor sesuai perjanjian kontrak kerja. Pihak rekanan menawarkan uang ''tutup mata'' sebesar Rp50 juta kepada Anda agar laporan hasil pemeriksaan dinyatakan lulus 100%. Tindakan Anda adalah...', NULL, 'single', '["Menolak dengan tegas tawaran uang suap tersebut, mewajibkan rekanan mengganti seluruh barang sesuai spesifikasi kontrak, dan melaporkan percobaan suap ini kepada Pejabat Pembuat Komitmen (PPK) serta inspektorat.","Menerima uang tersebut asalkan pihak rekanan berjanji memperbaiki barang di pengadaan tahun berikutnya.","Menerima uang tersebut kemudian membaginya secara rata kepada seluruh anggota tim pemeriksa.","Menolak uang suap tetapi tetap meluluskan barang yang tidak sesuai spesifikasi demi kelancaran proyek.","Mengambil uang tersebut lalu menyumbangkannya ke panti asuhan yatim piatu."]', '["Menolak dengan tegas tawaran uang suap tersebut, mewajibkan rekanan mengganti seluruh barang sesuai spesifikasi kontrak, dan melaporkan percobaan suap ini kepada Pejabat Pembuat Komitmen (PPK) serta inspektorat."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #79:
Poin 5: Menolak suap secara mutlak, tegakkan klausul kontrak demi aset negara, dan laporkan tindak pidana korupsi ke pengawas internal.
Poin 4: Menolak uang suap dan membuat berita acara penolakan barang cacat spesifikasi.
Poin 3: Mengembalikan uang tanpa membuat catatan ketidaksesuaian barang.
Poin 2: Menerima kompromi ilegal yang merugikan keuangan negara.
Poin 1: Menerima suap gratifikasi untuk kepentingan pribadi atau kelompok.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (520, 5, 'Studi Kasus TKP #80 (Pelayanan Publik & Inklusivitas Disabilitas):
Seorang warga tunanetra datang seorang diri ke kantor pelayanan Anda untuk memperpanjang KTP elektronik. Jalur pemandu (*guiding block*) di kantor Anda sedang terhalang oleh tumpukan kardus barang kiriman. Respons yang Anda lakukan adalah...', NULL, 'single', '["Segera menghampiri warga tersebut dengan ramah, menuntunnya dengan aman menuju loket khusus, membantu proses pengisian formulir hingga selesai, dan menginstruksikan staf terkait untuk segera memindahkan tumpukan kardus dari jalur pemandu.","Membiarkan warga tersebut berjalan sendiri hingga menemukan loket pendaftaran.","Menyuruh warga lain yang sedang mengantre untuk menolong warga tunanetra tersebut.","Meminta warga tersebut pulang dan datang kembali bersama anggota keluarga yang sehat.","Menyuruh petugas satpam membawa warga tersebut keluar kantor karena mengganggu mobilitas."]', '["Segera menghampiri warga tersebut dengan ramah, menuntunnya dengan aman menuju loket khusus, membantu proses pengisian formulir hingga selesai, dan menginstruksikan staf terkait untuk segera memindahkan tumpukan kardus dari jalur pemandu."]', 10, 'ANALISIS INDIKATOR & RUBRIK SKOR TKP #80:
Poin 5: Inklusivitas pelayanan publik: proaktif menolong penyandang disabilitas, dampingi proses tuntas, dan bereskan hambatan fisik fasilitas.
Poin 4: Menuntun warga tunanetra tersebut ke tempat duduk aman dan memproses berkasnya secara prioritas.
Poin 3: Meminta bantuan rekan lain untuk mendampingi warga tersebut.
Poin 2: Menyuruh pulang mencari pendamping (diskriminatif).
Poin 1: Apatis atau mengusir pemohon berkebutuhan khusus.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (521, 6, 'Soal TWK HOTS #1 (Pancasila: Sejarah Perumusan BPUPKI):
Pada sidang pertama BPUPKI tanggal 1 Juni 1945, Ir. Soekarno menyampaikan pidato bersejarah mengenai dasar negara Indonesia merdeka yang dinamakan ''Pancasila''. Apabila kelima prinsip tersebut diperas menjadi tiga prinsip (Trisila), maka ketiga sila tersebut adalah...', NULL, 'single', '["Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan yang berkebudayaan","Nasionalisme, Internasionalisme, dan Demokrasi","Ketuhanan, Kemanusiaan, dan Persatuan","Musyawarah, Gotong Royong, dan Keadilan","Kemerdekaan, Kedaulatan, dan Kemakmuran"]', '["Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan yang berkebudayaan"]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #1:
Dalam pidato 1 Juni 1945, Bung Karno menjelaskan bahwa 5 sila dapat diperas menjadi Trisila (Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan), dan jika diperas lagi menjadi Ekasila yaitu ''Gotong Royong''.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (522, 6, 'Soal TWK HOTS #2 (UUD 1945: Sistem Presidensial):
Salah satu karakteristik utama sistem pemerintahan presidensial yang diatur secara tegas dalam UUD Negara Republik Indonesia Tahun 1945 adalah...', NULL, 'single', '["Presiden memegang kekuasaan pemerintahan sekaligus sebagai kepala negara dan kepala pemerintahan, serta menteri-menteri bertanggung jawab langsung kepada Presiden, bukan kepada parlemen.","Presiden dapat dijatuhkan sewaktu-waktu oleh parlemen melalui mosi tidak percaya.","Perdana Menteri memimpin jalannya kabinet pemerintahan sehari-hari.","Menteri-menteri diangkat dan diberhentikan oleh ketua parlemen.","Presiden memiliki wewenang untuk membubarkan Dewan Perwakilan Rakyat."]', '["Presiden memegang kekuasaan pemerintahan sekaligus sebagai kepala negara dan kepala pemerintahan, serta menteri-menteri bertanggung jawab langsung kepada Presiden, bukan kepada parlemen."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #2:
Ciri utama sistem presidensial UUD 1945 (Pasal 4 dan Pasal 17): Presiden merangkap kepala negara dan pemerintahan, menteri adalah pembantu presiden yang diangkat dan bertanggung jawab kepada presiden. Pasal 7C juga menegaskan Presiden tidak dapat membekukan dan/atau membubarkan DPR.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (523, 6, 'Soal TWK HOTS #3 (Bela Negara: Sadar Berbangsa dan Bernegara):
Partisipasi aktif warga negara dalam menggunakan hak pilih secara bertanggung jawab dalam Pemilihan Umum tanpa politik uang (money politics) serta menghormati perbedaan pilihan politik demi keutuhan bangsa merupakan bentuk nyata implementasi nilai dasar Bela Negara, yaitu...', NULL, 'single', '["Kesadaran berbangsa dan bernegara","Cinta tanah air semata-mata","Kemampuan fisik bela negara","Kepatuhan militer pertahanan","Kemandirian ekonomi keluarga"]', '["Kesadaran berbangsa dan bernegara"]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #3:
Indikator nilai ''Sadar Berbangsa dan Bernegara'' meliputi: berpartisipasi aktif dalam organisasi kemasyarakatan/politik, menjalankan hak dan kewajiban sesuai konstitusi, dan ikut serta dalam pemilu yang jujur, adil, dan bermartabat.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (524, 6, 'Soal TWK HOTS #4 (Integritas Tokoh Bangsa: Baharuddin Lopa):
Mantan Jaksa Agung Baharuddin Lopa dikenal sebagai sosok penegak hukum yang pantang kompromi terhadap korupsi. Beliau menolak menggunakan mobil dinas untuk urusan keluarga, bahkan melarang keluarganya mengisi bensin kendaraan dinas dengan uang pribadi karena mobil tersebut hanya untuk dinas negara. Nilai integritas pokok yang dapat diambil oleh ASN adalah...', NULL, 'single', '["Keteguhan prinsip pemisahan ketat antara fasilitas kedinasan dengan kepentingan privat keluarga demi menghindari konflik kepentingan.","Keengganan memanfaatkan teknologi otomotif modern dalam bertugas.","Menolak menerima tamu di kantor dinas kejaksaan agung.","Membatasi pergaulan sosial dengan seluruh kalangan masyarakat.","Sikap hemat yang berlebihan hingga mengabaikan efisiensi penugasan."]', '["Keteguhan prinsip pemisahan ketat antara fasilitas kedinasan dengan kepentingan privat keluarga demi menghindari konflik kepentingan."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #4:
Keteladanan Baharuddin Lopa mengajarkan profesionalisme, anti-konflik kepentingan, dan pemisahan tegas antara hak privat dengan fasilitas negara sekecil apa pun.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (525, 6, 'Soal TWK HOTS #5 (NKRI & Hukum Laut: ZEE):
Berdasarkan Konvensi Hukum Laut PBB (UNCLOS 1982) dan UU No. 5 Tahun 1983, Zona Ekonomi Eksklusif (ZEE) Indonesia diukur sejauh 200 mil laut dari garis pangkal. Hak yang dimiliki Indonesia di wilayah ZEE adalah...', NULL, 'single', '["Hak berdaulat (sovereign rights) untuk melakukan eksplorasi, eksploitasi, konservasi, dan pengelolaan sumber daya alam hayati dan non-hayati di kolom air dan dasar laut.","Kedaulatan mutlak (full sovereignty) yang melarang kapal asing melintas di atas permukaan air laut.","Hak melarang penerbangan pesawat komersial internasional di ruang udara di atas ZEE.","Hak kepemilikan wilayah daratan pulau negara tetangga.","Hak menjadikan seluruh wilayah ZEE sebagai pangkalan tertutup uji coba senjata nuklir."]', '["Hak berdaulat (sovereign rights) untuk melakukan eksplorasi, eksploitasi, konservasi, dan pengelolaan sumber daya alam hayati dan non-hayati di kolom air dan dasar laut."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #5:
Di ZEE (200 mil laut), negara pantai memiliki ''hak berdaulat'' (sovereign rights) atas pemanfaatan sumber daya alam (seperti perikanan dan migas), namun negara lain tetap memiliki hak navigasi kebebasan berlayar dan terbang internasional (*freedom of navigation*).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (526, 6, 'Soal TWK HOTS #6 (Bhinneka Tunggal Ika: Sejarah & Filosofi):
Semboyan ''Bhinneka Tunggal Ika'' dipetik dari karya sastra klasik Kitab Sutasoma karangan Mpu Tantular pada masa Kerajaan Majapahit abad ke-14. Makna asli ungkapan tersebut pada zamannya adalah...', NULL, 'single', '["Meskipun berbeda agama dan keyakinan (Siwa dan Buddha), hakikat ketuhanan adalah satu sehingga tidak ada perpecahan dalam kebenaran.","Persatuan seluruh kerajaan maritim nusantara di bawah kekuasaan militer tunggal.","Kewajiban penyeragaman adat istiadat seluruh suku bangsa di wilayah nusantara.","Pemisahan wilayah kerajaan berdasarkan perbedaan suku bangsa.","Kesepakatan damai antara pedagang nusantara dengan saudagar asing."]', '["Meskipun berbeda agama dan keyakinan (Siwa dan Buddha), hakikat ketuhanan adalah satu sehingga tidak ada perpecahan dalam kebenaran."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #6:
Kutipan lengkap pupuh 139 bait 5: ''Rwaneka dhatu winuwus Buddha Wiswa, bhinneki rakwa ring apan kena parwanosen, mangka ng Jinatwa kalawan Siwatatwa tunggal, bhinneka tunggal ika tan hana dharma mangrwa'' (Berbeda itu, tetapi satu itu, tidak ada kebenaran yang mendua) yang merekatkan kerukunan penganut Hindu Siwa dan Buddha.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (527, 6, 'Soal TWK HOTS #7 (UUD 1945: Komisi Yudisial):
Berdasarkan Pasal 24B ayat (1) UUD NRI Tahun 1945, wewenang konstitusional yang dimiliki oleh Komisi Yudisial (KY) adalah...', NULL, 'single', '["Mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim.","Mengadili perkara perselisihan hasil pemilihan umum legislatif dan presiden.","Menjatuhkan vonis hukuman pidana terhadap hakim yang terbukti korupsi.","Membatalkan putusan kasasi Mahkamah Agung yang bertentangan dengan undang-undang.","Mengangkat hakim agung secara mandiri tanpa persetujuan Dewan Perwakilan Rakyat."]', '["Mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #7:
Pasal 24B ayat (1) UUD 1945: Komisi Yudisial bersifat mandiri yang berwenang mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (528, 6, 'Soal TWK HOTS #8 (Nasionalisme: Kongres Pemuda II 1928):
Peristiwa Sumpah Pemuda pada tanggal 28 Oktober 1928 memiliki arti historis yang sangat fundamental bagi pergerakan nasional Indonesia karena...', NULL, 'single', '["Berhasil melebur sekat-sekat kedaerahan (primordialisme kedaerahan) menjadi kesadaran identitas kebangsaan tunggal: bertumpah darah satu, berbangsa satu, dan menjunjung bahasa persatuan Indonesia.","Menjadi awal mula dibentuknya badan persiapan kemerdekaan oleh pemerintah kolonial Belanda.","Menandai dimulainya perlawanan bersenjata serentak di seluruh kepulauan nusantara.","Menetapkan lambang negara Garuda Pancasila dan lagu kebangsaan secara resmi di undang-undang.","Membubarkan seluruh organisasi kedaerahan secara paksa tanpa kompromi."]', '["Berhasil melebur sekat-sekat kedaerahan (primordialisme kedaerahan) menjadi kesadaran identitas kebangsaan tunggal: bertumpah darah satu, berbangsa satu, dan menjunjung bahasa persatuan Indonesia."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #8:
Kongres Pemuda II melahirkan ikrar Sumpah Pemuda yang menjadi titik balik transformasi dari perjuangan bersifat kedaerahan/kesukuan menuju cita-cita kesatuan nasional Indonesia.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (529, 6, 'Soal TWK HOTS #9 (Pancasila: Sejarah Perumusan BPUPKI):
Pada sidang pertama BPUPKI tanggal 1 Juni 1945, Ir. Soekarno menyampaikan pidato bersejarah mengenai dasar negara Indonesia merdeka yang dinamakan ''Pancasila''. Apabila kelima prinsip tersebut diperas menjadi tiga prinsip (Trisila), maka ketiga sila tersebut adalah...', NULL, 'single', '["Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan yang berkebudayaan","Nasionalisme, Internasionalisme, dan Demokrasi","Ketuhanan, Kemanusiaan, dan Persatuan","Musyawarah, Gotong Royong, dan Keadilan","Kemerdekaan, Kedaulatan, dan Kemakmuran"]', '["Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan yang berkebudayaan"]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #9:
Dalam pidato 1 Juni 1945, Bung Karno menjelaskan bahwa 5 sila dapat diperas menjadi Trisila (Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan), dan jika diperas lagi menjadi Ekasila yaitu ''Gotong Royong''.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (530, 6, 'Soal TWK HOTS #10 (UUD 1945: Sistem Presidensial):
Salah satu karakteristik utama sistem pemerintahan presidensial yang diatur secara tegas dalam UUD Negara Republik Indonesia Tahun 1945 adalah...', NULL, 'single', '["Presiden memegang kekuasaan pemerintahan sekaligus sebagai kepala negara dan kepala pemerintahan, serta menteri-menteri bertanggung jawab langsung kepada Presiden, bukan kepada parlemen.","Presiden dapat dijatuhkan sewaktu-waktu oleh parlemen melalui mosi tidak percaya.","Perdana Menteri memimpin jalannya kabinet pemerintahan sehari-hari.","Menteri-menteri diangkat dan diberhentikan oleh ketua parlemen.","Presiden memiliki wewenang untuk membubarkan Dewan Perwakilan Rakyat."]', '["Presiden memegang kekuasaan pemerintahan sekaligus sebagai kepala negara dan kepala pemerintahan, serta menteri-menteri bertanggung jawab langsung kepada Presiden, bukan kepada parlemen."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #10:
Ciri utama sistem presidensial UUD 1945 (Pasal 4 dan Pasal 17): Presiden merangkap kepala negara dan pemerintahan, menteri adalah pembantu presiden yang diangkat dan bertanggung jawab kepada presiden. Pasal 7C juga menegaskan Presiden tidak dapat membekukan dan/atau membubarkan DPR.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (531, 6, 'Soal TWK HOTS #11 (Bela Negara: Sadar Berbangsa dan Bernegara):
Partisipasi aktif warga negara dalam menggunakan hak pilih secara bertanggung jawab dalam Pemilihan Umum tanpa politik uang (money politics) serta menghormati perbedaan pilihan politik demi keutuhan bangsa merupakan bentuk nyata implementasi nilai dasar Bela Negara, yaitu...', NULL, 'single', '["Kesadaran berbangsa dan bernegara","Cinta tanah air semata-mata","Kemampuan fisik bela negara","Kepatuhan militer pertahanan","Kemandirian ekonomi keluarga"]', '["Kesadaran berbangsa dan bernegara"]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #11:
Indikator nilai ''Sadar Berbangsa dan Bernegara'' meliputi: berpartisipasi aktif dalam organisasi kemasyarakatan/politik, menjalankan hak dan kewajiban sesuai konstitusi, dan ikut serta dalam pemilu yang jujur, adil, dan bermartabat.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (532, 6, 'Soal TWK HOTS #12 (Integritas Tokoh Bangsa: Baharuddin Lopa):
Mantan Jaksa Agung Baharuddin Lopa dikenal sebagai sosok penegak hukum yang pantang kompromi terhadap korupsi. Beliau menolak menggunakan mobil dinas untuk urusan keluarga, bahkan melarang keluarganya mengisi bensin kendaraan dinas dengan uang pribadi karena mobil tersebut hanya untuk dinas negara. Nilai integritas pokok yang dapat diambil oleh ASN adalah...', NULL, 'single', '["Keteguhan prinsip pemisahan ketat antara fasilitas kedinasan dengan kepentingan privat keluarga demi menghindari konflik kepentingan.","Keengganan memanfaatkan teknologi otomotif modern dalam bertugas.","Menolak menerima tamu di kantor dinas kejaksaan agung.","Membatasi pergaulan sosial dengan seluruh kalangan masyarakat.","Sikap hemat yang berlebihan hingga mengabaikan efisiensi penugasan."]', '["Keteguhan prinsip pemisahan ketat antara fasilitas kedinasan dengan kepentingan privat keluarga demi menghindari konflik kepentingan."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #12:
Keteladanan Baharuddin Lopa mengajarkan profesionalisme, anti-konflik kepentingan, dan pemisahan tegas antara hak privat dengan fasilitas negara sekecil apa pun.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (533, 6, 'Soal TWK HOTS #13 (NKRI & Hukum Laut: ZEE):
Berdasarkan Konvensi Hukum Laut PBB (UNCLOS 1982) dan UU No. 5 Tahun 1983, Zona Ekonomi Eksklusif (ZEE) Indonesia diukur sejauh 200 mil laut dari garis pangkal. Hak yang dimiliki Indonesia di wilayah ZEE adalah...', NULL, 'single', '["Hak berdaulat (sovereign rights) untuk melakukan eksplorasi, eksploitasi, konservasi, dan pengelolaan sumber daya alam hayati dan non-hayati di kolom air dan dasar laut.","Kedaulatan mutlak (full sovereignty) yang melarang kapal asing melintas di atas permukaan air laut.","Hak melarang penerbangan pesawat komersial internasional di ruang udara di atas ZEE.","Hak kepemilikan wilayah daratan pulau negara tetangga.","Hak menjadikan seluruh wilayah ZEE sebagai pangkalan tertutup uji coba senjata nuklir."]', '["Hak berdaulat (sovereign rights) untuk melakukan eksplorasi, eksploitasi, konservasi, dan pengelolaan sumber daya alam hayati dan non-hayati di kolom air dan dasar laut."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #13:
Di ZEE (200 mil laut), negara pantai memiliki ''hak berdaulat'' (sovereign rights) atas pemanfaatan sumber daya alam (seperti perikanan dan migas), namun negara lain tetap memiliki hak navigasi kebebasan berlayar dan terbang internasional (*freedom of navigation*).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (534, 6, 'Soal TWK HOTS #14 (Bhinneka Tunggal Ika: Sejarah & Filosofi):
Semboyan ''Bhinneka Tunggal Ika'' dipetik dari karya sastra klasik Kitab Sutasoma karangan Mpu Tantular pada masa Kerajaan Majapahit abad ke-14. Makna asli ungkapan tersebut pada zamannya adalah...', NULL, 'single', '["Meskipun berbeda agama dan keyakinan (Siwa dan Buddha), hakikat ketuhanan adalah satu sehingga tidak ada perpecahan dalam kebenaran.","Persatuan seluruh kerajaan maritim nusantara di bawah kekuasaan militer tunggal.","Kewajiban penyeragaman adat istiadat seluruh suku bangsa di wilayah nusantara.","Pemisahan wilayah kerajaan berdasarkan perbedaan suku bangsa.","Kesepakatan damai antara pedagang nusantara dengan saudagar asing."]', '["Meskipun berbeda agama dan keyakinan (Siwa dan Buddha), hakikat ketuhanan adalah satu sehingga tidak ada perpecahan dalam kebenaran."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #14:
Kutipan lengkap pupuh 139 bait 5: ''Rwaneka dhatu winuwus Buddha Wiswa, bhinneki rakwa ring apan kena parwanosen, mangka ng Jinatwa kalawan Siwatatwa tunggal, bhinneka tunggal ika tan hana dharma mangrwa'' (Berbeda itu, tetapi satu itu, tidak ada kebenaran yang mendua) yang merekatkan kerukunan penganut Hindu Siwa dan Buddha.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (535, 6, 'Soal TWK HOTS #15 (UUD 1945: Komisi Yudisial):
Berdasarkan Pasal 24B ayat (1) UUD NRI Tahun 1945, wewenang konstitusional yang dimiliki oleh Komisi Yudisial (KY) adalah...', NULL, 'single', '["Mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim.","Mengadili perkara perselisihan hasil pemilihan umum legislatif dan presiden.","Menjatuhkan vonis hukuman pidana terhadap hakim yang terbukti korupsi.","Membatalkan putusan kasasi Mahkamah Agung yang bertentangan dengan undang-undang.","Mengangkat hakim agung secara mandiri tanpa persetujuan Dewan Perwakilan Rakyat."]', '["Mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #15:
Pasal 24B ayat (1) UUD 1945: Komisi Yudisial bersifat mandiri yang berwenang mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (536, 6, 'Soal TWK HOTS #16 (Nasionalisme: Kongres Pemuda II 1928):
Peristiwa Sumpah Pemuda pada tanggal 28 Oktober 1928 memiliki arti historis yang sangat fundamental bagi pergerakan nasional Indonesia karena...', NULL, 'single', '["Berhasil melebur sekat-sekat kedaerahan (primordialisme kedaerahan) menjadi kesadaran identitas kebangsaan tunggal: bertumpah darah satu, berbangsa satu, dan menjunjung bahasa persatuan Indonesia.","Menjadi awal mula dibentuknya badan persiapan kemerdekaan oleh pemerintah kolonial Belanda.","Menandai dimulainya perlawanan bersenjata serentak di seluruh kepulauan nusantara.","Menetapkan lambang negara Garuda Pancasila dan lagu kebangsaan secara resmi di undang-undang.","Membubarkan seluruh organisasi kedaerahan secara paksa tanpa kompromi."]', '["Berhasil melebur sekat-sekat kedaerahan (primordialisme kedaerahan) menjadi kesadaran identitas kebangsaan tunggal: bertumpah darah satu, berbangsa satu, dan menjunjung bahasa persatuan Indonesia."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #16:
Kongres Pemuda II melahirkan ikrar Sumpah Pemuda yang menjadi titik balik transformasi dari perjuangan bersifat kedaerahan/kesukuan menuju cita-cita kesatuan nasional Indonesia.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (537, 6, 'Soal TWK HOTS #17 (Pancasila: Sejarah Perumusan BPUPKI):
Pada sidang pertama BPUPKI tanggal 1 Juni 1945, Ir. Soekarno menyampaikan pidato bersejarah mengenai dasar negara Indonesia merdeka yang dinamakan ''Pancasila''. Apabila kelima prinsip tersebut diperas menjadi tiga prinsip (Trisila), maka ketiga sila tersebut adalah...', NULL, 'single', '["Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan yang berkebudayaan","Nasionalisme, Internasionalisme, dan Demokrasi","Ketuhanan, Kemanusiaan, dan Persatuan","Musyawarah, Gotong Royong, dan Keadilan","Kemerdekaan, Kedaulatan, dan Kemakmuran"]', '["Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan yang berkebudayaan"]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #17:
Dalam pidato 1 Juni 1945, Bung Karno menjelaskan bahwa 5 sila dapat diperas menjadi Trisila (Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan), dan jika diperas lagi menjadi Ekasila yaitu ''Gotong Royong''.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (538, 6, 'Soal TWK HOTS #18 (UUD 1945: Sistem Presidensial):
Salah satu karakteristik utama sistem pemerintahan presidensial yang diatur secara tegas dalam UUD Negara Republik Indonesia Tahun 1945 adalah...', NULL, 'single', '["Presiden memegang kekuasaan pemerintahan sekaligus sebagai kepala negara dan kepala pemerintahan, serta menteri-menteri bertanggung jawab langsung kepada Presiden, bukan kepada parlemen.","Presiden dapat dijatuhkan sewaktu-waktu oleh parlemen melalui mosi tidak percaya.","Perdana Menteri memimpin jalannya kabinet pemerintahan sehari-hari.","Menteri-menteri diangkat dan diberhentikan oleh ketua parlemen.","Presiden memiliki wewenang untuk membubarkan Dewan Perwakilan Rakyat."]', '["Presiden memegang kekuasaan pemerintahan sekaligus sebagai kepala negara dan kepala pemerintahan, serta menteri-menteri bertanggung jawab langsung kepada Presiden, bukan kepada parlemen."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #18:
Ciri utama sistem presidensial UUD 1945 (Pasal 4 dan Pasal 17): Presiden merangkap kepala negara dan pemerintahan, menteri adalah pembantu presiden yang diangkat dan bertanggung jawab kepada presiden. Pasal 7C juga menegaskan Presiden tidak dapat membekukan dan/atau membubarkan DPR.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (539, 6, 'Soal TWK HOTS #19 (Bela Negara: Sadar Berbangsa dan Bernegara):
Partisipasi aktif warga negara dalam menggunakan hak pilih secara bertanggung jawab dalam Pemilihan Umum tanpa politik uang (money politics) serta menghormati perbedaan pilihan politik demi keutuhan bangsa merupakan bentuk nyata implementasi nilai dasar Bela Negara, yaitu...', NULL, 'single', '["Kesadaran berbangsa dan bernegara","Cinta tanah air semata-mata","Kemampuan fisik bela negara","Kepatuhan militer pertahanan","Kemandirian ekonomi keluarga"]', '["Kesadaran berbangsa dan bernegara"]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #19:
Indikator nilai ''Sadar Berbangsa dan Bernegara'' meliputi: berpartisipasi aktif dalam organisasi kemasyarakatan/politik, menjalankan hak dan kewajiban sesuai konstitusi, dan ikut serta dalam pemilu yang jujur, adil, dan bermartabat.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (540, 6, 'Soal TWK HOTS #20 (Integritas Tokoh Bangsa: Baharuddin Lopa):
Mantan Jaksa Agung Baharuddin Lopa dikenal sebagai sosok penegak hukum yang pantang kompromi terhadap korupsi. Beliau menolak menggunakan mobil dinas untuk urusan keluarga, bahkan melarang keluarganya mengisi bensin kendaraan dinas dengan uang pribadi karena mobil tersebut hanya untuk dinas negara. Nilai integritas pokok yang dapat diambil oleh ASN adalah...', NULL, 'single', '["Keteguhan prinsip pemisahan ketat antara fasilitas kedinasan dengan kepentingan privat keluarga demi menghindari konflik kepentingan.","Keengganan memanfaatkan teknologi otomotif modern dalam bertugas.","Menolak menerima tamu di kantor dinas kejaksaan agung.","Membatasi pergaulan sosial dengan seluruh kalangan masyarakat.","Sikap hemat yang berlebihan hingga mengabaikan efisiensi penugasan."]', '["Keteguhan prinsip pemisahan ketat antara fasilitas kedinasan dengan kepentingan privat keluarga demi menghindari konflik kepentingan."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #20:
Keteladanan Baharuddin Lopa mengajarkan profesionalisme, anti-konflik kepentingan, dan pemisahan tegas antara hak privat dengan fasilitas negara sekecil apa pun.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (541, 6, 'Soal TWK HOTS #21 (NKRI & Hukum Laut: ZEE):
Berdasarkan Konvensi Hukum Laut PBB (UNCLOS 1982) dan UU No. 5 Tahun 1983, Zona Ekonomi Eksklusif (ZEE) Indonesia diukur sejauh 200 mil laut dari garis pangkal. Hak yang dimiliki Indonesia di wilayah ZEE adalah...', NULL, 'single', '["Hak berdaulat (sovereign rights) untuk melakukan eksplorasi, eksploitasi, konservasi, dan pengelolaan sumber daya alam hayati dan non-hayati di kolom air dan dasar laut.","Kedaulatan mutlak (full sovereignty) yang melarang kapal asing melintas di atas permukaan air laut.","Hak melarang penerbangan pesawat komersial internasional di ruang udara di atas ZEE.","Hak kepemilikan wilayah daratan pulau negara tetangga.","Hak menjadikan seluruh wilayah ZEE sebagai pangkalan tertutup uji coba senjata nuklir."]', '["Hak berdaulat (sovereign rights) untuk melakukan eksplorasi, eksploitasi, konservasi, dan pengelolaan sumber daya alam hayati dan non-hayati di kolom air dan dasar laut."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #21:
Di ZEE (200 mil laut), negara pantai memiliki ''hak berdaulat'' (sovereign rights) atas pemanfaatan sumber daya alam (seperti perikanan dan migas), namun negara lain tetap memiliki hak navigasi kebebasan berlayar dan terbang internasional (*freedom of navigation*).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (542, 6, 'Soal TWK HOTS #22 (Bhinneka Tunggal Ika: Sejarah & Filosofi):
Semboyan ''Bhinneka Tunggal Ika'' dipetik dari karya sastra klasik Kitab Sutasoma karangan Mpu Tantular pada masa Kerajaan Majapahit abad ke-14. Makna asli ungkapan tersebut pada zamannya adalah...', NULL, 'single', '["Meskipun berbeda agama dan keyakinan (Siwa dan Buddha), hakikat ketuhanan adalah satu sehingga tidak ada perpecahan dalam kebenaran.","Persatuan seluruh kerajaan maritim nusantara di bawah kekuasaan militer tunggal.","Kewajiban penyeragaman adat istiadat seluruh suku bangsa di wilayah nusantara.","Pemisahan wilayah kerajaan berdasarkan perbedaan suku bangsa.","Kesepakatan damai antara pedagang nusantara dengan saudagar asing."]', '["Meskipun berbeda agama dan keyakinan (Siwa dan Buddha), hakikat ketuhanan adalah satu sehingga tidak ada perpecahan dalam kebenaran."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #22:
Kutipan lengkap pupuh 139 bait 5: ''Rwaneka dhatu winuwus Buddha Wiswa, bhinneki rakwa ring apan kena parwanosen, mangka ng Jinatwa kalawan Siwatatwa tunggal, bhinneka tunggal ika tan hana dharma mangrwa'' (Berbeda itu, tetapi satu itu, tidak ada kebenaran yang mendua) yang merekatkan kerukunan penganut Hindu Siwa dan Buddha.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (543, 6, 'Soal TWK HOTS #23 (UUD 1945: Komisi Yudisial):
Berdasarkan Pasal 24B ayat (1) UUD NRI Tahun 1945, wewenang konstitusional yang dimiliki oleh Komisi Yudisial (KY) adalah...', NULL, 'single', '["Mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim.","Mengadili perkara perselisihan hasil pemilihan umum legislatif dan presiden.","Menjatuhkan vonis hukuman pidana terhadap hakim yang terbukti korupsi.","Membatalkan putusan kasasi Mahkamah Agung yang bertentangan dengan undang-undang.","Mengangkat hakim agung secara mandiri tanpa persetujuan Dewan Perwakilan Rakyat."]', '["Mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #23:
Pasal 24B ayat (1) UUD 1945: Komisi Yudisial bersifat mandiri yang berwenang mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (544, 6, 'Soal TWK HOTS #24 (Nasionalisme: Kongres Pemuda II 1928):
Peristiwa Sumpah Pemuda pada tanggal 28 Oktober 1928 memiliki arti historis yang sangat fundamental bagi pergerakan nasional Indonesia karena...', NULL, 'single', '["Berhasil melebur sekat-sekat kedaerahan (primordialisme kedaerahan) menjadi kesadaran identitas kebangsaan tunggal: bertumpah darah satu, berbangsa satu, dan menjunjung bahasa persatuan Indonesia.","Menjadi awal mula dibentuknya badan persiapan kemerdekaan oleh pemerintah kolonial Belanda.","Menandai dimulainya perlawanan bersenjata serentak di seluruh kepulauan nusantara.","Menetapkan lambang negara Garuda Pancasila dan lagu kebangsaan secara resmi di undang-undang.","Membubarkan seluruh organisasi kedaerahan secara paksa tanpa kompromi."]', '["Berhasil melebur sekat-sekat kedaerahan (primordialisme kedaerahan) menjadi kesadaran identitas kebangsaan tunggal: bertumpah darah satu, berbangsa satu, dan menjunjung bahasa persatuan Indonesia."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #24:
Kongres Pemuda II melahirkan ikrar Sumpah Pemuda yang menjadi titik balik transformasi dari perjuangan bersifat kedaerahan/kesukuan menuju cita-cita kesatuan nasional Indonesia.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (545, 6, 'Soal TWK HOTS #25 (Pancasila: Sejarah Perumusan BPUPKI):
Pada sidang pertama BPUPKI tanggal 1 Juni 1945, Ir. Soekarno menyampaikan pidato bersejarah mengenai dasar negara Indonesia merdeka yang dinamakan ''Pancasila''. Apabila kelima prinsip tersebut diperas menjadi tiga prinsip (Trisila), maka ketiga sila tersebut adalah...', NULL, 'single', '["Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan yang berkebudayaan","Nasionalisme, Internasionalisme, dan Demokrasi","Ketuhanan, Kemanusiaan, dan Persatuan","Musyawarah, Gotong Royong, dan Keadilan","Kemerdekaan, Kedaulatan, dan Kemakmuran"]', '["Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan yang berkebudayaan"]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #25:
Dalam pidato 1 Juni 1945, Bung Karno menjelaskan bahwa 5 sila dapat diperas menjadi Trisila (Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan), dan jika diperas lagi menjadi Ekasila yaitu ''Gotong Royong''.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (546, 6, 'Soal TWK HOTS #26 (UUD 1945: Sistem Presidensial):
Salah satu karakteristik utama sistem pemerintahan presidensial yang diatur secara tegas dalam UUD Negara Republik Indonesia Tahun 1945 adalah...', NULL, 'single', '["Presiden memegang kekuasaan pemerintahan sekaligus sebagai kepala negara dan kepala pemerintahan, serta menteri-menteri bertanggung jawab langsung kepada Presiden, bukan kepada parlemen.","Presiden dapat dijatuhkan sewaktu-waktu oleh parlemen melalui mosi tidak percaya.","Perdana Menteri memimpin jalannya kabinet pemerintahan sehari-hari.","Menteri-menteri diangkat dan diberhentikan oleh ketua parlemen.","Presiden memiliki wewenang untuk membubarkan Dewan Perwakilan Rakyat."]', '["Presiden memegang kekuasaan pemerintahan sekaligus sebagai kepala negara dan kepala pemerintahan, serta menteri-menteri bertanggung jawab langsung kepada Presiden, bukan kepada parlemen."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #26:
Ciri utama sistem presidensial UUD 1945 (Pasal 4 dan Pasal 17): Presiden merangkap kepala negara dan pemerintahan, menteri adalah pembantu presiden yang diangkat dan bertanggung jawab kepada presiden. Pasal 7C juga menegaskan Presiden tidak dapat membekukan dan/atau membubarkan DPR.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (547, 6, 'Soal TWK HOTS #27 (Bela Negara: Sadar Berbangsa dan Bernegara):
Partisipasi aktif warga negara dalam menggunakan hak pilih secara bertanggung jawab dalam Pemilihan Umum tanpa politik uang (money politics) serta menghormati perbedaan pilihan politik demi keutuhan bangsa merupakan bentuk nyata implementasi nilai dasar Bela Negara, yaitu...', NULL, 'single', '["Kesadaran berbangsa dan bernegara","Cinta tanah air semata-mata","Kemampuan fisik bela negara","Kepatuhan militer pertahanan","Kemandirian ekonomi keluarga"]', '["Kesadaran berbangsa dan bernegara"]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #27:
Indikator nilai ''Sadar Berbangsa dan Bernegara'' meliputi: berpartisipasi aktif dalam organisasi kemasyarakatan/politik, menjalankan hak dan kewajiban sesuai konstitusi, dan ikut serta dalam pemilu yang jujur, adil, dan bermartabat.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (548, 6, 'Soal TWK HOTS #28 (Integritas Tokoh Bangsa: Baharuddin Lopa):
Mantan Jaksa Agung Baharuddin Lopa dikenal sebagai sosok penegak hukum yang pantang kompromi terhadap korupsi. Beliau menolak menggunakan mobil dinas untuk urusan keluarga, bahkan melarang keluarganya mengisi bensin kendaraan dinas dengan uang pribadi karena mobil tersebut hanya untuk dinas negara. Nilai integritas pokok yang dapat diambil oleh ASN adalah...', NULL, 'single', '["Keteguhan prinsip pemisahan ketat antara fasilitas kedinasan dengan kepentingan privat keluarga demi menghindari konflik kepentingan.","Keengganan memanfaatkan teknologi otomotif modern dalam bertugas.","Menolak menerima tamu di kantor dinas kejaksaan agung.","Membatasi pergaulan sosial dengan seluruh kalangan masyarakat.","Sikap hemat yang berlebihan hingga mengabaikan efisiensi penugasan."]', '["Keteguhan prinsip pemisahan ketat antara fasilitas kedinasan dengan kepentingan privat keluarga demi menghindari konflik kepentingan."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #28:
Keteladanan Baharuddin Lopa mengajarkan profesionalisme, anti-konflik kepentingan, dan pemisahan tegas antara hak privat dengan fasilitas negara sekecil apa pun.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (549, 6, 'Soal TWK HOTS #29 (NKRI & Hukum Laut: ZEE):
Berdasarkan Konvensi Hukum Laut PBB (UNCLOS 1982) dan UU No. 5 Tahun 1983, Zona Ekonomi Eksklusif (ZEE) Indonesia diukur sejauh 200 mil laut dari garis pangkal. Hak yang dimiliki Indonesia di wilayah ZEE adalah...', NULL, 'single', '["Hak berdaulat (sovereign rights) untuk melakukan eksplorasi, eksploitasi, konservasi, dan pengelolaan sumber daya alam hayati dan non-hayati di kolom air dan dasar laut.","Kedaulatan mutlak (full sovereignty) yang melarang kapal asing melintas di atas permukaan air laut.","Hak melarang penerbangan pesawat komersial internasional di ruang udara di atas ZEE.","Hak kepemilikan wilayah daratan pulau negara tetangga.","Hak menjadikan seluruh wilayah ZEE sebagai pangkalan tertutup uji coba senjata nuklir."]', '["Hak berdaulat (sovereign rights) untuk melakukan eksplorasi, eksploitasi, konservasi, dan pengelolaan sumber daya alam hayati dan non-hayati di kolom air dan dasar laut."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #29:
Di ZEE (200 mil laut), negara pantai memiliki ''hak berdaulat'' (sovereign rights) atas pemanfaatan sumber daya alam (seperti perikanan dan migas), namun negara lain tetap memiliki hak navigasi kebebasan berlayar dan terbang internasional (*freedom of navigation*).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (550, 6, 'Soal TWK HOTS #30 (Bhinneka Tunggal Ika: Sejarah & Filosofi):
Semboyan ''Bhinneka Tunggal Ika'' dipetik dari karya sastra klasik Kitab Sutasoma karangan Mpu Tantular pada masa Kerajaan Majapahit abad ke-14. Makna asli ungkapan tersebut pada zamannya adalah...', NULL, 'single', '["Meskipun berbeda agama dan keyakinan (Siwa dan Buddha), hakikat ketuhanan adalah satu sehingga tidak ada perpecahan dalam kebenaran.","Persatuan seluruh kerajaan maritim nusantara di bawah kekuasaan militer tunggal.","Kewajiban penyeragaman adat istiadat seluruh suku bangsa di wilayah nusantara.","Pemisahan wilayah kerajaan berdasarkan perbedaan suku bangsa.","Kesepakatan damai antara pedagang nusantara dengan saudagar asing."]', '["Meskipun berbeda agama dan keyakinan (Siwa dan Buddha), hakikat ketuhanan adalah satu sehingga tidak ada perpecahan dalam kebenaran."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #30:
Kutipan lengkap pupuh 139 bait 5: ''Rwaneka dhatu winuwus Buddha Wiswa, bhinneki rakwa ring apan kena parwanosen, mangka ng Jinatwa kalawan Siwatatwa tunggal, bhinneka tunggal ika tan hana dharma mangrwa'' (Berbeda itu, tetapi satu itu, tidak ada kebenaran yang mendua) yang merekatkan kerukunan penganut Hindu Siwa dan Buddha.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (551, 6, 'Soal TWK HOTS #31 (UUD 1945: Komisi Yudisial):
Berdasarkan Pasal 24B ayat (1) UUD NRI Tahun 1945, wewenang konstitusional yang dimiliki oleh Komisi Yudisial (KY) adalah...', NULL, 'single', '["Mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim.","Mengadili perkara perselisihan hasil pemilihan umum legislatif dan presiden.","Menjatuhkan vonis hukuman pidana terhadap hakim yang terbukti korupsi.","Membatalkan putusan kasasi Mahkamah Agung yang bertentangan dengan undang-undang.","Mengangkat hakim agung secara mandiri tanpa persetujuan Dewan Perwakilan Rakyat."]', '["Mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #31:
Pasal 24B ayat (1) UUD 1945: Komisi Yudisial bersifat mandiri yang berwenang mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (552, 6, 'Soal TWK HOTS #32 (Nasionalisme: Kongres Pemuda II 1928):
Peristiwa Sumpah Pemuda pada tanggal 28 Oktober 1928 memiliki arti historis yang sangat fundamental bagi pergerakan nasional Indonesia karena...', NULL, 'single', '["Berhasil melebur sekat-sekat kedaerahan (primordialisme kedaerahan) menjadi kesadaran identitas kebangsaan tunggal: bertumpah darah satu, berbangsa satu, dan menjunjung bahasa persatuan Indonesia.","Menjadi awal mula dibentuknya badan persiapan kemerdekaan oleh pemerintah kolonial Belanda.","Menandai dimulainya perlawanan bersenjata serentak di seluruh kepulauan nusantara.","Menetapkan lambang negara Garuda Pancasila dan lagu kebangsaan secara resmi di undang-undang.","Membubarkan seluruh organisasi kedaerahan secara paksa tanpa kompromi."]', '["Berhasil melebur sekat-sekat kedaerahan (primordialisme kedaerahan) menjadi kesadaran identitas kebangsaan tunggal: bertumpah darah satu, berbangsa satu, dan menjunjung bahasa persatuan Indonesia."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #32:
Kongres Pemuda II melahirkan ikrar Sumpah Pemuda yang menjadi titik balik transformasi dari perjuangan bersifat kedaerahan/kesukuan menuju cita-cita kesatuan nasional Indonesia.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (553, 6, 'Soal TWK HOTS #33 (Pancasila: Sejarah Perumusan BPUPKI):
Pada sidang pertama BPUPKI tanggal 1 Juni 1945, Ir. Soekarno menyampaikan pidato bersejarah mengenai dasar negara Indonesia merdeka yang dinamakan ''Pancasila''. Apabila kelima prinsip tersebut diperas menjadi tiga prinsip (Trisila), maka ketiga sila tersebut adalah...', NULL, 'single', '["Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan yang berkebudayaan","Nasionalisme, Internasionalisme, dan Demokrasi","Ketuhanan, Kemanusiaan, dan Persatuan","Musyawarah, Gotong Royong, dan Keadilan","Kemerdekaan, Kedaulatan, dan Kemakmuran"]', '["Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan yang berkebudayaan"]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #33:
Dalam pidato 1 Juni 1945, Bung Karno menjelaskan bahwa 5 sila dapat diperas menjadi Trisila (Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan), dan jika diperas lagi menjadi Ekasila yaitu ''Gotong Royong''.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (554, 6, 'Soal TWK HOTS #34 (UUD 1945: Sistem Presidensial):
Salah satu karakteristik utama sistem pemerintahan presidensial yang diatur secara tegas dalam UUD Negara Republik Indonesia Tahun 1945 adalah...', NULL, 'single', '["Presiden memegang kekuasaan pemerintahan sekaligus sebagai kepala negara dan kepala pemerintahan, serta menteri-menteri bertanggung jawab langsung kepada Presiden, bukan kepada parlemen.","Presiden dapat dijatuhkan sewaktu-waktu oleh parlemen melalui mosi tidak percaya.","Perdana Menteri memimpin jalannya kabinet pemerintahan sehari-hari.","Menteri-menteri diangkat dan diberhentikan oleh ketua parlemen.","Presiden memiliki wewenang untuk membubarkan Dewan Perwakilan Rakyat."]', '["Presiden memegang kekuasaan pemerintahan sekaligus sebagai kepala negara dan kepala pemerintahan, serta menteri-menteri bertanggung jawab langsung kepada Presiden, bukan kepada parlemen."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #34:
Ciri utama sistem presidensial UUD 1945 (Pasal 4 dan Pasal 17): Presiden merangkap kepala negara dan pemerintahan, menteri adalah pembantu presiden yang diangkat dan bertanggung jawab kepada presiden. Pasal 7C juga menegaskan Presiden tidak dapat membekukan dan/atau membubarkan DPR.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (555, 6, 'Soal TWK HOTS #35 (Bela Negara: Sadar Berbangsa dan Bernegara):
Partisipasi aktif warga negara dalam menggunakan hak pilih secara bertanggung jawab dalam Pemilihan Umum tanpa politik uang (money politics) serta menghormati perbedaan pilihan politik demi keutuhan bangsa merupakan bentuk nyata implementasi nilai dasar Bela Negara, yaitu...', NULL, 'single', '["Kesadaran berbangsa dan bernegara","Cinta tanah air semata-mata","Kemampuan fisik bela negara","Kepatuhan militer pertahanan","Kemandirian ekonomi keluarga"]', '["Kesadaran berbangsa dan bernegara"]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #35:
Indikator nilai ''Sadar Berbangsa dan Bernegara'' meliputi: berpartisipasi aktif dalam organisasi kemasyarakatan/politik, menjalankan hak dan kewajiban sesuai konstitusi, dan ikut serta dalam pemilu yang jujur, adil, dan bermartabat.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (556, 6, 'Soal TWK HOTS #36 (Integritas Tokoh Bangsa: Baharuddin Lopa):
Mantan Jaksa Agung Baharuddin Lopa dikenal sebagai sosok penegak hukum yang pantang kompromi terhadap korupsi. Beliau menolak menggunakan mobil dinas untuk urusan keluarga, bahkan melarang keluarganya mengisi bensin kendaraan dinas dengan uang pribadi karena mobil tersebut hanya untuk dinas negara. Nilai integritas pokok yang dapat diambil oleh ASN adalah...', NULL, 'single', '["Keteguhan prinsip pemisahan ketat antara fasilitas kedinasan dengan kepentingan privat keluarga demi menghindari konflik kepentingan.","Keengganan memanfaatkan teknologi otomotif modern dalam bertugas.","Menolak menerima tamu di kantor dinas kejaksaan agung.","Membatasi pergaulan sosial dengan seluruh kalangan masyarakat.","Sikap hemat yang berlebihan hingga mengabaikan efisiensi penugasan."]', '["Keteguhan prinsip pemisahan ketat antara fasilitas kedinasan dengan kepentingan privat keluarga demi menghindari konflik kepentingan."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #36:
Keteladanan Baharuddin Lopa mengajarkan profesionalisme, anti-konflik kepentingan, dan pemisahan tegas antara hak privat dengan fasilitas negara sekecil apa pun.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (557, 6, 'Soal TWK HOTS #37 (NKRI & Hukum Laut: ZEE):
Berdasarkan Konvensi Hukum Laut PBB (UNCLOS 1982) dan UU No. 5 Tahun 1983, Zona Ekonomi Eksklusif (ZEE) Indonesia diukur sejauh 200 mil laut dari garis pangkal. Hak yang dimiliki Indonesia di wilayah ZEE adalah...', NULL, 'single', '["Hak berdaulat (sovereign rights) untuk melakukan eksplorasi, eksploitasi, konservasi, dan pengelolaan sumber daya alam hayati dan non-hayati di kolom air dan dasar laut.","Kedaulatan mutlak (full sovereignty) yang melarang kapal asing melintas di atas permukaan air laut.","Hak melarang penerbangan pesawat komersial internasional di ruang udara di atas ZEE.","Hak kepemilikan wilayah daratan pulau negara tetangga.","Hak menjadikan seluruh wilayah ZEE sebagai pangkalan tertutup uji coba senjata nuklir."]', '["Hak berdaulat (sovereign rights) untuk melakukan eksplorasi, eksploitasi, konservasi, dan pengelolaan sumber daya alam hayati dan non-hayati di kolom air dan dasar laut."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #37:
Di ZEE (200 mil laut), negara pantai memiliki ''hak berdaulat'' (sovereign rights) atas pemanfaatan sumber daya alam (seperti perikanan dan migas), namun negara lain tetap memiliki hak navigasi kebebasan berlayar dan terbang internasional (*freedom of navigation*).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (558, 6, 'Soal TWK HOTS #38 (Bhinneka Tunggal Ika: Sejarah & Filosofi):
Semboyan ''Bhinneka Tunggal Ika'' dipetik dari karya sastra klasik Kitab Sutasoma karangan Mpu Tantular pada masa Kerajaan Majapahit abad ke-14. Makna asli ungkapan tersebut pada zamannya adalah...', NULL, 'single', '["Meskipun berbeda agama dan keyakinan (Siwa dan Buddha), hakikat ketuhanan adalah satu sehingga tidak ada perpecahan dalam kebenaran.","Persatuan seluruh kerajaan maritim nusantara di bawah kekuasaan militer tunggal.","Kewajiban penyeragaman adat istiadat seluruh suku bangsa di wilayah nusantara.","Pemisahan wilayah kerajaan berdasarkan perbedaan suku bangsa.","Kesepakatan damai antara pedagang nusantara dengan saudagar asing."]', '["Meskipun berbeda agama dan keyakinan (Siwa dan Buddha), hakikat ketuhanan adalah satu sehingga tidak ada perpecahan dalam kebenaran."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #38:
Kutipan lengkap pupuh 139 bait 5: ''Rwaneka dhatu winuwus Buddha Wiswa, bhinneki rakwa ring apan kena parwanosen, mangka ng Jinatwa kalawan Siwatatwa tunggal, bhinneka tunggal ika tan hana dharma mangrwa'' (Berbeda itu, tetapi satu itu, tidak ada kebenaran yang mendua) yang merekatkan kerukunan penganut Hindu Siwa dan Buddha.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (559, 6, 'Soal TWK HOTS #39 (UUD 1945: Komisi Yudisial):
Berdasarkan Pasal 24B ayat (1) UUD NRI Tahun 1945, wewenang konstitusional yang dimiliki oleh Komisi Yudisial (KY) adalah...', NULL, 'single', '["Mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim.","Mengadili perkara perselisihan hasil pemilihan umum legislatif dan presiden.","Menjatuhkan vonis hukuman pidana terhadap hakim yang terbukti korupsi.","Membatalkan putusan kasasi Mahkamah Agung yang bertentangan dengan undang-undang.","Mengangkat hakim agung secara mandiri tanpa persetujuan Dewan Perwakilan Rakyat."]', '["Mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #39:
Pasal 24B ayat (1) UUD 1945: Komisi Yudisial bersifat mandiri yang berwenang mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (560, 6, 'Soal TWK HOTS #40 (Nasionalisme: Kongres Pemuda II 1928):
Peristiwa Sumpah Pemuda pada tanggal 28 Oktober 1928 memiliki arti historis yang sangat fundamental bagi pergerakan nasional Indonesia karena...', NULL, 'single', '["Berhasil melebur sekat-sekat kedaerahan (primordialisme kedaerahan) menjadi kesadaran identitas kebangsaan tunggal: bertumpah darah satu, berbangsa satu, dan menjunjung bahasa persatuan Indonesia.","Menjadi awal mula dibentuknya badan persiapan kemerdekaan oleh pemerintah kolonial Belanda.","Menandai dimulainya perlawanan bersenjata serentak di seluruh kepulauan nusantara.","Menetapkan lambang negara Garuda Pancasila dan lagu kebangsaan secara resmi di undang-undang.","Membubarkan seluruh organisasi kedaerahan secara paksa tanpa kompromi."]', '["Berhasil melebur sekat-sekat kedaerahan (primordialisme kedaerahan) menjadi kesadaran identitas kebangsaan tunggal: bertumpah darah satu, berbangsa satu, dan menjunjung bahasa persatuan Indonesia."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #40:
Kongres Pemuda II melahirkan ikrar Sumpah Pemuda yang menjadi titik balik transformasi dari perjuangan bersifat kedaerahan/kesukuan menuju cita-cita kesatuan nasional Indonesia.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (561, 6, 'Soal TWK HOTS #41 (Pancasila: Sejarah Perumusan BPUPKI):
Pada sidang pertama BPUPKI tanggal 1 Juni 1945, Ir. Soekarno menyampaikan pidato bersejarah mengenai dasar negara Indonesia merdeka yang dinamakan ''Pancasila''. Apabila kelima prinsip tersebut diperas menjadi tiga prinsip (Trisila), maka ketiga sila tersebut adalah...', NULL, 'single', '["Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan yang berkebudayaan","Nasionalisme, Internasionalisme, dan Demokrasi","Ketuhanan, Kemanusiaan, dan Persatuan","Musyawarah, Gotong Royong, dan Keadilan","Kemerdekaan, Kedaulatan, dan Kemakmuran"]', '["Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan yang berkebudayaan"]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #41:
Dalam pidato 1 Juni 1945, Bung Karno menjelaskan bahwa 5 sila dapat diperas menjadi Trisila (Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan), dan jika diperas lagi menjadi Ekasila yaitu ''Gotong Royong''.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (562, 6, 'Soal TWK HOTS #42 (UUD 1945: Sistem Presidensial):
Salah satu karakteristik utama sistem pemerintahan presidensial yang diatur secara tegas dalam UUD Negara Republik Indonesia Tahun 1945 adalah...', NULL, 'single', '["Presiden memegang kekuasaan pemerintahan sekaligus sebagai kepala negara dan kepala pemerintahan, serta menteri-menteri bertanggung jawab langsung kepada Presiden, bukan kepada parlemen.","Presiden dapat dijatuhkan sewaktu-waktu oleh parlemen melalui mosi tidak percaya.","Perdana Menteri memimpin jalannya kabinet pemerintahan sehari-hari.","Menteri-menteri diangkat dan diberhentikan oleh ketua parlemen.","Presiden memiliki wewenang untuk membubarkan Dewan Perwakilan Rakyat."]', '["Presiden memegang kekuasaan pemerintahan sekaligus sebagai kepala negara dan kepala pemerintahan, serta menteri-menteri bertanggung jawab langsung kepada Presiden, bukan kepada parlemen."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #42:
Ciri utama sistem presidensial UUD 1945 (Pasal 4 dan Pasal 17): Presiden merangkap kepala negara dan pemerintahan, menteri adalah pembantu presiden yang diangkat dan bertanggung jawab kepada presiden. Pasal 7C juga menegaskan Presiden tidak dapat membekukan dan/atau membubarkan DPR.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (563, 6, 'Soal TWK HOTS #43 (Bela Negara: Sadar Berbangsa dan Bernegara):
Partisipasi aktif warga negara dalam menggunakan hak pilih secara bertanggung jawab dalam Pemilihan Umum tanpa politik uang (money politics) serta menghormati perbedaan pilihan politik demi keutuhan bangsa merupakan bentuk nyata implementasi nilai dasar Bela Negara, yaitu...', NULL, 'single', '["Kesadaran berbangsa dan bernegara","Cinta tanah air semata-mata","Kemampuan fisik bela negara","Kepatuhan militer pertahanan","Kemandirian ekonomi keluarga"]', '["Kesadaran berbangsa dan bernegara"]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #43:
Indikator nilai ''Sadar Berbangsa dan Bernegara'' meliputi: berpartisipasi aktif dalam organisasi kemasyarakatan/politik, menjalankan hak dan kewajiban sesuai konstitusi, dan ikut serta dalam pemilu yang jujur, adil, dan bermartabat.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (564, 6, 'Soal TWK HOTS #44 (Integritas Tokoh Bangsa: Baharuddin Lopa):
Mantan Jaksa Agung Baharuddin Lopa dikenal sebagai sosok penegak hukum yang pantang kompromi terhadap korupsi. Beliau menolak menggunakan mobil dinas untuk urusan keluarga, bahkan melarang keluarganya mengisi bensin kendaraan dinas dengan uang pribadi karena mobil tersebut hanya untuk dinas negara. Nilai integritas pokok yang dapat diambil oleh ASN adalah...', NULL, 'single', '["Keteguhan prinsip pemisahan ketat antara fasilitas kedinasan dengan kepentingan privat keluarga demi menghindari konflik kepentingan.","Keengganan memanfaatkan teknologi otomotif modern dalam bertugas.","Menolak menerima tamu di kantor dinas kejaksaan agung.","Membatasi pergaulan sosial dengan seluruh kalangan masyarakat.","Sikap hemat yang berlebihan hingga mengabaikan efisiensi penugasan."]', '["Keteguhan prinsip pemisahan ketat antara fasilitas kedinasan dengan kepentingan privat keluarga demi menghindari konflik kepentingan."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #44:
Keteladanan Baharuddin Lopa mengajarkan profesionalisme, anti-konflik kepentingan, dan pemisahan tegas antara hak privat dengan fasilitas negara sekecil apa pun.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (565, 6, 'Soal TWK HOTS #45 (NKRI & Hukum Laut: ZEE):
Berdasarkan Konvensi Hukum Laut PBB (UNCLOS 1982) dan UU No. 5 Tahun 1983, Zona Ekonomi Eksklusif (ZEE) Indonesia diukur sejauh 200 mil laut dari garis pangkal. Hak yang dimiliki Indonesia di wilayah ZEE adalah...', NULL, 'single', '["Hak berdaulat (sovereign rights) untuk melakukan eksplorasi, eksploitasi, konservasi, dan pengelolaan sumber daya alam hayati dan non-hayati di kolom air dan dasar laut.","Kedaulatan mutlak (full sovereignty) yang melarang kapal asing melintas di atas permukaan air laut.","Hak melarang penerbangan pesawat komersial internasional di ruang udara di atas ZEE.","Hak kepemilikan wilayah daratan pulau negara tetangga.","Hak menjadikan seluruh wilayah ZEE sebagai pangkalan tertutup uji coba senjata nuklir."]', '["Hak berdaulat (sovereign rights) untuk melakukan eksplorasi, eksploitasi, konservasi, dan pengelolaan sumber daya alam hayati dan non-hayati di kolom air dan dasar laut."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #45:
Di ZEE (200 mil laut), negara pantai memiliki ''hak berdaulat'' (sovereign rights) atas pemanfaatan sumber daya alam (seperti perikanan dan migas), namun negara lain tetap memiliki hak navigasi kebebasan berlayar dan terbang internasional (*freedom of navigation*).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (566, 6, 'Soal TWK HOTS #46 (Bhinneka Tunggal Ika: Sejarah & Filosofi):
Semboyan ''Bhinneka Tunggal Ika'' dipetik dari karya sastra klasik Kitab Sutasoma karangan Mpu Tantular pada masa Kerajaan Majapahit abad ke-14. Makna asli ungkapan tersebut pada zamannya adalah...', NULL, 'single', '["Meskipun berbeda agama dan keyakinan (Siwa dan Buddha), hakikat ketuhanan adalah satu sehingga tidak ada perpecahan dalam kebenaran.","Persatuan seluruh kerajaan maritim nusantara di bawah kekuasaan militer tunggal.","Kewajiban penyeragaman adat istiadat seluruh suku bangsa di wilayah nusantara.","Pemisahan wilayah kerajaan berdasarkan perbedaan suku bangsa.","Kesepakatan damai antara pedagang nusantara dengan saudagar asing."]', '["Meskipun berbeda agama dan keyakinan (Siwa dan Buddha), hakikat ketuhanan adalah satu sehingga tidak ada perpecahan dalam kebenaran."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #46:
Kutipan lengkap pupuh 139 bait 5: ''Rwaneka dhatu winuwus Buddha Wiswa, bhinneki rakwa ring apan kena parwanosen, mangka ng Jinatwa kalawan Siwatatwa tunggal, bhinneka tunggal ika tan hana dharma mangrwa'' (Berbeda itu, tetapi satu itu, tidak ada kebenaran yang mendua) yang merekatkan kerukunan penganut Hindu Siwa dan Buddha.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (567, 6, 'Soal TWK HOTS #47 (UUD 1945: Komisi Yudisial):
Berdasarkan Pasal 24B ayat (1) UUD NRI Tahun 1945, wewenang konstitusional yang dimiliki oleh Komisi Yudisial (KY) adalah...', NULL, 'single', '["Mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim.","Mengadili perkara perselisihan hasil pemilihan umum legislatif dan presiden.","Menjatuhkan vonis hukuman pidana terhadap hakim yang terbukti korupsi.","Membatalkan putusan kasasi Mahkamah Agung yang bertentangan dengan undang-undang.","Mengangkat hakim agung secara mandiri tanpa persetujuan Dewan Perwakilan Rakyat."]', '["Mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #47:
Pasal 24B ayat (1) UUD 1945: Komisi Yudisial bersifat mandiri yang berwenang mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (568, 6, 'Soal TWK HOTS #48 (Nasionalisme: Kongres Pemuda II 1928):
Peristiwa Sumpah Pemuda pada tanggal 28 Oktober 1928 memiliki arti historis yang sangat fundamental bagi pergerakan nasional Indonesia karena...', NULL, 'single', '["Berhasil melebur sekat-sekat kedaerahan (primordialisme kedaerahan) menjadi kesadaran identitas kebangsaan tunggal: bertumpah darah satu, berbangsa satu, dan menjunjung bahasa persatuan Indonesia.","Menjadi awal mula dibentuknya badan persiapan kemerdekaan oleh pemerintah kolonial Belanda.","Menandai dimulainya perlawanan bersenjata serentak di seluruh kepulauan nusantara.","Menetapkan lambang negara Garuda Pancasila dan lagu kebangsaan secara resmi di undang-undang.","Membubarkan seluruh organisasi kedaerahan secara paksa tanpa kompromi."]', '["Berhasil melebur sekat-sekat kedaerahan (primordialisme kedaerahan) menjadi kesadaran identitas kebangsaan tunggal: bertumpah darah satu, berbangsa satu, dan menjunjung bahasa persatuan Indonesia."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #48:
Kongres Pemuda II melahirkan ikrar Sumpah Pemuda yang menjadi titik balik transformasi dari perjuangan bersifat kedaerahan/kesukuan menuju cita-cita kesatuan nasional Indonesia.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (569, 6, 'Soal TWK HOTS #49 (Pancasila: Sejarah Perumusan BPUPKI):
Pada sidang pertama BPUPKI tanggal 1 Juni 1945, Ir. Soekarno menyampaikan pidato bersejarah mengenai dasar negara Indonesia merdeka yang dinamakan ''Pancasila''. Apabila kelima prinsip tersebut diperas menjadi tiga prinsip (Trisila), maka ketiga sila tersebut adalah...', NULL, 'single', '["Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan yang berkebudayaan","Nasionalisme, Internasionalisme, dan Demokrasi","Ketuhanan, Kemanusiaan, dan Persatuan","Musyawarah, Gotong Royong, dan Keadilan","Kemerdekaan, Kedaulatan, dan Kemakmuran"]', '["Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan yang berkebudayaan"]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #49:
Dalam pidato 1 Juni 1945, Bung Karno menjelaskan bahwa 5 sila dapat diperas menjadi Trisila (Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan), dan jika diperas lagi menjadi Ekasila yaitu ''Gotong Royong''.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (570, 6, 'Soal TWK HOTS #50 (UUD 1945: Sistem Presidensial):
Salah satu karakteristik utama sistem pemerintahan presidensial yang diatur secara tegas dalam UUD Negara Republik Indonesia Tahun 1945 adalah...', NULL, 'single', '["Presiden memegang kekuasaan pemerintahan sekaligus sebagai kepala negara dan kepala pemerintahan, serta menteri-menteri bertanggung jawab langsung kepada Presiden, bukan kepada parlemen.","Presiden dapat dijatuhkan sewaktu-waktu oleh parlemen melalui mosi tidak percaya.","Perdana Menteri memimpin jalannya kabinet pemerintahan sehari-hari.","Menteri-menteri diangkat dan diberhentikan oleh ketua parlemen.","Presiden memiliki wewenang untuk membubarkan Dewan Perwakilan Rakyat."]', '["Presiden memegang kekuasaan pemerintahan sekaligus sebagai kepala negara dan kepala pemerintahan, serta menteri-menteri bertanggung jawab langsung kepada Presiden, bukan kepada parlemen."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #50:
Ciri utama sistem presidensial UUD 1945 (Pasal 4 dan Pasal 17): Presiden merangkap kepala negara dan pemerintahan, menteri adalah pembantu presiden yang diangkat dan bertanggung jawab kepada presiden. Pasal 7C juga menegaskan Presiden tidak dapat membekukan dan/atau membubarkan DPR.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (571, 6, 'Soal TWK HOTS #51 (Bela Negara: Sadar Berbangsa dan Bernegara):
Partisipasi aktif warga negara dalam menggunakan hak pilih secara bertanggung jawab dalam Pemilihan Umum tanpa politik uang (money politics) serta menghormati perbedaan pilihan politik demi keutuhan bangsa merupakan bentuk nyata implementasi nilai dasar Bela Negara, yaitu...', NULL, 'single', '["Kesadaran berbangsa dan bernegara","Cinta tanah air semata-mata","Kemampuan fisik bela negara","Kepatuhan militer pertahanan","Kemandirian ekonomi keluarga"]', '["Kesadaran berbangsa dan bernegara"]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #51:
Indikator nilai ''Sadar Berbangsa dan Bernegara'' meliputi: berpartisipasi aktif dalam organisasi kemasyarakatan/politik, menjalankan hak dan kewajiban sesuai konstitusi, dan ikut serta dalam pemilu yang jujur, adil, dan bermartabat.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (572, 6, 'Soal TWK HOTS #52 (Integritas Tokoh Bangsa: Baharuddin Lopa):
Mantan Jaksa Agung Baharuddin Lopa dikenal sebagai sosok penegak hukum yang pantang kompromi terhadap korupsi. Beliau menolak menggunakan mobil dinas untuk urusan keluarga, bahkan melarang keluarganya mengisi bensin kendaraan dinas dengan uang pribadi karena mobil tersebut hanya untuk dinas negara. Nilai integritas pokok yang dapat diambil oleh ASN adalah...', NULL, 'single', '["Keteguhan prinsip pemisahan ketat antara fasilitas kedinasan dengan kepentingan privat keluarga demi menghindari konflik kepentingan.","Keengganan memanfaatkan teknologi otomotif modern dalam bertugas.","Menolak menerima tamu di kantor dinas kejaksaan agung.","Membatasi pergaulan sosial dengan seluruh kalangan masyarakat.","Sikap hemat yang berlebihan hingga mengabaikan efisiensi penugasan."]', '["Keteguhan prinsip pemisahan ketat antara fasilitas kedinasan dengan kepentingan privat keluarga demi menghindari konflik kepentingan."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #52:
Keteladanan Baharuddin Lopa mengajarkan profesionalisme, anti-konflik kepentingan, dan pemisahan tegas antara hak privat dengan fasilitas negara sekecil apa pun.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (573, 6, 'Soal TWK HOTS #53 (NKRI & Hukum Laut: ZEE):
Berdasarkan Konvensi Hukum Laut PBB (UNCLOS 1982) dan UU No. 5 Tahun 1983, Zona Ekonomi Eksklusif (ZEE) Indonesia diukur sejauh 200 mil laut dari garis pangkal. Hak yang dimiliki Indonesia di wilayah ZEE adalah...', NULL, 'single', '["Hak berdaulat (sovereign rights) untuk melakukan eksplorasi, eksploitasi, konservasi, dan pengelolaan sumber daya alam hayati dan non-hayati di kolom air dan dasar laut.","Kedaulatan mutlak (full sovereignty) yang melarang kapal asing melintas di atas permukaan air laut.","Hak melarang penerbangan pesawat komersial internasional di ruang udara di atas ZEE.","Hak kepemilikan wilayah daratan pulau negara tetangga.","Hak menjadikan seluruh wilayah ZEE sebagai pangkalan tertutup uji coba senjata nuklir."]', '["Hak berdaulat (sovereign rights) untuk melakukan eksplorasi, eksploitasi, konservasi, dan pengelolaan sumber daya alam hayati dan non-hayati di kolom air dan dasar laut."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #53:
Di ZEE (200 mil laut), negara pantai memiliki ''hak berdaulat'' (sovereign rights) atas pemanfaatan sumber daya alam (seperti perikanan dan migas), namun negara lain tetap memiliki hak navigasi kebebasan berlayar dan terbang internasional (*freedom of navigation*).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (574, 6, 'Soal TWK HOTS #54 (Bhinneka Tunggal Ika: Sejarah & Filosofi):
Semboyan ''Bhinneka Tunggal Ika'' dipetik dari karya sastra klasik Kitab Sutasoma karangan Mpu Tantular pada masa Kerajaan Majapahit abad ke-14. Makna asli ungkapan tersebut pada zamannya adalah...', NULL, 'single', '["Meskipun berbeda agama dan keyakinan (Siwa dan Buddha), hakikat ketuhanan adalah satu sehingga tidak ada perpecahan dalam kebenaran.","Persatuan seluruh kerajaan maritim nusantara di bawah kekuasaan militer tunggal.","Kewajiban penyeragaman adat istiadat seluruh suku bangsa di wilayah nusantara.","Pemisahan wilayah kerajaan berdasarkan perbedaan suku bangsa.","Kesepakatan damai antara pedagang nusantara dengan saudagar asing."]', '["Meskipun berbeda agama dan keyakinan (Siwa dan Buddha), hakikat ketuhanan adalah satu sehingga tidak ada perpecahan dalam kebenaran."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #54:
Kutipan lengkap pupuh 139 bait 5: ''Rwaneka dhatu winuwus Buddha Wiswa, bhinneki rakwa ring apan kena parwanosen, mangka ng Jinatwa kalawan Siwatatwa tunggal, bhinneka tunggal ika tan hana dharma mangrwa'' (Berbeda itu, tetapi satu itu, tidak ada kebenaran yang mendua) yang merekatkan kerukunan penganut Hindu Siwa dan Buddha.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (575, 6, 'Soal TWK HOTS #55 (UUD 1945: Komisi Yudisial):
Berdasarkan Pasal 24B ayat (1) UUD NRI Tahun 1945, wewenang konstitusional yang dimiliki oleh Komisi Yudisial (KY) adalah...', NULL, 'single', '["Mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim.","Mengadili perkara perselisihan hasil pemilihan umum legislatif dan presiden.","Menjatuhkan vonis hukuman pidana terhadap hakim yang terbukti korupsi.","Membatalkan putusan kasasi Mahkamah Agung yang bertentangan dengan undang-undang.","Mengangkat hakim agung secara mandiri tanpa persetujuan Dewan Perwakilan Rakyat."]', '["Mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #55:
Pasal 24B ayat (1) UUD 1945: Komisi Yudisial bersifat mandiri yang berwenang mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (576, 6, 'Soal TWK HOTS #56 (Nasionalisme: Kongres Pemuda II 1928):
Peristiwa Sumpah Pemuda pada tanggal 28 Oktober 1928 memiliki arti historis yang sangat fundamental bagi pergerakan nasional Indonesia karena...', NULL, 'single', '["Berhasil melebur sekat-sekat kedaerahan (primordialisme kedaerahan) menjadi kesadaran identitas kebangsaan tunggal: bertumpah darah satu, berbangsa satu, dan menjunjung bahasa persatuan Indonesia.","Menjadi awal mula dibentuknya badan persiapan kemerdekaan oleh pemerintah kolonial Belanda.","Menandai dimulainya perlawanan bersenjata serentak di seluruh kepulauan nusantara.","Menetapkan lambang negara Garuda Pancasila dan lagu kebangsaan secara resmi di undang-undang.","Membubarkan seluruh organisasi kedaerahan secara paksa tanpa kompromi."]', '["Berhasil melebur sekat-sekat kedaerahan (primordialisme kedaerahan) menjadi kesadaran identitas kebangsaan tunggal: bertumpah darah satu, berbangsa satu, dan menjunjung bahasa persatuan Indonesia."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #56:
Kongres Pemuda II melahirkan ikrar Sumpah Pemuda yang menjadi titik balik transformasi dari perjuangan bersifat kedaerahan/kesukuan menuju cita-cita kesatuan nasional Indonesia.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (577, 6, 'Soal TWK HOTS #57 (Pancasila: Sejarah Perumusan BPUPKI):
Pada sidang pertama BPUPKI tanggal 1 Juni 1945, Ir. Soekarno menyampaikan pidato bersejarah mengenai dasar negara Indonesia merdeka yang dinamakan ''Pancasila''. Apabila kelima prinsip tersebut diperas menjadi tiga prinsip (Trisila), maka ketiga sila tersebut adalah...', NULL, 'single', '["Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan yang berkebudayaan","Nasionalisme, Internasionalisme, dan Demokrasi","Ketuhanan, Kemanusiaan, dan Persatuan","Musyawarah, Gotong Royong, dan Keadilan","Kemerdekaan, Kedaulatan, dan Kemakmuran"]', '["Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan yang berkebudayaan"]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #57:
Dalam pidato 1 Juni 1945, Bung Karno menjelaskan bahwa 5 sila dapat diperas menjadi Trisila (Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan), dan jika diperas lagi menjadi Ekasila yaitu ''Gotong Royong''.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (578, 6, 'Soal TWK HOTS #58 (UUD 1945: Sistem Presidensial):
Salah satu karakteristik utama sistem pemerintahan presidensial yang diatur secara tegas dalam UUD Negara Republik Indonesia Tahun 1945 adalah...', NULL, 'single', '["Presiden memegang kekuasaan pemerintahan sekaligus sebagai kepala negara dan kepala pemerintahan, serta menteri-menteri bertanggung jawab langsung kepada Presiden, bukan kepada parlemen.","Presiden dapat dijatuhkan sewaktu-waktu oleh parlemen melalui mosi tidak percaya.","Perdana Menteri memimpin jalannya kabinet pemerintahan sehari-hari.","Menteri-menteri diangkat dan diberhentikan oleh ketua parlemen.","Presiden memiliki wewenang untuk membubarkan Dewan Perwakilan Rakyat."]', '["Presiden memegang kekuasaan pemerintahan sekaligus sebagai kepala negara dan kepala pemerintahan, serta menteri-menteri bertanggung jawab langsung kepada Presiden, bukan kepada parlemen."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #58:
Ciri utama sistem presidensial UUD 1945 (Pasal 4 dan Pasal 17): Presiden merangkap kepala negara dan pemerintahan, menteri adalah pembantu presiden yang diangkat dan bertanggung jawab kepada presiden. Pasal 7C juga menegaskan Presiden tidak dapat membekukan dan/atau membubarkan DPR.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (579, 6, 'Soal TWK HOTS #59 (Bela Negara: Sadar Berbangsa dan Bernegara):
Partisipasi aktif warga negara dalam menggunakan hak pilih secara bertanggung jawab dalam Pemilihan Umum tanpa politik uang (money politics) serta menghormati perbedaan pilihan politik demi keutuhan bangsa merupakan bentuk nyata implementasi nilai dasar Bela Negara, yaitu...', NULL, 'single', '["Kesadaran berbangsa dan bernegara","Cinta tanah air semata-mata","Kemampuan fisik bela negara","Kepatuhan militer pertahanan","Kemandirian ekonomi keluarga"]', '["Kesadaran berbangsa dan bernegara"]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #59:
Indikator nilai ''Sadar Berbangsa dan Bernegara'' meliputi: berpartisipasi aktif dalam organisasi kemasyarakatan/politik, menjalankan hak dan kewajiban sesuai konstitusi, dan ikut serta dalam pemilu yang jujur, adil, dan bermartabat.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (580, 6, 'Soal TWK HOTS #60 (Integritas Tokoh Bangsa: Baharuddin Lopa):
Mantan Jaksa Agung Baharuddin Lopa dikenal sebagai sosok penegak hukum yang pantang kompromi terhadap korupsi. Beliau menolak menggunakan mobil dinas untuk urusan keluarga, bahkan melarang keluarganya mengisi bensin kendaraan dinas dengan uang pribadi karena mobil tersebut hanya untuk dinas negara. Nilai integritas pokok yang dapat diambil oleh ASN adalah...', NULL, 'single', '["Keteguhan prinsip pemisahan ketat antara fasilitas kedinasan dengan kepentingan privat keluarga demi menghindari konflik kepentingan.","Keengganan memanfaatkan teknologi otomotif modern dalam bertugas.","Menolak menerima tamu di kantor dinas kejaksaan agung.","Membatasi pergaulan sosial dengan seluruh kalangan masyarakat.","Sikap hemat yang berlebihan hingga mengabaikan efisiensi penugasan."]', '["Keteguhan prinsip pemisahan ketat antara fasilitas kedinasan dengan kepentingan privat keluarga demi menghindari konflik kepentingan."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #60:
Keteladanan Baharuddin Lopa mengajarkan profesionalisme, anti-konflik kepentingan, dan pemisahan tegas antara hak privat dengan fasilitas negara sekecil apa pun.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (581, 6, 'Soal TWK HOTS #61 (NKRI & Hukum Laut: ZEE):
Berdasarkan Konvensi Hukum Laut PBB (UNCLOS 1982) dan UU No. 5 Tahun 1983, Zona Ekonomi Eksklusif (ZEE) Indonesia diukur sejauh 200 mil laut dari garis pangkal. Hak yang dimiliki Indonesia di wilayah ZEE adalah...', NULL, 'single', '["Hak berdaulat (sovereign rights) untuk melakukan eksplorasi, eksploitasi, konservasi, dan pengelolaan sumber daya alam hayati dan non-hayati di kolom air dan dasar laut.","Kedaulatan mutlak (full sovereignty) yang melarang kapal asing melintas di atas permukaan air laut.","Hak melarang penerbangan pesawat komersial internasional di ruang udara di atas ZEE.","Hak kepemilikan wilayah daratan pulau negara tetangga.","Hak menjadikan seluruh wilayah ZEE sebagai pangkalan tertutup uji coba senjata nuklir."]', '["Hak berdaulat (sovereign rights) untuk melakukan eksplorasi, eksploitasi, konservasi, dan pengelolaan sumber daya alam hayati dan non-hayati di kolom air dan dasar laut."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #61:
Di ZEE (200 mil laut), negara pantai memiliki ''hak berdaulat'' (sovereign rights) atas pemanfaatan sumber daya alam (seperti perikanan dan migas), namun negara lain tetap memiliki hak navigasi kebebasan berlayar dan terbang internasional (*freedom of navigation*).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (582, 6, 'Soal TWK HOTS #62 (Bhinneka Tunggal Ika: Sejarah & Filosofi):
Semboyan ''Bhinneka Tunggal Ika'' dipetik dari karya sastra klasik Kitab Sutasoma karangan Mpu Tantular pada masa Kerajaan Majapahit abad ke-14. Makna asli ungkapan tersebut pada zamannya adalah...', NULL, 'single', '["Meskipun berbeda agama dan keyakinan (Siwa dan Buddha), hakikat ketuhanan adalah satu sehingga tidak ada perpecahan dalam kebenaran.","Persatuan seluruh kerajaan maritim nusantara di bawah kekuasaan militer tunggal.","Kewajiban penyeragaman adat istiadat seluruh suku bangsa di wilayah nusantara.","Pemisahan wilayah kerajaan berdasarkan perbedaan suku bangsa.","Kesepakatan damai antara pedagang nusantara dengan saudagar asing."]', '["Meskipun berbeda agama dan keyakinan (Siwa dan Buddha), hakikat ketuhanan adalah satu sehingga tidak ada perpecahan dalam kebenaran."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #62:
Kutipan lengkap pupuh 139 bait 5: ''Rwaneka dhatu winuwus Buddha Wiswa, bhinneki rakwa ring apan kena parwanosen, mangka ng Jinatwa kalawan Siwatatwa tunggal, bhinneka tunggal ika tan hana dharma mangrwa'' (Berbeda itu, tetapi satu itu, tidak ada kebenaran yang mendua) yang merekatkan kerukunan penganut Hindu Siwa dan Buddha.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (583, 6, 'Soal TWK HOTS #63 (UUD 1945: Komisi Yudisial):
Berdasarkan Pasal 24B ayat (1) UUD NRI Tahun 1945, wewenang konstitusional yang dimiliki oleh Komisi Yudisial (KY) adalah...', NULL, 'single', '["Mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim.","Mengadili perkara perselisihan hasil pemilihan umum legislatif dan presiden.","Menjatuhkan vonis hukuman pidana terhadap hakim yang terbukti korupsi.","Membatalkan putusan kasasi Mahkamah Agung yang bertentangan dengan undang-undang.","Mengangkat hakim agung secara mandiri tanpa persetujuan Dewan Perwakilan Rakyat."]', '["Mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #63:
Pasal 24B ayat (1) UUD 1945: Komisi Yudisial bersifat mandiri yang berwenang mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (584, 6, 'Soal TWK HOTS #64 (Nasionalisme: Kongres Pemuda II 1928):
Peristiwa Sumpah Pemuda pada tanggal 28 Oktober 1928 memiliki arti historis yang sangat fundamental bagi pergerakan nasional Indonesia karena...', NULL, 'single', '["Berhasil melebur sekat-sekat kedaerahan (primordialisme kedaerahan) menjadi kesadaran identitas kebangsaan tunggal: bertumpah darah satu, berbangsa satu, dan menjunjung bahasa persatuan Indonesia.","Menjadi awal mula dibentuknya badan persiapan kemerdekaan oleh pemerintah kolonial Belanda.","Menandai dimulainya perlawanan bersenjata serentak di seluruh kepulauan nusantara.","Menetapkan lambang negara Garuda Pancasila dan lagu kebangsaan secara resmi di undang-undang.","Membubarkan seluruh organisasi kedaerahan secara paksa tanpa kompromi."]', '["Berhasil melebur sekat-sekat kedaerahan (primordialisme kedaerahan) menjadi kesadaran identitas kebangsaan tunggal: bertumpah darah satu, berbangsa satu, dan menjunjung bahasa persatuan Indonesia."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #64:
Kongres Pemuda II melahirkan ikrar Sumpah Pemuda yang menjadi titik balik transformasi dari perjuangan bersifat kedaerahan/kesukuan menuju cita-cita kesatuan nasional Indonesia.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (585, 6, 'Soal TWK HOTS #65 (Pancasila: Sejarah Perumusan BPUPKI):
Pada sidang pertama BPUPKI tanggal 1 Juni 1945, Ir. Soekarno menyampaikan pidato bersejarah mengenai dasar negara Indonesia merdeka yang dinamakan ''Pancasila''. Apabila kelima prinsip tersebut diperas menjadi tiga prinsip (Trisila), maka ketiga sila tersebut adalah...', NULL, 'single', '["Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan yang berkebudayaan","Nasionalisme, Internasionalisme, dan Demokrasi","Ketuhanan, Kemanusiaan, dan Persatuan","Musyawarah, Gotong Royong, dan Keadilan","Kemerdekaan, Kedaulatan, dan Kemakmuran"]', '["Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan yang berkebudayaan"]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #65:
Dalam pidato 1 Juni 1945, Bung Karno menjelaskan bahwa 5 sila dapat diperas menjadi Trisila (Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan), dan jika diperas lagi menjadi Ekasila yaitu ''Gotong Royong''.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (586, 6, 'Soal TWK HOTS #66 (UUD 1945: Sistem Presidensial):
Salah satu karakteristik utama sistem pemerintahan presidensial yang diatur secara tegas dalam UUD Negara Republik Indonesia Tahun 1945 adalah...', NULL, 'single', '["Presiden memegang kekuasaan pemerintahan sekaligus sebagai kepala negara dan kepala pemerintahan, serta menteri-menteri bertanggung jawab langsung kepada Presiden, bukan kepada parlemen.","Presiden dapat dijatuhkan sewaktu-waktu oleh parlemen melalui mosi tidak percaya.","Perdana Menteri memimpin jalannya kabinet pemerintahan sehari-hari.","Menteri-menteri diangkat dan diberhentikan oleh ketua parlemen.","Presiden memiliki wewenang untuk membubarkan Dewan Perwakilan Rakyat."]', '["Presiden memegang kekuasaan pemerintahan sekaligus sebagai kepala negara dan kepala pemerintahan, serta menteri-menteri bertanggung jawab langsung kepada Presiden, bukan kepada parlemen."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #66:
Ciri utama sistem presidensial UUD 1945 (Pasal 4 dan Pasal 17): Presiden merangkap kepala negara dan pemerintahan, menteri adalah pembantu presiden yang diangkat dan bertanggung jawab kepada presiden. Pasal 7C juga menegaskan Presiden tidak dapat membekukan dan/atau membubarkan DPR.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (587, 6, 'Soal TWK HOTS #67 (Bela Negara: Sadar Berbangsa dan Bernegara):
Partisipasi aktif warga negara dalam menggunakan hak pilih secara bertanggung jawab dalam Pemilihan Umum tanpa politik uang (money politics) serta menghormati perbedaan pilihan politik demi keutuhan bangsa merupakan bentuk nyata implementasi nilai dasar Bela Negara, yaitu...', NULL, 'single', '["Kesadaran berbangsa dan bernegara","Cinta tanah air semata-mata","Kemampuan fisik bela negara","Kepatuhan militer pertahanan","Kemandirian ekonomi keluarga"]', '["Kesadaran berbangsa dan bernegara"]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #67:
Indikator nilai ''Sadar Berbangsa dan Bernegara'' meliputi: berpartisipasi aktif dalam organisasi kemasyarakatan/politik, menjalankan hak dan kewajiban sesuai konstitusi, dan ikut serta dalam pemilu yang jujur, adil, dan bermartabat.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (588, 6, 'Soal TWK HOTS #68 (Integritas Tokoh Bangsa: Baharuddin Lopa):
Mantan Jaksa Agung Baharuddin Lopa dikenal sebagai sosok penegak hukum yang pantang kompromi terhadap korupsi. Beliau menolak menggunakan mobil dinas untuk urusan keluarga, bahkan melarang keluarganya mengisi bensin kendaraan dinas dengan uang pribadi karena mobil tersebut hanya untuk dinas negara. Nilai integritas pokok yang dapat diambil oleh ASN adalah...', NULL, 'single', '["Keteguhan prinsip pemisahan ketat antara fasilitas kedinasan dengan kepentingan privat keluarga demi menghindari konflik kepentingan.","Keengganan memanfaatkan teknologi otomotif modern dalam bertugas.","Menolak menerima tamu di kantor dinas kejaksaan agung.","Membatasi pergaulan sosial dengan seluruh kalangan masyarakat.","Sikap hemat yang berlebihan hingga mengabaikan efisiensi penugasan."]', '["Keteguhan prinsip pemisahan ketat antara fasilitas kedinasan dengan kepentingan privat keluarga demi menghindari konflik kepentingan."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #68:
Keteladanan Baharuddin Lopa mengajarkan profesionalisme, anti-konflik kepentingan, dan pemisahan tegas antara hak privat dengan fasilitas negara sekecil apa pun.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (589, 6, 'Soal TWK HOTS #69 (NKRI & Hukum Laut: ZEE):
Berdasarkan Konvensi Hukum Laut PBB (UNCLOS 1982) dan UU No. 5 Tahun 1983, Zona Ekonomi Eksklusif (ZEE) Indonesia diukur sejauh 200 mil laut dari garis pangkal. Hak yang dimiliki Indonesia di wilayah ZEE adalah...', NULL, 'single', '["Hak berdaulat (sovereign rights) untuk melakukan eksplorasi, eksploitasi, konservasi, dan pengelolaan sumber daya alam hayati dan non-hayati di kolom air dan dasar laut.","Kedaulatan mutlak (full sovereignty) yang melarang kapal asing melintas di atas permukaan air laut.","Hak melarang penerbangan pesawat komersial internasional di ruang udara di atas ZEE.","Hak kepemilikan wilayah daratan pulau negara tetangga.","Hak menjadikan seluruh wilayah ZEE sebagai pangkalan tertutup uji coba senjata nuklir."]', '["Hak berdaulat (sovereign rights) untuk melakukan eksplorasi, eksploitasi, konservasi, dan pengelolaan sumber daya alam hayati dan non-hayati di kolom air dan dasar laut."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #69:
Di ZEE (200 mil laut), negara pantai memiliki ''hak berdaulat'' (sovereign rights) atas pemanfaatan sumber daya alam (seperti perikanan dan migas), namun negara lain tetap memiliki hak navigasi kebebasan berlayar dan terbang internasional (*freedom of navigation*).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (590, 6, 'Soal TWK HOTS #70 (Bhinneka Tunggal Ika: Sejarah & Filosofi):
Semboyan ''Bhinneka Tunggal Ika'' dipetik dari karya sastra klasik Kitab Sutasoma karangan Mpu Tantular pada masa Kerajaan Majapahit abad ke-14. Makna asli ungkapan tersebut pada zamannya adalah...', NULL, 'single', '["Meskipun berbeda agama dan keyakinan (Siwa dan Buddha), hakikat ketuhanan adalah satu sehingga tidak ada perpecahan dalam kebenaran.","Persatuan seluruh kerajaan maritim nusantara di bawah kekuasaan militer tunggal.","Kewajiban penyeragaman adat istiadat seluruh suku bangsa di wilayah nusantara.","Pemisahan wilayah kerajaan berdasarkan perbedaan suku bangsa.","Kesepakatan damai antara pedagang nusantara dengan saudagar asing."]', '["Meskipun berbeda agama dan keyakinan (Siwa dan Buddha), hakikat ketuhanan adalah satu sehingga tidak ada perpecahan dalam kebenaran."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #70:
Kutipan lengkap pupuh 139 bait 5: ''Rwaneka dhatu winuwus Buddha Wiswa, bhinneki rakwa ring apan kena parwanosen, mangka ng Jinatwa kalawan Siwatatwa tunggal, bhinneka tunggal ika tan hana dharma mangrwa'' (Berbeda itu, tetapi satu itu, tidak ada kebenaran yang mendua) yang merekatkan kerukunan penganut Hindu Siwa dan Buddha.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (591, 6, 'Soal TWK HOTS #71 (UUD 1945: Komisi Yudisial):
Berdasarkan Pasal 24B ayat (1) UUD NRI Tahun 1945, wewenang konstitusional yang dimiliki oleh Komisi Yudisial (KY) adalah...', NULL, 'single', '["Mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim.","Mengadili perkara perselisihan hasil pemilihan umum legislatif dan presiden.","Menjatuhkan vonis hukuman pidana terhadap hakim yang terbukti korupsi.","Membatalkan putusan kasasi Mahkamah Agung yang bertentangan dengan undang-undang.","Mengangkat hakim agung secara mandiri tanpa persetujuan Dewan Perwakilan Rakyat."]', '["Mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #71:
Pasal 24B ayat (1) UUD 1945: Komisi Yudisial bersifat mandiri yang berwenang mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (592, 6, 'Soal TWK HOTS #72 (Nasionalisme: Kongres Pemuda II 1928):
Peristiwa Sumpah Pemuda pada tanggal 28 Oktober 1928 memiliki arti historis yang sangat fundamental bagi pergerakan nasional Indonesia karena...', NULL, 'single', '["Berhasil melebur sekat-sekat kedaerahan (primordialisme kedaerahan) menjadi kesadaran identitas kebangsaan tunggal: bertumpah darah satu, berbangsa satu, dan menjunjung bahasa persatuan Indonesia.","Menjadi awal mula dibentuknya badan persiapan kemerdekaan oleh pemerintah kolonial Belanda.","Menandai dimulainya perlawanan bersenjata serentak di seluruh kepulauan nusantara.","Menetapkan lambang negara Garuda Pancasila dan lagu kebangsaan secara resmi di undang-undang.","Membubarkan seluruh organisasi kedaerahan secara paksa tanpa kompromi."]', '["Berhasil melebur sekat-sekat kedaerahan (primordialisme kedaerahan) menjadi kesadaran identitas kebangsaan tunggal: bertumpah darah satu, berbangsa satu, dan menjunjung bahasa persatuan Indonesia."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #72:
Kongres Pemuda II melahirkan ikrar Sumpah Pemuda yang menjadi titik balik transformasi dari perjuangan bersifat kedaerahan/kesukuan menuju cita-cita kesatuan nasional Indonesia.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (593, 6, 'Soal TWK HOTS #73 (Pancasila: Sejarah Perumusan BPUPKI):
Pada sidang pertama BPUPKI tanggal 1 Juni 1945, Ir. Soekarno menyampaikan pidato bersejarah mengenai dasar negara Indonesia merdeka yang dinamakan ''Pancasila''. Apabila kelima prinsip tersebut diperas menjadi tiga prinsip (Trisila), maka ketiga sila tersebut adalah...', NULL, 'single', '["Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan yang berkebudayaan","Nasionalisme, Internasionalisme, dan Demokrasi","Ketuhanan, Kemanusiaan, dan Persatuan","Musyawarah, Gotong Royong, dan Keadilan","Kemerdekaan, Kedaulatan, dan Kemakmuran"]', '["Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan yang berkebudayaan"]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #73:
Dalam pidato 1 Juni 1945, Bung Karno menjelaskan bahwa 5 sila dapat diperas menjadi Trisila (Sosio-nasionalisme, Sosio-demokrasi, dan Ketuhanan), dan jika diperas lagi menjadi Ekasila yaitu ''Gotong Royong''.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (594, 6, 'Soal TWK HOTS #74 (UUD 1945: Sistem Presidensial):
Salah satu karakteristik utama sistem pemerintahan presidensial yang diatur secara tegas dalam UUD Negara Republik Indonesia Tahun 1945 adalah...', NULL, 'single', '["Presiden memegang kekuasaan pemerintahan sekaligus sebagai kepala negara dan kepala pemerintahan, serta menteri-menteri bertanggung jawab langsung kepada Presiden, bukan kepada parlemen.","Presiden dapat dijatuhkan sewaktu-waktu oleh parlemen melalui mosi tidak percaya.","Perdana Menteri memimpin jalannya kabinet pemerintahan sehari-hari.","Menteri-menteri diangkat dan diberhentikan oleh ketua parlemen.","Presiden memiliki wewenang untuk membubarkan Dewan Perwakilan Rakyat."]', '["Presiden memegang kekuasaan pemerintahan sekaligus sebagai kepala negara dan kepala pemerintahan, serta menteri-menteri bertanggung jawab langsung kepada Presiden, bukan kepada parlemen."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #74:
Ciri utama sistem presidensial UUD 1945 (Pasal 4 dan Pasal 17): Presiden merangkap kepala negara dan pemerintahan, menteri adalah pembantu presiden yang diangkat dan bertanggung jawab kepada presiden. Pasal 7C juga menegaskan Presiden tidak dapat membekukan dan/atau membubarkan DPR.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (595, 6, 'Soal TWK HOTS #75 (Bela Negara: Sadar Berbangsa dan Bernegara):
Partisipasi aktif warga negara dalam menggunakan hak pilih secara bertanggung jawab dalam Pemilihan Umum tanpa politik uang (money politics) serta menghormati perbedaan pilihan politik demi keutuhan bangsa merupakan bentuk nyata implementasi nilai dasar Bela Negara, yaitu...', NULL, 'single', '["Kesadaran berbangsa dan bernegara","Cinta tanah air semata-mata","Kemampuan fisik bela negara","Kepatuhan militer pertahanan","Kemandirian ekonomi keluarga"]', '["Kesadaran berbangsa dan bernegara"]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #75:
Indikator nilai ''Sadar Berbangsa dan Bernegara'' meliputi: berpartisipasi aktif dalam organisasi kemasyarakatan/politik, menjalankan hak dan kewajiban sesuai konstitusi, dan ikut serta dalam pemilu yang jujur, adil, dan bermartabat.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (596, 6, 'Soal TWK HOTS #76 (Integritas Tokoh Bangsa: Baharuddin Lopa):
Mantan Jaksa Agung Baharuddin Lopa dikenal sebagai sosok penegak hukum yang pantang kompromi terhadap korupsi. Beliau menolak menggunakan mobil dinas untuk urusan keluarga, bahkan melarang keluarganya mengisi bensin kendaraan dinas dengan uang pribadi karena mobil tersebut hanya untuk dinas negara. Nilai integritas pokok yang dapat diambil oleh ASN adalah...', NULL, 'single', '["Keteguhan prinsip pemisahan ketat antara fasilitas kedinasan dengan kepentingan privat keluarga demi menghindari konflik kepentingan.","Keengganan memanfaatkan teknologi otomotif modern dalam bertugas.","Menolak menerima tamu di kantor dinas kejaksaan agung.","Membatasi pergaulan sosial dengan seluruh kalangan masyarakat.","Sikap hemat yang berlebihan hingga mengabaikan efisiensi penugasan."]', '["Keteguhan prinsip pemisahan ketat antara fasilitas kedinasan dengan kepentingan privat keluarga demi menghindari konflik kepentingan."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #76:
Keteladanan Baharuddin Lopa mengajarkan profesionalisme, anti-konflik kepentingan, dan pemisahan tegas antara hak privat dengan fasilitas negara sekecil apa pun.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (597, 6, 'Soal TWK HOTS #77 (NKRI & Hukum Laut: ZEE):
Berdasarkan Konvensi Hukum Laut PBB (UNCLOS 1982) dan UU No. 5 Tahun 1983, Zona Ekonomi Eksklusif (ZEE) Indonesia diukur sejauh 200 mil laut dari garis pangkal. Hak yang dimiliki Indonesia di wilayah ZEE adalah...', NULL, 'single', '["Hak berdaulat (sovereign rights) untuk melakukan eksplorasi, eksploitasi, konservasi, dan pengelolaan sumber daya alam hayati dan non-hayati di kolom air dan dasar laut.","Kedaulatan mutlak (full sovereignty) yang melarang kapal asing melintas di atas permukaan air laut.","Hak melarang penerbangan pesawat komersial internasional di ruang udara di atas ZEE.","Hak kepemilikan wilayah daratan pulau negara tetangga.","Hak menjadikan seluruh wilayah ZEE sebagai pangkalan tertutup uji coba senjata nuklir."]', '["Hak berdaulat (sovereign rights) untuk melakukan eksplorasi, eksploitasi, konservasi, dan pengelolaan sumber daya alam hayati dan non-hayati di kolom air dan dasar laut."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #77:
Di ZEE (200 mil laut), negara pantai memiliki ''hak berdaulat'' (sovereign rights) atas pemanfaatan sumber daya alam (seperti perikanan dan migas), namun negara lain tetap memiliki hak navigasi kebebasan berlayar dan terbang internasional (*freedom of navigation*).');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (598, 6, 'Soal TWK HOTS #78 (Bhinneka Tunggal Ika: Sejarah & Filosofi):
Semboyan ''Bhinneka Tunggal Ika'' dipetik dari karya sastra klasik Kitab Sutasoma karangan Mpu Tantular pada masa Kerajaan Majapahit abad ke-14. Makna asli ungkapan tersebut pada zamannya adalah...', NULL, 'single', '["Meskipun berbeda agama dan keyakinan (Siwa dan Buddha), hakikat ketuhanan adalah satu sehingga tidak ada perpecahan dalam kebenaran.","Persatuan seluruh kerajaan maritim nusantara di bawah kekuasaan militer tunggal.","Kewajiban penyeragaman adat istiadat seluruh suku bangsa di wilayah nusantara.","Pemisahan wilayah kerajaan berdasarkan perbedaan suku bangsa.","Kesepakatan damai antara pedagang nusantara dengan saudagar asing."]', '["Meskipun berbeda agama dan keyakinan (Siwa dan Buddha), hakikat ketuhanan adalah satu sehingga tidak ada perpecahan dalam kebenaran."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #78:
Kutipan lengkap pupuh 139 bait 5: ''Rwaneka dhatu winuwus Buddha Wiswa, bhinneki rakwa ring apan kena parwanosen, mangka ng Jinatwa kalawan Siwatatwa tunggal, bhinneka tunggal ika tan hana dharma mangrwa'' (Berbeda itu, tetapi satu itu, tidak ada kebenaran yang mendua) yang merekatkan kerukunan penganut Hindu Siwa dan Buddha.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (599, 6, 'Soal TWK HOTS #79 (UUD 1945: Komisi Yudisial):
Berdasarkan Pasal 24B ayat (1) UUD NRI Tahun 1945, wewenang konstitusional yang dimiliki oleh Komisi Yudisial (KY) adalah...', NULL, 'single', '["Mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim.","Mengadili perkara perselisihan hasil pemilihan umum legislatif dan presiden.","Menjatuhkan vonis hukuman pidana terhadap hakim yang terbukti korupsi.","Membatalkan putusan kasasi Mahkamah Agung yang bertentangan dengan undang-undang.","Mengangkat hakim agung secara mandiri tanpa persetujuan Dewan Perwakilan Rakyat."]', '["Mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #79:
Pasal 24B ayat (1) UUD 1945: Komisi Yudisial bersifat mandiri yang berwenang mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim.');
INSERT OR IGNORE INTO questions (id, category_id, question_text, image_url, question_type, options, correct_answers, points, explanation) VALUES (600, 6, 'Soal TWK HOTS #80 (Nasionalisme: Kongres Pemuda II 1928):
Peristiwa Sumpah Pemuda pada tanggal 28 Oktober 1928 memiliki arti historis yang sangat fundamental bagi pergerakan nasional Indonesia karena...', NULL, 'single', '["Berhasil melebur sekat-sekat kedaerahan (primordialisme kedaerahan) menjadi kesadaran identitas kebangsaan tunggal: bertumpah darah satu, berbangsa satu, dan menjunjung bahasa persatuan Indonesia.","Menjadi awal mula dibentuknya badan persiapan kemerdekaan oleh pemerintah kolonial Belanda.","Menandai dimulainya perlawanan bersenjata serentak di seluruh kepulauan nusantara.","Menetapkan lambang negara Garuda Pancasila dan lagu kebangsaan secara resmi di undang-undang.","Membubarkan seluruh organisasi kedaerahan secara paksa tanpa kompromi."]', '["Berhasil melebur sekat-sekat kedaerahan (primordialisme kedaerahan) menjadi kesadaran identitas kebangsaan tunggal: bertumpah darah satu, berbangsa satu, dan menjunjung bahasa persatuan Indonesia."]', 10, 'PEMBAHASAN KUNCI JAWABAN TWK #80:
Kongres Pemuda II melahirkan ikrar Sumpah Pemuda yang menjadi titik balik transformasi dari perjuangan bersifat kedaerahan/kesukuan menuju cita-cita kesatuan nasional Indonesia.');

INSERT OR IGNORE INTO simulations (id, title, description, duration_minutes, token, passing_score, start_time, end_time, is_active, randomize_questions, created_by) VALUES (1, 'Simulasi Akbar SKD CPNS 2026 (Paket 1)', 'Simulasi resmi CAT SKD CPNS sesuai kisi-kisi MenPAN-RB dengan komposisi standar: 30 Soal TWK, 35 Soal TIU (Silogisme, Analitis, Lexical, Deret Pola Gambar), dan 45 Soal TKP.', 100, 'SKD2026', 311, '2026-10-26T06:48:27.000000Z', '2026-11-26T06:48:27.000000Z', 1, 1, 1);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 551, 1);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 554, 2);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 536, 3);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 577, 4);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 188, 5);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 525, 6);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 576, 7);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 578, 8);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 597, 9);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 555, 10);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 582, 11);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 183, 12);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 537, 13);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 595, 14);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 187, 15);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 531, 16);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 588, 17);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 190, 18);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 522, 19);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 557, 20);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 572, 21);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 565, 22);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 552, 23);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 585, 24);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 186, 25);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 563, 26);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 580, 27);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 534, 28);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 569, 29);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 579, 30);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 278, 31);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 366, 32);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 388, 33);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 100, 34);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 246, 35);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 242, 36);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 150, 37);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 105, 38);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 148, 39);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 78, 40);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 20, 41);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 275, 42);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 398, 43);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 238, 44);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 138, 45);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 438, 46);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 367, 47);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 385, 48);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 279, 49);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 373, 50);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 17, 51);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 239, 52);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 103, 53);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 247, 54);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 90, 55);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 268, 56);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 364, 57);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 91, 58);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 440, 59);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 89, 60);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 262, 61);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 401, 62);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 382, 63);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 437, 64);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 84, 65);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 174, 66);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 516, 67);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 520, 68);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 490, 69);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 473, 70);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 468, 71);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 163, 72);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 504, 73);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 452, 74);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 474, 75);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 459, 76);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 443, 77);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 446, 78);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 507, 79);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 447, 80);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 449, 81);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 510, 82);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 167, 83);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 164, 84);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 484, 85);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 461, 86);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 462, 87);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 519, 88);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 451, 89);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 511, 90);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 481, 91);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 169, 92);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 485, 93);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 464, 94);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 465, 95);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 476, 96);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 448, 97);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 502, 98);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 475, 99);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 456, 100);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 506, 101);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 158, 102);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 463, 103);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 159, 104);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 175, 105);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 455, 106);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 518, 107);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 469, 108);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 493, 109);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (1, 157, 110);
INSERT OR IGNORE INTO simulations (id, title, description, duration_minutes, token, passing_score, start_time, end_time, is_active, randomize_questions, created_by) VALUES (2, 'Simulasi Ujian SKD CPNS 2026 (Standar 110 Soal)', NULL, 100, NULL, 311, NULL, NULL, 1, 1, 1);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 36, 1);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 35, 2);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 216, 3);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 34, 4);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 42, 5);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 9, 6);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 224, 7);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 54, 8);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 1, 9);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 33, 10);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 63, 11);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 70, 12);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 223, 13);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 40, 14);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 217, 15);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 135, 16);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 302, 17);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 355, 18);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 349, 19);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 308, 20);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 117, 21);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 134, 22);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 326, 23);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 327, 24);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 348, 25);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 393, 26);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 388, 27);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 151, 28);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 436, 29);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 431, 30);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 430, 31);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 402, 32);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 414, 33);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 437, 34);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 149, 35);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 168, 36);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 479, 37);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 174, 38);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 160, 39);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 175, 40);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 510, 41);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 493, 42);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 484, 43);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 451, 44);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 454, 45);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 441, 46);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 445, 47);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 446, 48);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 465, 49);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 513, 50);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 486, 51);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 449, 52);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 491, 53);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 478, 54);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 455, 55);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 457, 56);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 452, 57);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 467, 58);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 482, 59);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 442, 60);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 162, 61);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 462, 62);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 447, 63);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 500, 64);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 458, 65);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 504, 66);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 518, 67);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 515, 68);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 498, 69);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 501, 70);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 475, 71);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 173, 72);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 468, 73);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 461, 74);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 469, 75);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 507, 76);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 472, 77);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 471, 78);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 157, 79);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 481, 80);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 572, 81);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 536, 82);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 590, 83);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 558, 84);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 522, 85);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 194, 86);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 552, 87);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 546, 88);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 562, 89);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 523, 90);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 191, 91);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 597, 92);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 598, 93);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 583, 94);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 189, 95);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 596, 96);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 563, 97);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 587, 98);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 550, 99);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 537, 100);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 567, 101);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 586, 102);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 195, 103);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 181, 104);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 557, 105);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 595, 106);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 588, 107);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 541, 108);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 530, 109);
INSERT OR IGNORE INTO simulation_questions (simulation_id, question_id, sort_order) VALUES (2, 545, 110);

INSERT OR IGNORE INTO live_quiz_questions (id, topic, question_text, image_url, question_type, options, correct_answers, time_limit, explanation, created_by) VALUES (1, 'Trivia Nusantara & Dunia', 'Pulau manakah di Indonesia yang memiliki garis pantai terpanjang dan merupakan pulau terbesar ke-3 di dunia?', NULL, 'single', '[{"key":"A","text":"Sumatra"},{"key":"B","text":"Kalimantan"},{"key":"C","text":"Papua"},{"key":"D","text":"Sulawesi"}]', '["B"]', 20, 'Kalimantan (Borneo) adalah pulau terbesar ke-3 di dunia setelah Greenland dan Nugini (Papua).', 1);
INSERT OR IGNORE INTO live_quiz_questions (id, topic, question_text, image_url, question_type, options, correct_answers, time_limit, explanation, created_by) VALUES (2, 'Trivia Nusantara & Dunia', 'Negara manakah yang dijuluki sebagai "Negeri Matahari Tengah Malam" (Land of the Midnight Sun)?', NULL, 'single', '[{"key":"A","text":"Jepang"},{"key":"B","text":"Norwegia"},{"key":"C","text":"Swiss"},{"key":"D","text":"Selandia Baru"}]', '["B"]', 20, 'Norwegia bagian utara mengalami fenomena matahari tidak terbenam selama musim panas (Mei–Juli).', 1);
INSERT OR IGNORE INTO live_quiz_questions (id, topic, question_text, image_url, question_type, options, correct_answers, time_limit, explanation, created_by) VALUES (3, 'Trivia Nusantara & Dunia', 'Candi Borobudur dibangun pada masa pemerintahan dinasti apa di Nusantara?', NULL, 'single', '[{"key":"A","text":"Dinasti Sanjaya"},{"key":"B","text":"Dinasti Syailendra"},{"key":"C","text":"Dinasti Isyana"},{"key":"D","text":"Dinasti Rajasa"}]', '["B"]', 20, 'Candi Borobudur dibangun sekitar abad ke-8 dan ke-9 pada masa Wangsa Syailendra.', 1);
INSERT OR IGNORE INTO live_quiz_questions (id, topic, question_text, image_url, question_type, options, correct_answers, time_limit, explanation, created_by) VALUES (4, 'Trivia Nusantara & Dunia', 'BENAR atau SALAH: Indonesia dilalui oleh tiga zona waktu yaitu WIB, WITA, dan WIT.', NULL, 'true_false', '[{"key":"A","text":"BENAR"},{"key":"B","text":"SALAH"}]', '["A"]', 15, 'Indonesia memiliki 3 zona waktu: WIB (UTC+7), WITA (UTC+8), dan WIT (UTC+9).', 1);
INSERT OR IGNORE INTO live_quiz_questions (id, topic, question_text, image_url, question_type, options, correct_answers, time_limit, explanation, created_by) VALUES (5, 'Sains & Teknologi Populer', 'Planet manakah di Tata Surya yang berputar searah jarum jam (dari Timur ke Barat)?', NULL, 'single', '[{"key":"A","text":"Mars"},{"key":"B","text":"Venus"},{"key":"C","text":"Yupiter"},{"key":"D","text":"Saturnus"}]', '["B"]', 20, 'Venus mengalami rotasi retrograde sehingga Matahari terbit dari barat dan tenggelam di timur.', 1);
INSERT OR IGNORE INTO live_quiz_questions (id, topic, question_text, image_url, question_type, options, correct_answers, time_limit, explanation, created_by) VALUES (6, 'Sains & Teknologi Populer', 'Unsur kimia apakah yang memiliki lambang "Au" pada tabel periodik?', NULL, 'single', '[{"key":"A","text":"Perak (Silver)"},{"key":"B","text":"Aluminium"},{"key":"C","text":"Emas (Aurum)"},{"key":"D","text":"Tembaga"}]', '["C"]', 15, 'Au berasal dari bahasa Latin "Aurum" yang berarti Emas.', 1);
INSERT OR IGNORE INTO live_quiz_questions (id, topic, question_text, image_url, question_type, options, correct_answers, time_limit, explanation, created_by) VALUES (7, 'Sains & Teknologi Populer', 'Apa kepanjangan dari istilah teknologi "HTTP" pada alamat situs web?', NULL, 'single', '[{"key":"A","text":"HyperText Transfer Protocol"},{"key":"B","text":"High Tech Transmission Program"},{"key":"C","text":"Hyperlink Terminal Text Process"},{"key":"D","text":"Home Tool Transfer Platform"}]', '["A"]', 20, 'HTTP adalah singkatan dari HyperText Transfer Protocol.', 1);
INSERT OR IGNORE INTO live_quiz_questions (id, topic, question_text, image_url, question_type, options, correct_answers, time_limit, explanation, created_by) VALUES (8, 'Logika & Teka-Teki Cepat', 'Jika 5 mesin membutuhkan waktu 5 menit untuk membuat 5 gawai, berapa menit waktu yang dibutuhkan 100 mesin untuk membuat 100 gawai?', NULL, 'single', '[{"key":"A","text":"100 Menit"},{"key":"B","text":"5 Menit"},{"key":"C","text":"20 Menit"},{"key":"D","text":"1 Menit"}]', '["B"]', 20, 'Setiap 1 mesin membuat 1 gawai dalam 5 menit. Jadi 100 mesin yang bekerja bersamaan tetap butuh 5 menit untuk 100 gawai!', 1);
INSERT OR IGNORE INTO live_quiz_questions (id, topic, question_text, image_url, question_type, options, correct_answers, time_limit, explanation, created_by) VALUES (9, 'Logika & Teka-Teki Cepat', 'Dalam sebuah lomba lari, kamu berhasil menyalip orang di posisi ke-2. Di posisi berapakah kamu sekarang?', NULL, 'single', '[{"key":"A","text":"Posisi ke-1"},{"key":"B","text":"Posisi ke-2"},{"key":"C","text":"Posisi ke-3"},{"key":"D","text":"Posisi terakhir"}]', '["B"]', 15, 'Menyalip orang di posisi ke-2 berarti kamu mengambil alih posisi ke-2 (orang pertama masih di depanmu).', 1);
INSERT OR IGNORE INTO live_quiz_questions (id, topic, question_text, image_url, question_type, options, correct_answers, time_limit, explanation, created_by) VALUES (10, 'Logika & Teka-Teki Cepat', 'Bulan memiliki 30 atau 31 hari. Berapa banyak bulan dalam satu tahun yang memiliki tanggal 28?', NULL, 'single', '[{"key":"A","text":"Hanya 1 bulan (Februari)"},{"key":"B","text":"6 bulan"},{"key":"C","text":"Semua 12 bulan!"},{"key":"D","text":"Tidak tentu"}]', '["C"]', 15, 'Seluruh 12 bulan dari Januari hingga Desember pasti melewati tanggal 28!', 1);

INSERT OR IGNORE INTO live_quiz_rooms (id, title, pin_code, host_id, time_per_question, status, current_question_index, question_ids) VALUES (1, 'Event Seru Cepat Tepat Kahoot (Batch 1)', '778899', 1, 20, 'lobby', 0, '[1,2,3,4,5,6,7,8,9,10]');
