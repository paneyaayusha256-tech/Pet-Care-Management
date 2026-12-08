import { Link } from 'react-router-dom';
import Container from '../layout/Container.jsx';
import Button from '../ui/Button.jsx';

export default function Hero() {
  return (
    <section className="border-b border-stone-200 bg-gradient-to-b from-teal-50/70 to-stone-50 py-16 sm:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-800">
              Pet Care Management Platform
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-stone-900 sm:text-5xl">
              Every pet&apos;s health, schedule, and care in one place.
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-stone-600">
              PawCare helps pet owners and administrators organize pet profiles,
              vaccination logs, vet appointments, and daily feeding routines
              without the scattered spreadsheets.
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

          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-md">
            <div className="flex items-center justify-between border-b border-stone-100 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                  Daily Care Snapshot
                </p>
                <h2 className="mt-1 text-lg font-bold text-stone-900">
                  Bella &bull; Golden Retriever
                </h2>
              </div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                Up to date
              </span>
            </div>

            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between rounded-xl bg-stone-50 px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-stone-800">
                    Rabies Booster
                  </p>
                  <p className="text-xs text-stone-500">Annual Vaccination</p>
                </div>
                <span className="text-xs font-semibold text-teal-700">
                  Due in 14 days
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-stone-50 px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-stone-800">
                    Morning &amp; Evening Meals
                  </p>
                  <p className="text-xs text-stone-500">2 cups dry kibble</p>
                </div>
                <span className="text-xs font-semibold text-stone-600">
                  7:30 AM / 6:30 PM
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-stone-50 px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-stone-800">
                    Wellness Checkup
                  </p>
                  <p className="text-xs text-stone-500">City Vet Clinic</p>
                </div>
                <span className="text-xs font-semibold text-stone-600">
                  Scheduled
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
