import { ObjectId, type OptionalId } from 'mongodb'

import { getMongoDb } from '@/lib/mongodb'

export type Partner = {
  _id: ObjectId
  name: string
  imageUrl: string
  createdAt: Date
  updatedAt: Date
  publishedAt: Date
}

export type PartnerInsert = OptionalId<Partner>

const COLLECTION = 'partners'

export async function getPartnersCollection() {
  const db = await getMongoDb()
  return db.collection<PartnerInsert>(COLLECTION)
}

export async function createPartner(
  data: Omit<Partner, '_id' | 'createdAt' | 'updatedAt' | 'publishedAt'>
) {
  const partners = await getPartnersCollection()
  const now = new Date()
  const doc: PartnerInsert = {
    ...data,
    createdAt: now,
    updatedAt: now,
    publishedAt: now,
  }

  const result = await partners.insertOne(doc)
  return { ...doc, _id: result.insertedId }
}

export async function updatePartner(
  id: string,
  data: Partial<Omit<Partner, '_id' | 'createdAt' | 'updatedAt' | 'publishedAt'>>
) {
  const partners = await getPartnersCollection()
  const updateData: Record<string, unknown> = {
    ...data,
    updatedAt: new Date(),
  }

  await partners.updateOne({ _id: new ObjectId(id) }, { $set: updateData })
}

export async function deletePartner(id: string) {
  const partners = await getPartnersCollection()
  return partners.deleteOne({ _id: new ObjectId(id) })
}

export async function getPartnerById(id: string) {
  const partners = await getPartnersCollection()
  return partners.findOne({ _id: new ObjectId(id) })
}

export async function listPartners() {
  const partners = await getPartnersCollection()
  const results = await partners.find({}).sort({ publishedAt: -1 }).toArray()
  const total = await partners.countDocuments({})
  return { results, total }
}
