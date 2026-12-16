import { Hono } from 'hono';
import type { AppHonoEnv } from '../env';
import { requireAuth } from '../middleware/auth';
import { checkRateLimit } from '../lib/security';
import {
  createSnapTransaction,
  makeOrderId,
  midtransEnabled,
  midtransIsProduction,
  verifyNotificationSignature,
  fetchTransactionStatus,
  type MidtransStatus,
} from '../lib/midtrans';
import { applyMidtransStatus, getOrder, syncOrderWithMidtrans } from '../lib/payments';
import type { DurationMode } from '../../shared/access';

// Rute di sini memakai middleware per-rute (bukan '*') karena webhook Midtrans harus publik.
const paymentRoutes = new Hono<AppHonoEnv>();

/** Apakah pembayaran online aktif (untuk menampilkan tombol "Bayar Online"). */
paymentRoutes.get('/payments/config', requireAuth, (c) => {
  return c.json({
    enabled: midtransEnabled(c.env),
    provider: 'midtrans',
    is_production: midtransEnabled(c.env) ? midtransIsProduction(c.env) : null,
  });
});

/** Buat transaksi Snap untuk satu varian voucher, lalu peserta diarahkan ke halaman bayar Midtrans. */
paymentRoutes.post('/payments/checkout', requireAuth, async (c) => {
  if (!midtransEnabled(c.env)) {
    return c.json({ error: 'Pembayaran online belum tersedia. Silakan gunakan kode aktivasi.' }, 503);
  }
  const user = c.get('user');

  const rl = await checkRateLimit(c.env.DB, `checkout:${user.id}`, 10, 900);
  if (!rl.allowed) {
    c.header('Retry-After', String(rl.retryAfterSeconds));
    return c.json({ error: 'Terlalu banyak percobaan pembayaran. Coba lagi beberapa menit lagi.' }, 429);
  }

  const body = await c.req.json<{ variant_id?: number }>().catch(() => ({} as { variant_id?: number }));
  const variantId = Number(body.variant_id);
  if (!Number.isInteger(variantId) || variantId <= 0) {
    return c.json({ error: 'Pilih varian paket terlebih dahulu.' }, 422);
  }

  const v = await c.env.DB.prepare(
    `SELECT vv.id, vv.name, vv.attempts, vv.price, vv.duration_mode, vv.duration_days, vv.duration_until,
            s.id AS simulation_id, s.title, s.access_type, s.is_active AS sim_active
     FROM voucher_variants vv
     JOIN simulations s ON s.id = vv.simulation_id
     WHERE vv.id = ? AND vv.is_active = 1`
  )
    .bind(variantId)
    .first<{
      id: number;
      name: string;
      attempts: number | null;
      price: number;
      duration_mode: DurationMode;
      duration_days: number | null;
      duration_until: string | null;
      simulation_id: number;
      title: string;
      access_type: string;
      sim_active: number;
    }>();
  if (!v || !v.sim_active || v.access_type !== 'paid') {
    return c.json({ error: 'Varian paket tidak ditemukan atau sudah tidak dijual.' }, 404);
  }
  const amount = Math.round(Number(v.price));
  if (!(amount >= 1000)) {
    return c.json({ error: 'Harga varian ini belum bisa dibayar online.' }, 422);
  }

  // Pakai ulang link bayar yang masih baru untuk varian & harga yang sama (hindari pesanan dobel),
  // tetapi hanya bila peserta BELUM memilih metode. Di Midtrans, transaksi yang sudah memilih metode
  // (mis. QRIS) terkunci ke metode itu; agar bisa ganti metode, buat pesanan baru (yang lama kedaluwarsa sendiri).
  const recent = await c.env.DB.prepare(
    `SELECT order_id, redirect_url FROM payment_orders
     WHERE user_id = ? AND variant_id = ? AND amount = ? AND status = 'pending' AND redirect_url IS NOT NULL
       AND created_at > datetime('now', '-60 minutes')
     ORDER BY id DESC LIMIT 1`
  )
    .bind(user.id, v.id, amount)
    .first<{ order_id: string; redirect_url: string }>();
  if (recent) {
    const existing = await fetchTransactionStatus(c.env, recent.order_id).catch(() => undefined);
    if (existing === null) {
      return c.json({ order_id: recent.order_id, redirect_url: recent.redirect_url, reused: true });
    }
  }

  const orderId = makeOrderId(v.simulation_id, user.id);
  await c.env.DB.prepare(
    `INSERT INTO payment_orders
       (order_id, user_id, simulation_id, simulation_title, variant_id, variant_name, amount, attempts,
        duration_mode, duration_days, duration_until)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      orderId,
      user.id,
      v.simulation_id,
      v.title,
      v.id,
      v.name,
      amount,
      v.attempts,
      v.duration_mode || 'forever',
      v.duration_days,
      v.duration_until
    )
    .run();

  const base = (c.env.APP_URL || new URL(c.req.url).origin).replace(/\/+$/, '');
  try {
    const snap = await createSnapTransaction(c.env, {
      orderId,
      amount,
      itemId: `VAR-${v.id}`,
      itemName: `${v.title} - ${v.name}`,
      customerName: user.name || 'Peserta',
      customerEmail: user.email,
      finishUrl: `${base}/simulasi?bayar=selesai`,
    });
    await c.env.DB.prepare(
      `UPDATE payment_orders SET snap_token = ?, redirect_url = ?, updated_at = datetime('now') WHERE order_id = ?`
    )
      .bind(snap.token, snap.redirect_url, orderId)
      .run();
    return c.json({ order_id: orderId, redirect_url: snap.redirect_url });
  } catch (err) {
    console.error('Midtrans checkout error:', err);
    await c.env.DB.prepare(
      `UPDATE payment_orders SET status = 'failed', provider_status = 'create_error', updated_at = datetime('now')
       WHERE order_id = ?`
    )
      .bind(orderId)
      .run();
    return c.json({ error: 'Gagal membuat pembayaran. Coba beberapa saat lagi.' }, 502);
  }
});

/** Status pesanan milik peserta; bila masih menunggu, dicek langsung ke Midtrans. */
paymentRoutes.get('/payments/orders/:orderId', requireAuth, async (c) => {
  const user = c.get('user');
  const order = await getOrder(c.env.DB, c.req.param('orderId'));
  if (!order || order.user_id !== user.id) {
    return c.json({ error: 'Pesanan tidak ditemukan.' }, 404);
  }
  let status = order.status;
  if (midtransEnabled(c.env) && (status === 'pending' || (status === 'paid' && !order.fulfilled_at))) {
    try {
      status = await syncOrderWithMidtrans(c.env.DB, c.env, order);
    } catch (err) {
      console.error('Midtrans status check error:', err);
    }
  }
  return c.json({
    order_id: order.order_id,
    status,
    simulation_id: order.simulation_id,
    simulation_title: order.simulation_title,
    variant_name: order.variant_name,
    amount: order.amount,
    redirect_url: status === 'pending' ? order.redirect_url : null,
  });
});

/**
 * Webhook (HTTP Notification) Midtrans. Publik, diverifikasi dengan signature_key,
 * lalu status diambil ulang dari API Midtrans sebagai sumber kebenaran.
 */
paymentRoutes.post('/payments/midtrans/notification', async (c) => {
  if (!midtransEnabled(c.env)) return c.json({ ok: false }, 503);
  const n = await c.req.json<MidtransStatus>().catch(() => null);
  if (!n || !n.order_id) return c.json({ ok: false, error: 'bad request' }, 400);

  const signatureOk = await verifyNotificationSignature(c.env, n);

  const order = await getOrder(c.env.DB, n.order_id);
  // Notifikasi uji dari dashboard Midtrans / pesanan lain: balas 200 supaya tidak dikirim ulang terus.
  if (!order) return c.json({ ok: true, ignored: true });

  // Sumber kebenaran = API status Midtrans (terautentikasi Server Key). Isi notifikasi hanya dipakai
  // sebagai cadangan bila signature-nya sah; notifikasi tanpa signature sah tidak pernah dipercaya.
  const fetched = await fetchTransactionStatus(c.env, n.order_id).catch(() => null);
  const official = fetched ?? (signatureOk ? n : null);
  if (!official) return c.json({ ok: false, error: 'unverified' }, signatureOk ? 502 : 403);
  const status = await applyMidtransStatus(c.env.DB, order, official);
  return c.json({ ok: true, status });
});

export default paymentRoutes;
