'use server'

import { revalidatePath } from 'next/cache'
import bcrypt from 'bcryptjs'
import { createAdmin, findAdminByEmail, updateAdminAccess } from '@/lib/admins'
import { ALL_ADMIN_TAB_IDS } from '@/lib/admin-tabs'
import { canManageAdmins, getCurrentAdminSession } from '@/lib/auth-cookies'

export async function createAdminAction(formData: FormData) {
  const session = await getCurrentAdminSession()
  if (!canManageAdmins(session)) {
    throw new Error('Not authorized')
  }

  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const role = (formData.get('role') as string) || 'admin'
  const canAccessRaw = formData.get('canAccess') as string

  if (!email || !password) {
    throw new Error('Email and password are required')
  }
  if (role !== 'admin' && role !== 'super-admin') {
    throw new Error('Invalid role')
  }
  if (!canAccessRaw) {
    throw new Error('Access selection is required')
  }
  let canAccess: string[] = []
  try {
    canAccess = JSON.parse(canAccessRaw)
  } catch {
    throw new Error('Invalid access selection')
  }
  if (!Array.isArray(canAccess) || canAccess.length === 0) {
    throw new Error('Select at least one tab')
  }
  if (canAccess.some((tab) => !ALL_ADMIN_TAB_IDS.includes(tab))) {
    throw new Error('Invalid tab selection')
  }

  const existing = await findAdminByEmail(email)
  if (existing) {
    throw new Error('Admin already exists')
  }

  const hashedPassword = await bcrypt.hash(password, 10)
  await createAdmin(email, hashedPassword, role, canAccess)

  revalidatePath('/admin/dashboard')
  return { success: true }
}

export async function revokeAdminAction(adminId: string) {
  const session = await getCurrentAdminSession()
  if (!canManageAdmins(session)) {
    throw new Error('Not authorized')
  }

  const { deleteAdminById } = await import('@/lib/admins')
  await deleteAdminById(adminId)
  revalidatePath('/admin/dashboard')
  return { success: true }
}

export async function updateAdminAccessAction(
  adminId: string,
  canAccess: string[],
) {
  const session = await getCurrentAdminSession()
  if (!canManageAdmins(session)) {
    throw new Error('Not authorized')
  }
  if (!Array.isArray(canAccess) || canAccess.length === 0) {
    throw new Error('Select at least one tab')
  }
  if (canAccess.some((tab) => !ALL_ADMIN_TAB_IDS.includes(tab))) {
    throw new Error('Invalid tab selection')
  }

  await updateAdminAccess(adminId, canAccess)
  revalidatePath('/admin/dashboard')
  return { success: true }
}

export async function updateAdminPasswordAction(
  adminId: string,
  newPassword: string,
) {
  const session = await getCurrentAdminSession()
  if (!canManageAdmins(session)) {
    throw new Error('Not authorized')
  }
  if (!newPassword || newPassword.length < 8) {
    throw new Error('Password must be at least 8 characters')
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10)
  const { updateAdminPassword } = await import('@/lib/admins')
  await updateAdminPassword(adminId, hashedPassword)
  revalidatePath('/admin/dashboard')
  return { success: true }
}
