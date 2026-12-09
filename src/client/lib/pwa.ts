import { useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

let deferredPrompt: BeforeInstallPromptEvent | null = null;
const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((fn) => fn());
}

export function initPwa(): void {
  if (typeof window === 'undefined') return;

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e as BeforeInstallPromptEvent;
    notifyListeners();
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    notifyListeners();
  });

  if ('serviceWorker' in navigator) {
    const isSecure = window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    if (isSecure) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {
          /* abaikan bila diblokir mode incognito */
        });
      });
    }
  }
}

export function isRunningStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  const mq = window.matchMedia?.('(display-mode: standalone)').matches;
  const iosStandalone = (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
  return Boolean(mq || iosStandalone);
}

export function isIosDevice(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator.userAgent;
  return /iPad|iPhone|iPod/.test(ua) && !(window as Window & { MSStream?: unknown }).MSStream;
}

export function usePwaInstall() {
  const [, setTick] = useState(0);
  const [standalone, setStandalone] = useState(() => isRunningStandalone());

  useEffect(() => {
    const onChange = () => {
      setStandalone(isRunningStandalone());
      setTick((t) => t + 1);
    };
    listeners.add(onChange);
    const mq = window.matchMedia?.('(display-mode: standalone)');
    mq?.addEventListener?.('change', onChange);
    return () => {
      listeners.delete(onChange);
      mq?.removeEventListener?.('change', onChange);
    };
  }, []);

  const canNativePrompt = !standalone && deferredPrompt !== null;
  const isIos = !standalone && isIosDevice();

  const triggerInstall = async (): Promise<'accepted' | 'dismissed' | 'ios' | 'unavailable'> => {
    if (deferredPrompt) {
      const promptEvent = deferredPrompt;
      await promptEvent.prompt();
      const choice = await promptEvent.userChoice;
      deferredPrompt = null;
      notifyListeners();
      return choice.outcome;
    }
    if (isIos) return 'ios';
    return 'unavailable';
  };

  return {
    standalone,
    canNativePrompt,
    isIos,
    showInstallAction: !standalone && (canNativePrompt || isIos),
    triggerInstall,
  };
}
