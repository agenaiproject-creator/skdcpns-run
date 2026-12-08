import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';

type TurnstileWidgetId = string;

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      action: string;
      theme?: 'light' | 'dark' | 'auto';
      language?: string;
      callback: (token: string) => void;
      'expired-callback'?: () => void;
      'error-callback'?: () => void;
    }
  ) => TurnstileWidgetId;
  reset: (widgetId: TurnstileWidgetId) => void;
  remove: (widgetId: TurnstileWidgetId) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const TURNSTILE_SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
let scriptPromise: Promise<TurnstileApi> | null = null;

function loadTurnstileApi(): Promise<TurnstileApi> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Window unavailable'));
  }
  if (window.turnstile) {
    return Promise.resolve(window.turnstile);
  }
  if (scriptPromise) {
    return scriptPromise;
  }

  scriptPromise = new Promise<TurnstileApi>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${TURNSTILE_SCRIPT_SRC}"]`);
    const waitForGlobal = () => {
      if (window.turnstile) {
        resolve(window.turnstile);
        return;
      }
      const started = Date.now();
      const timer = window.setInterval(() => {
        if (window.turnstile) {
          window.clearInterval(timer);
          resolve(window.turnstile);
        } else if (Date.now() - started > 10_000) {
          window.clearInterval(timer);
          scriptPromise = null;
          reject(new Error('Turnstile API timeout'));
        }
      }, 50);
    };

    if (existing) {
      existing.addEventListener('load', waitForGlobal, { once: true });
      existing.addEventListener(
        'error',
        () => {
          scriptPromise = null;
          reject(new Error('Gagal memuat Cloudflare Turnstile'));
        },
        { once: true }
      );
      waitForGlobal();
      return;
    }

    const script = document.createElement('script');
    script.src = TURNSTILE_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onload = waitForGlobal;
    script.onerror = () => {
      scriptPromise = null;
      reject(new Error('Gagal memuat Cloudflare Turnstile'));
    };
    document.head.appendChild(script);
  });

  return scriptPromise;
}

export interface TurnstileWidgetHandle {
  reset: () => void;
}

interface TurnstileWidgetProps {
  sitekey: string | null;
  action: 'signup' | 'login' | 'admin_login';
  onToken: (token: string) => void;
}

const TurnstileWidget = forwardRef<TurnstileWidgetHandle, TurnstileWidgetProps>(
  function TurnstileWidget({ sitekey, action, onToken }, ref) {
    const containerRef = useRef<HTMLDivElement>(null);
    const widgetIdRef = useRef<TurnstileWidgetId | null>(null);
    const onTokenRef = useRef(onToken);
    const [loadError, setLoadError] = useState(false);

    onTokenRef.current = onToken;

    useImperativeHandle(ref, () => ({
      reset() {
        if (widgetIdRef.current !== null && window.turnstile) {
          window.turnstile.reset(widgetIdRef.current);
        }
        onTokenRef.current('');
      },
    }));

    useEffect(() => {
      if (!sitekey) return;
      let cancelled = false;
      setLoadError(false);

      loadTurnstileApi()
        .then((api) => {
          if (cancelled || !containerRef.current) return;
          if (widgetIdRef.current !== null) return;
          widgetIdRef.current = api.render(containerRef.current, {
            sitekey,
            action,
            theme: 'light',
            language: 'id',
            callback: (token) => onTokenRef.current(token),
            'expired-callback': () => onTokenRef.current(''),
            'error-callback': () => onTokenRef.current(''),
          });
        })
        .catch(() => {
          if (!cancelled) {
            setLoadError(true);
            onTokenRef.current('');
          }
        });

      return () => {
        cancelled = true;
        if (widgetIdRef.current !== null && window.turnstile) {
          try {
            window.turnstile.remove(widgetIdRef.current);
          } catch {
            // abaikan jika node sudah dibersihkan
          }
          widgetIdRef.current = null;
        }
      };
    }, [sitekey, action]);

    if (!sitekey) return null;

    return (
      <div className="flex flex-col items-center">
        <div ref={containerRef} className="min-h-[65px]" />
        {loadError && (
          <p className="mt-1 text-center text-xs text-rose-600">
            Gagal memuat verifikasi Cloudflare Turnstile. Muat ulang halaman lalu coba lagi.
          </p>
        )}
      </div>
    );
  }
);

export default TurnstileWidget;
