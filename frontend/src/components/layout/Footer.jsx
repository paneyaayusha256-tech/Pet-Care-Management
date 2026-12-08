import { Link } from 'react-router-dom';
import Container from './Container.jsx';

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white py-10">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <Link to="/" className="text-base font-bold text-stone-900">
              PawCare
            </Link>
            <p className="mt-1 text-sm text-stone-500">
              Simple, reliable pet care management for pet owners and clinics.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-stone-600">
            <Link to="/" className="hover:text-teal-700">
              Home
            </Link>
            <Link to="/login" className="hover:text-teal-700">
              Login
            </Link>
            <Link to="/register" className="hover:text-teal-700">
              Register
            </Link>
            <Link to="/terms" className="hover:text-teal-700">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>

        <div className="mt-8 border-t border-stone-100 pt-6 text-xs text-stone-400">
          &copy; {new Date().getFullYear()} PawCare — Pet Care Management System. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
