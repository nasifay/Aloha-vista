import type { Metadata } from 'next';
import Hero from '@/components/pages/WhoWeAre/Hero';
import VisionMission from '@/components/pages/WhoWeAre/VisionMission';
import CoreValues from '@/components/pages/WhoWeAre/CoreValues';
import CTASection from '@/components/pages/Landing/CTASection';
import { getAllSections } from '@/lib/page-content-client';

export const metadata: Metadata = {
  // ... (keeping metadata the same)
  title: "About Us | Aloha Vista - Ethiopia's Premier B2B Networking Platform",
  description:
    "Learn about Aloha Vista's vision, mission, and the dedicated team building the future of B2B networking in Ethiopia. Discover our story and core values.",
  keywords: [
    'About Aloha Vista',
    'Ethiopia B2B Networking',
    'Business Events Ethiopia',
    'Networking Platform Africa',
    'Leadership Team',
    'Our Story',
    'Core Values',
  ],
  alternates: {
    canonical: '/about-us',
  },
  openGraph: {
    title: "About Us | Aloha Vista - Ethiopia's Premier B2B Networking Platform",
    description:
      "Discover the story, mission, and leadership team behind Ethiopia's leading B2B networking platform.",
    url: '/about-us',
  },
};

export const revalidate = 0; // Disable caching for this page

export default async function AboutUsPage() {
  const sections = await getAllSections('about-us');

  return (
    <main className="w-full min-h-screen bg-white relative z-20">
      <Hero content={sections['hero']} />
      <VisionMission content={sections['vision-mission']} />
      <CoreValues content={sections['core-values']} />
      <CTASection content={sections['cta']} />
    </main>
  );
}
