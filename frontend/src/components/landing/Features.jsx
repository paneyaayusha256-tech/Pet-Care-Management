import Container from '../layout/Container.jsx';

const FEATURES = [
  {
    number: '01',
    title: 'Digital Pet Health Profiles',
    description:
      'Maintain structured profiles for every pet including species, breed, age, gender, weight history, and care notes.',
  },
  {
    number: '02',
    title: 'Vaccination & Deworming Logs',
    description:
      'Track administered vaccines, parasite treatments, and upcoming due dates so preventative care never slips.',
  },
  {
    number: '03',
    title: 'Feeding & Medication Schedules',
    description:
      'Keep daily meal portions, supplement timings, and prescription dosages clearly documented for every caregiver.',
  },
  {
    number: '04',
    title: 'Curated Guides & Role Access',
    description:
      'Access vet-reviewed care guides while administrators oversee platform users and clinical knowledge.',
  },
];

export default function Features() {
  return (
    <section className="bg-white py-16 sm:py-20 border-b border-[#E4E4DC]">
      <Container>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#244D3C]">
            Platform Capabilities
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#252C29] sm:text-3xl">
            Designed for calm, accurate pet care management
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#777F79] sm:text-base">
            Replace scattered clinic booklets and notes with a unified record
            system built for everyday pet owners and administrators.
          </p>
        </div>

        <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {FEATURES.map((feature) => (
            <div
              key={feature.number}
              className="border-t border-[#E4E4DC] pt-6"
            >
              <span className="text-xs font-semibold text-[#8FAF98]">
                {feature.number}
              </span>
              <h3 className="mt-2 text-base font-semibold text-[#252C29]">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#777F79]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
