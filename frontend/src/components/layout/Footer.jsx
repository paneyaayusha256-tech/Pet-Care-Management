import { Link } from 'react-router-dom';
import Container from './Container.jsx';

export default function Footer() {
  return (
    <footer className="border-t border-[#E4E4DC] bg-white py-10">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <Link to="/" className="text-sm font-semibold tracking-tight text-[#252C29]">
              PawTrack
            </Link>
            <p className="mt-1 text-xs text-[#777F79]">
              Pet Healthcare &amp; Clinical Record Management
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#777F79]">
            <Link to="/" className="hover:text-[#244D3C]">
              Overview
            </Link>
            <Link to="/care-guides" className="hover:text-[#244D3C]">
              Care Guides
            </Link>
            <Link to="/login" className="hover:text-[#244D3C]">
              Sign In
            </Link>
            <Link to="/register" className="hover:text-[#244D3C]">
              Register
            </Link>
            <Link to="/terms" className="hover:text-[#244D3C]">
              Terms of Care
            </Link>
          </div>
        </div>

        <div className="mt-8 border-t border-[#E4E4DC]/70 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#777F79]">
          <span>&copy; {new Date().getFullYear()} PawTrack. All rights reserved.</span>
          <span>Built for pet owners and veterinary care teams.</span>
        </div>
      </Container>
    </footer>
  );
}
