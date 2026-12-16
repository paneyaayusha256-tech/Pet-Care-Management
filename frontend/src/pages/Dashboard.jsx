import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout.jsx';
import Button from '../components/ui/Button.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { getPets } from '../api/pets.js';

const UPCOMING_REMINDERS = [
  {
    title: 'DHPP Booster Vaccination',
    meta: 'Annual immunization due in 5 days',
    tag: 'Vaccination',
  },
  {
    title: 'Drontal Plus Deworming',
    meta: 'Quarterly parasite prevention due in 3 days',
    tag: 'Deworming',
  },
  {
    title: 'Joint Health Omega-3',
    meta: 'Daily supplement at 8:00 AM & 7:00 PM',
    tag: 'Medication',
  },
];

export default function Dashboard() {
  const { user } = useAuth();
  const [pets, setPets] = useState([]);
  const [loadingPets, setLoadingPets] = useState(true);

  useEffect(() => {
    let active = true;
    const loadPets = async () => {
      try {
        const res = await getPets();
        if (active) {
          setPets(res.data?.pets || []);
        }
      } catch {
        if (active) setPets([]);
      } finally {
        if (active) setLoadingPets(false);
      }
    };
    loadPets();
    return () => {
      active = false;
    };
  }, []);

  const formattedRole =
    user?.role === 'admin' ? 'Administrator' : 'Pet Owner';

  const createdAtFull = user?.created_at
    ? new Date(user.created_at).toLocaleString()
    : 'N/A';

  return (
    <Layout>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        {/* Welcome Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#E4E4DC] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#244D3C]">
              {formattedRole} Workspace
            </p>
            <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#252C29] sm:text-3xl">
              Welcome back, {user?.name}
            </h1>
            <p className="mt-1 text-xs text-[#777F79]">
              {user?.email} &bull; Account created {createdAtFull}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link to="/pets">
              <Button size="md">+ Add Pet</Button>
            </Link>
            <Link to="/medical-records">
              <Button variant="outline" size="md">
                Medical Records
              </Button>
            </Link>
            {user?.role === 'admin' && (
              <Link to="/admin/users">
                <Button variant="secondary" size="md">
                  User Directory
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* Purposeful Summary Strip */}
        <div className="grid grid-cols-2 divide-y divide-[#E4E4DC] overflow-hidden rounded-xl border border-[#E4E4DC] bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="p-5">
            <p className="text-xs font-medium text-[#777F79]">Registered Pets</p>
            <p className="mt-1.5 text-2xl font-semibold text-[#252C29]">
              {loadingPets ? '—' : pets.length}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-[#777F79]">Account Role</p>
            <p className="mt-1.5 text-lg font-semibold text-[#244D3C]">
              {formattedRole}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-[#777F79]">Care Reminders</p>
            <p className="mt-1.5 text-2xl font-semibold text-[#252C29]">
              {UPCOMING_REMINDERS.length}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-[#777F79]">Member Since</p>
            <p className="mt-1.5 text-sm font-semibold text-[#252C29]">
              {user?.created_at
                ? new Date(user.created_at).toLocaleDateString()
                : 'N/A'}
            </p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Recently Added Pets */}
          <section className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#252C29]">
                Recently Registered Pets
              </h2>
              <Link
                to="/pets"
                className="text-xs font-semibold text-[#244D3C] hover:underline"
              >
                View all pets &rarr;
              </Link>
            </div>

            {loadingPets ? (
              <div className="rounded-xl border border-[#E4E4DC] bg-white p-6 text-sm text-[#777F79]">
                Loading pet profiles...
              </div>
            ) : pets.length === 0 ? (
              <EmptyState
                title="No pets registered yet"
                description="Create your first pet profile to begin tracking health records, weight, and care schedules."
                action={
                  <Link to="/pets">
                    <Button size="sm">Register Your First Pet</Button>
                  </Link>
                }
              />
            ) : (
              <div className="overflow-hidden rounded-xl border border-[#E4E4DC] bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#E4E4DC] bg-[#F8F8F4] text-xs font-medium text-[#777F79]">
                    <tr>
                      <th className="px-5 py-3">Pet</th>
                      <th className="px-5 py-3">Age / Weight</th>
                      <th className="px-5 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E4E4DC]">
                    {pets.slice(0, 5).map((pet) => (
                      <tr key={pet.id} className="hover:bg-[#F8F8F4]/70">
                        <td className="px-5 py-3.5">
                          <Link
                            to="/pets"
                            className="font-semibold text-[#252C29] hover:text-[#244D3C]"
                          >
                            {pet.name}
                          </Link>
                          <p className="text-xs text-[#777F79]">
                            {pet.species}
                            {pet.breed ? ` • ${pet.breed}` : ''}
                          </p>
                        </td>
                        <td className="px-5 py-3.5 text-xs text-[#777F79]">
                          {pet.age || '—'}
                          {pet.weight !== null && pet.weight !== undefined
                            ? ` • ${pet.weight} kg`
                            : ''}
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="inline-flex rounded-md bg-[#EDE6D9] px-2.5 py-0.5 text-xs font-medium text-[#244D3C]">
                            {pet.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Upcoming Care Reminders & Quick Links */}
          <section className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#252C29]">
                Upcoming Care Reminders
              </h2>
              <Link
                to="/care-schedules"
                className="text-xs font-semibold text-[#244D3C] hover:underline"
              >
                Schedules &rarr;
              </Link>
            </div>

            <div className="divide-y divide-[#E4E4DC] rounded-xl border border-[#E4E4DC] bg-white">
              {UPCOMING_REMINDERS.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start justify-between gap-3 p-4"
                >
                  <div>
                    <p className="text-sm font-medium text-[#252C29]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#777F79]">{item.meta}</p>
                  </div>
                  <span className="shrink-0 rounded-md border border-[#E4E4DC] bg-[#F8F8F4] px-2 py-0.5 text-[11px] font-medium text-[#777F79]">
                    {item.tag}
                  </span>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-[#E4E4DC] bg-[#EDE6D9]/45 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#244D3C]">
                Care Knowledge Base
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#252C29]">
                Vet-reviewed nutrition &amp; preventive guides
              </p>
              <p className="mt-1 text-xs text-[#777F79]">
                Review feeding labels, toxic foods checklist, and core vaccine
                schedules.
              </p>
              <Link
                to="/care-guides"
                className="mt-3 inline-block text-xs font-semibold text-[#244D3C] hover:underline"
              >
                Browse Care Guides &rarr;
              </Link>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}
