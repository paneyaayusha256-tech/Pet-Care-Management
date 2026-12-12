import Layout from '../components/layout/Layout.jsx';
import Hero from '../components/landing/Hero.jsx';
import Features from '../components/landing/Features.jsx';
import HowItWorks from '../components/landing/HowItWorks.jsx';
import CallToAction from '../components/landing/CallToAction.jsx';

export default function Home() {
  return (
    <Layout>
      <Hero />
      <Features />
      <HowItWorks />
      <CallToAction />
    </Layout>
  );
}
