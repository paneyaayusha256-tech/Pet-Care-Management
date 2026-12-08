import { Link } from 'react-router-dom';

export default function AuthCard({
  activeTab = 'login',
  eyebrow = 'PERSONAL CARE ACCESS',
  title,
  subtitle,
  children,
}) {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:py-14">
      <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl md:grid-cols-12">
        {/* Left Clinical Care Portal Panel */}
        <div className="flex flex-col justify-between bg-[#0e5a49] p-8 text-white md:col-span-5">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0e5a49]">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="7.5" cy="8.5" r="2" />
                  <circle cx="12" cy="6.5" r="2" />
                  <circle cx="16.5" cy="8.5" r="2" />
                  <path d="M12 10.5c-3.5 0-6 2.5-6 5.2 0 1.8 1.4 3 3.2 3 1 0 1.9-.4 2.8-.4s1.8.4 2.8.4c1.8 0 3.2-1.2 3.2-3 0-2.7-2.5-5.2-6-5.2Z" />
                </svg>
              </span>
              <div>
                <p className="text-lg font-bold leading-none">PawTrack</p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-emerald-200">
                  Clinical Care Portal
                </p>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xs">
              <div className="mb-4 flex h-32 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400/20 to-teal-900/40 border border-white/10">
                <div className="text-center px-4">
                  <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-white/15">
                    <svg className="h-6 w-6 text-emerald-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <p className="text-xs font-medium text-emerald-100">
                    Companion Health &amp; Care Sync
                  </p>
                </div>
              </div>

              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-emerald-200">
                <span className="h-2 w-2 rounded-full bg-emerald-300" />
                Unified Wellness Sync
              </p>
              <p className="mt-2 text-xs leading-relaxed text-emerald-50/90">
                Every vaccine, dosage, and vet checkup in one synchronized calm
                space.
              </p>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-white/15 pt-5">
            <div>
              <p className="text-xl font-bold leading-none">99.8%</p>
              <p className="mt-1 text-[11px] text-emerald-200">
                On-time care tracking
              </p>
            </div>
            <div>
              <p className="text-xl font-bold leading-none">24/7</p>
              <p className="mt-1 text-[11px] text-emerald-200">
                Record accessibility
              </p>
            </div>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-emerald-200">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </span>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="flex flex-col justify-between p-8 sm:p-10 md:col-span-7">
          <div>
            {/* Top Tabs & Encrypted Badge */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
              <div className="inline-flex rounded-xl bg-slate-100 p-1">
                <Link
                  to="/login"
                  className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors ${
                    activeTab === 'login'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors ${
                    activeTab === 'register'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  Register
                </Link>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                Encrypted Storage
              </span>
            </div>

            <div className="mt-7 mb-6">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0e5a49]">
                {eyebrow}
              </p>
              <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
              )}
            </div>

            {children}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-slate-400">
            <span>PawTrack v2.4</span>
            <div className="flex items-center gap-2">
              <Link to="/terms" className="hover:text-[#0e5a49]">
                Privacy
              </Link>
              <span>&bull;</span>
              <Link to="/terms" className="hover:text-[#0e5a49]">
                Terms of Care
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
