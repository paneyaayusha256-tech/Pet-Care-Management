import { Link } from 'react-router-dom';
import Container from '../layout/Container.jsx';
import Button from '../ui/Button.jsx';

export default function CallToAction() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="rounded-3xl bg-[#0e5a49] px-6 py-12 text-center text-white shadow-lg sm:px-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to organize your pet&apos;s care?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-emerald-100">
            Join PawTrack today to keep health records, appointments, and daily
            routines in one synchronized space.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/register">
              <Button variant="secondary" size="lg">
                Get Started Now
              </Button>
            </Link>
            <Link to="/terms">
              <Button
                variant="outline"
                size="lg"
                className="border-emerald-300/60 bg-transparent text-white hover:bg-white/10"
              >
                Terms of Care
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
