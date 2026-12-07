import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface Props {
  header?: React.ReactNode;
  children: React.ReactNode;
}

/* ------------------------------------------------------------------ */
/* Ikon garis (gaya Heroicons outline) — satu warna, ikut warna teks.  */
/* ------------------------------------------------------------------ */
const ICONS: Record<string, string> = {
  home: 'M2.25 12l8.954-8.955a1.126 1.126 0 011.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25',
  package: 'M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0l-3-3m3 3l3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z',
  book: 'M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25',
  users: 'M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z',
  chart: 'M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z',
  list: 'M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z',
  bolt: 'M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z',
  target: 'M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  user: 'M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z',
  logout: 'M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75',
  menu: 'M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5',
  close: 'M6 18L18 6M6 6l12 12',
  collapse: 'M18.75 19.5l-7.5-7.5 7.5-7.5m-6 15L5.25 12l7.5-7.5',
  expand: 'M5.25 4.5l7.5 7.5-7.5 7.5m6-15l7.5 7.5-7.5 7.5',
  key: 'M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z',
  chevron: 'M19.5 8.25l-7.5 7.5-7.5-7.5',
};

function Icon({ name, className = 'w-5 h-5' }: { name: keyof typeof ICONS; className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d={ICONS[name]} />
    </svg>
  );
}

interface NavItem {
  to: string;
  label: string;
  icon: keyof typeof ICONS;
}

const ADMIN_NAV: { title: string; items: NavItem[] }[] = [
  { title: 'Utama', items: [{ to: '/admin/dashboard', label: 'Dashboard', icon: 'home' }] },
  {
    title: 'Try Out',
    items: [
      { to: '/admin/simulations', label: 'Paket Try Out', icon: 'package' },
      { to: '/admin/questions', label: 'Bank Soal', icon: 'book' },
      { to: '/admin/peserta', label: 'Peserta', icon: 'users' },
      { to: '/admin/penjualan', label: 'Penjualan', icon: 'chart' },
    ],
  },
  {
    title: 'Live Quiz',
    items: [
      { to: '/admin/live-quiz', label: 'Event Live Quiz', icon: 'bolt' },
      { to: '/admin/live-quiz-questions', label: 'Bank Soal Live Quiz', icon: 'list' },
    ],
  },
];

const USER_NAV: NavItem[] = [
  { to: '/simulasi', label: 'Try Out', icon: 'target' },
  { to: '/live-quiz', label: 'Live Quiz', icon: 'bolt' },
];

function Brand() {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <span className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center text-sm font-bold">
        S
      </span>
      <span className="font-semibold text-slate-900 tracking-tight">SKD CBT</span>
    </Link>
  );
}

function Avatar({ name, url, size = 'w-8 h-8' }: { name?: string; url?: string | null; size?: string }) {
  if (url) return <img src={url} alt="" className={`${size} rounded-full object-cover`} />;
  return (
    <span className={`${size} rounded-full bg-blue-50 text-blue-700 flex items-center justify-center font-semibold text-xs`}>
      {(name || 'U').charAt(0).toUpperCase()}
    </span>
  );
}

