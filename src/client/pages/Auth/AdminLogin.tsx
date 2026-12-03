import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiFetch, ApiError } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';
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
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-zinc-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-900/90 border border-slate-700/80 rounded-3xl shadow-2xl p-8 space-y-6 text-slate-100">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-extrabold uppercase tracking-wider">
            🛡️ Portal Administrator
          </div>
          <h1 className="font-black text-2xl text-white">Login Admin</h1>
          <p className="text-sm text-slate-400">
            Khusus pengelola Bank Soal CBT, Ujian Simulasi, dan Host Live Quiz
          </p>
        </div>

        {user && user.role !== 'admin' && (
          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/30 text-amber-200 text-xs font-semibold">
            Anda sedang login sebagai peserta (<span className="font-mono">{user.email}</span>). Masuk dengan akun Administrator untuk membuka panel admin.
          </div>
        )}

        {error && (
          <div className="p-3.5 rounded-xl bg-rose-500/15 border border-rose-400/40 text-rose-200 text-sm font-semibold">
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-300 mb-1">Email Administrator</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@domain.com"
              className="w-full rounded-xl bg-slate-800 border-slate-700 text-white placeholder-slate-500 focus:border-amber-400 focus:ring-amber-400"
              autoComplete="username"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-300 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl bg-slate-800 border-slate-700 text-white placeholder-slate-500 focus:border-amber-400 focus:ring-amber-400"
              autoComplete="current-password"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-black shadow-lg transition disabled:opacity-50"
          >
            {loading ? 'Memverifikasi...' : 'Masuk Panel Admin'}
          </button>
        </form>

        <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <Link to="/login" className="font-semibold text-indigo-300 hover:text-indigo-200 hover:underline">
            ← Login Peserta
          </Link>
          <Link to="/" className="hover:text-slate-200 hover:underline">
            Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
