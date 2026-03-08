'use server'

import { revalidatePath } from 'next/cache'
import { getCurrentAdminSession } from '@/lib/auth-cookies'
import {
    createMembership,
    deleteMembership,
    getMembershipById,
    listMemberships,
    updateMembership,
} from '@/lib/memberships'
import { MembershipFormSchema } from '@/lib/memberships-schema'
import type { MembershipStatus } from '@/lib/memberships-constants'

export async function createMembershipAction(formData: FormData) {
    const session = await getCurrentAdminSession()
    if (!session) {
        throw new Error('Not authorized')
    }

    const data = Object.fromEntries(formData.entries())
    const interestAreas = formData.getAll('interestAreas').map(String)
    const directoryConsent = formData.get('directoryConsent') === 'true'

    const parsed = MembershipFormSchema.safeParse({
        ...data,
        interestAreas,
        directoryConsent,
    })

    if (!parsed.success) {
        return { success: false, errors: parsed.error.flatten() }
    }

    await createMembership(parsed.data)

    revalidatePath('/admin/dashboard')
    return { success: true }
}

export async function updateMembershipAction(id: string, formData: FormData) {
    const session = await getCurrentAdminSession()
    if (!session) {
        throw new Error('Not authorized')
    }

    const existing = await getMembershipById(id)
    if (!existing) {
        throw new Error('Membership not found')
    }

    const data = Object.fromEntries(formData.entries())
    const interestAreas = formData.getAll('interestAreas').map(String)
    const directoryConsent = formData.get('directoryConsent') === 'true'

    const parsed = MembershipFormSchema.safeParse({
        ...data,
        interestAreas,
        directoryConsent,
    })

    if (!parsed.success) {
        return { success: false, errors: parsed.error.flatten() }
    }

    await updateMembership(id, parsed.data)

    revalidatePath('/admin/dashboard')
    return { success: true }
}

export async function deleteMembershipAction(id: string) {
    const session = await getCurrentAdminSession()
    if (!session) {
        throw new Error('Not authorized')
    }

    await deleteMembership(id)
    revalidatePath('/admin/dashboard')
    return { success: true }
}

export async function updateMembershipStatusAction(
    id: string,
    status: MembershipStatus,
) {
    const session = await getCurrentAdminSession()
    if (!session) {
        throw new Error('Not authorized')
    }

    await updateMembership(id, { status })
    revalidatePath('/admin/dashboard')
    return { success: true }
}

export async function getMembershipsAction() {
    const result = await listMemberships()
    const serialized = result.results.map((membership) => ({
        ...membership,
        _id: membership._id.toString(),
        createdAt:
            membership.createdAt instanceof Date
                ? membership.createdAt.toISOString()
                : String(membership.createdAt),
        updatedAt:
            membership.updatedAt instanceof Date
                ? membership.updatedAt.toISOString()
                : String(membership.updatedAt),
    }))
    return { results: serialized, total: result.total }
}
