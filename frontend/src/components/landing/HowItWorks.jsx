import Container from '../layout/Container.jsx';

const STEPS = [
  {
    step: '01',
    title: 'Create Your Account',
    description:
      'Register in seconds as a pet owner or administrator to set up your secure workspace.',
  },
  {
    step: '02',
    title: 'Add Pet Profiles',
    description:
      'Enter your pets’ details, dietary needs, and vaccination history in a structured dashboard.',
  },
  {
    step: '03',
    title: 'Stay on Schedule',
    description:
      'Monitor daily care tasks, upcoming appointments, and health updates at a glance.',
  },
];

export default function HowItWorks() {
  return (
    <section className="border-y border-stone-200 bg-white py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            How PawCare works
          </h2>
          <p className="mt-3 text-base text-stone-600">
            Get started in three simple steps.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-stone-200 bg-stone-50 p-6"
            >
              <span className="text-sm font-bold text-teal-700">
                Step {item.step}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-stone-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
