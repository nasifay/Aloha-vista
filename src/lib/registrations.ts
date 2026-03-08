import { ObjectId, type OptionalId } from 'mongodb'
import { getMongoDb } from '@/lib/mongodb'
import { z } from 'zod'

export const RegistrationSchema = z.object({
    eventId: z.string().min(1, 'Event ID is required'),
    name: z.string().trim().min(2, 'Name is required'),
    email: z.string().trim().email('Invalid email address'),
    organization: z.string().trim().min(2, 'Organization is required'),
})

export type RegistrationFormValues = z.infer<typeof RegistrationSchema>

export type Registration = {
    _id: ObjectId
    eventId: string
    name: string
    email: string
    organization: string
    createdAt: Date
}

export type RegistrationInsert = OptionalId<Registration>

const COLLECTION = 'event_registrations'

export async function getRegistrationsCollection() {
    const db = await getMongoDb()
    return db.collection<RegistrationInsert>(COLLECTION)
}

export async function createRegistration(data: RegistrationFormValues) {
    const registrations = await getRegistrationsCollection()
    const now = new Date()
    const doc: RegistrationInsert = {
        ...data,
        createdAt: now,
    }

    const result = await registrations.insertOne(doc)
    return { ...doc, _id: result.insertedId }
}

export async function listRegistrationsByEvent(eventId: string, page: number = 1, limit: number = 10) {
    const registrations = await getRegistrationsCollection()
    const skip = (page - 1) * limit
    
    const [results, total] = await Promise.all([
        registrations.find({ eventId }).sort({ createdAt: -1 }).skip(skip).limit(limit).toArray(),
        registrations.countDocuments({ eventId })
    ])
    
    return { results, total, page, limit, totalPages: Math.ceil(total / limit) }
}

export async function deleteRegistration(id: string) {
    const registrations = await getRegistrationsCollection()
    await registrations.deleteOne({ _id: new ObjectId(id) })
}
