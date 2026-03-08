import type { Metadata } from 'next';
import Hero from '@/components/pages/JoinNetwork/Hero';
import WhatYouGet from '@/components/pages/JoinNetwork/WhatYouGet';
import HowItWorks from '@/components/pages/JoinNetwork/HowItWorks';
import LeadForm from '@/components/pages/JoinNetwork/LeadForm';
import TrustReinforcement from '@/components/pages/JoinNetwork/TrustReinforcement';
import FAQ from '@/components/pages/JoinNetwork/FAQ';

export const metadata: Metadata = {
  title: 'Join Network or Membership — Free 2-Week Pilot | Blih Ops',
  description:
    'Start a free 2-week operations pilot with Blih Ops. Dedicated team, SLA tracking, and a full performance report. AI-powered outsourcing from Ethiopia for startups and growing businesses. No commitment required.',
  keywords: [
    'Join Network',
    'Membership Pilot',
    'Outsourcing Pilot',
    'BPO Pilot',
    'AI Outsourcing',
    'Ethiopia Outsourcing',
    'Free Trial',
    'Operations Pilot',
    'Outsourcing Test',
  ],
  alternates: {
    canonical: '/pilot',
  },
  openGraph: {
    title: 'Join Network or Membership — Free 2-Week Pilot | Blih Ops',
    description:
      'Start a free 2-week operations pilot with Blih Ops. Dedicated team, SLA tracking, and a full performance report.',
    url: '/pilot',
  },
};

export default function PilotPage() {
  return (
    <main className="w-full min-h-screen bg-[#020617] relative z-20">
      <Hero />
      <WhatYouGet />
      <HowItWorks />
      <LeadForm />
      <TrustReinforcement />
      <FAQ />
    </main>
  );
}
