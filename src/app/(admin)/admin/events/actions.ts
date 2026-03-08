'use server'

import { revalidatePath } from 'next/cache'
import { getCurrentAdminSession } from '@/lib/auth-cookies'
import {
    createEvent,
    deleteEvent,
    getEventById,
    listEvents,
    updateEvent,
} from '@/lib/events'
import { listRegistrationsByEvent, deleteRegistration } from '@/lib/registrations'
import { EventFormSchema } from '@/lib/events-schema'
import type { EventStatus } from '@/lib/events-constants'

export async function createEventAction(formData: FormData) {
    const session = await getCurrentAdminSession()
    if (!session) {
        throw new Error('Not authorized')
    }

    const parsed = EventFormSchema.safeParse({
        title: formData.get('title'),
        description: formData.get('description'),
        type: formData.get('type'),
        category: formData.get('category'),
        status: formData.get('status'),
        location: formData.get('location'),
        venue: formData.get('venue'),
        startDate: formData.get('startDate'),
        endDate: formData.get('endDate'),
        maxAttendees: formData.get('maxAttendees'),
        featured: formData.get('featured') === 'true',
        imageUrl: formData.get('imageUrl'),
        speakers: formData.get('speakers'),
        registrationUrl: formData.get('registrationUrl'),
    })

    if (!parsed.success) {
        return { success: false, errors: parsed.error.flatten() }
    }

    await createEvent({
        ...parsed.data,
        startDate: new Date(parsed.data.startDate),
        endDate: new Date(parsed.data.endDate),
    })

    revalidatePath('/admin/dashboard')
    return { success: true }
}

export async function updateEventAction(id: string, formData: FormData) {
    const session = await getCurrentAdminSession()
    if (!session) {
        throw new Error('Not authorized')
    }

    const existing = await getEventById(id)
    if (!existing) {
        throw new Error('Event not found')
    }

    const parsed = EventFormSchema.safeParse({
        title: formData.get('title'),
        description: formData.get('description'),
        type: formData.get('type'),
        category: formData.get('category'),
        status: formData.get('status'),
        location: formData.get('location'),
        venue: formData.get('venue'),
        startDate: formData.get('startDate'),
        endDate: formData.get('endDate'),
        maxAttendees: formData.get('maxAttendees'),
        featured: formData.get('featured') === 'true',
        imageUrl: formData.get('imageUrl'),
        speakers: formData.get('speakers'),
        registrationUrl: formData.get('registrationUrl'),
    })

    if (!parsed.success) {
        return { success: false, errors: parsed.error.flatten() }
    }

    await updateEvent(id, {
        ...parsed.data,
        startDate: new Date(parsed.data.startDate),
        endDate: new Date(parsed.data.endDate),
    })

    revalidatePath('/admin/dashboard')
    return { success: true }
}

export async function deleteEventAction(id: string) {
    const session = await getCurrentAdminSession()
    if (!session) {
        throw new Error('Not authorized')
    }

    await deleteEvent(id)
    revalidatePath('/admin/dashboard')
    return { success: true }
}

export async function updateEventStatusAction(id: string, status: EventStatus) {
    const session = await getCurrentAdminSession()
    if (!session) {
        throw new Error('Not authorized')
    }

    await updateEvent(id, { status })
    revalidatePath('/admin/dashboard')
    return { success: true }
}

export async function getEventsAction() {
    const result = await listEvents()
    const serialized = result.results.map((event) => ({
        ...event,
        _id: event._id.toString(),
        startDate: event.startDate instanceof Date ? event.startDate.toISOString() : String(event.startDate),
        endDate: event.endDate instanceof Date ? event.endDate.toISOString() : String(event.endDate),
        createdAt: event.createdAt instanceof Date ? event.createdAt.toISOString() : String(event.createdAt),
        updatedAt: event.updatedAt instanceof Date ? event.updatedAt.toISOString() : String(event.updatedAt),
    }))
    return { results: serialized, total: result.total }
}

export async function getRegistrationsAction(eventId: string, page: number = 1, limit: number = 10) {
    const session = await getCurrentAdminSession()
    if (!session) {
        throw new Error('Not authorized')
    }

    const result = await listRegistrationsByEvent(eventId, page, limit)
    const serialized = result.results.map((reg) => ({
        ...reg,
        _id: reg._id.toString(),
        createdAt: reg.createdAt instanceof Date ? reg.createdAt.toISOString() : String(reg.createdAt),
    }))

    return { 
        results: serialized, 
        total: result.total,
        page: result.page,
        limit: result.limit,
        totalPages: result.totalPages
    }
}

export async function deleteRegistrationAction(id: string) {
    const session = await getCurrentAdminSession()
    if (!session) {
        throw new Error('Not authorized')
    }

    await deleteRegistration(id)
    revalidatePath('/admin/dashboard')
    return { success: true }
}
