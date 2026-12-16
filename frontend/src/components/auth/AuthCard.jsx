import { Link } from 'react-router-dom';

export default function AuthCard({
  activeTab = 'login',
  eyebrow = 'Personal Care Access',
  title,
  subtitle,
  children,
}) {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:py-14">
      <div className="grid overflow-hidden rounded-xl border border-[#E4E4DC] bg-white shadow-sm md:grid-cols-12">
        {/* Left Veterinary Portal Panel */}
        <div className="flex flex-col justify-between bg-[#244D3C] p-8 text-white md:col-span-5">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F8F8F4] text-[#244D3C]">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="7.5" cy="8.5" r="2" />
                  <circle cx="12" cy="6.5" r="2" />
                  <circle cx="16.5" cy="8.5" r="2" />
                  <path d="M12 10.5c-3.5 0-6 2.5-6 5.2 0 1.8 1.4 3 3.2 3 1 0 1.9-.4 2.8-.4s1.8.4 2.8.4c1.8 0 3.2-1.2 3.2-3 0-2.7-2.5-5.2-6-5.2Z" />
                </svg>
              </span>
              <div>
                <p className="text-base font-semibold leading-none">PawTrack</p>
                <p className="mt-1 text-[10px] font-medium uppercase tracking-widest text-[#8FAF98]">
                  Veterinary Care Portal
                </p>
              </div>
            </div>

            <div className="mt-8 overflow-hidden rounded-xl border border-white/15 bg-[#1B3B2E]">
              <div className="aspect-[16/10] w-full bg-[#1B3B2E]">
                <img
                  src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=800&q=80"
                  alt="Dogs walking outdoors in calm morning light"
                  className="h-full w-full object-cover opacity-90"
                />
              </div>
              <div className="p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8FAF98]">
                  Unified Wellness Records
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#EDE6D9]/90">
                  Every vaccine, medication routine, and veterinary note kept in
                  one reliable place.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/15 pt-5">
            <div>
              <p className="text-lg font-semibold leading-none">Structured</p>
              <p className="mt-1 text-[11px] text-[#8FAF98]">
                Digital pet profiles
              </p>
            </div>
            <div>
              <p className="text-lg font-semibold leading-none">Protected</p>
              <p className="mt-1 text-[11px] text-[#8FAF98]">
                HTTP-only JWT sessions
              </p>
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="flex flex-col justify-between p-8 sm:p-10 md:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E4DC] pb-4">
              <div className="inline-flex rounded-lg bg-[#F8F8F4] p-1 border border-[#E4E4DC]">
                <Link
                  to="/login"
                  className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    activeTab === 'login'
                      ? 'bg-white text-[#252C29] shadow-xs font-semibold'
                      : 'text-[#777F79] hover:text-[#252C29]'
                  }`}
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    activeTab === 'register'
                      ? 'bg-white text-[#252C29] shadow-xs font-semibold'
                      : 'text-[#777F79] hover:text-[#252C29]'
                  }`}
                >
                  Register
                </Link>
              </div>

              <span className="text-xs font-medium text-[#777F79]">
                Encrypted Session
              </span>
            </div>

            <div className="mt-6 mb-6">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#244D3C]">
                {eyebrow}
              </p>
              <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#252C29]">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-1 text-sm text-[#777F79]">{subtitle}</p>
              )}
            </div>

            {children}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-[#E4E4DC] pt-4 text-xs text-[#777F79]">
            <span>PawTrack Pet Care System</span>
            <div className="flex items-center gap-2">
              <Link to="/terms" className="hover:text-[#244D3C]">
                Privacy
              </Link>
              <span>&bull;</span>
              <Link to="/terms" className="hover:text-[#244D3C]">
                Terms of Care
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
