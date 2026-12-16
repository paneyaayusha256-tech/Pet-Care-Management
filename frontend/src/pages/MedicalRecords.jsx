import Layout from '../components/layout/Layout.jsx';

const VACCINATIONS = [
  { vaccine: 'Rabies 3-Year', given: 'Nov 14, 2024', due: 'Nov 14, 2027', status: 'Up to Date' },
  { vaccine: 'DHPP Booster', given: 'Oct 05, 2024', due: 'Oct 15, 2025', status: 'Due Soon' },
  { vaccine: 'Bordetella', given: 'May 20, 2024', due: 'May 20, 2025', status: 'Up to Date' },
];

const DEWORMING = [
  { date: 'Jun 15, 2024', treatment: 'Drontal Plus (2 tablets)', due: 'Oct 18, 2024', status: 'Due in 3 days' },
  { date: 'Jan 10, 2024', treatment: 'Simparica Trio Chewable', due: 'Jun 15, 2024', status: 'Completed' },
];

const CLINICAL_FILES = [
  { date: 'Nov 14, 2024', type: 'Annual Bloodwork', notes: 'Organ chemistry normal, teeth clean', file: 'bloodwork_results.pdf' },
  { date: 'Aug 03, 2024', type: 'Dental Cleaning', notes: 'Grade 1 gingivitis resolved', file: 'dental_summary.pdf' },
];

export default function MedicalRecords() {
  return (
    <Layout>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b border-[#E4E4DC] pb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#244D3C]">
            Clinical Records
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#252C29] sm:text-3xl">
            Vaccination &amp; Medical Records
          </h1>
          <p className="mt-1 text-xs text-[#777F79]">
            Immunization timelines, parasite control logs, and archived veterinary reports.
          </p>
        </div>

        {/* Vaccination Records */}
        <section className="space-y-3">
          <h2 className="text-base font-semibold text-[#252C29]">
            Vaccination Records
          </h2>
          <div className="overflow-hidden rounded-xl border border-[#E4E4DC] bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#E4E4DC] bg-[#F8F8F4] text-xs font-medium text-[#777F79]">
                  <tr>
                    <th className="px-6 py-3">Vaccine</th>
                    <th className="px-6 py-3">Date Administered</th>
                    <th className="px-6 py-3">Next Due Date</th>
                    <th className="px-6 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E4DC]">
                  {VACCINATIONS.map((v) => (
                    <tr key={v.vaccine} className="hover:bg-[#F8F8F4]/60">
                      <td className="px-6 py-3.5 font-semibold text-[#252C29]">
                        {v.vaccine}
                      </td>
                      <td className="px-6 py-3.5 text-xs text-[#777F79]">
                        {v.given}
                      </td>
                      <td className="px-6 py-3.5 text-xs text-[#777F79]">
                        {v.due}
                      </td>
                      <td className="px-6 py-3.5">
                        <span
                          className={`inline-flex rounded-md px-2.5 py-0.5 text-xs font-medium ${
                            v.status === 'Due Soon'
                              ? 'bg-[#FFFBEB] text-[#92400E]'
                              : 'bg-[#EDE6D9] text-[#244D3C]'
                          }`}
                        >
                          {v.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Deworming & Parasite Control */}
        <section className="space-y-3">
          <h2 className="text-base font-semibold text-[#252C29]">
            Deworming &amp; Parasite Control
          </h2>
          <div className="overflow-hidden rounded-xl border border-[#E4E4DC] bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#E4E4DC] bg-[#F8F8F4] text-xs font-medium text-[#777F79]">
                  <tr>
                    <th className="px-6 py-3">Date Given</th>
                    <th className="px-6 py-3">Treatment</th>
                    <th className="px-6 py-3">Next Due Date</th>
                    <th className="px-6 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E4DC]">
                  {DEWORMING.map((d) => (
                    <tr key={d.treatment} className="hover:bg-[#F8F8F4]/60">
                      <td className="px-6 py-3.5 text-xs text-[#777F79]">
                        {d.date}
                      </td>
                      <td className="px-6 py-3.5 font-semibold text-[#252C29]">
                        {d.treatment}
                      </td>
                      <td className="px-6 py-3.5 text-xs text-[#777F79]">
                        {d.due}
                      </td>
                      <td className="px-6 py-3.5">
                        <span
                          className={`inline-flex rounded-md px-2.5 py-0.5 text-xs font-medium ${
                            d.status === 'Completed'
                              ? 'bg-[#EDE6D9] text-[#244D3C]'
                              : 'bg-[#FFFBEB] text-[#92400E]'
                          }`}
                        >
                          {d.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Archived Veterinary Reports */}
        <section className="space-y-3">
          <h2 className="text-base font-semibold text-[#252C29]">
            Archived Veterinary Reports
          </h2>
          <div className="overflow-hidden rounded-xl border border-[#E4E4DC] bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#E4E4DC] bg-[#F8F8F4] text-xs font-medium text-[#777F79]">
                  <tr>
                    <th className="px-6 py-3">Date</th>
                    <th className="px-6 py-3">Record Type</th>
                    <th className="px-6 py-3">Clinical Notes</th>
                    <th className="px-6 py-3">Document</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E4DC]">
                  {CLINICAL_FILES.map((c) => (
                    <tr key={c.file} className="hover:bg-[#F8F8F4]/60">
                      <td className="px-6 py-3.5 text-xs text-[#777F79]">
                        {c.date}
                      </td>
                      <td className="px-6 py-3.5 font-semibold text-[#252C29]">
                        {c.type}
                      </td>
                      <td className="px-6 py-3.5 text-xs text-[#777F79]">
                        {c.notes}
                      </td>
                      <td className="px-6 py-3.5 text-xs font-medium text-[#244D3C]">
                        {c.file}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
