'use server'

import { revalidatePath } from 'next/cache'
import { getCurrentAdminSession } from '@/lib/auth-cookies'
import {
  createPartner,
  deletePartner,
  getPartnerById,
  listPartners,
  updatePartner,
} from '@/lib/partners'
import { PartnerFormSchema } from '@/lib/partners-schema'

export async function createPartnerAction(formData: FormData) {
  const session = await getCurrentAdminSession()
  if (!session) {
    throw new Error('Not authorized')
  }

  const parsed = PartnerFormSchema.safeParse({
    name: formData.get('name'),
    imageUrl: formData.get('imageUrl'),
  })

  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten() }
  }

  await createPartner({
    name: parsed.data.name.trim(),
    imageUrl: parsed.data.imageUrl.trim(),
  })

  revalidatePath('/admin/dashboard')
  revalidatePath('/')
  return { success: true }
}

export async function updatePartnerAction(id: string, formData: FormData) {
  const session = await getCurrentAdminSession()
  if (!session) {
    throw new Error('Not authorized')
  }

  const existing = await getPartnerById(id)
  if (!existing) {
    throw new Error('Partner not found')
  }

  const parsed = PartnerFormSchema.safeParse({
    name: formData.get('name'),
    imageUrl: formData.get('imageUrl'),
  })

  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten() }
  }

  await updatePartner(id, {
    name: parsed.data.name.trim(),
    imageUrl: parsed.data.imageUrl.trim(),
  })

  revalidatePath('/admin/dashboard')
  revalidatePath('/')
  return { success: true }
}

export async function deletePartnerAction(id: string) {
  const session = await getCurrentAdminSession()
  if (!session) {
    throw new Error('Not authorized')
  }

  await deletePartner(id)
  revalidatePath('/admin/dashboard')
  revalidatePath('/')
  return { success: true }
}

export async function getPartnersAction() {
  const result = await listPartners()
  const serialized = result.results.map((partner) => ({
    ...partner,
    _id: partner._id.toString(),
    publishedAt: partner.publishedAt?.toISOString() || new Date().toISOString(),
    createdAt: partner.createdAt?.toISOString() || new Date().toISOString(),
    updatedAt: partner.updatedAt?.toISOString() || new Date().toISOString(),
  }))
  return { results: serialized, total: result.total }
}
