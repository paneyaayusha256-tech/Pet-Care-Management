import Layout from '../components/layout/Layout.jsx';
import Container from '../components/layout/Container.jsx';
import Card from '../components/ui/Card.jsx';

const VACCINATIONS = [
  { vaccine: 'Rabies 3-Year', given: 'Nov 14, 2024', due: 'Nov 14, 2027', status: 'Up to Date' },
  { vaccine: 'DHPP Booster', given: 'Oct 05, 2024', due: 'Oct 15, 2025', status: 'Due Soon' },
  { vaccine: 'Bordetella', given: 'May 20, 2024', due: 'May 20, 2025', status: 'Up to Date' },
];

const DEWORMING = [
  { date: 'Jun 15, 2024', treatment: 'Drontal Plus (2 tablets)', due: 'Oct 18, 2024', status: 'Due in 3 days' },
  { date: 'Jan 10, 2024', treatment: 'Simparica Trio Chewable', due: 'Jun 15, 2024', status: 'Completed' },
];

export default function MedicalRecords() {
  return (
    <Layout>
      <Container className="py-10 sm:py-14 space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0e5a49]">
            Clinical Records
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Vaccination &amp; Medical Records
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Track immunizations, deworming schedules, and archived veterinary documents.
          </p>
        </div>

        <Card className="overflow-hidden p-0">
          <div className="border-b border-slate-100 px-6 py-4">
            <h2 className="text-base font-bold text-slate-900">
              Vaccination Records
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                <tr>
                  <th className="px-6 py-3">Vaccine</th>
                  <th className="px-6 py-3">Date Administered</th>
                  <th className="px-6 py-3">Next Due Date</th>
                  <th className="px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {VACCINATIONS.map((v) => (
                  <tr key={v.vaccine}>
                    <td className="px-6 py-3.5 font-semibold text-slate-900">{v.vaccine}</td>
                    <td className="px-6 py-3.5 text-slate-600">{v.given}</td>
                    <td className="px-6 py-3.5 text-slate-600">{v.due}</td>
                    <td className="px-6 py-3.5">
                      <span className="rounded-full bg-[#e6f3ef] px-2.5 py-0.5 text-xs font-semibold text-[#0e5a49]">
                        {v.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="overflow-hidden p-0">
          <div className="border-b border-slate-100 px-6 py-4">
            <h2 className="text-base font-bold text-slate-900">
              Deworming &amp; Parasite Control
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                <tr>
                  <th className="px-6 py-3">Date Given</th>
                  <th className="px-6 py-3">Treatment</th>
                  <th className="px-6 py-3">Next Due Date</th>
                  <th className="px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {DEWORMING.map((d) => (
                  <tr key={d.treatment}>
                    <td className="px-6 py-3.5 text-slate-600">{d.date}</td>
                    <td className="px-6 py-3.5 font-semibold text-slate-900">{d.treatment}</td>
                    <td className="px-6 py-3.5 text-slate-600">{d.due}</td>
                    <td className="px-6 py-3.5">
                      <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700">
                        {d.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </Container>
    </Layout>
  );
}
