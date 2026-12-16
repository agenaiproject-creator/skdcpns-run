import { Hono } from 'hono';
import type { AppHonoEnv } from './env';
import authRoutes from './routes/auth';
import publicTryoutsRoutes from './routes/publicTryouts';
import practiceRoutes from './routes/practice';
import simulationRoutes from './routes/simulations';
import liveQuizPlayRoutes from './routes/liveQuizPlay';
import adminQuestionsRoutes from './routes/adminQuestions';
import adminSimulationsRoutes from './routes/adminSimulations';
import adminLiveQuizQuestionsRoutes from './routes/adminLiveQuizQuestions';
import adminLiveQuizRoutes from './routes/adminLiveQuiz';
import packageAccessRoutes from './routes/packageAccess';
import participantHomeRoutes from './routes/participantHome';
import adminPackageAccessRoutes from './routes/adminPackageAccess';
import adminUsersRoutes from './routes/adminUsers';
import adminSalesRoutes from './routes/adminSales';
import paymentRoutes from './routes/payments';

export { LiveQuizRoomDO } from './durable-objects/LiveQuizRoomDO';

const app = new Hono<AppHonoEnv>();

// Security HTTP Headers untuk semua response API
app.use('/api/*', async (c, next) => {
  await next();
  c.header('X-Content-Type-Options', 'nosniff');
  c.header('X-Frame-Options', 'DENY');
  c.header('Referrer-Policy', 'strict-origin-when-cross-origin');
  c.header('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  if (c.req.path.startsWith('/api/auth/')) {
    c.header('Cache-Control', 'no-store');
  }
});

// Proteksi CSRF & Cross-Site WebSocket Hijacking (CSWSH) via validasi Origin & Sec-Fetch-Site
app.use('/api/*', async (c, next) => {
  const method = c.req.method.toUpperCase();
  const isMutation = method !== 'GET' && method !== 'HEAD' && method !== 'OPTIONS';
  const isWsUpgrade = c.req.header('Upgrade')?.toLowerCase() === 'websocket';

  if (isMutation || isWsUpgrade) {
    const expectedOrigin = new URL(c.req.url).origin;
    const origin = c.req.header('Origin');
    if (origin && origin !== expectedOrigin) {
      return c.json({ error: 'Permintaan lintas origin tidak diizinkan.' }, 403);
    }
    const fetchSite = c.req.header('Sec-Fetch-Site');
    if (fetchSite === 'cross-site') {
      return c.json({ error: 'Permintaan cross-site tidak diizinkan.' }, 403);
    }
  }

  await next();
});

// Health check
app.get('/api/health', (c) => c.json({ ok: true, runtime: 'cloudflare-workers' }));

// Mount seluruh route API
app.route('/api', authRoutes);
app.route('/api', publicTryoutsRoutes);
// Pembayaran: middleware per-rute; webhook Midtrans publik, jadi harus sebelum router ber-middleware '*'.
app.route('/api', paymentRoutes);
app.route('/api', practiceRoutes);
app.route('/api', simulationRoutes);
app.route('/api', liveQuizPlayRoutes);
// Rute peserta harus sebelum rute admin: middleware requireAdmin milik router admin berlaku untuk rute sesudahnya.
app.route('/api', packageAccessRoutes);
app.route('/api', participantHomeRoutes);
app.route('/api', adminQuestionsRoutes);
app.route('/api', adminSimulationsRoutes);
app.route('/api', adminLiveQuizQuestionsRoutes);
app.route('/api', adminLiveQuizRoutes);
app.route('/api', adminPackageAccessRoutes);
app.route('/api', adminUsersRoutes);
app.route('/api', adminSalesRoutes);

app.onError((err, c) => {
  console.error('Worker API Error:', err);
  return c.json({ error: 'Terjadi kesalahan internal pada server.' }, 500);
});

export default app;
