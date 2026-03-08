import { ObjectId, type OptionalId } from 'mongodb'
import { getMongoDb } from '@/lib/mongodb'
import { type RoleDepartment, type RoleEmploymentType, type RoleStatus } from './open-roles-constants'

export type OpenRole = {
  _id: ObjectId
  title: string
  slug: string
  department: RoleDepartment
  location: string
  employmentType: RoleEmploymentType
  summary: string
  overview: string
  responsibilities: string[]
  requirements: string[]
  status: RoleStatus
  featured: boolean
  publishedAt: Date | null
  createdAt: Date
  updatedAt: Date
}

export type OpenRoleInsert = OptionalId<OpenRole>

const COLLECTION = 'open_roles'

export async function getOpenRolesCollection() {
  const db = await getMongoDb()
  return db.collection<OpenRoleInsert>(COLLECTION)
}

function generateSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

async function ensureUniqueSlug(title: string, existingId?: ObjectId) {
  const baseSlug = generateSlug(title)
  let slug = baseSlug
  let counter = 1
  const roles = await getOpenRolesCollection()
  while (true) {
    const query: Record<string, unknown> = { slug }
    if (existingId) query._id = { $ne: existingId }
    const existing = await roles.findOne(query)
    if (!existing) break
    slug = `${baseSlug}-${counter}`
    counter++
  }
  return slug
}

export async function createOpenRole(
  data: Omit<OpenRole, '_id' | 'slug' | 'createdAt' | 'updatedAt'>,
) {
  const roles = await getOpenRolesCollection()
  const now = new Date()
  const slug = await ensureUniqueSlug(data.title)
  const doc: OpenRoleInsert = { ...data, slug, createdAt: now, updatedAt: now }
  const result = await roles.insertOne(doc)
  return { ...doc, _id: result.insertedId }
}

export async function updateOpenRole(
  id: string,
  data: Partial<Omit<OpenRole, '_id' | 'slug' | 'createdAt' | 'updatedAt'>>,
) {
  const roles = await getOpenRolesCollection()
  const objectId = new ObjectId(id)
  const updateData: Record<string, unknown> = { ...data, updatedAt: new Date() }
  if (data.title) updateData.slug = await ensureUniqueSlug(data.title, objectId)
  await roles.updateOne({ _id: objectId }, { $set: updateData })
}

export async function deleteOpenRole(id: string) {
  const roles = await getOpenRolesCollection()
  return roles.deleteOne({ _id: new ObjectId(id) })
}

export async function getOpenRoleById(id: string) {
  const roles = await getOpenRolesCollection()
  return roles.findOne({ _id: new ObjectId(id) })
}

export async function getOpenRoleBySlug(slug: string) {
  const roles = await getOpenRolesCollection()
  return roles.findOne({ slug })
}

export async function listOpenRoles(options?: {
  status?: RoleStatus
  department?: string
  search?: string
  limit?: number
  skip?: number
}) {
  const roles = await getOpenRolesCollection()
  const query: Record<string, unknown> = {}
  if (options?.status) query.status = options.status
  if (options?.department && options.department !== 'All') query.department = options.department
  if (options?.search) {
    query.$or = [
      { title: { $regex: options.search, $options: 'i' } },
      { location: { $regex: options.search, $options: 'i' } },
      { department: { $regex: options.search, $options: 'i' } },
    ]
  }
  const cursor = roles
    .find(query)
    .sort({ featured: -1, publishedAt: -1, createdAt: -1 })
    .skip(options?.skip ?? 0)
    .limit(options?.limit ?? 100)
  const results = await cursor.toArray()
  const total = await roles.countDocuments(query)
  return { results, total }
}

export async function getPublishedOpenRoles(options?: {
  department?: string
  limit?: number
  skip?: number
}) {
  return listOpenRoles({
    ...options,
    status: 'published',
    limit: options?.limit ?? 100,
  })
}

export async function updateOpenRoleStatus(id: string, status: RoleStatus) {
  const roles = await getOpenRolesCollection()
  const updateData: Record<string, unknown> = { status, updatedAt: new Date() }
  if (status === 'published') updateData.publishedAt = new Date()
  if (status === 'draft') updateData.publishedAt = null
  await roles.updateOne({ _id: new ObjectId(id) }, { $set: updateData })
}
