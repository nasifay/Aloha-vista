import { getAllSections } from '@/lib/page-content-client';
import { listPartners } from '@/lib/partners';
import PartnersClient from './PartnersClient';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Strategic Partnerships | Aloha Vista',
  description: 'Connect with strategic partners, investors, and collaborators through our exclusive networking platform.',
};

export const revalidate = 0; // Disable caching for this page

export default async function PartnersPage() {
  const sections = await getAllSections('partners');
  const { results: partnersData } = await listPartners();

  // Serialize MongoDB objects for Client Component
  const partners = partnersData.map(p => ({
    id: p._id.toString(),
    name: p.name,
    imageUrl: p.imageUrl,
  }));

  return <PartnersClient sections={sections} partners={partners} />;
}