export default function AuthenticatedLayout({ header, children }: Props) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [collapsed, setCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('admin.sidebar.collapsed') === '1';
    } catch {
      return false;
    }
  });
  const toggleCollapsed = () =>
    setCollapsed((c) => {
      try {
        localStorage.setItem('admin.sidebar.collapsed', c ? '0' : '1');
      } catch {
        /* abaikan */
      }
      return !c;
    });

  // Tutup menu saat pindah halaman.
  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  const isActive = (prefix: string) =>
    location.pathname === prefix || location.pathname.startsWith(`${prefix}/`);

  const isAdmin = user?.role === 'admin';

  const handleLogout = async () => {
    const target = isAdmin ? '/kendali-7m9q2x' : '/login';
    await logout();
    navigate(target);
  };

  if (isAdmin) {
    const sideLink = (item: NavItem, mini: boolean) => {
      const active = isActive(item.to);
      return (
        <Link
          key={item.to}
          to={item.to}
          title={mini ? item.label : undefined}
          aria-label={mini ? item.label : undefined}
          aria-current={active ? 'page' : undefined}
          className={`group flex items-center rounded-lg py-2 text-sm font-medium transition ${
            mini ? 'justify-center px-2' : 'gap-3 px-3'
          } ${active ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
        >
          <Icon
            name={item.icon}
            className={`w-5 h-5 shrink-0 ${active ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-500'}`}
          />
          {!mini && <span className="truncate">{item.label}</span>}
        </Link>
      );
    };

    const sidebar = (mini: boolean) => (
      <div className="flex h-full flex-col bg-white border-r border-slate-200">
        <div className={`h-16 flex items-center border-b border-slate-100 ${mini ? 'justify-center' : 'px-5'}`}>
          <Link to="/admin/dashboard" className="flex items-center gap-2.5" title="Panel Admin">
            <span className="w-8 h-8 shrink-0 rounded-lg bg-blue-600 text-white flex items-center justify-center">
              <Icon name="key" className="w-4 h-4" />
            </span>
            {!mini && <span className="text-sm font-semibold tracking-[0.14em] text-slate-900">PANEL ADMIN</span>}
          </Link>
        </div>
        <nav className={`flex-1 overflow-y-auto py-5 space-y-5 ${mini ? 'px-2' : 'px-3'}`}>
          {ADMIN_NAV.map((group, gi) => (
            <div key={group.title}>
              {mini ? (
                gi > 0 && <div className="mx-2 mb-3 border-t border-slate-100" />
              ) : (
                <div className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {group.title}
                </div>
              )}
              <div className="space-y-0.5">{group.items.map((item) => sideLink(item, mini))}</div>
            </div>
          ))}
        </nav>
        <div className={`border-t border-slate-100 p-3 ${mini ? 'px-2' : ''}`}>
          <button
            type="button"
            onClick={handleLogout}
            title={mini ? 'Keluar' : undefined}
            aria-label="Keluar"
            className={`w-full flex items-center rounded-lg py-2 text-sm font-medium text-slate-600 hover:bg-rose-50 hover:text-rose-700 transition ${
              mini ? 'justify-center px-2' : 'gap-3 px-3'
            }`}
          >
            <Icon name="logout" className="w-5 h-5 shrink-0 text-slate-400" />
            {!mini && 'Keluar'}
          </button>
        </div>
      </div>
    );

    const desktopWidth = collapsed ? 'lg:w-[72px]' : 'lg:w-64';
    const contentPad = collapsed ? 'lg:pl-[72px]' : 'lg:pl-64';

    return (
      <div className="min-h-screen bg-slate-50">
        {/* Sidebar desktop */}
        <aside
          className={`hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block transition-[width] duration-200 ${desktopWidth}`}
        >
          {sidebar(collapsed)}
        </aside>

        {/* Sidebar mobile (off-canvas) */}
        {mobileOpen && (
          <div className="lg:hidden fixed inset-0 z-40">
            <div className="absolute inset-0 bg-slate-900/30" onClick={() => setMobileOpen(false)} />
            <aside className="absolute inset-y-0 left-0 w-72 max-w-[85%] shadow-xl">{sidebar(false)}</aside>
          </div>
        )}

        <div className={`transition-[padding] duration-200 ${contentPad}`}>
          {/* Bar atas */}
          <div className="sticky top-0 z-20 h-16 bg-white/90 backdrop-blur border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden -ml-1 p-2 rounded-lg text-slate-500 hover:bg-slate-100"
                aria-label="Buka menu"
              >
                <Icon name="menu" />
              </button>
              <button
                type="button"
                onClick={toggleCollapsed}
                className="hidden lg:inline-flex -ml-2 p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700"
                title={collapsed ? 'Lebarkan menu' : 'Kecilkan menu'}
                aria-label={collapsed ? 'Lebarkan menu' : 'Kecilkan menu'}
              >
                <Icon name={collapsed ? 'expand' : 'collapse'} />
              </button>
              <span className="lg:hidden text-sm font-semibold tracking-[0.14em] text-slate-900">PANEL ADMIN</span>
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setDropdownOpen((o) => !o)}
                className="flex items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-slate-50 transition"
                aria-haspopup="menu"
                aria-expanded={dropdownOpen}
              >
                <div className="text-right hidden sm:block">
                  <div className="text-sm font-medium text-slate-900 leading-tight">{user?.name}</div>
                  <div className="text-xs text-slate-500 leading-tight">Administrator</div>
                </div>
                <Avatar name={user?.name} url={user?.avatar_url} />
                <Icon name="chevron" className="w-4 h-4 text-slate-400" />
              </button>
              {dropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
                  <div role="menu" className="absolute right-0 mt-2 w-56 rounded-xl shadow-lg bg-white ring-1 ring-slate-200 py-1 z-50">
                    <div className="px-4 py-2.5 border-b border-slate-100">
                      <div className="text-sm font-medium text-slate-900 truncate">{user?.name}</div>
                      <div className="text-xs text-slate-500 truncate">{user?.email}</div>
                    </div>
                    <Link
                      to="/profile"
                      role="menuitem"
                      className="flex items-center gap-2.5 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                    >
                      <Icon name="key" className="w-4 h-4 text-slate-400" /> Akun &amp; Keamanan
                    </Link>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 text-left px-4 py-2 text-sm text-rose-600 hover:bg-rose-50"
                    >
                      <Icon name="logout" className="w-4 h-4" /> Keluar
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {header && (
            <header className="page-header bg-white border-b border-slate-200">
              <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">{header}</div>
            </header>
          )}

          <main>{children}</main>
        </div>
      </div>
    );
  }

  /* ------------------------------ Peserta ------------------------------ */
  const topLink = (item: NavItem) => {
    const active = isActive(item.to);
    return (
      <Link
        key={item.to}
        to={item.to}
        className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition ${
          active ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
        }`}
      >
        <Icon name={item.icon} className="w-4 h-4" />
        {item.label}
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-8">
              <Brand />
              <div className="hidden sm:flex items-center gap-1">{USER_NAV.map(topLink)}</div>
            </div>

            <div className="hidden sm:flex sm:items-center">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setDropdownOpen((o) => !o)}
                  className="inline-flex items-center gap-2 px-2 py-1.5 text-sm font-medium rounded-lg text-slate-700 hover:bg-slate-50 transition"
                >
                  <Avatar name={user?.name} url={user?.avatar_url} size="w-7 h-7" />
                  <span>{user?.name}</span>
                  <Icon name="chevron" className="w-4 h-4 text-slate-400" />
                </button>

                {dropdownOpen && (
                  <div
                    onMouseLeave={() => setDropdownOpen(false)}
                    className="absolute right-0 mt-2 w-48 rounded-xl shadow-lg bg-white ring-1 ring-slate-200 py-1 z-50"
                  >
                    <Link to="/profile" className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
                      <Icon name="user" className="w-4 h-4 text-slate-400" /> Profil Saya
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 text-left px-4 py-2 text-sm text-rose-600 hover:bg-rose-50"
                    >
                      <Icon name="logout" className="w-4 h-4" /> Keluar
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="-mr-2 flex items-center sm:hidden">
              <button
                type="button"
                onClick={() => setMobileOpen((o) => !o)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"
                aria-label="Menu"
              >
                <Icon name={mobileOpen ? 'close' : 'menu'} />
              </button>
            </div>
          </div>
        </div>

        {mobileOpen && (
          <div className="sm:hidden border-t border-slate-100 bg-white px-4 pb-3 pt-2 space-y-1">
            {USER_NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${
                  isActive(item.to) ? 'bg-blue-50 text-blue-700' : 'text-slate-600'
                }`}
              >
                <Icon name={item.icon} className="w-5 h-5" />
                {item.label}
              </Link>
            ))}
            <div className="border-t border-slate-100 pt-2 mt-2 flex items-center justify-between px-3">
              <Link to="/profile" className="text-sm font-medium text-slate-700">
                {user?.name}
              </Link>
              <button type="button" onClick={handleLogout} className="text-sm font-medium text-rose-600">
                Keluar
              </button>
            </div>
          </div>
        )}
      </nav>

      {header && (
        <header className="page-header bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">{header}</div>
        </header>
      )}

      <main>{children}</main>
    </div>
  );
}
