import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import { useAuth } from '../../hooks/useAuth.js';
import { resolveAssetUrl } from '../../api/client.js';

const OWNER_NAV = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/pets', label: 'Pet Profiles' },
  { to: '/medical-records', label: 'Medical Records' },
  { to: '/care-schedules', label: 'Care Schedules' },
  { to: '/care-guides', label: 'Care Guides' },
];

export default function Layout({ children, variant = 'auto' }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const useAppShell = variant === 'app' || (variant === 'auto' && Boolean(user));

  if (!useAppShell) {
    return (
      <div className="flex min-h-screen flex-col bg-[#F8F8F4] text-[#252C29]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    );
  }

  const handleLogout = async () => {
    setSidebarOpen(false);
    await logout();
    navigate('/login');
  };

  const initials = (user?.name || 'U')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const roleLabel = user?.role === 'admin' ? 'Administrator' : 'Pet Owner';

  const linkClass = ({ isActive }) =>
    `flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
      isActive
        ? 'bg-[#EDE6D9]/70 font-semibold text-[#244D3C]'
        : 'font-medium text-[#777F79] hover:bg-[#F8F8F4] hover:text-[#252C29]'
    }`;

  const SidebarContent = () => (
    <div className="flex h-full flex-col justify-between bg-white">
      <div>
        <div className="flex h-16 items-center justify-between border-b border-[#E4E4DC] px-5">
          <Link
            to="/"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-2.5"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#244D3C] text-[#F8F8F4]">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="7.5" cy="8.5" r="2" />
                <circle cx="12" cy="6.5" r="2" />
                <circle cx="16.5" cy="8.5" r="2" />
                <path d="M12 10.5c-3.5 0-6 2.5-6 5.2 0 1.8 1.4 3 3.2 3 1 0 1.9-.4 2.8-.4s1.8.4 2.8.4c1.8 0 3.2-1.2 3.2-3 0-2.7-2.5-5.2-6-5.2Z" />
              </svg>
            </span>
            <div className="leading-tight">
              <span className="block text-sm font-semibold text-[#252C29]">
                PawTrack
              </span>
              <span className="block text-[10px] font-medium uppercase tracking-wider text-[#777F79]">
                Care Workspace
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-[#777F79] hover:bg-[#F8F8F4] lg:hidden"
            aria-label="Close sidebar"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="space-y-6 px-3 py-5">
          <div>
            <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-[#777F79]">
              Pet Care
            </p>
            <div className="mt-2 space-y-1">
              {OWNER_NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setSidebarOpen(false)}
                  className={linkClass}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>

          {user?.role === 'admin' && (
            <div>
              <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-[#777F79]">
                Administration
              </p>
              <div className="mt-2 space-y-1">
                <NavLink
                  to="/admin/users"
                  onClick={() => setSidebarOpen(false)}
                  className={linkClass}
                >
                  User Directory
                </NavLink>
              </div>
            </div>
          )}
        </nav>
      </div>

      <div className="border-t border-[#E4E4DC] p-4">
        <div className="flex items-center gap-3">
          {user?.profile_picture ? (
            <img
              src={resolveAssetUrl(user.profile_picture)}
              alt={user.name}
              className="h-9 w-9 shrink-0 rounded-full object-cover border border-[#E4E4DC]"
            />
          ) : (
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EDE6D9] text-xs font-semibold text-[#244D3C]">
              {initials}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-[#252C29]">
              {user?.name}
            </p>
            <p className="truncate text-xs text-[#777F79]">{roleLabel}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="mt-3 w-full rounded-lg border border-[#E4E4DC] bg-white px-3 py-1.5 text-xs font-medium text-[#252C29] transition-colors hover:bg-[#F8F8F4] cursor-pointer"
        >
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F8F8F4] text-[#252C29]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-60 shrink-0 border-r border-[#E4E4DC] bg-white lg:block">
        <div className="sticky top-0 h-screen">
          <SidebarContent />
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#252C29]/40"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-64 border-r border-[#E4E4DC] bg-white shadow-xl">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#E4E4DC] bg-white/95 px-4 backdrop-blur-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-1.5 text-[#777F79] hover:bg-[#F8F8F4] hover:text-[#252C29] lg:hidden"
              aria-label="Open navigation"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <span className="text-xs font-medium text-[#777F79]">
              PawTrack Veterinary &amp; Pet Care Portal
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium">
            <Link to="/terms" className="text-[#777F79] hover:text-[#244D3C]">
              Terms of Care
            </Link>
            <Link
              to="/pets"
              className="rounded-lg bg-[#244D3C] px-3 py-1.5 text-white transition-colors hover:bg-[#1B3B2E]"
            >
              Manage Pets
            </Link>
          </div>
        </header>

        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
