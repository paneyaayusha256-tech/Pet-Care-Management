import Container from '../layout/Container.jsx';
import Card from '../ui/Card.jsx';

const FEATURES = [
  {
    title: 'Pet Health Profiles',
    description:
      'Store breed, age, weight, allergies, and medical notes for every pet in one organized profile.',
  },
  {
    title: 'Vaccination & Vet Tracking',
    description:
      'Keep upcoming immunizations, checkups, and clinic visit histories easy to review anytime.',
  },
  {
    title: 'Daily Care Routines',
    description:
      'Track feeding times, medication doses, and grooming schedules so nothing gets missed.',
  },
  {
    title: 'Role-Based Access',
    description:
      'Dedicated pet owner and admin roles ensure secure access to personal records and system management.',
  },
];

export default function Features() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Everything you need to care with confidence
          </h2>
          <p className="mt-3 text-base text-stone-600">
            Designed around real daily routines for pet owners and care
            administrators.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <Card key={feature.title} className="flex flex-col justify-between">
              <div>
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700 font-bold">
                  &#10003;
                </div>
                <h3 className="text-lg font-semibold text-stone-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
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
