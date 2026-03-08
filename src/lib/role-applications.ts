import { ObjectId, type OptionalId } from 'mongodb'
import { getMongoDb } from '@/lib/mongodb'
import { type RoleApplicationStatus } from './open-roles-constants'

export type RoleApplication = {
  _id: ObjectId
  roleId: ObjectId
  roleTitleSnapshot: string
  roleSlugSnapshot: string
  fullName: string
  email: string
  phone: string
  location: string
  yearsExperience: string
  noticePeriod: string
  linkedinUrl: string
  portfolioUrl: string
  coverLetter: string
  resumeUrl: string
  status: RoleApplicationStatus
  notes: string
  createdAt: Date
  updatedAt: Date
}

export type RoleApplicationInsert = OptionalId<RoleApplication>

const COLLECTION = 'role_applications'
let indexesEnsured = false

export async function getRoleApplicationsCollection() {
  const db = await getMongoDb()
  const collection = db.collection<RoleApplicationInsert>(COLLECTION)
  if (!indexesEnsured) {
    await collection.createIndexes([
      { key: { roleId: 1, email: 1 }, name: 'role_email_unique', unique: true },
      { key: { roleId: 1, phone: 1 }, name: 'role_phone_unique' },
      { key: { createdAt: -1 }, name: 'createdAt_desc' },
    ])
    indexesEnsured = true
  }
  return collection
}

export async function createRoleApplication(
  data: Omit<RoleApplication, '_id' | 'createdAt' | 'updatedAt'>,
) {
  const apps = await getRoleApplicationsCollection()
  const now = new Date()
  const doc: RoleApplicationInsert = {
    ...data,
    email: data.email.toLowerCase(),
    createdAt: now,
    updatedAt: now,
  }
  const result = await apps.insertOne(doc)
  return { ...doc, _id: result.insertedId }
}

export async function listRoleApplications(options?: {
  roleId?: string
  status?: RoleApplicationStatus
  search?: string
  limit?: number
  skip?: number
}) {
  const apps = await getRoleApplicationsCollection()
  const query: Record<string, unknown> = {}
  if (options?.roleId) query.roleId = new ObjectId(options.roleId)
  if (options?.status) query.status = options.status
  if (options?.search) {
    query.$or = [
      { fullName: { $regex: options.search, $options: 'i' } },
      { email: { $regex: options.search, $options: 'i' } },
      { roleTitleSnapshot: { $regex: options.search, $options: 'i' } },
    ]
  }
  const cursor = apps
    .find(query)
    .sort({ createdAt: -1 })
    .skip(options?.skip ?? 0)
    .limit(options?.limit ?? 200)
  const results = await cursor.toArray()
  const total = await apps.countDocuments(query)
  return { results, total }
}

export async function updateRoleApplicationStatus(
  id: string,
  status: RoleApplicationStatus,
  notes?: string,
) {
  const apps = await getRoleApplicationsCollection()
  const updateData: Record<string, unknown> = { status, updatedAt: new Date() }
  if (typeof notes === 'string') updateData.notes = notes
  await apps.updateOne({ _id: new ObjectId(id) }, { $set: updateData })
}

export async function findExistingRoleApplication(
  roleId: string,
  email: string,
  phone?: string,
) {
  const apps = await getRoleApplicationsCollection()
  const candidates: Record<string, unknown>[] = [{ email: email.toLowerCase() }]
  if (phone?.trim()) candidates.push({ phone: phone.trim() })

  return apps.findOne({
    roleId: new ObjectId(roleId),
    $or: candidates,
  })
}

export async function hasExistingRoleApplication(roleId: string, email: string, phone?: string) {
  const existing = await findExistingRoleApplication(roleId, email, phone)
  return !!existing
}
