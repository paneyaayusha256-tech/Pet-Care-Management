import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout.jsx';
import Button from '../components/ui/Button.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { resolveAssetUrl } from '../api/client.js';
import { getPets } from '../api/pets.js';
import { getMedicalRecords } from '../api/medical.js';
import { getSchedules } from '../api/schedules.js';

export default function Dashboard() {
  const { user } = useAuth();
  const [pets, setPets] = useState([]);
  const [records, setRecords] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const loadDashboard = async () => {
      try {
        const [petsRes, medRes, schedRes] = await Promise.all([
          getPets(),
          getMedicalRecords(),
          getSchedules(),
        ]);
        if (active) {
          setPets(petsRes.data?.pets || []);
          setRecords(medRes.data?.records || []);
          setSchedules(schedRes.data?.schedules || []);
        }
      } catch {
        // Keep empty arrays on error
      } finally {
        if (active) setLoading(false);
      }
    };
    loadDashboard();
    return () => {
      active = false;
    };
  }, []);

  const formattedRole =
    user?.role === 'admin' ? 'Administrator' : 'Pet Owner';

  const createdAtFull = user?.created_at
    ? new Date(user.created_at).toLocaleString()
    : 'N/A';

  const initials = (user?.name || 'U')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <Layout>
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-10 space-y-8">
        {/* Welcome Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#E4E4DC] pb-6 sm:flex-row sm:items-end">
          <div className="flex items-center gap-4">
            {user?.profile_picture ? (
              <img
                src={resolveAssetUrl(user.profile_picture)}
                alt={user.name}
                className="h-14 w-14 shrink-0 rounded-full object-cover border border-[#E4E4DC]"
              />
            ) : (
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#EDE6D9] text-base font-semibold text-[#244D3C]">
                {initials}
              </div>
            )}
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#244D3C]">
                {formattedRole} Workspace
              </p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#252C29] sm:text-3xl">
                Welcome back, {user?.name}
              </h1>
              <p className="mt-1 text-xs text-[#777F79]">
                {user?.email} &bull; Account created {createdAtFull}
              </p>
            </div>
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
            <Link to="/care-schedules">
              <Button variant="outline" size="md">
                Schedules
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

        {/* Summary Strip */}
        <div className="grid grid-cols-2 divide-y divide-[#E4E4DC] overflow-hidden rounded-xl border border-[#E4E4DC] bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="p-5">
            <p className="text-xs font-medium text-[#777F79]">Registered Pets</p>
            <p className="mt-1.5 text-2xl font-semibold text-[#252C29]">
              {loading ? '—' : pets.length}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-[#777F79]">Medical Logs</p>
            <p className="mt-1.5 text-2xl font-semibold text-[#244D3C]">
              {loading ? '—' : records.length}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-[#777F79]">Care Schedules</p>
            <p className="mt-1.5 text-2xl font-semibold text-[#252C29]">
              {loading ? '—' : schedules.length}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-[#777F79]">Account Role</p>
            <p className="mt-1.5 text-base font-semibold text-[#244D3C]">
              {formattedRole}
            </p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Recently Registered Pets */}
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

            {loading ? (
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
                          <div className="flex items-center gap-3">
                            {pet.photo_url ? (
                              <img
                                src={resolveAssetUrl(pet.photo_url)}
                                alt={pet.name}
                                className="h-9 w-9 rounded-lg object-cover border border-[#E4E4DC]"
                              />
                            ) : (
                              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EDE6D9] text-xs font-semibold text-[#244D3C]">
                                {pet.name?.slice(0, 2).toUpperCase()}
                              </div>
                            )}
                            <div>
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
                            </div>
                          </div>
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

          {/* Recent Medical & Care Activity */}
          <section className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#252C29]">
                Recent Medical &amp; Care Logs
              </h2>
              <Link
                to="/medical-records"
                className="text-xs font-semibold text-[#244D3C] hover:underline"
              >
                Manage &rarr;
              </Link>
            </div>

            {loading ? (
              <div className="rounded-xl border border-[#E4E4DC] bg-white p-6 text-sm text-[#777F79]">
                Loading care logs...
              </div>
            ) : records.length === 0 && schedules.length === 0 ? (
              <div className="rounded-xl border border-[#E4E4DC] bg-white p-5 text-xs text-[#777F79]">
                No medical records or care schedules logged yet. Add a pet first,
                then log vaccinations or daily routines.
              </div>
            ) : (
              <div className="divide-y divide-[#E4E4DC] rounded-xl border border-[#E4E4DC] bg-white">
                {records.slice(0, 3).map((rec) => (
                  <div
                    key={`rec-${rec.id}`}
                    className="flex items-start justify-between gap-3 p-4"
                  >
                    <div>
                      <p className="text-sm font-medium text-[#252C29]">
                        {rec.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#777F79]">
                        {rec.pet_name} &bull; {rec.record_type}
                        {rec.next_due_date ? ` • Due ${rec.next_due_date}` : ''}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-md border border-[#E4E4DC] bg-[#F8F8F4] px-2 py-0.5 text-[11px] font-medium text-[#244D3C]">
                      {rec.status}
                    </span>
                  </div>
                ))}
                {schedules.slice(0, 2).map((sch) => (
                  <div
                    key={`sch-${sch.id}`}
                    className="flex items-start justify-between gap-3 p-4"
                  >
                    <div>
                      <p className="text-sm font-medium text-[#252C29]">
                        {sch.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#777F79]">
                        {sch.pet_name} &bull; {sch.dosage_or_portion || sch.frequency}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-md bg-[#EDE6D9] px-2 py-0.5 text-[11px] font-medium text-[#244D3C]">
                      {sch.category}
                    </span>
                  </div>
                ))}
              </div>
            )}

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
