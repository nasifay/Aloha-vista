import { ObjectId, type OptionalId } from 'mongodb'

import { getMongoDb } from '@/lib/mongodb'
import type { EventType, EventStatus, EventCategory } from './events-constants'

export type Event = {
    _id: ObjectId
    title: string
    description: string
    type: EventType
    category: EventCategory
    status: EventStatus
    location: string
    venue: string
    startDate: Date
    endDate: Date
    maxAttendees: number
    currentAttendees: number
    featured: boolean
    imageUrl: string
    speakers: string
    registrationUrl: string
    createdAt: Date
    updatedAt: Date
}

export type EventInsert = OptionalId<Event>

const COLLECTION = 'events'

export async function getEventsCollection() {
    const db = await getMongoDb()
    return db.collection<EventInsert>(COLLECTION)
}

export async function createEvent(
    data: Omit<Event, '_id' | 'createdAt' | 'updatedAt' | 'currentAttendees'>
) {
    const events = await getEventsCollection()
    const now = new Date()
    const doc: EventInsert = {
        ...data,
        currentAttendees: 0,
        createdAt: now,
        updatedAt: now,
    }

    const result = await events.insertOne(doc)
    return { ...doc, _id: result.insertedId }
}

export async function updateEvent(
    id: string,
    data: Partial<Omit<Event, '_id' | 'createdAt' | 'updatedAt'>>
) {
    const events = await getEventsCollection()
    const updateData: Record<string, unknown> = {
        ...data,
        updatedAt: new Date(),
    }

    await events.updateOne({ _id: new ObjectId(id) }, { $set: updateData })
}

export async function deleteEvent(id: string) {
    const events = await getEventsCollection()
    return events.deleteOne({ _id: new ObjectId(id) })
}

export async function getEventById(id: string) {
    const events = await getEventsCollection()
    return events.findOne({ _id: new ObjectId(id) })
}

export async function listEvents(filter?: { status?: string; type?: string }) {
    const events = await getEventsCollection()
    const query: Record<string, unknown> = {}
    if (filter?.status) query.status = filter.status
    if (filter?.type) query.type = filter.type

    const results = await events.find(query).sort({ startDate: -1 }).toArray()
    const total = await events.countDocuments(query)
    return { results, total }
}
