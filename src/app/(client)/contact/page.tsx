import { getAllSections } from '@/lib/page-content-client';
import ContactClient from './ContactClient';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | Aloha Vista',
  description: 'Have questions about our networking events, membership program, or partnership opportunities? Reach out to us.',
};

export const revalidate = 0; // Disable caching for this page

export default async function ContactPage() {
  const sections = await getAllSections('contact');

  return <ContactClient sections={sections} />;
}

