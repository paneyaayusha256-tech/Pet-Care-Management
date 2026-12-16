import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import Container from './Container.jsx';
import { useAuth } from '../../hooks/useAuth.js';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const navLinkClass = ({ isActive }) =>
    `text-sm transition-colors whitespace-nowrap ${
      isActive
        ? 'font-semibold text-[#244D3C]'
        : 'font-medium text-[#777F79] hover:text-[#252C29]'
    }`;

  const handleLogout = async () => {
    setMenuOpen(false);
    await logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4E4DC] bg-white/95 backdrop-blur-xs">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#244D3C] text-[#F8F8F4]">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="7.5" cy="8.5" r="2" />
                <circle cx="12" cy="6.5" r="2" />
                <circle cx="16.5" cy="8.5" r="2" />
                <path d="M12 10.5c-3.5 0-6 2.5-6 5.2 0 1.8 1.4 3 3.2 3 1 0 1.9-.4 2.8-.4s1.8.4 2.8.4c1.8 0 3.2-1.2 3.2-3 0-2.7-2.5-5.2-6-5.2Z" />
              </svg>
            </span>
            <span className="text-base font-semibold tracking-tight text-[#252C29]">
              PawTrack
            </span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            <NavLink to="/" end className={navLinkClass}>
              Overview
            </NavLink>
            <NavLink to="/care-guides" className={navLinkClass}>
              Care Guides
            </NavLink>
            <NavLink to="/terms" className={navLinkClass}>
              Terms of Care
            </NavLink>
            {user ? (
              <>
                <NavLink to="/dashboard" className={navLinkClass}>
                  Dashboard
                </NavLink>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-lg border border-[#E4E4DC] bg-white px-3.5 py-1.5 text-sm font-medium text-[#252C29] transition-colors hover:bg-[#F8F8F4] cursor-pointer"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <div className="flex items-center gap-3 pl-2">
                <NavLink to="/login" className={navLinkClass}>
                  Sign In
                </NavLink>
                <Link
                  to="/register"
                  className="rounded-lg bg-[#244D3C] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1B3B2E]"
                >
                  Get Started
                </Link>
              </div>
            )}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="rounded-lg p-2 text-[#777F79] hover:bg-[#EDE6D9]/50 hover:text-[#252C29] md:hidden"
            aria-label="Toggle navigation menu"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="space-y-1 border-t border-[#E4E4DC] py-3 md:hidden">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-[#252C29] hover:bg-[#EDE6D9]/40"
            >
              Overview
            </Link>
            <Link
              to="/care-guides"
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-[#252C29] hover:bg-[#EDE6D9]/40"
            >
              Care Guides
            </Link>
            <Link
              to="/terms"
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-[#252C29] hover:bg-[#EDE6D9]/40"
            >
              Terms of Care
            </Link>
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-[#244D3C] hover:bg-[#EDE6D9]/40"
                >
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-2 block w-full rounded-lg border border-[#E4E4DC] bg-white px-3 py-2 text-center text-sm font-medium text-[#252C29] cursor-pointer"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <div className="mt-2 grid grid-cols-2 gap-2 pt-2 border-t border-[#E4E4DC]">
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg border border-[#E4E4DC] px-3 py-2 text-center text-sm font-medium text-[#252C29]"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg bg-[#244D3C] px-3 py-2 text-center text-sm font-medium text-white"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        )}
      </Container>
    </header>
  );
}
