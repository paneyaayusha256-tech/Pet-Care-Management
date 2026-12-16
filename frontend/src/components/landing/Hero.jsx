import { Link } from 'react-router-dom';
import Container from '../layout/Container.jsx';
import Button from '../ui/Button.jsx';

export default function Hero() {
  return (
    <section className="border-b border-[#E4E4DC] bg-[#F8F8F4] py-16 sm:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#244D3C]">
              Veterinary &amp; Pet Healthcare Platform
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[#252C29] sm:text-5xl leading-[1.15]">
              Clear, dependable health records for every pet you care for.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#777F79] sm:text-lg">
              PawTrack brings pet profiles, vaccination timelines, deworming
              logs, daily feeding routines, and clinical records together in one
              calm, structured workspace.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/register">
                <Button size="lg">Create Account</Button>
              </Link>
              <Link to="/login">
                <Button variant="outline" size="lg">
                  Sign In to Portal
                </Button>
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#E4E4DC] pt-6">
              <div>
                <p className="text-lg font-semibold text-[#252C29]">Digital</p>
                <p className="mt-0.5 text-xs text-[#777F79]">
                  Pet health records
                </p>
              </div>
              <div>
                <p className="text-lg font-semibold text-[#252C29]">Timely</p>
                <p className="mt-0.5 text-xs text-[#777F79]">
                  Vaccine reminders
                </p>
              </div>
              <div>
                <p className="text-lg font-semibold text-[#252C29]">Verified</p>
                <p className="mt-0.5 text-xs text-[#777F79]">
                  Role-based access
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-[#E4E4DC] bg-white shadow-sm">
              <div className="aspect-[4/3] w-full bg-[#EDE6D9]">
                <img
                  src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=1000&q=80"
                  alt="Healthy golden dog resting calmly"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="grid grid-cols-3 divide-x divide-[#E4E4DC] border-t border-[#E4E4DC] bg-white px-5 py-4 text-xs">
                <div className="pr-3">
                  <p className="text-[#777F79]">Patient</p>
                  <p className="mt-0.5 font-semibold text-[#252C29]">
                    Bella &bull; Retriever
                  </p>
                </div>
                <div className="px-3">
                  <p className="text-[#777F79]">Immunization</p>
                  <p className="mt-0.5 font-semibold text-[#244D3C]">
                    Rabies Up to Date
                  </p>
                </div>
                <div className="pl-3">
                  <p className="text-[#777F79]">Weight</p>
                  <p className="mt-0.5 font-semibold text-[#252C29]">
                    28.4 kg &bull; Steady
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
