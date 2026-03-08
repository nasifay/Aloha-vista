'use server'

import { listPartners } from '@/lib/partners'

export async function getPublicPartnersAction() {
  try {
    const result = await listPartners()
    const serialized = result.results.map((partner) => ({
      ...partner,
      _id: partner._id.toString(),
      publishedAt: partner.publishedAt.toISOString(),
      createdAt: partner.createdAt.toISOString(),
      updatedAt: partner.updatedAt.toISOString(),
    }))
    return { results: serialized, total: result.total }
  } catch (error) {
    console.error('Failed to fetch partners:', error)
    return { results: [], total: 0 }
  }
}

