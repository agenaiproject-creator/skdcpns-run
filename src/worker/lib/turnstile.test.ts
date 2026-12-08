import { describe, expect, it } from 'vitest';
import { verifyTurnstileToken } from './turnstile';

const baseEnv = {
  TURNSTILE_SECRET: 'test-secret',
  TURNSTILE_HOSTNAMES: 'skdcpns-ts.skdcpns-ts.workers.dev',
};

describe('verifyTurnstileToken', () => {
  it('succeeds when siteverify returns success, matching action, and allowed hostname', async () => {
    const mockFetch: typeof fetch = async () =>
      new Response(
        JSON.stringify({
          success: true,
          action: 'signup',
          hostname: 'skdcpns-ts.skdcpns-ts.workers.dev',
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );

    const res = await verifyTurnstileToken({
      env: baseEnv,
      token: 'valid-token',
      expectedAction: 'signup',
      remoteip: '203.0.113.10',
      fetchImpl: mockFetch,
    });
    expect(res).toEqual({ ok: true });
  });

  it('rejects missing, empty, or oversized token without calling siteverify', async () => {
    let called = false;
    const mockFetch: typeof fetch = async () => {
      called = true;
      return new Response('{}');
    };

    expect((await verifyTurnstileToken({ env: baseEnv, token: '', expectedAction: 'login', fetchImpl: mockFetch })).ok).toBe(false);
    expect((await verifyTurnstileToken({ env: baseEnv, token: null, expectedAction: 'login', fetchImpl: mockFetch })).ok).toBe(false);
    expect((await verifyTurnstileToken({ env: baseEnv, token: 'a'.repeat(2049), expectedAction: 'login', fetchImpl: mockFetch })).ok).toBe(false);
    expect(called).toBe(false);
  });

  it('rejects mismatched action or disallowed hostname', async () => {
    const wrongAction: typeof fetch = async () =>
      new Response(
        JSON.stringify({ success: true, action: 'login', hostname: 'skdcpns-ts.skdcpns-ts.workers.dev' }),
        { status: 200 }
      );
    expect((await verifyTurnstileToken({ env: baseEnv, token: 'tok', expectedAction: 'signup', fetchImpl: wrongAction })).ok).toBe(false);

    const wrongHost: typeof fetch = async () =>
      new Response(
        JSON.stringify({ success: true, action: 'signup', hostname: 'localhost' }),
        { status: 200 }
      );
    expect((await verifyTurnstileToken({ env: baseEnv, token: 'tok', expectedAction: 'signup', fetchImpl: wrongHost })).ok).toBe(false);
  });

  it('fails closed on network error, non-2xx status, or empty hostnames', async () => {
    const errFetch: typeof fetch = async () => {
      throw new Error('network down');
    };
    expect((await verifyTurnstileToken({ env: baseEnv, token: 'tok', expectedAction: 'admin_login', fetchImpl: errFetch })).ok).toBe(false);

    const badStatus: typeof fetch = async () => new Response('error', { status: 502 });
    expect((await verifyTurnstileToken({ env: baseEnv, token: 'tok', expectedAction: 'admin_login', fetchImpl: badStatus })).ok).toBe(false);

    expect(
      (await verifyTurnstileToken({ env: { TURNSTILE_SECRET: 's', TURNSTILE_HOSTNAMES: '' }, token: 'tok', expectedAction: 'login' })).ok
    ).toBe(false);
  });
});
