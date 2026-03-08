'use server'

import { revalidatePath } from 'next/cache'
import { getCurrentAdminSession } from '@/lib/auth-cookies'
import {
    getPageSections,
    updateSectionContent,
    listPagesWithContent,
} from '@/lib/page-content'
import { SectionContentSchema } from '@/lib/page-content-schema'

export async function getPageSectionsAction(pageSlug: string) {
    const sections = await getPageSections(pageSlug)
    return sections.map((s) => ({
        _id: s._id.toString(),
        pageSlug: s.pageSlug,
        sectionId: s.sectionId,
        content: s.content,
        updatedAt: s.updatedAt instanceof Date ? s.updatedAt.toISOString() : String(s.updatedAt),
    }))
}

export async function updateSectionAction(
    pageSlug: string,
    sectionId: string,
    rawContent: Record<string, unknown>,
) {
    const session = await getCurrentAdminSession()
    if (!session) {
        throw new Error('Not authorized')
    }

    const parsed = SectionContentSchema.safeParse(rawContent)
    if (!parsed.success) {
        return { success: false, errors: parsed.error.flatten() }
    }

    await updateSectionContent(pageSlug, sectionId, parsed.data)

    // Revalidate all relevant paths
    revalidatePath('/')
    revalidatePath(`/${pageSlug === 'landing' ? '' : pageSlug}`)
    revalidatePath('/admin/dashboard')
    
    // Also revalidate admin pages for this specific page
    revalidatePath(`/admin/pages/${pageSlug}`)
    
    return { success: true }
}

export async function listPagesAction() {
    const pages = await listPagesWithContent()
    return pages.map((p) => ({
        ...p,
        lastUpdated: p.lastUpdated
            ? p.lastUpdated instanceof Date
                ? p.lastUpdated.toISOString()
                : String(p.lastUpdated)
            : null,
    }))
}
