'use server'

import { createMembership } from '@/lib/memberships'
import { MembershipFormSchema } from '@/lib/memberships-schema'

export async function applyMembershipAction(formData: FormData) {
    const data = Object.fromEntries(formData.entries())
    const interestAreas = formData.getAll('interestAreas').map(String)
    const eventPreferences = formData.getAll('eventPreferences').map(String)
    const directoryConsent = formData.get('directoryConsent') === 'true'

    // Generate shorter application ID if not provided
    const applicationId = formData.get('applicationId') as string || 
        Math.random().toString(36).substring(2, 10).toUpperCase();

    const parsed = MembershipFormSchema.safeParse({
        ...data,
        applicationId,
        interestAreas,
        eventPreferences,
        directoryConsent,
        status: 'pending', // Public applications are always pending initially
    })

    if (!parsed.success) {
        console.error('Validation errors:', parsed.error.flatten())
        return { success: false, errors: parsed.error.flatten() }
    }

    try {
        const result = await createMembership(parsed.data)
        return { success: true, id: result._id.toString() }
    } catch (error) {
        console.error('Error applying for membership:', error)
        return { success: false, message: 'Failed to submit application. Please try again later.' }
    }
}
