import { describe, expect, it } from 'vitest';
import {
  amountMatches,
  makeOrderId,
  mapMidtransStatus,
  midtransEnabled,
  midtransIsProduction,
  verifyNotificationSignature,
} from './midtrans';

async function sha512Hex(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-512', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

describe('midtrans', () => {
  const env = { MIDTRANS_SERVER_KEY: 'SB-Mid-server-TESTKEY123' };

  it('aktif hanya bila server key diisi', () => {
    expect(midtransEnabled({})).toBe(false);
    expect(midtransEnabled({ MIDTRANS_SERVER_KEY: 'xxxx' })).toBe(false);
    expect(midtransEnabled(env)).toBe(true);
    expect(midtransEnabled({ ...env, MIDTRANS_ENABLED: 'false' })).toBe(false);
    expect(midtransEnabled({ ...env, MIDTRANS_ENABLED: 'true' })).toBe(true);
  });

  it('menebak sandbox dari awalan key, bisa dipaksa lewat flag', () => {
    expect(midtransIsProduction(env)).toBe(false);
    expect(midtransIsProduction({ MIDTRANS_SERVER_KEY: 'Mid-server-ABC' })).toBe(true);
    expect(midtransIsProduction({ ...env, MIDTRANS_IS_PRODUCTION: 'true' })).toBe(true);
    expect(midtransIsProduction({ MIDTRANS_SERVER_KEY: 'Mid-server-ABC', MIDTRANS_IS_PRODUCTION: 'false' })).toBe(false);
  });

  it('memetakan status transaksi', () => {
    expect(mapMidtransStatus('settlement')).toBe('paid');
    expect(mapMidtransStatus('capture', 'accept')).toBe('paid');
    expect(mapMidtransStatus('capture', 'challenge')).toBe('pending');
    expect(mapMidtransStatus('pending')).toBe('pending');
    expect(mapMidtransStatus('expire')).toBe('expired');
    expect(mapMidtransStatus('cancel')).toBe('failed');
    expect(mapMidtransStatus('deny')).toBe('failed');
    expect(mapMidtransStatus('refund')).toBe('refunded');
  });

  it('memverifikasi signature notifikasi', async () => {
    const n = { order_id: 'SS-1-2-ABC', status_code: '200', gross_amount: '7000.00' };
    const good = await sha512Hex(`${n.order_id}${n.status_code}${n.gross_amount}${env.MIDTRANS_SERVER_KEY}`);
    expect(await verifyNotificationSignature(env, { ...n, signature_key: good })).toBe(true);
    expect(await verifyNotificationSignature(env, { ...n, gross_amount: '1000.00', signature_key: good })).toBe(false);
    expect(await verifyNotificationSignature(env, { ...n, signature_key: 'abc' })).toBe(false);
    expect(await verifyNotificationSignature(env, n)).toBe(false);
  });

  it('mencocokkan nominal', () => {
    expect(amountMatches('7000.00', 7000)).toBe(true);
    expect(amountMatches('7000', 7000)).toBe(true);
    expect(amountMatches('1000.00', 7000)).toBe(false);
    expect(amountMatches(undefined, 7000)).toBe(false);
  });

  it('order id unik, maks 50 karakter', () => {
    const a = makeOrderId(12, 345);
    const b = makeOrderId(12, 345);
    expect(a).not.toBe(b);
    expect(a.length).toBeLessThanOrEqual(50);
    expect(a).toMatch(/^SS-12-345-[A-Z0-9]+$/);
  });
});
