import { ObjectId, type OptionalId } from 'mongodb'

import { getMongoDb } from '@/lib/mongodb'

export type Admin = {
  _id: ObjectId
  email: string
  password: string
  createdAt: Date
  role?: 'admin' | 'super-admin'
  canAccess?: string[]
}

export type AdminPublic = Omit<Admin, 'password'>
export type AdminInsert = OptionalId<Admin>

const COLLECTION = 'admins'

export async function getAdminsCollection() {
  const db = await getMongoDb()
  return db.collection<AdminInsert>(COLLECTION)
}

export async function findAdminByEmail(email: string) {
  const admins = await getAdminsCollection()
  return admins.findOne({ email: email.toLowerCase() })
}

export async function findAdminById(id: string) {
  const admins = await getAdminsCollection()
  return admins.findOne({ _id: new ObjectId(id) })
}

export async function createAdmin(
  email: string,
  hashedPassword: string,
  role: 'admin' | 'super-admin' = 'admin',
  canAccess: string[] = [],
) {
  const admins = await getAdminsCollection()
  const doc: AdminInsert = {
    email: email.toLowerCase(),
    password: hashedPassword,
    createdAt: new Date(),
    role: role,
    canAccess,
  }
  return admins.insertOne(doc)
}

export async function listAdmins(): Promise<AdminPublic[]> {
  const admins = await getAdminsCollection()
  return admins
    .find({}, { projection: { password: 0 } })
    .toArray() as Promise<AdminPublic[]>
}

export async function deleteAdminById(id: string) {
  const admins = await getAdminsCollection()
  return admins.deleteOne({ _id: new ObjectId(id) })
}

export async function updateAdminPassword(id: string, hashedPassword: string) {
  const admins = await getAdminsCollection()
  return admins.updateOne(
    { _id: new ObjectId(id) },
    { $set: { password: hashedPassword } }
  )
}

export async function updateAdminAccess(id: string, canAccess: string[]) {
  const admins = await getAdminsCollection()
  return admins.updateOne(
    { _id: new ObjectId(id) },
    { $set: { canAccess } }
  )
}
