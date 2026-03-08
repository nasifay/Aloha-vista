'use server'

import { revalidatePath } from 'next/cache'
import { getCurrentAdminSession } from '@/lib/auth-cookies'
import {
  createOpenRole,
  deleteOpenRole,
  getOpenRoleById,
  listOpenRoles,
  updateOpenRole,
  updateOpenRoleStatus,
  type OpenRole,
} from '@/lib/open-roles'
import {
  listRoleApplications,
  updateRoleApplicationStatus,
} from '@/lib/role-applications'
import {
  OpenRoleFormSchema,
  RoleApplicationStatusUpdateSchema,
} from '@/lib/open-roles-schema'
import {
  type RoleApplicationStatus,
  type RoleStatus,
} from '@/lib/open-roles-constants'

function parseLines(value: string) {
  return value
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)
}

function serializeRole(role: OpenRole) {
  return {
    ...role,
    _id: role._id.toString(),
    publishedAt: role.publishedAt?.toISOString() ?? null,
    createdAt: role.createdAt.toISOString(),
    updatedAt: role.updatedAt.toISOString(),
  }
}

export async function createOpenRoleAction(formData: FormData) {
  const session = await getCurrentAdminSession()
  if (!session) throw new Error('Not authorized')

  const parsed = OpenRoleFormSchema.safeParse({
    title: formData.get('title'),
    department: formData.get('department'),
    location: formData.get('location'),
    employmentType: formData.get('employmentType'),
    summary: formData.get('summary'),
    overview: formData.get('overview'),
    responsibilities: formData.get('responsibilities'),
    requirements: formData.get('requirements'),
    status: (formData.get('status') as string) || 'draft',
    featured: formData.get('featured') === 'true',
  })
  if (!parsed.success) return { success: false, errors: parsed.error.flatten() }

  const data = parsed.data
  await createOpenRole({
    title: data.title.trim(),
    department: data.department,
    location: data.location.trim(),
    employmentType: data.employmentType,
    summary: data.summary.trim(),
    overview: data.overview.trim(),
    responsibilities: parseLines(data.responsibilities),
    requirements: parseLines(data.requirements),
    status: data.status,
    featured: data.featured,
    publishedAt: data.status === 'published' ? new Date() : null,
  })

  revalidatePath('/careers')
  return { success: true }
}

export async function updateOpenRoleAction(id: string, formData: FormData) {
  const session = await getCurrentAdminSession()
  if (!session) throw new Error('Not authorized')
  const existing = await getOpenRoleById(id)
  if (!existing) throw new Error('Role not found')

  const parsed = OpenRoleFormSchema.safeParse({
    title: formData.get('title'),
    department: formData.get('department'),
    location: formData.get('location'),
    employmentType: formData.get('employmentType'),
    summary: formData.get('summary'),
    overview: formData.get('overview'),
    responsibilities: formData.get('responsibilities'),
    requirements: formData.get('requirements'),
    status: (formData.get('status') as string) || existing.status,
    featured: formData.get('featured') === 'true',
  })
  if (!parsed.success) return { success: false, errors: parsed.error.flatten() }

  const data = parsed.data
  await updateOpenRole(id, {
    title: data.title.trim(),
    department: data.department,
    location: data.location.trim(),
    employmentType: data.employmentType,
    summary: data.summary.trim(),
    overview: data.overview.trim(),
    responsibilities: parseLines(data.responsibilities),
    requirements: parseLines(data.requirements),
    status: data.status,
    featured: data.featured,
  })

  revalidatePath('/careers')
  return { success: true }
}

export async function deleteOpenRoleAction(id: string) {
  const session = await getCurrentAdminSession()
  if (!session) throw new Error('Not authorized')
  await deleteOpenRole(id)
  revalidatePath('/careers')
  return { success: true }
}

export async function updateOpenRoleStatusAction(id: string, status: RoleStatus) {
  const session = await getCurrentAdminSession()
  if (!session) throw new Error('Not authorized')
  await updateOpenRoleStatus(id, status)
  revalidatePath('/careers')
  return { success: true }
}

export async function getOpenRolesAction(options?: {
  status?: RoleStatus
  department?: string
  search?: string
  limit?: number
  skip?: number
}) {
  const session = await getCurrentAdminSession()
  if (!session) throw new Error('Not authorized')
  const result = await listOpenRoles(options)
  return { results: result.results.map(serializeRole), total: result.total }
}

export async function getRoleApplicationsAction(options?: {
  roleId?: string
  status?: RoleApplicationStatus
  search?: string
  limit?: number
  skip?: number
}) {
  const session = await getCurrentAdminSession()
  if (!session) throw new Error('Not authorized')
  const result = await listRoleApplications(options)
  return {
    results: result.results.map((a) => ({
      ...a,
      _id: a._id.toString(),
      roleId: a.roleId.toString(),
      createdAt: a.createdAt.toISOString(),
      updatedAt: a.updatedAt.toISOString(),
    })),
    total: result.total,
  }
}

export async function updateRoleApplicationStatusAction(
  id: string,
  status: RoleApplicationStatus,
  notes?: string,
) {
  const session = await getCurrentAdminSession()
  if (!session) throw new Error('Not authorized')

  const parsed = RoleApplicationStatusUpdateSchema.safeParse({
    status,
    notes: notes ?? '',
  })
  if (!parsed.success) return { success: false, errors: parsed.error.flatten() }

  await updateRoleApplicationStatus(id, parsed.data.status, parsed.data.notes)
  return { success: true }
}
