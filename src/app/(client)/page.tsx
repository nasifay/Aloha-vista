import type { Metadata } from 'next';
import Hero from '@/components/pages/Landing/Hero';
import BusinessStats from '@/components/pages/Landing/BusinessStats';
import ServicesGrid from '@/components/pages/Landing/ServicesGrid';
import ValueStack from '@/components/pages/Landing/ValueStack';
import IndustryTeaser from '@/components/pages/Landing/IndustryTeaser';
import TrustSection from '@/components/pages/Landing/TrustSection';
import MemberTestimonials from '@/components/pages/Landing/MemberTestimonials';
import CTASection from '@/components/pages/Landing/CTASection';
import PartnerCarousel from '@/components/pages/Landing/PartnerCarousel';

export const metadata: Metadata = {
  title:
    'Aloha Vista — Professional B2B Networking & Event Management | Business Events & Partnerships',
  description:
    'Aloha Vista creates meaningful business connections through exclusive networking events, VIP membership, and strategic partnership opportunities. Join our professional B2B network and grow your business through quality connections.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Aloha Vista — Professional B2B Networking & Event Management',
    description:
      'Join Africa\'s premier B2B networking platform for exclusive events, strategic partnerships, and business growth opportunities.',
    url: '/',
  },
};

export const revalidate = 0; // Disable caching for this page

import { getAllSections } from '@/lib/page-content-client';
import { listPartners } from '@/lib/partners';

export default async function Home() {
  const sections = await getAllSections('landing');
  const { results: partnersData } = await listPartners();

  // Serialize MongoDB objects
  const partners = partnersData.map(p => ({
    id: p._id.toString(),
    name: p.name,
    imageUrl: p.imageUrl,
  }));

  return (
    <main className="w-full min-h-screen">
      <div className="relative z-10 bg-[#F4F8F8]">
        <Hero content={sections['hero']} />
        <BusinessStats />
        <PartnerCarousel partners={partners} />
        <ServicesGrid content={sections['services-grid']} />
        <ValueStack content={sections['value-stack']} />
        <IndustryTeaser content={sections['industry-teaser']} />
        <TrustSection content={sections['trust']} />
        <MemberTestimonials />
        <CTASection content={sections['cta']} />
      </div>
    </main>
  );
}
