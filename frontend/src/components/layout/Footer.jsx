import { Link } from 'react-router-dom';
import Container from './Container.jsx';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <Link to="/" className="text-base font-bold text-slate-900">
              PawTrack
            </Link>
            <p className="mt-1 text-sm text-slate-500">
              Simple Pet Care Management &bull; Clinical Care Portal
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600">
            <Link to="/" className="hover:text-[#0e5a49]">
              Home
            </Link>
            <Link to="/login" className="hover:text-[#0e5a49]">
              Sign In
            </Link>
            <Link to="/register" className="hover:text-[#0e5a49]">
              Register
            </Link>
            <Link to="/terms" className="hover:text-[#0e5a49]">
              Terms of Care
            </Link>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-100 pt-6 text-xs text-slate-400">
          &copy; {new Date().getFullYear()} PawTrack &bull; Simple Pet Care Management. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
