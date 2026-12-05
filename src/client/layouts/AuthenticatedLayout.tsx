import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface Props {
  header?: React.ReactNode;
  children: React.ReactNode;
}

export default function AuthenticatedLayout({ header, children }: Props) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const isActive = (prefix: string) =>
    location.pathname === prefix || location.pathname.startsWith(`${prefix}/`);

  const navClass = (active: boolean) =>
    `inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium leading-5 transition ${
      active
        ? 'border-indigo-500 text-gray-900 font-semibold'
        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
    }`;

  const mobileClass = (active: boolean) =>
    `block w-full pl-3 pr-4 py-2 border-l-4 text-left text-base font-medium transition ${
      active
        ? 'border-indigo-500 text-indigo-700 bg-indigo-50'
        : 'border-transparent text-gray-600 hover:text-gray-800 hover:bg-gray-50'
    }`;

  const isAdmin = user?.role === 'admin';

  const handleLogout = async () => {
    const target = isAdmin ? '/kendali-7m9q2x' : '/login';
    await logout();
    navigate(target);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="shrink-0 flex items-center">
                <Link to="/" className="flex items-center gap-2 font-black text-indigo-700 text-lg">
                  <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-fuchsia-600 text-white flex items-center justify-center text-sm shadow">
                    ⚡
                  </span>
                  <span>SKD CBT</span>
                </Link>
              </div>

              <div className="hidden space-x-6 sm:-my-px sm:ml-8 sm:flex">
                <Link
                  to={isAdmin ? '/admin/dashboard' : '/latihan'}
                  className={navClass(isAdmin ? isActive('/admin/dashboard') : false)}
                >
                  Dashboard
                </Link>

                {isAdmin ? (
                  <>
                    <Link to="/admin/questions" className={navClass(isActive('/admin/questions'))}>
                      Bank Soal CBT
                    </Link>
                    <Link to="/admin/simulations" className={navClass(isActive('/admin/simulations'))}>
                      🎯 Paket Try Out
                    </Link>
                    <Link to="/admin/peserta" className={navClass(isActive('/admin/peserta'))}>
                      👥 Peserta
                    </Link>
                    <Link
                      to="/admin/live-quiz-questions"
                      className={navClass(isActive('/admin/live-quiz-questions'))}
                    >
                      <span className="font-bold text-indigo-600">🎨 Bank Soal Kahoot</span>
                    </Link>
                    <Link to="/admin/live-quiz" className={navClass(isActive('/admin/live-quiz'))}>
                      <span className="font-bold text-fuchsia-600">⚡ Event Live Quiz</span>
                    </Link>
                  </>
                ) : (
                  <>
                    <Link to="/latihan" className={navClass(isActive('/latihan'))}>
                      Modul Latihan
                    </Link>
                    <Link to="/simulasi" className={navClass(isActive('/simulasi'))}>
                      Ujian Simulasi
                    </Link>
                    <Link to="/live-quiz" className={navClass(isActive('/live-quiz'))}>
                      <span className="font-bold text-fuchsia-600">⚡ Live Quiz (Kahoot)</span>
                    </Link>
                  </>
                )}
              </div>
            </div>

            <div className="hidden sm:flex sm:items-center sm:ml-6">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setDropdownOpen((o) => !o)}
                  className="inline-flex items-center gap-2 px-3 py-2 text-sm font-semibold rounded-lg text-gray-700 hover:bg-gray-50 transition"
                >
                  {user?.avatar_url ? (
                    <img src={user.avatar_url} alt="" className="w-7 h-7 rounded-full object-cover" />
                  ) : (
                    <span className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-black text-xs">
                      {(user?.name || 'U').charAt(0).toUpperCase()}
                    </span>
                  )}
                  <span>{user?.name}</span>
                  <span className="text-xs text-gray-400">▼</span>
                </button>

                {dropdownOpen && (
                  <div
                    onMouseLeave={() => setDropdownOpen(false)}
                    className="absolute right-0 mt-2 w-48 rounded-xl shadow-lg bg-white ring-1 ring-black/5 py-1 z-50"
                  >
                    <Link
                      to="/profile"
                      onClick={() => setDropdownOpen(false)}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      👤 Profil Saya
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 font-semibold"
                    >
                      🚪 Log Out
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="-mr-2 flex items-center sm:hidden">
              <button
                type="button"
                onClick={() => setMobileOpen((o) => !o)}
                className="p-2 rounded-md text-gray-500 hover:bg-gray-100"
              >
                {mobileOpen ? '✕' : '☰'}
              </button>
            </div>
          </div>
        </div>

        {mobileOpen && (
          <div className="sm:hidden border-t border-gray-100 bg-white pb-3 pt-2 space-y-1">
            {isAdmin ? (
              <>
                <Link to="/admin/dashboard" onClick={() => setMobileOpen(false)} className={mobileClass(isActive('/admin/dashboard'))}>
                  Dashboard
                </Link>
                <Link to="/admin/questions" onClick={() => setMobileOpen(false)} className={mobileClass(isActive('/admin/questions'))}>
                  Bank Soal CBT
                </Link>
                <Link to="/admin/simulations" onClick={() => setMobileOpen(false)} className={mobileClass(isActive('/admin/simulations'))}>
                  🎯 Paket Try Out
                </Link>
                <Link to="/admin/peserta" onClick={() => setMobileOpen(false)} className={mobileClass(isActive('/admin/peserta'))}>
                  👥 Peserta
                </Link>
                <Link to="/admin/live-quiz-questions" onClick={() => setMobileOpen(false)} className={mobileClass(isActive('/admin/live-quiz-questions'))}>
                  🎨 Bank Soal Kahoot
                </Link>
                <Link to="/admin/live-quiz" onClick={() => setMobileOpen(false)} className={mobileClass(isActive('/admin/live-quiz'))}>
                  ⚡ Event Live Quiz
                </Link>
              </>
            ) : (
              <>
                <Link to="/latihan" onClick={() => setMobileOpen(false)} className={mobileClass(isActive('/latihan'))}>
                  Modul Latihan
                </Link>
                <Link to="/simulasi" onClick={() => setMobileOpen(false)} className={mobileClass(isActive('/simulasi'))}>
                  Ujian Simulasi
                </Link>
                <Link to="/live-quiz" onClick={() => setMobileOpen(false)} className={mobileClass(isActive('/live-quiz'))}>
                  ⚡ Live Quiz (Kahoot)
                </Link>
              </>
            )}
            <div className="border-t border-gray-200 pt-2 mt-2 px-4 flex items-center justify-between">
              <Link to="/profile" onClick={() => setMobileOpen(false)} className="text-sm font-semibold text-gray-700">
                👤 {user?.name}
              </Link>
              <button type="button" onClick={handleLogout} className="text-sm font-bold text-rose-600">
                Log Out
              </button>
            </div>
          </div>
        )}
      </nav>

      {header && (
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto py-5 px-4 sm:px-6 lg:px-8">{header}</div>
        </header>
      )}

      <main>{children}</main>
    </div>
  );
}
