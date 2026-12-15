import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import Container from './Container.jsx';
import { useAuth } from '../../hooks/useAuth.js';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors whitespace-nowrap ${
      isActive ? 'text-[#0e5a49] font-semibold' : 'text-slate-600 hover:text-slate-900'
    }`;

  const handleLogout = async () => {
    setMenuOpen(false);
    await logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0e5a49] text-white shadow-xs">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="7.5" cy="8.5" r="2" />
                <circle cx="12" cy="6.5" r="2" />
                <circle cx="16.5" cy="8.5" r="2" />
                <path d="M12 10.5c-3.5 0-6 2.5-6 5.2 0 1.8 1.4 3 3.2 3 1 0 1.9-.4 2.8-.4s1.8.4 2.8.4c1.8 0 3.2-1.2 3.2-3 0-2.7-2.5-5.2-6-5.2Z" />
              </svg>
            </span>
            <div className="leading-tight">
              <span className="block text-base font-bold tracking-tight text-slate-900">
                PawTrack
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Pet Care Portal
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-5 lg:flex">
            {user ? (
              <>
                <NavLink to="/dashboard" className={navLinkClass}>
                  Dashboard
                </NavLink>
                <NavLink to="/pets" className={navLinkClass}>
                  My Pets
                </NavLink>
                <NavLink to="/medical-records" className={navLinkClass}>
                  Medical
                </NavLink>
                <NavLink to="/care-schedules" className={navLinkClass}>
                  Schedules
                </NavLink>
                <NavLink to="/care-guides" className={navLinkClass}>
                  Care Guides
                </NavLink>
                {user.role === 'admin' && (
                  <NavLink to="/admin/users" className={navLinkClass}>
                    Admin Users
                  </NavLink>
                )}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-xl bg-[#0e5a49] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0b493b] cursor-pointer"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <NavLink to="/" end className={navLinkClass}>
                  Home
                </NavLink>
                <NavLink to="/care-guides" className={navLinkClass}>
                  Care Guides
                </NavLink>
                <NavLink to="/terms" className={navLinkClass}>
                  Terms
                </NavLink>
                <NavLink to="/login" className={navLinkClass}>
                  Sign In
                </NavLink>
                <Link
                  to="/register"
                  className="rounded-xl bg-[#0e5a49] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0b493b]"
                >
                  Get Started
                </Link>
              </>
            )}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            aria-label="Toggle navigation menu"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="space-y-2 border-t border-slate-200 py-4 lg:hidden">
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  Dashboard
                </Link>
                <Link
                  to="/pets"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  My Pets
                </Link>
                <Link
                  to="/medical-records"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  Medical Records
                </Link>
                <Link
                  to="/care-schedules"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  Care Schedules
                </Link>
                <Link
                  to="/care-guides"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  Care Guides
                </Link>
                {user.role === 'admin' && (
                  <Link
                    to="/admin/users"
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#0e5a49] hover:bg-slate-100"
                  >
                    Admin Users
                  </Link>
                )}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="block w-full rounded-xl bg-[#0e5a49] px-3 py-2 text-center text-sm font-semibold text-white hover:bg-[#0b493b] cursor-pointer"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  Home
                </Link>
                <Link
                  to="/care-guides"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  Care Guides
                </Link>
                <Link
                  to="/terms"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  Terms
                </Link>
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl bg-[#0e5a49] px-3 py-2 text-center text-sm font-semibold text-white hover:bg-[#0b493b]"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        )}
      </Container>
    </header>
  );
}
