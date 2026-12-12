import Container from '../layout/Container.jsx';
import Card from '../ui/Card.jsx';

const FEATURES = [
  {
    title: 'Pet Profile Management',
    description:
      'Store breed, age, gender, weight, and uploaded photos for every pet in one structured profile.',
  },
  {
    title: 'Vaccination & Health Records',
    description:
      'Track vaccinations, deworming doses, and medical documents with clear next due dates.',
  },
  {
    title: 'Medication, Feeding & Weight',
    description:
      'Log daily meal portions, medication routines, weight trends, and upcoming care reminders.',
  },
  {
    title: 'Care Guides & Admin Console',
    description:
      'Browse vet-reviewed pet care guides while admins manage users, guides, and system stats.',
  },
];

export default function Features() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Everything you need for organized pet care
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Built around real routines for pet owners and PawTrack
            administrators.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <Card key={feature.title} className="flex flex-col justify-between">
              <div>
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#e6f3ef] text-[#0e5a49] font-bold">
                  &#10003;
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
