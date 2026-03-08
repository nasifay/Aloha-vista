import { getAllSections } from '@/lib/page-content-client';
import EventsClient from './EventsClient';
import { Metadata } from 'next';
import { listEvents } from '@/lib/events';

export const metadata: Metadata = {
  title: 'Networking Events | Aloha Vista',
  description: 'Join industry leaders, decision-makers, and strategic partners at our exclusive networking events.',
};

export const revalidate = 0; // Disable caching for this page

export default async function EventsPage() {
  const sections = await getAllSections('events');
  const { results: events } = await listEvents({ status: 'published' });

  // Serialize events for the client
  const serializedEvents = events.map(event => ({
    ...event,
    _id: event._id.toString(),
    startDate: event.startDate.toISOString(),
    endDate: event.endDate.toISOString(),
    createdAt: event.createdAt.toISOString(),
    updatedAt: event.updatedAt.toISOString(),
  }));

  return <EventsClient sections={sections} initialEvents={serializedEvents} />;
}

