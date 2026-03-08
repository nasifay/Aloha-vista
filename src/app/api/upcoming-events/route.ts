import { NextResponse } from 'next/server';
import { listEvents } from '@/lib/events';

export async function GET() {
  try {
    const { results } = await listEvents({ status: 'published' });
    
    // Serialize MongoDB objects
    const serializedEvents = results.map(event => ({
      ...event,
      _id: event._id.toString(),
      createdAt: event.createdAt.toISOString(),
      updatedAt: event.updatedAt.toISOString(),
      startDate: event.startDate.toISOString(),
      endDate: event.endDate?.toISOString() || null,
    }));
    
    // Filter for upcoming events in memory or update listEvents to handle sophisticated date filtering
    const now = new Date();
    const upcoming = serializedEvents
      .filter(event => new Date(event.startDate) > now)
      .slice(0, 3);

    return NextResponse.json({ success: true, events: upcoming });
  } catch (error) {
    console.error('Failed to fetch upcoming events:', error);
    return NextResponse.json({ success: false, events: [] }, { status: 500 });
  }
}
