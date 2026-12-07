import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch, ApiError } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';
import AuthShell, { AuthAlert, AuthButton, AuthField, PasswordField } from '../../components/AuthShell';
import type { UserProfile } from '../../../shared/types';

export default function AdminLogin() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user?.role === 'admin') {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await apiFetch<{ user: UserProfile }>('/api/auth/kendali-7m9q2x', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      setUser(res.user);
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Login admin gagal.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell brand="Panel Admin" title="Masuk Panel Admin" subtitle="Khusus pengelola. Peserta silakan masuk lewat halaman utama.">
      {user && user.role !== 'admin' && (
        <AuthAlert tone="info">
          Anda sedang masuk sebagai peserta ({user.name}). Masuk dengan akun admin untuk membuka panel.
        </AuthAlert>
      )}
      {error && <AuthAlert tone="error">{error}</AuthAlert>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthField
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="username"
          required
        />
        <PasswordField
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          required
        />
        <AuthButton loading={loading}>{loading ? 'Memverifikasi…' : 'Masuk'}</AuthButton>
      </form>
    </AuthShell>
  );
}
