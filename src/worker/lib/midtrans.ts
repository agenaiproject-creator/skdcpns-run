/**
 * Integrasi Midtrans Snap (mode redirect).
 *
 * Secret yang dipakai:
 *  - MIDTRANS_SERVER_KEY      (wajib, rahasia — `wrangler secret put MIDTRANS_SERVER_KEY`)
 *  - MIDTRANS_IS_PRODUCTION   (opsional, "true"/"false"; bila kosong ditebak dari awalan key: SB-Mid-... = sandbox)
 */

export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'expired' | 'refunded';

export interface MidtransEnv {
  /** Saklar: "false" mematikan pembayaran online walau server key sudah dipasang. */
  MIDTRANS_ENABLED?: string;
  MIDTRANS_SERVER_KEY?: string;
  MIDTRANS_IS_PRODUCTION?: string;
}

export function midtransEnabled(env: MidtransEnv): boolean {
  const flag = (env.MIDTRANS_ENABLED || '').trim().toLowerCase();
  if (flag === 'false' || flag === '0' || flag === 'off') return false;
  const key = (env.MIDTRANS_SERVER_KEY || '').trim();
  return key.length > 10 && !/^x+$/i.test(key);
}

export function midtransIsProduction(env: MidtransEnv): boolean {
  const flag = (env.MIDTRANS_IS_PRODUCTION || '').trim().toLowerCase();
  if (flag === 'true' || flag === '1') return true;
  if (flag === 'false' || flag === '0') return false;
  return !(env.MIDTRANS_SERVER_KEY || '').trim().startsWith('SB-');
}

function hosts(env: MidtransEnv) {
  return midtransIsProduction(env)
    ? { snap: 'https://app.midtrans.com', api: 'https://api.midtrans.com' }
    : { snap: 'https://app.sandbox.midtrans.com', api: 'https://api.sandbox.midtrans.com' };
}

function authHeader(env: MidtransEnv): string {
  return 'Basic ' + btoa(`${(env.MIDTRANS_SERVER_KEY || '').trim()}:`);
}

export interface SnapRequest {
  orderId: string;
  amount: number;
  itemId: string;
  itemName: string;
  customerName: string;
  customerEmail: string;
  finishUrl: string;
}

export async function createSnapTransaction(
  env: MidtransEnv,
  req: SnapRequest
): Promise<{ token: string; redirect_url: string }> {
  const res = await fetch(`${hosts(env).snap}/snap/v1/transactions`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: authHeader(env),
    },
    body: JSON.stringify({
      transaction_details: { order_id: req.orderId, gross_amount: req.amount },
      item_details: [
        {
          id: req.itemId.slice(0, 50),
          price: req.amount,
          quantity: 1,
          // Midtrans membatasi nama item 50 karakter
          name: req.itemName.slice(0, 50),
        },
      ],
      customer_details: {
        first_name: req.customerName.slice(0, 50),
        email: req.customerEmail,
      },
      callbacks: { finish: req.finishUrl },
      expiry: { unit: 'hours', duration: 24 },
    }),
  });
  const data = (await res.json().catch(() => ({}))) as {
    token?: string;
    redirect_url?: string;
    error_messages?: string[];
  };
  if (!res.ok || !data.token || !data.redirect_url) {
    throw new Error(`Midtrans ${res.status}: ${(data.error_messages || []).join('; ') || 'gagal membuat transaksi'}`);
  }
  return { token: data.token, redirect_url: data.redirect_url };
}

export interface MidtransStatus {
  order_id: string;
  status_code?: string;
  gross_amount?: string;
  transaction_status?: string;
  fraud_status?: string;
  payment_type?: string;
  transaction_id?: string;
  signature_key?: string;
}

/** Status resmi transaksi langsung dari API Midtrans (null bila belum ada transaksi / 404). */
export async function fetchTransactionStatus(env: MidtransEnv, orderId: string): Promise<MidtransStatus | null> {
  const res = await fetch(`${hosts(env).api}/v2/${encodeURIComponent(orderId)}/status`, {
    headers: { Accept: 'application/json', Authorization: authHeader(env) },
  });
  const data = (await res.json().catch(() => null)) as MidtransStatus | null;
  if (!data || !data.transaction_status || String(data.status_code) === '404') return null;
  return data;
}

/** Terjemahkan status Midtrans ke status pesanan internal. */
export function mapMidtransStatus(transactionStatus?: string, fraudStatus?: string): PaymentStatus {
  switch (transactionStatus) {
    case 'settlement':
      return 'paid';
    case 'capture':
      return fraudStatus === 'challenge' ? 'pending' : fraudStatus === 'deny' ? 'failed' : 'paid';
    case 'deny':
    case 'cancel':
    case 'failure':
      return 'failed';
    case 'expire':
      return 'expired';
    case 'refund':
    case 'partial_refund':
    case 'chargeback':
    case 'partial_chargeback':
      return 'refunded';
    default:
      return 'pending';
  }
}

async function sha512Hex(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-512', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** signature_key = SHA512(order_id + status_code + gross_amount + server_key) */
export async function verifyNotificationSignature(env: MidtransEnv, n: MidtransStatus): Promise<boolean> {
  if (!n.signature_key || !n.order_id || n.status_code === undefined || n.gross_amount === undefined) return false;
  const expected = await sha512Hex(
    `${n.order_id}${n.status_code}${n.gross_amount}${(env.MIDTRANS_SERVER_KEY || '').trim()}`
  );
  return timingSafeEqual(expected, String(n.signature_key).toLowerCase());
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** Order ID unik & pendek (maks 50 karakter, hanya huruf/angka/-). */
export function makeOrderId(simulationId: number, userId: number): string {
  const rand = [...crypto.getRandomValues(new Uint8Array(4))].map((b) => b.toString(36).padStart(2, '0')).join('');
  return `SS-${simulationId}-${userId}-${Date.now().toString(36)}${rand}`.toUpperCase().slice(0, 50);
}

/** Nominal dari Midtrans ("7000.00") dibandingkan dengan nominal pesanan (rupiah bulat). */
export function amountMatches(grossAmount: string | undefined, amount: number): boolean {
  if (grossAmount === undefined) return false;
  return Math.round(Number(grossAmount)) === Math.round(amount);
}
