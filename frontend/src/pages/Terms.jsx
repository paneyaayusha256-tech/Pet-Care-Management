import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout.jsx';
import Container from '../components/layout/Container.jsx';
import Card from '../components/ui/Card.jsx';

const SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    body: 'By creating an account or using PawCare (Pet Care Management), you agree to follow these Terms and Conditions. If you do not agree, please do not use the platform.',
  },
  {
    title: '2. User Accounts and Roles',
    body: 'PawCare supports two account roles: Pet Owner and Admin. You are responsible for keeping your login credentials confidential and ensuring that all account information you provide is accurate.',
  },
  {
    title: '3. Pet Health Information Disclaimer',
    body: 'PawCare is an organizational tool for tracking pet profiles, feeding routines, vaccinations, and appointments. It does not provide veterinary diagnosis or medical advice. Always consult a licensed veterinarian for medical decisions.',
  },
  {
    title: '4. Privacy and Data Protection',
    body: 'Your account details and pet care records are stored securely for providing platform functionality. We do not sell your personal information or pet records to third parties.',
  },
  {
    title: '5. Acceptable Use',
    body: 'Users must not attempt unauthorized access to other users’ records, disrupt platform availability, or upload harmful or misleading content.',
  },
];

export default function Terms() {
  return (
    <Layout>
      <Container className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-teal-700">
              Legal &amp; Guidelines
            </span>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              Terms and Conditions
            </h1>
            <p className="mt-2 text-sm text-stone-500">
              Last updated: December 2026
            </p>
          </div>

          <Card className="space-y-6 p-8">
            {SECTIONS.map((section) => (
              <section key={section.title} className="space-y-2">
                <h2 className="text-lg font-semibold text-stone-900">
                  {section.title}
                </h2>
                <p className="text-sm leading-relaxed text-stone-600">
                  {section.body}
                </p>
              </section>
            ))}

            <div className="border-t border-stone-200 pt-6 flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/register"
                className="text-sm font-semibold text-teal-700 hover:underline"
              >
                &larr; Back to Registration
              </Link>
              <Link
                to="/"
                className="text-sm font-medium text-stone-600 hover:text-stone-900"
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
