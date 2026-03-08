import { ObjectId } from 'mongodb'
import { getMongoDb } from '@/lib/mongodb'
import type { SectionContent } from './page-content-schema'

export type PageContent = {
    _id: ObjectId
    pageSlug: string
    sectionId: string
    content: SectionContent
    updatedAt: Date
}

const COLLECTION = 'pageContent'

export async function getPageContentCollection() {
    const db = await getMongoDb()
    return db.collection<PageContent>(COLLECTION)
}

/** Get a single section's content */
export async function getSectionContent(
    pageSlug: string,
    sectionId: string,
): Promise<SectionContent | null> {
    const col = await getPageContentCollection()
    const doc = await col.findOne({ pageSlug, sectionId })
    return doc?.content ?? null
}

/** Get all sections for a page */
export async function getPageSections(pageSlug: string) {
    const col = await getPageContentCollection()
    return col.find({ pageSlug }).sort({ sectionId: 1 }).toArray()
}

/** Update (upsert) a single section's content */
export async function updateSectionContent(
    pageSlug: string,
    sectionId: string,
    content: SectionContent,
) {
    const col = await getPageContentCollection()
    await col.updateOne(
        { pageSlug, sectionId },
        {
            $set: {
                content,
                updatedAt: new Date(),
            },
            $setOnInsert: {
                pageSlug,
                sectionId,
            },
        },
        { upsert: true },
    )
}

/** List all distinct pages that have content */
export async function listPagesWithContent() {
    const col = await getPageContentCollection()
    const pipeline = [
        {
            $group: {
                _id: '$pageSlug',
                sectionCount: { $sum: 1 },
                lastUpdated: { $max: '$updatedAt' },
            },
        },
        { $sort: { _id: 1 } },
    ]
    const results = await col.aggregate(pipeline).toArray()
    return results.map((r) => ({
        pageSlug: r._id as string,
        sectionCount: r.sectionCount as number,
        lastUpdated: r.lastUpdated as Date | null,
    }))
}
