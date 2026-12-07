import { setAuthNotice } from './authNotice';

export class ApiError extends Error {
  status: number;
  /** Kode mesin dari server, mis. 'exam_other_device'. */
  code?: string;
  data: Record<string, unknown>;
  constructor(message: string, status: number, code?: string, data: Record<string, unknown> = {}) {
    super(message);
    this.status = status;
    this.code = code;
    this.data = data;
  }
}

/** Sesi berakhir karena login di perangkat lain / akun dibekukan: arahkan ke login dengan pesannya. */
const SESSION_END_CODES = new Set(['other_device', 'account_suspended']);

export async function apiFetch<T>(url: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(url, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = (await res.json().catch(() => ({}))) as { error?: string; message?: string; code?: string };
  if (!res.ok) {
    const message = data.error || data.message || `Request gagal (${res.status})`;
    if (res.status === 401 && data.code && SESSION_END_CODES.has(data.code)) {
      setAuthNotice(message);
      if (!['/login', '/kendali-7m9q2x'].includes(window.location.pathname)) {
        window.location.assign('/login');
      }
    }
    throw new ApiError(message, res.status, data.code, data as Record<string, unknown>);
  }
  return data as T;
}

export function buildWsUrl(path: string): string {
  const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  return `${proto}//${window.location.host}${path}`;
}
