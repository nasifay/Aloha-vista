import { type ObjectId, type OptionalId } from 'mongodb'

import { getMongoDb } from '@/lib/mongodb'

export type PilotSubmission = {
  _id: ObjectId
  services: string[]
  challenge?: string
  companySize: string
  industry: string
  source?: string
  fullName: string
  email: string
  companyName: string
  role?: string
  createdAt: Date
}

export type PilotSubmissionInsert = OptionalId<
  Omit<PilotSubmission, 'createdAt'>
> & {
  createdAt?: Date
}

const COLLECTION = 'pilot_submissions'

export async function getPilotSubmissionsCollection() {
  const db = await getMongoDb()
  return db.collection<PilotSubmissionInsert>(COLLECTION)
}

export async function createPilotSubmission(data: PilotSubmissionInsert) {
  const collection = await getPilotSubmissionsCollection()
  return collection.insertOne({
    ...data,
    email: data.email?.toLowerCase(),
    createdAt: new Date(),
  })
}

export async function listPilotSubmissions(limit = 200) {
  const collection = await getPilotSubmissionsCollection()
  const results = await collection
    .find({})
    .sort({ createdAt: -1 })
    .limit(limit)
    .toArray()
  return results
}
