import { ObjectId, type OptionalId } from 'mongodb'

import { getMongoDb } from '@/lib/mongodb'

export type MemberStoryKind = 'video' | 'text'

export type MemberStoryBase = {
  _id: ObjectId
  kind: MemberStoryKind
  memberName: string
  membershipType: string
  company?: string
  storyTitle: string
  createdAt: Date
  updatedAt: Date
  publishedAt: Date
}

export type VideoMemberStory = MemberStoryBase & {
  kind: 'video'
  story: string
  videoUrl: string
  thumbnailUrl?: string
}

export type TextMemberStory = MemberStoryBase & {
  kind: 'text'
  story: string
  avatarUrl: string
  featured?: boolean
}

export type MemberStory = VideoMemberStory | TextMemberStory
export type MemberStoryInsert = OptionalId<MemberStory>

const COLLECTION = 'member-stories'

export async function getMemberStoriesCollection() {
  const db = await getMongoDb()
  return db.collection<MemberStoryInsert>(COLLECTION)
}

export async function countVideoMemberStories(excludeId?: string) {
  const stories = await getMemberStoriesCollection()
  const query: Record<string, unknown> = { kind: 'video' }
  if (excludeId) {
    query._id = { $ne: new ObjectId(excludeId) }
  }
  return stories.countDocuments(query)
}

export async function createMemberStory(
  data:
    | Omit<VideoMemberStory, '_id' | 'createdAt' | 'updatedAt' | 'publishedAt'>
    | Omit<TextMemberStory, '_id' | 'createdAt' | 'updatedAt' | 'publishedAt'>
) {
  const stories = await getMemberStoriesCollection()
  const now = new Date()
  const doc: MemberStoryInsert = {
    ...data,
    createdAt: now,
    updatedAt: now,
    publishedAt: now,
  }

  const result = await stories.insertOne(doc)
  return { ...doc, _id: result.insertedId }
}

export async function updateMemberStory(
  id: string,
  data:
    | Partial<Omit<VideoMemberStory, '_id' | 'createdAt' | 'updatedAt' | 'publishedAt'>>
    | Partial<Omit<TextMemberStory, '_id' | 'createdAt' | 'updatedAt' | 'publishedAt'>>
) {
  const stories = await getMemberStoriesCollection()
  const updateData: Record<string, unknown> = {
    ...data,
    updatedAt: new Date(),
  }

  await stories.updateOne(
    { _id: new ObjectId(id) },
    { $set: updateData }
  )
}

export async function deleteMemberStory(id: string) {
  const stories = await getMemberStoriesCollection()
  return stories.deleteOne({ _id: new ObjectId(id) })
}

export async function getMemberStoryById(id: string) {
  const stories = await getMemberStoriesCollection()
  return stories.findOne({ _id: new ObjectId(id) })
}

export async function listMemberStories(excludeId?: string) {
  const stories = await getMemberStoriesCollection()

  const query: Record<string, unknown> = {}
  if (excludeId) {
    query._id = { $ne: new ObjectId(excludeId) }
  }

  const results = await stories
    .find(query)
    .sort({ publishedAt: -1 })
    .toArray()

  return { results, total: results.length }
}

export async function listFeaturedMemberStories(limit = 6) {
  const stories = await getMemberStoriesCollection()
  
  const results = await stories
    .find({ 
      kind: 'text',
      featured: true 
    })
    .sort({ publishedAt: -1 })
    .limit(limit)
    .toArray()

  return results
}
