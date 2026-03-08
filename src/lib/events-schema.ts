import { z } from 'zod'
import { EVENT_TYPES, EVENT_STATUSES, EVENT_CATEGORIES } from './events-constants'

export const EventFormSchema = z.object({
    title: z.string().trim().min(1, 'Title is required'),
    description: z.string().trim().min(1, 'Description is required'),
    type: z.enum(EVENT_TYPES),
    category: z.enum(EVENT_CATEGORIES),
    status: z.enum(EVENT_STATUSES),
    location: z.string().trim().min(1, 'Location is required'),
    venue: z.string().trim().optional().default(''),
    startDate: z.string().trim().min(1, 'Start date is required'),
    endDate: z.string().trim().min(1, 'End date is required'),
    maxAttendees: z.coerce.number().int().min(1, 'Must allow at least 1 attendee'),
    featured: z.boolean(),
    imageUrl: z
        .string()
        .trim()
        .refine(
            (value) => value === '' || /^https?:\/\/\S+$/i.test(value),
            'Must be a valid URL',
        )
        .optional()
        .default(''),
    speakers: z.string().trim().optional().default(''),
    registrationUrl: z
        .string()
        .trim()
        .refine(
            (value) => value === '' || /^https?:\/\/\S+$/i.test(value),
            'Must be a valid URL',
        )
        .default(''),
})

export type EventFormValues = z.infer<typeof EventFormSchema>
