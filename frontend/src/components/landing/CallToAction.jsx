import { Link } from 'react-router-dom';
import Container from '../layout/Container.jsx';
import Button from '../ui/Button.jsx';

export default function CallToAction() {
  return (
    <section className="bg-[#F8F8F4] pb-20 pt-4">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl bg-[#244D3C] px-8 py-10 text-white sm:flex-row sm:items-center sm:px-12">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold tracking-tight">
              Start organizing your pet&apos;s health records today.
            </h2>
            <p className="mt-2 text-sm text-[#EDE6D9]/90">
              Create your free PawTrack account to keep vaccinations, schedules,
              and care notes structured.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link to="/register">
              <Button variant="secondary" size="lg">
                Get Started
              </Button>
            </Link>
            <Link to="/terms">
              <Button
                variant="outline"
                size="lg"
                className="border-white/25 bg-transparent text-white hover:bg-white/10"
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
