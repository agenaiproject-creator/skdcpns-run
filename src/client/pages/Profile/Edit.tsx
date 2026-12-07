import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthenticatedLayout from '../../layouts/AuthenticatedLayout';
import { useAuth } from '../../context/AuthContext';
import { apiFetch, ApiError } from '../../lib/api';
import type { UserProfile } from '../../../shared/types';

export default function ProfileEdit() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user?.role === 'admin';

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [profileMsg, setProfileMsg] = useState('');

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwMsg, setPwMsg] = useState('');

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileMsg('');
    try {
      const res = await apiFetch<{ user: UserProfile }>('/api/profile', {
        method: 'PATCH',
        body: JSON.stringify({ name, email }),
      });
      setUser(res.user);
      setProfileMsg('✅ Profil berhasil diperbarui.');
    } catch (err) {
      setProfileMsg(`⚠️ ${err instanceof ApiError ? err.message : 'Gagal memperbarui profil.'}`);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwMsg('');
    try {
      await apiFetch('/api/profile/password', {
        method: 'PUT',
        body: JSON.stringify({
          current_password: currentPassword,
          password: newPassword,
          password_confirmation: confirmPassword,
        }),
      });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setPwMsg('✅ Password berhasil diperbarui.');
    } catch (err) {
      setPwMsg(`⚠️ ${err instanceof ApiError ? err.message : 'Gagal mengganti password.'}`);
    }
  };

  const handleDeleteAccount = async () => {
    if (!confirm('Hapus akun Anda secara permanen? Semua riwayat ujian akan ikut terhapus.')) return;
    await apiFetch('/api/profile', { method: 'DELETE' });
    setUser(null);
    navigate('/');
  };

  return (
    <AuthenticatedLayout
      header={
        <div>
          <h2>{isAdmin ? 'Akun & Keamanan' : 'Profil Pengguna'}</h2>
          {isAdmin && <p className="mt-1">Nama, email login, dan password akun administrator.</p>}
        </div>
      }
    >
      <div className="py-10 max-w-3xl mx-auto px-4 space-y-6">
        <form onSubmit={handleUpdateProfile} className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          <h3 className="font-semibold text-base text-gray-900">Informasi Profil</h3>
          {profileMsg && <p className="text-sm font-semibold text-indigo-700">{profileMsg}</p>}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Nama</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border-gray-300"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border-gray-300"
              required
            />
          </div>
          <button type="submit" className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-sm">
            Simpan Perubahan
          </button>
        </form>

        <form onSubmit={handleUpdatePassword} className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          <h3 className="font-semibold text-base text-gray-900">Ganti Password</h3>
          {pwMsg && <p className="text-sm font-semibold text-indigo-700">{pwMsg}</p>}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              {isAdmin ? 'Password Saat Ini' : 'Password Saat Ini (kosongkan jika daftar via Google)'}
            </label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full rounded-xl border-gray-300"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Password Baru</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full rounded-xl border-gray-300"
              minLength={6}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Konfirmasi Password Baru</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full rounded-xl border-gray-300"
              minLength={6}
              required
            />
          </div>
          <button type="submit" className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-sm">
            Perbarui Password
          </button>
        </form>

        {!isAdmin && (
        <div className="bg-white rounded-xl border border-rose-200 p-6 flex items-center justify-between">
          <div>
            <h3 className="font-extrabold text-rose-700">Hapus Akun</h3>
            <p className="text-xs text-gray-500">Tindakan ini tidak dapat dibatalkan.</p>
          </div>
          <button
            type="button"
            onClick={handleDeleteAccount}
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm"
          >
            Hapus Akun
          </button>
        </div>
        )}
      </div>
    </AuthenticatedLayout>
  );
}
