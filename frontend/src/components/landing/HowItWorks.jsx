import Container from '../layout/Container.jsx';

const STEPS = [
  {
    step: '01',
    title: 'Create Your Account',
    description:
      'Register in seconds as a Pet Owner or Admin to access your PawTrack portal.',
  },
  {
    step: '02',
    title: 'Add Pet Profiles & Records',
    description:
      'Record your pets’ details, vaccinations, deworming dates, and medical documents.',
  },
  {
    step: '03',
    title: 'Track Reminders & Guides',
    description:
      'Stay ahead of feeding routines, medication doses, weight logs, and care guides.',
  },
];

export default function HowItWorks() {
  return (
    <section className="border-y border-slate-200 bg-white py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            How PawTrack works
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Three simple steps to keep every companion&apos;s care on track.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
            >
              <span className="text-sm font-bold text-[#0e5a49]">
                Step {item.step}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
