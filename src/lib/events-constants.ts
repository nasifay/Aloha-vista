export const EVENT_TYPES = [
    'Networking',
    'Conference',
    'Workshop',
    'Meetup',
    'Webinar',
    'Social',
] as const

export const EVENT_STATUSES = [
    'draft',
    'published',
    'cancelled',
    'completed',
] as const

export const EVENT_CATEGORIES = [
    'Technology',
    'Business',
    'Finance',
    'Healthcare',
    'Startup',
    'General',
] as const

export type EventType = (typeof EVENT_TYPES)[number]
export type EventStatus = (typeof EVENT_STATUSES)[number]
export type EventCategory = (typeof EVENT_CATEGORIES)[number]
