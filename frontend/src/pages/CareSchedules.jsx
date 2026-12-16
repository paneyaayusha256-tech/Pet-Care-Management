import Layout from '../components/layout/Layout.jsx';

const MEDICATIONS = [
  { name: 'Simparica Trio Chewable', dosage: '1 chewable tablet', schedule: 'Monthly on the 1st', notes: 'Give with morning meal.' },
  { name: 'Joint Health Omega-3', dosage: '2 pumps (liquid)', schedule: 'Daily at 8:00 AM & 7:00 PM', notes: 'Mix directly into food.' },
  { name: 'Ear Cleansing Drops', dosage: '4 drops left ear', schedule: 'Every Sunday at 8:00 PM', notes: 'Wipe excess with cotton pad.' },
];

const FEEDING = [
  { meal: 'Morning Meal (Breakfast)', time: '08:00 AM', portion: '1.5 cups Salmon & Rice Kibble', notes: 'Serve with fresh filtered water.' },
  { meal: 'Midday Dental Chew', time: '12:30 PM', portion: '1 Mint Dental Stick', notes: 'Veterinary dental hygiene treat.' },
  { meal: 'Evening Meal (Dinner)', time: '07:00 PM', portion: '1.5 cups kibble + 2 tbsp broth', notes: 'Hydrate kibble 5 minutes prior.' },
];

export default function CareSchedules() {
  return (
    <Layout>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b border-[#E4E4DC] pb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#244D3C]">
            Daily Care Protocol
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#252C29] sm:text-3xl">
            Medication &amp; Feeding Schedules
          </h1>
          <p className="mt-1 text-xs text-[#777F79]">
            Consistent meal portions, recurring prescriptions, and caregiver notes.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Medication Schedule */}
          <section className="space-y-3">
            <h2 className="text-base font-semibold text-[#252C29]">
              Medication &amp; Supplements
            </h2>
            <div className="divide-y divide-[#E4E4DC] rounded-xl border border-[#E4E4DC] bg-white">
              {MEDICATIONS.map((m) => (
                <div key={m.name} className="p-5 space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-[#252C29]">
                      {m.name}
                    </p>
                    <span className="shrink-0 rounded-md bg-[#EDE6D9] px-2.5 py-0.5 text-[11px] font-medium text-[#244D3C]">
                      {m.dosage}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#244D3C]">
                    {m.schedule}
                  </p>
                  <p className="text-xs text-[#777F79]">{m.notes}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Feeding Schedule */}
          <section className="space-y-3">
            <h2 className="text-base font-semibold text-[#252C29]">
              Daily Feeding Protocol
            </h2>
            <div className="divide-y divide-[#E4E4DC] rounded-xl border border-[#E4E4DC] bg-white">
              {FEEDING.map((f) => (
                <div key={f.meal} className="p-5 space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-[#252C29]">
                      {f.meal}
                    </p>
                    <span className="shrink-0 rounded-md border border-[#E4E4DC] bg-[#F8F8F4] px-2.5 py-0.5 text-[11px] font-medium text-[#252C29]">
                      {f.time}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#244D3C]">
                    {f.portion}
                  </p>
                  <p className="text-xs text-[#777F79]">{f.notes}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}
