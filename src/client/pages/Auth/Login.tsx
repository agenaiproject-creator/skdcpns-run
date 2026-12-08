import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { apiFetch, ApiError } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';
import { clearAuthNotice, peekAuthNotice } from '../../lib/authNotice';
import AuthShell, { AuthAlert, AuthButton, AuthField, GoogleButton, PasswordField } from '../../components/AuthShell';
import TurnstileWidget, { type TurnstileWidgetHandle } from '../../components/TurnstileWidget';
import type { UserProfile } from '../../../shared/types';

function getOAuthErrorMessage(code: string | null): string {
  if (!code) return '';
  if (code === 'account_suspended') {
    return 'Akun Anda dibekukan. Hubungi CS untuk informasi lebih lanjut.';
  }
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
    return 'Login Google belum tersedia. Silakan masuk dengan email dan password.';
  }
  return 'Login Google gagal. Silakan coba lagi atau masuk dengan email dan password.';
}

export default function Login() {
  const { user, setUser, turnstileSiteKey } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const oauthError = searchParams.get('error');
  const turnstileRef = useRef<TurnstileWidgetHandle>(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [error, setError] = useState(getOAuthErrorMessage(oauthError));
  const [loading, setLoading] = useState(false);
  const [notice] = useState(peekAuthNotice);

  useEffect(() => {
    clearAuthNotice();
  }, []);

  useEffect(() => {
    if (user?.role === 'user') {
      navigate('/home', { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await apiFetch<{ user: UserProfile }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password, 'cf-turnstile-response': turnstileToken }),
      });
      setUser(res.user);
      navigate('/home', { replace: true });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Login gagal.');
    } finally {
      turnstileRef.current?.reset();
      setTurnstileToken('');
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Masuk ke akun Anda"
      subtitle="Lanjutkan Try Out dan lihat hasil ujian Anda."
      footer={
        <>
          Belum punya akun?{' '}
          <Link to="/register" className="font-semibold text-blue-600 hover:underline">
            Daftar gratis
          </Link>
        </>
      }
    >
      {notice && !error && <AuthAlert tone="info">{notice}</AuthAlert>}
      {error && <AuthAlert tone="error">{error}</AuthAlert>}

      <GoogleButton label="Masuk dengan Google" />

      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthField
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="nama@email.com"
          autoComplete="username"
          required
        />
        <div>
          <PasswordField
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
          <details className="mt-2 text-sm text-slate-600">
            <summary className="ml-auto w-fit cursor-pointer list-none font-medium text-blue-600 hover:underline">
              Lupa password?
            </summary>
            <div className="mt-2 space-y-1 rounded-lg bg-slate-50 p-3 leading-relaxed">
              <p>
                Hubungi kami atau penjual tempat Anda membeli dan sebutkan email akun Anda. Kami akan mengirim{' '}
                <b>password sementara</b>; paket dan riwayat ujian Anda tetap aman.
              </p>
              <p>Jika dulu mendaftar dengan Google, cukup tekan tombol Google di atas.</p>
            </div>
          </details>
        </div>
        <TurnstileWidget ref={turnstileRef} sitekey={turnstileSiteKey} action="login" onToken={setTurnstileToken} />
        <AuthButton loading={loading} disabled={Boolean(turnstileSiteKey) && !turnstileToken}>
          {loading ? 'Memproses…' : 'Masuk'}
        </AuthButton>
      </form>
    </AuthShell>
  );
}
