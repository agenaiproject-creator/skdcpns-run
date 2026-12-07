import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { apiFetch, ApiError } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';
import type { UserProfile } from '../../../shared/types';

function getOAuthErrorMessage(code: string | null): string {
  if (!code) return '';
  if (code === 'restricted_account') {
    return 'Akun ini tidak dapat masuk melalui halaman peserta.';
  }
  if (code === 'google_cancelled') {
    return 'Login Google dibatalkan. Silakan coba lagi jika ingin masuk.';
  }
  if (code === 'google_unverified_email') {
    return 'Email pada akun Google Anda belum terverifikasi.';
  }
  if (code === 'google_account_conflict') {
    return 'Email ini sudah terhubung ke akun Google lain.';
  }
  if (code === 'google_not_configured') {
    return 'Login Google belum dikonfigurasi. Silakan gunakan Email & Password.';
  }
  return 'Login Google gagal. Silakan coba lagi atau gunakan Email & Password.';
}

export default function Login() {
  const { user, setUser, googleEnabled } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const oauthError = searchParams.get('error');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(getOAuthErrorMessage(oauthError));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user?.role === 'user') {
      navigate('/simulasi', { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await apiFetch<{ user: UserProfile }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      setUser(res.user);
      navigate('/simulasi', { replace: true });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Login gagal.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 space-y-6">
        <div className="text-center space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-extrabold uppercase tracking-wider">
            🎓 Portal Peserta
          </div>
          <div>
            <Link to="/" className="inline-flex items-center gap-2 font-black text-2xl text-indigo-700">
              <span>⚡</span> Login Peserta
            </Link>
          </div>
          <p className="text-sm text-gray-500">Masuk untuk mulai latihan SKD, simulasi CAT, atau Live Quiz</p>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-semibold">
            ⚠️ {error}
          </div>
        )}

        {/* Tombol Masuk dengan Google OAuth 2.0 (Gratis Unlimited Users) */}
        <a
          href="/api/auth/google"
          className={`w-full py-3 px-4 rounded-xl border-2 font-bold text-sm flex items-center justify-center gap-3 transition ${
            googleEnabled
              ? 'border-gray-200 hover:bg-gray-50 text-gray-800 shadow-sm'
              : 'border-dashed border-gray-200 text-gray-400 hover:bg-gray-50'
          }`}
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
            <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z" />
            <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z" />
            <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z" />
          </svg>
          <span>Masuk dengan Google {!googleEnabled && '(Set GOOGLE_CLIENT_ID)'}</span>
        </a>

        <div className="relative flex items-center">
          <div className="flex-grow border-t border-gray-200" />
          <span className="px-3 text-xs text-gray-400 font-semibold uppercase">atau email & password</span>
          <div className="flex-grow border-t border-gray-200" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              className="w-full rounded-xl border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
              required
            />
            <details className="mt-2 text-xs text-gray-600">
              <summary className="cursor-pointer font-bold text-indigo-600 hover:underline w-fit ml-auto">Lupa password?</summary>
              <div className="mt-2 rounded-xl bg-indigo-50 border border-indigo-100 p-3 space-y-1 leading-relaxed">
                <p>
                  Hubungi admin atau penjual tempat Anda membeli (chat Shopee/WhatsApp) dan sebutkan email akun Anda.
                  Admin akan mengirim <b>password sementara</b>; paket dan riwayat ujian Anda tetap aman.
                </p>
                <p>Jika dulu mendaftar dengan Google, cukup tekan tombol Google di atas.</p>
              </div>
            </details>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-fuchsia-600 hover:from-indigo-700 hover:to-fuchsia-700 text-white font-black shadow-lg transition disabled:opacity-50"
          >
            {loading ? 'Memproses...' : 'Masuk Sekarang'}
          </button>
        </form>

        <div className="text-center text-sm text-gray-600">
          Belum punya akun peserta?{' '}
          <Link to="/register" className="font-bold text-indigo-600 hover:underline">
            Daftar di sini
          </Link>
        </div>
      </div>
    </div>
  );
}
