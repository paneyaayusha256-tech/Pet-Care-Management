import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout.jsx';
import Container from '../components/layout/Container.jsx';

const SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    body: 'By creating an account or using PawTrack (Pet Care Management System), you agree to follow these Terms of Care and Conditions. If you do not agree, please discontinue use of the platform.',
  },
  {
    title: '2. User Accounts and Roles',
    body: 'PawTrack supports Pet Owner and Administrator roles. You are responsible for safeguarding your login credentials and ensuring that all account and pet information you enter is accurate.',
  },
  {
    title: '3. Veterinary & Health Information Disclaimer',
    body: 'PawTrack is a digital record-keeping tool for pet profiles, vaccinations, deworming dates, medications, feeding routines, weight logs, and clinical documents. It does not provide veterinary diagnosis or emergency medical advice. Always consult a licensed veterinarian for medical decisions.',
  },
  {
    title: '4. Privacy and Data Handling',
    body: 'Your account details and pet care records are stored solely to deliver platform functionality. We do not sell personal information or pet health records to third parties.',
  },
  {
    title: '5. Acceptable Use',
    body: 'Users must not attempt unauthorized access to other accounts, interfere with platform security, or upload misleading or harmful files.',
  },
];

export default function Terms() {
  return (
    <Layout variant="public">
      <Container className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 border-b border-[#E4E4DC] pb-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#244D3C]">
              Legal &amp; Care Guidelines
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#252C29]">
              Terms of Care &amp; Conditions
            </h1>
            <p className="mt-2 text-xs text-[#777F79]">
              Last updated: December 2026
            </p>
          </div>

          <div className="rounded-xl border border-[#E4E4DC] bg-white p-8 sm:p-10 space-y-8">
            {SECTIONS.map((section) => (
              <section key={section.title} className="space-y-2">
                <h2 className="text-base font-semibold text-[#252C29]">
                  {section.title}
                </h2>
                <p className="text-sm leading-relaxed text-[#777F79]">
                  {section.body}
                </p>
              </section>
            ))}

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E4E4DC] pt-6 text-xs font-medium">
              <Link to="/register" className="text-[#244D3C] hover:underline">
                &larr; Back to Registration
              </Link>
              <Link to="/" className="text-[#777F79] hover:text-[#252C29]">
                Return to Overview
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </Layout>
  );
}
