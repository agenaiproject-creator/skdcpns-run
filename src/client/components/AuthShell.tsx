import { useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { LEGAL } from '../../shared/legal';
import { BrandLogo } from './Brand';

/** Kerangka halaman Masuk / Daftar: latar putih, kartu berbayang di tengah. */
export default function AuthShell({
  title,
  subtitle,
  children,
  footer,
  brand = LEGAL.siteName,
}: {
  title: string;
  subtitle?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  brand?: string;
}) {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <main className="flex flex-1 items-start justify-center px-4 py-6 sm:items-center sm:py-10">
        <div className="w-full max-w-[420px]">
          <div className="rounded-2xl border border-slate-200/80 bg-white px-6 py-7 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.18),0_2px_6px_rgba(15,23,42,0.04)] sm:px-8 sm:py-8">
            <div className="text-center">
              <Link to="/" className="inline-flex flex-col items-center gap-2" title="Kembali ke beranda">
                <BrandLogo className="h-11" />
                {brand !== LEGAL.siteName && (
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-600">
                    {brand}
                  </span>
                )}
              </Link>
              <h1 className="mt-5 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">{title}</h1>
              {subtitle && <p className="mt-1.5 text-sm text-slate-500">{subtitle}</p>}
            </div>
            <div className="mt-6 space-y-4">{children}</div>
          </div>
          {footer && <div className="mt-5 text-center text-sm text-slate-600">{footer}</div>}
        </div>
      </main>
    </div>
  );
}

export function AuthField({
  label,
  hint,
  ...input
}: { label: string; hint?: ReactNode } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between text-sm font-medium text-slate-700">
        {label}
        {hint}
      </span>
      <input
        {...input}
        className="mt-1.5 block w-full rounded-lg border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-blue-500 focus:ring-blue-500"
      />
    </label>
  );
}

/** Kolom password dengan tombol Lihat/Sembunyikan (pengganti kolom "ulangi password"). */
export function PasswordField({ label, hint, ...input }: { label: string; hint?: ReactNode } & InputHTMLAttributes<HTMLInputElement>) {
  const [show, setShow] = useState(false);
  return (
    <label className="block">
      <span className="flex items-baseline justify-between text-sm font-medium text-slate-700">
        {label}
        {hint}
      </span>
      <span className="relative mt-1.5 block">
        <input
          {...input}
          type={show ? 'text' : 'password'}
          className="block w-full rounded-lg border-slate-300 bg-white py-2.5 pl-3.5 pr-28 text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-blue-500 focus:ring-blue-500"
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          className="absolute inset-y-0 right-0 px-3.5 text-xs font-semibold text-slate-500 hover:text-slate-800"
          aria-label={show ? 'Sembunyikan password' : 'Lihat password'}
        >
          {show ? 'Sembunyikan' : 'Lihat'}
        </button>
      </span>
    </label>
  );
}

export function AuthButton({
  loading,
  disabled,
  children,
}: {
  loading?: boolean;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="submit"
      disabled={loading || disabled}
      className="w-full rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
    >
      {children}
    </button>
  );
}

export function AuthAlert({ tone, children }: { tone: 'error' | 'info'; children: ReactNode }) {
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`rounded-lg border px-3.5 py-3 text-sm ${
        tone === 'error' ? 'border-rose-200 bg-rose-50 text-rose-700' : 'border-blue-200 bg-blue-50 text-blue-800'
      }`}
    >
      {children}
    </div>
  );
}

/** Tombol login/daftar dengan Google (OAuth). */
export function GoogleButton({ label }: { label: string }) {
  return (
    <>
      <a
        href="/api/auth/google"
        className="flex w-full items-center justify-center gap-3 rounded-lg border border-slate-300 bg-white py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50"
      >
        <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
          <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z" />
          <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z" />
          <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z" />
        </svg>
        {label}
      </a>
      <div className="flex items-center gap-3 text-xs text-slate-400">
        <div className="h-px flex-1 bg-slate-200" />
        atau dengan email
        <div className="h-px flex-1 bg-slate-200" />
      </div>
    </>
  );
}
