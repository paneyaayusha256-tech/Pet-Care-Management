import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout.jsx';
import Container from '../components/layout/Container.jsx';
import Card from '../components/ui/Card.jsx';

const SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    body: 'By creating an account or using PawTrack (Pet Care Management System), you agree to follow these Terms of Care and Conditions. If you do not agree, please do not use the platform.',
  },
  {
    title: '2. User Accounts and Roles',
    body: 'PawTrack supports two account roles: Pet Owner and Admin. You are responsible for keeping your login credentials confidential and ensuring that all account information you provide is accurate.',
  },
  {
    title: '3. Pet Health Information Disclaimer',
    body: 'PawTrack is an organizational tool for tracking pet profiles, vaccinations, deworming dates, medications, feeding routines, weight logs, and medical documents. It does not provide veterinary diagnosis or medical advice. Always consult a licensed veterinarian for medical decisions.',
  },
  {
    title: '4. Privacy and Data Protection',
    body: 'Your account details, pet profiles, and uploaded medical documents are stored securely for providing platform functionality. We do not sell your personal information or pet records to third parties.',
  },
  {
    title: '5. Acceptable Use',
    body: 'Users must not attempt unauthorized access to other users’ records, disrupt platform availability, or upload harmful or misleading files.',
  },
];

export default function Terms() {
  return (
    <Layout>
      <Container className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0e5a49]">
              PawTrack Legal &amp; Guidelines
            </span>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Terms of Care &amp; Conditions
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Last updated: December 2026
            </p>
          </div>

          <Card className="space-y-6 p-8">
            {SECTIONS.map((section) => (
              <section key={section.title} className="space-y-2">
                <h2 className="text-lg font-semibold text-slate-900">
                  {section.title}
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  {section.body}
                </p>
              </section>
            ))}

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
              <Link
                to="/register"
                className="text-sm font-semibold text-[#0e5a49] hover:underline"
              >
                &larr; Back to Registration
              </Link>
              <Link
                to="/"
                className="text-sm font-medium text-slate-600 hover:text-slate-900"
              >
                Return Home
              </Link>
            </div>
          </Card>
        </div>
      </Container>
    </Layout>
  );
}
