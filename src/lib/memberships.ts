import { ObjectId, type OptionalId } from 'mongodb'

import { getMongoDb } from '@/lib/mongodb'
import type {
    MembershipTier,
    MembershipStatus,
    MembershipIndustry,
} from './memberships-constants'

export type Membership = {
    _id: ObjectId
    // Initial / Professional Photo
    professionalPhoto?: string

    // Personal / Contact
    companyName: string
    contactName: string
    fullName?: string
    jobTitle?: string
    email: string
    phone: string
    secondaryPhone?: string
    country?: string
    nationality?: string

    // Business Details
    tier: MembershipTier
    industry: MembershipIndustry
    status: MembershipStatus
    website: string
    businessType?: string
    yearsInBusiness?: string
    companySize?: string
    businessRegistrationNumber?: string
    portfolio?: string

    // B2B & Bio
    bio: string
    interests: string
    interestAreas?: string[]
    interestAreasOther?: string
    eventPreferences?: string[]
    lookingFor?: string
    keyMarkets?: string
    invitationCode?: string

    // Agreement
    agreementSignature?: string
    agreementDate?: string
    directoryConsent?: boolean

    createdAt: Date
    updatedAt: Date
}

export type MembershipInsert = OptionalId<Membership>

const COLLECTION = 'memberships'

export async function getMembershipsCollection() {
    const db = await getMongoDb()
    return db.collection<MembershipInsert>(COLLECTION)
}

export async function createMembership(
    data: Omit<Membership, '_id' | 'createdAt' | 'updatedAt'>
) {
    console.log('Creating membership with data:', data);
    const memberships = await getMembershipsCollection()
    const now = new Date()
    const doc: MembershipInsert = {
        ...data,
        createdAt: now,
        updatedAt: now,
    }

    const result = await memberships.insertOne(doc)
    console.log('Membership created with ID:', result.insertedId);
    return { ...doc, _id: result.insertedId }
}

export async function updateMembership(
    id: string,
    data: Partial<Omit<Membership, '_id' | 'createdAt' | 'updatedAt'>>
) {
    const memberships = await getMembershipsCollection()
    const updateData: Record<string, unknown> = {
        ...data,
        updatedAt: new Date(),
    }

    await memberships.updateOne({ _id: new ObjectId(id) }, { $set: updateData })
}

export async function deleteMembership(id: string) {
    const memberships = await getMembershipsCollection()
    return memberships.deleteOne({ _id: new ObjectId(id) })
}

export async function getMembershipById(id: string) {
    const memberships = await getMembershipsCollection()
    return memberships.findOne({ _id: new ObjectId(id) })
}

export async function listMemberships(filter?: {
    status?: string
    tier?: string
}) {
    console.log('Listing memberships with filter:', filter);
    const memberships = await getMembershipsCollection()
    const query: Record<string, unknown> = {}
    if (filter?.status) query.status = filter.status
    if (filter?.tier) query.tier = filter.tier

    console.log('Query:', query);
    const results = await memberships.find(query).sort({ createdAt: -1 }).toArray()
    const total = await memberships.countDocuments(query)
    console.log('Found', total, 'memberships');
    return { results, total }
}
