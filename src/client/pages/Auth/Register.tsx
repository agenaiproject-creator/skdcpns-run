import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiFetch, ApiError } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';
import AuthShell, { AuthAlert, AuthButton, AuthField, GoogleButton, PasswordField } from '../../components/AuthShell';
import type { UserProfile } from '../../../shared/types';

export default function Register() {
  const { setUser } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await apiFetch<{ user: UserProfile }>('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          name,
          email,
          password,
          // Konfirmasi diganti tombol "Lihat" pada kolom password.
          password_confirmation: password,
        }),
      });
      setUser(res.user);
      navigate('/simulasi');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Registrasi gagal.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Buat akun gratis"
      subtitle="Daftar sekali, lalu ikuti Try Out SKD kapan saja."
      footer={
        <>
          Sudah punya akun?{' '}
          <Link to="/login" className="font-semibold text-blue-600 hover:underline">
            Masuk
          </Link>
        </>
      }
    >
      {error && <AuthAlert tone="error">{error}</AuthAlert>}

      <GoogleButton label="Daftar dengan Google" />

      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthField
          label="Nama lengkap"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
          required
        />
        <AuthField
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="nama@email.com"
          autoComplete="email"
          required
        />
        <PasswordField
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Minimal 6 karakter"
          autoComplete="new-password"
          minLength={6}
          required
        />
        <AuthButton loading={loading}>{loading ? 'Mendaftarkan…' : 'Daftar'}</AuthButton>
      </form>

      <p className="text-center text-xs leading-relaxed text-slate-500">
        Dengan mendaftar (termasuk lewat Google), Anda menyetujui{' '}
        <Link to="/syarat-ketentuan" className="font-medium text-slate-700 underline">
          Syarat &amp; Ketentuan
        </Link>{' '}
        dan{' '}
        <Link to="/kebijakan-privasi" className="font-medium text-slate-700 underline">
          Kebijakan Privasi
        </Link>
        .
      </p>
    </AuthShell>
  );
}
