import { Link, useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout.jsx';
import Container from '../components/layout/Container.jsx';
import Card from '../components/ui/Card.jsx';
import Button from '../components/ui/Button.jsx';
import { useAuth } from '../hooks/useAuth.js';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const formattedRole =
    user?.role === 'admin' ? 'Administrator' : 'Pet Owner';

  const memberSince = user?.created_at
    ? new Date(user.created_at).toLocaleString()
    : 'N/A';

  return (
    <Layout>
      <Container className="py-10 sm:py-14">
        {/* Header Banner */}
        <div className="flex flex-col justify-between gap-4 rounded-3xl bg-[#0e5a49] p-8 text-white shadow-md sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-200">
              PawTrack &bull; {formattedRole} Portal
            </p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Welcome back, {user?.name}
            </h1>
            <p className="mt-1 text-sm text-emerald-100">
              Your PawTrack account is active and protected with an HTTP-only
              session cookie.
            </p>
          </div>

          <Button
            variant="secondary"
            size="md"
            onClick={handleLogout}
            className="self-start sm:self-auto"
          >
            Sign Out
          </Button>
        </div>

        {/* Account Details */}
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <Card>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Full Name
            </p>
            <p className="mt-2 text-lg font-bold text-slate-900">
              {user?.name || 'N/A'}
            </p>
            <p className="mt-1 text-xs text-slate-500">{user?.email}</p>
          </Card>

          <Card>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Account Role
            </p>
            <div className="mt-2 flex items-center gap-2.5">
              <span className="text-lg font-bold text-slate-900">
                {formattedRole}
              </span>
              <span className="rounded-full bg-[#e6f3ef] px-2.5 py-0.5 text-xs font-semibold text-[#0e5a49]">
                {user?.role}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Role-based access active
            </p>
          </Card>

          <Card>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Account Created
            </p>
            <p className="mt-2 text-base font-bold text-slate-900">
              {memberSince}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Registered in PawTrack
            </p>
          </Card>
        </div>

        {/* PawTrack Workspace Overview */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-slate-900">
            PawTrack Care Modules
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Core modules planned for upcoming sprints in your Pet Care
            Management workspace.
          </p>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link to="/pets">
              <Card className="h-full bg-white transition-colors hover:border-[#0e5a49]/50">
                <p className="text-sm font-semibold text-slate-900">My Pets</p>
                <p className="mt-1 text-xs text-slate-500">
                  Manage pet profiles, breeds, ages, and photos.
                </p>
              </Card>
            </Link>
            <Link to="/medical-records">
              <Card className="h-full bg-white transition-colors hover:border-[#0e5a49]/50">
                <p className="text-sm font-semibold text-slate-900">
                  Vaccination &amp; Medical
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Track vaccines, deworming, and medical documents.
                </p>
              </Card>
            </Link>
            <Link to="/care-schedules">
              <Card className="h-full bg-white transition-colors hover:border-[#0e5a49]/50">
                <p className="text-sm font-semibold text-slate-900">
                  Medication &amp; Feeding
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Organize daily meal portions and medication schedules.
                </p>
              </Card>
            </Link>
            <Link to="/care-guides">
              <Card className="h-full bg-white transition-colors hover:border-[#0e5a49]/50">
                <p className="text-sm font-semibold text-slate-900">
                  Pet Care Guides
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Read nutrition, grooming, and preventive care articles.
                </p>
              </Card>
            </Link>
          </div>
        </div>
      </Container>
    </Layout>
  );
}
