import Layout from '../components/layout/Layout.jsx';
import Container from '../components/layout/Container.jsx';
import Card from '../components/ui/Card.jsx';

const MEDICATIONS = [
  { name: 'Simparica Trio Chewable', dosage: '1 chewable tablet', schedule: 'Monthly on the 1st' },
  { name: 'Joint Health Omega-3', dosage: '2 pumps (liquid)', schedule: 'Daily at 8:00 AM & 7:00 PM' },
  { name: 'Ear Cleansing Drops', dosage: '4 drops left ear', schedule: 'Every Sunday at 8:00 PM' },
];

const FEEDING = [
  { meal: 'Morning Meal (Breakfast)', time: '08:00 AM', portion: '1.5 cups Salmon & Rice Kibble' },
  { meal: 'Midday Dental Chew', time: '12:30 PM', portion: '1 Mint Dental Stick' },
  { meal: 'Evening Meal (Dinner)', time: '07:00 PM', portion: '1.5 cups kibble + 2 tbsp broth' },
];

export default function CareSchedules() {
  return (
    <Layout>
      <Container className="py-10 sm:py-14 space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0e5a49]">
            Daily Care Routine
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Medication &amp; Feeding Schedules
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Organize daily meal portions, medications, and weight reminders.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <h2 className="text-lg font-bold text-slate-900">
              Medication Schedule
            </h2>
            <div className="mt-4 space-y-3">
              {MEDICATIONS.map((m) => (
                <div
                  key={m.name}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-4"
                >
                  <p className="text-sm font-semibold text-slate-900">{m.name}</p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Dosage: {m.dosage}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#0e5a49]">
                    {m.schedule}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="text-lg font-bold text-slate-900">
              Feeding Schedule
            </h2>
            <div className="mt-4 space-y-3">
              {FEEDING.map((f) => (
                <div
                  key={f.meal}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-4"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-900">{f.meal}</p>
                    <span className="text-xs font-semibold text-[#0e5a49]">
                      {f.time}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">{f.portion}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </Container>
    </Layout>
  );
}
