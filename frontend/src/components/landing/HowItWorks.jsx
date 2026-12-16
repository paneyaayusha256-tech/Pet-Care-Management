import Container from '../layout/Container.jsx';

const STEPS = [
  {
    step: '01',
    title: 'Create your account',
    description:
      'Register in under a minute to open your personal PawTrack workspace.',
  },
  {
    step: '02',
    title: 'Add pet profiles',
    description:
      'Record each companion’s breed, age, weight, and health status.',
  },
  {
    step: '03',
    title: 'Track ongoing care',
    description:
      'Review vaccination timelines, feeding routines, and veterinary guides in one place.',
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-[#F8F8F4] py-16 sm:py-20">
      <Container>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#244D3C]">
            Workflow
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#252C29] sm:text-3xl">
            How PawTrack fits into daily care
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-[#E4E4DC] bg-white p-6"
            >
              <span className="inline-block rounded-md bg-[#EDE6D9] px-2.5 py-1 text-xs font-semibold text-[#244D3C]">
                Step {item.step}
              </span>
              <h3 className="mt-4 text-base font-semibold text-[#252C29]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#777F79]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
