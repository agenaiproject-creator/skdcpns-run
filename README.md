# SKD CPNS CBT, Ujian Simulasi & Live Quiz (Mode Kahoot) — 100% Cloudflare Full-Stack TypeScript

Aplikasi lengkap **Latihan CBT (600 soal + 100 SVG Figural)**, **Ujian Simulasi CAT ber-token**, **Bank Soal Khusus Kahoot**, dan **Live Quiz Real-Time** yang berjalan 100% di **Cloudflare Workers + D1 + Durable Objects**.

## Arsitektur
- **Frontend:** React 18 + TypeScript + Vite + Tailwind CSS + React Router v6 (disajikan via Cloudflare Workers Static Assets)
- **Backend API:** Hono (TypeScript) di Cloudflare Workers
- **Database:** Cloudflare D1 (SQLite serverless, 5 GB gratis, tanpa auto-pause)
- **Live Quiz Real-Time:** Cloudflare Durable Objects (`LiveQuizRoomDO`) dengan WebSocket Hibernation API & Alarm Auto-Reveal
- **Autentikasi:** Email/Password (`PBKDF2-SHA256` + `HttpOnly Secure Cookie`) + **Google OAuth 2.0 (PKCE)** gratis tanpa batas jumlah user

## Menjalankan di Lokal
```powershell
npm install
npm run db:migrate:local
npm run dev
```

Akun demo bawaan (dari `migrations/0002_seed_data.sql`):
- **Admin:** `admin@skdcpns.test` / `password123`
- **Peserta:** `peserta@skdcpns.test` / `password123`
- **Room Kahoot Contoh:** PIN `778899` (10 soal Kahoot, 3 topik)

## Setup Google OAuth 2.0 (Gratis Unlimited Users)
1. Buka [Google Cloud Console → Credentials](https://console.cloud.google.com/apis/credentials) → buat **OAuth Client ID (Web Application)**.
2. Tambahkan **Authorized redirect URI**:
   - Lokal: `http://localhost:5173/api/auth/google/callback`
   - Production: `https://<domain-worker-anda>/api/auth/google/callback`
3. Untuk lokal, salin `.dev.vars.example` ke `.dev.vars` lalu isi `GOOGLE_CLIENT_ID` dan `GOOGLE_CLIENT_SECRET`.
4. Untuk production di Cloudflare:
   ```powershell
   npx wrangler secret put SESSION_SECRET
   npx wrangler secret put GOOGLE_CLIENT_ID
   npx wrangler secret put GOOGLE_CLIENT_SECRET
   ```

## Deploy Gratis ke Cloudflare Workers
1. Login ke Cloudflare via Wrangler:
   ```powershell
   npx wrangler login
   ```
2. Buat database D1 production:
   ```powershell
   npx wrangler d1 create skdcpns-db
   ```
   Salin `database_id` yang muncul ke dalam file `wrangler.jsonc`.
3. Terapkan migrasi skema + 610 soal ke D1 production:
   ```powershell
   npm run db:migrate:remote
   ```
4. Build & Deploy:
   ```powershell
   npm run deploy
   ```
