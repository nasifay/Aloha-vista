import { getAllSections } from '@/lib/page-content-client';
import MembershipClient from './MembershipClient';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'VIP Investors | Aloha Vista',
  description: 'Join our exclusive network of verified investors, industry leaders, and decision-makers.',
};

export const revalidate = 0; // Disable caching for this page

export default async function MembershipPage() {
  const sections = await getAllSections('membership');

  return <MembershipClient sections={sections} />;
}

