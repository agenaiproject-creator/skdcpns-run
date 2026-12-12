import type { WorkerEnv } from '../env';

export type TurnstileAction = 'signup' | 'login' | 'admin_login';

interface SiteverifyResponse {
  success?: boolean;
  action?: string;
  hostname?: string;
  'error-codes'?: string[];
}

/**
 * Verifikasi token Cloudflare Turnstile di sisi server (siteverify).
 * Memastikan success === true, action cocok, dan hostname termasuk allowlist TURNSTILE_HOSTNAMES.
 */
export async function verifyTurnstileToken(params: {
  env: Pick<WorkerEnv, 'TURNSTILE_SECRET' | 'TURNSTILE_HOSTNAMES'>;
  token: unknown;
  expectedAction: TurnstileAction;
  remoteip?: string;
  /** Hostname permintaan (mis. localhost saat npm run dev). */
  requestHostname?: string;
  fetchImpl?: typeof fetch;
}): Promise<{ ok: true } | { ok: false; error: string }> {
  const secret = params.env.TURNSTILE_SECRET?.trim() ?? '';

  // Khusus pengembangan lokal: jika dibuka dari localhost dan belum ada Secret Key asli
  // (kunci Turnstile selalu diawali "0x", kunci uji "1x"/"2x"/"3x"), verifikasi dilewati.
  // Di situs online hostname-nya bukan localhost, jadi pemeriksaan tetap wajib.
  if (isLocalHostname(params.requestHostname) && !/^[0-3]x/.test(secret)) {
    return { ok: true };
  }
  const expectedHostnames = new Set(
    (params.env.TURNSTILE_HOSTNAMES ?? '')
      .split(',')
      .map((h) => h.trim())
      .filter(Boolean)
  );

  if (
    !secret ||
    expectedHostnames.size === 0 ||
    typeof params.token !== 'string' ||
    params.token.length === 0 ||
    params.token.length > 2048
  ) {
    return { ok: false, error: 'Verifikasi "Saya bukan robot" wajib diselesaikan.' };
  }

  const doFetch = params.fetchImpl ?? fetch;
  let result: SiteverifyResponse;
  try {
    const r = await doFetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      signal: AbortSignal.timeout(10_000),
      body: new URLSearchParams({
        secret,
        response: params.token,
        ...(params.remoteip && params.remoteip !== 'local' ? { remoteip: params.remoteip } : {}),
      }),
    });
    if (!r.ok) throw new Error(`siteverify ${r.status}`);
    result = (await r.json()) as SiteverifyResponse;
  } catch {
    // Network error, non-2xx, atau body non-JSON dari siteverify -> fail closed
    return { ok: false, error: 'Verifikasi keamanan gagal. Silakan coba lagi.' };
  }

  if (
    result.success !== true ||
    result.action !== params.expectedAction ||
    typeof result.hostname !== 'string' ||
    !expectedHostnames.has(result.hostname)
  ) {
    return { ok: false, error: 'Verifikasi "Saya bukan robot" gagal atau kedaluwarsa. Silakan ulangi.' };
  }

  return { ok: true };
}

function isLocalHostname(hostname: string | undefined): boolean {
  return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]';
}
