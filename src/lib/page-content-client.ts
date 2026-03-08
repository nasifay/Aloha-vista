import { getSectionContent, getPageSections } from './page-content'
import type { SectionContent } from './page-content-schema'

/**
 * Fetches a single section's content from the DB.
 * Returns null if the section doesn't exist in DB (component should fall back to hardcoded).
 * For use in server components / server-side data fetching only.
 */
export async function getSection(
    pageSlug: string,
    sectionId: string,
): Promise<SectionContent | null> {
    try {
        return await getSectionContent(pageSlug, sectionId)
    } catch {
        return null
    }
}

/**
 * Fetches all sections for a page and returns them as a record keyed by sectionId.
 * Components can check `sections['hero']?.title ?? 'default title'` for fallback.
 */
export async function getAllSections(
    pageSlug: string,
): Promise<Record<string, SectionContent>> {
    try {
        const docs = await getPageSections(pageSlug)
        const result: Record<string, SectionContent> = {}
        for (const doc of docs) {
            result[doc.sectionId] = doc.content
        }
        return result
    } catch {
        return {}
    }
}
