import { Hono } from 'hono';
import type { AppHonoEnv } from './env';
import authRoutes from './routes/auth';
import practiceRoutes from './routes/practice';
import simulationRoutes from './routes/simulations';
import liveQuizPlayRoutes from './routes/liveQuizPlay';
import adminQuestionsRoutes from './routes/adminQuestions';
import adminSimulationsRoutes from './routes/adminSimulations';
import adminLiveQuizQuestionsRoutes from './routes/adminLiveQuizQuestions';
import adminLiveQuizRoutes from './routes/adminLiveQuiz';

export { LiveQuizRoomDO } from './durable-objects/LiveQuizRoomDO';

const app = new Hono<AppHonoEnv>();

// Health check
app.get('/api/health', (c) => c.json({ ok: true, runtime: 'cloudflare-workers' }));

// Mount seluruh route API
app.route('/api', authRoutes);
app.route('/api', practiceRoutes);
app.route('/api', simulationRoutes);
app.route('/api', liveQuizPlayRoutes);
app.route('/api', adminQuestionsRoutes);
app.route('/api', adminSimulationsRoutes);
app.route('/api', adminLiveQuizQuestionsRoutes);
app.route('/api', adminLiveQuizRoutes);

app.onError((err, c) => {
  console.error('Worker API Error:', err);
  return c.json({ error: err.message || 'Terjadi kesalahan pada server.' }, 500);
});

export default app;
