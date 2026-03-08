import { ObjectId, type OptionalId } from 'mongodb'

import { getMongoDb } from '@/lib/mongodb'
import type { SocialMediaPlatform } from './social-media-schema'

export type SocialMediaLink = {
  _id: ObjectId
  platform: SocialMediaPlatform
  url: string
  enabled: boolean
  order: number
  createdAt: Date
  updatedAt: Date
}

export type SocialMediaLinkInsert = OptionalId<SocialMediaLink>

const COLLECTION = 'social-media-links'

export async function getSocialMediaLinksCollection() {
  const db = await getMongoDb()
  return db.collection<SocialMediaLinkInsert>(COLLECTION)
}

export async function createSocialMediaLink(
  data: Omit<SocialMediaLink, '_id' | 'createdAt' | 'updatedAt'>
) {
  const links = await getSocialMediaLinksCollection()
  const now = new Date()
  const doc: SocialMediaLinkInsert = {
    ...data,
    createdAt: now,
    updatedAt: now,
  }

  const result = await links.insertOne(doc)
  return { ...doc, _id: result.insertedId }
}

export async function updateSocialMediaLink(
  id: string,
  data: Partial<Omit<SocialMediaLink, '_id' | 'createdAt' | 'updatedAt'>>
) {
  const links = await getSocialMediaLinksCollection()
  const updateData: Record<string, unknown> = {
    ...data,
    updatedAt: new Date(),
  }

  await links.updateOne(
    { _id: new ObjectId(id) },
    { $set: updateData }
  )
}

export async function deleteSocialMediaLink(id: string) {
  const links = await getSocialMediaLinksCollection()
  return links.deleteOne({ _id: new ObjectId(id) })
}

export async function getSocialMediaLinkById(id: string) {
  const links = await getSocialMediaLinksCollection()
  return links.findOne({ _id: new ObjectId(id) })
}

export async function listSocialMediaLinks() {
  const links = await getSocialMediaLinksCollection()

  const results = await links
    .find({})
    .sort({ order: 1, createdAt: 1 })
    .toArray()

  return results
}

export async function getEnabledSocialMediaLinks() {
  const links = await getSocialMediaLinksCollection()

  const results = await links
    .find({ enabled: true })
    .sort({ order: 1, createdAt: 1 })
    .toArray()

  return results
}

export async function reorderSocialMediaLinks(updates: { id: string; order: number }[]) {
  const links = await getSocialMediaLinksCollection()
  
  const bulkOps = updates.map(({ id, order }) => ({
    updateOne: {
      filter: { _id: new ObjectId(id) },
      update: { $set: { order, updatedAt: new Date() } }
    }
  }))

  if (bulkOps.length > 0) {
    await links.bulkWrite(bulkOps)
  }
}
