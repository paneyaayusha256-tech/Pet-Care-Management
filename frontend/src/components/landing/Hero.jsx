import { Link } from 'react-router-dom';
import Container from '../layout/Container.jsx';
import Button from '../ui/Button.jsx';

export default function Hero() {
  return (
    <section className="border-b border-slate-200 bg-gradient-to-b from-[#e6f3ef]/80 to-slate-50 py-16 sm:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#e6f3ef] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0e5a49]">
              Clinical Care Portal
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Unified pet health, records, and care in one calm space.
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              PawTrack helps pet owners and administrators keep pet profiles,
              vaccinations, deworming logs, medications, feeding routines, and
              weight trends organized in one dependable place.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/register">
                <Button size="lg">Create Free Account</Button>
              </Link>
              <Link to="/login">
                <Button variant="outline" size="lg">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-md">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0e5a49]">
                  Unified Wellness Sync
                </p>
                <h2 className="mt-1 text-lg font-bold text-slate-900">
                  Max &bull; Golden Retriever
                </h2>
              </div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                Up to Date
              </span>
            </div>

            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    DHPP Booster
                  </p>
                  <p className="text-xs text-slate-500">Vaccination Schedule</p>
                </div>
                <span className="text-xs font-semibold text-[#0e5a49]">
                  Due in 5 days
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    Morning &amp; Evening Meals
                  </p>
                  <p className="text-xs text-slate-500">1.5 cups Salmon &amp; Rice Kibble</p>
                </div>
                <span className="text-xs font-semibold text-slate-600">
                  8:00 AM / 7:00 PM
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    Active BCS Weight
                  </p>
                  <p className="text-xs text-slate-500">Healthy Steady State</p>
                </div>
                <span className="text-xs font-semibold text-slate-600">
                  31.5 kg
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
