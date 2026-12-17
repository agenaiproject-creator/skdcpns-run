import { grantAccess } from './access';
import type { DurationMode } from '../../shared/access';
import {
  amountMatches,
  fetchTransactionStatus,
  mapMidtransStatus,
  type MidtransEnv,
  type MidtransStatus,
  type PaymentStatus,
} from './midtrans';

export interface PaymentOrderRow {
  id: number;
  order_id: string;
  user_id: number | null;
  simulation_id: number | null;
  simulation_title: string;
  variant_id: number | null;
  variant_name: string | null;
  amount: number;
  attempts: number | null;
  duration_mode: DurationMode;
  duration_days: number | null;
  duration_until: string | null;
  status: PaymentStatus;
  payment_type: string | null;
  redirect_url: string | null;
  fulfilled_at: string | null;
  created_at: string;
}

export async function getOrder(db: D1Database, orderId: string): Promise<PaymentOrderRow | null> {
  return db.prepare('SELECT * FROM payment_orders WHERE order_id = ?').bind(orderId).first<PaymentOrderRow>();
}

/**
 * Terapkan status resmi Midtrans ke pesanan. Bila lunas, akses paket diberikan dan penjualan dicatat
 * tepat satu kali (klaim atomik lewat fulfilled_at), walau webhook & pengecekan manual datang bersamaan.
 */
export async function applyMidtransStatus(
  db: D1Database,
  order: PaymentOrderRow,
  st: MidtransStatus
): Promise<PaymentStatus> {
  let status = mapMidtransStatus(st.transaction_status, st.fraud_status);
  if (status === 'paid' && !amountMatches(st.gross_amount, order.amount)) {
    console.error('Midtrans amount mismatch', order.order_id, st.gross_amount, order.amount);
    status = 'failed';
  }
  // Pesanan yang sudah lunas tidak turun status kecuali refund.
  if (order.status === 'paid' && status !== 'refunded') status = 'paid';

  await db
    .prepare(
      `UPDATE payment_orders
         SET status = ?, provider_status = ?, payment_type = COALESCE(?, payment_type),
             transaction_id = COALESCE(?, transaction_id),
             paid_at = CASE WHEN ? = 'paid' AND paid_at IS NULL THEN datetime('now') ELSE paid_at END,
             updated_at = datetime('now')
       WHERE id = ?`
    )
    .bind(
      status,
      st.transaction_status ?? null,
      st.payment_type ?? null,
      st.transaction_id ?? null,
      status,
      order.id
    )
    .run();

  if (status === 'paid') await fulfillOrder(db, order, st.payment_type ?? order.payment_type);
  return status;
}

async function fulfillOrder(db: D1Database, order: PaymentOrderRow, paymentType: string | null): Promise<void> {
  if (!order.user_id || !order.simulation_id) return;
  const claimed = await db
    .prepare(
      `UPDATE payment_orders SET fulfilled_at = datetime('now')
       WHERE id = ? AND fulfilled_at IS NULL RETURNING id`
    )
    .bind(order.id)
    .first<{ id: number }>();
  if (!claimed) return;

  try {
    await grantAccess(db, {
      userId: order.user_id,
      simulationId: order.simulation_id,
      rule: { mode: order.duration_mode, days: order.duration_days, until: order.duration_until },
      source: 'payment',
      addAttempts: order.attempts,
    });
    // Tidak memakai kolom sales.payment_order_id: database produksi bisa berasal dari versi awal migrasi 0015
    // yang tidak memiliki kolom itu. Klaim fulfilled_at di atas sudah menjamin penjualan tercatat sekali.
    await db
      .prepare(
        `INSERT INTO sales
           (simulation_id, simulation_title, user_id, variant_id, variant_name, source, channel, amount, attempts, note)
         VALUES (?, ?, ?, ?, ?, 'midtrans', 'Midtrans', ?, ?, ?)`
      )
      .bind(
        order.simulation_id,
        order.simulation_title,
        order.user_id,
        order.variant_id,
        order.variant_name,
        order.amount,
        order.attempts,
        `${order.order_id}${paymentType ? ` · ${paymentType}` : ''}`
      )
      .run();
  } catch (err) {
    // Lepas klaim agar pengecekan berikutnya bisa mencoba lagi.
    await db.prepare('UPDATE payment_orders SET fulfilled_at = NULL WHERE id = ?').bind(order.id).run();
    throw err;
  }
}

/** Cek ulang status ke Midtrans (dipakai saat peserta kembali dari halaman bayar / webhook belum masuk). */
export async function syncOrderWithMidtrans(
  db: D1Database,
  env: MidtransEnv,
  order: PaymentOrderRow
): Promise<PaymentStatus> {
  if (order.status === 'paid' && order.fulfilled_at) return 'paid';
  const st = await fetchTransactionStatus(env, order.order_id);
  if (!st) return order.status;
  return applyMidtransStatus(db, order, st);
}
