'use server'

import { listFeaturedMemberStories } from '@/lib/member-stories'

export async function getSocialProofAction() {
  try {
    const results = await listFeaturedMemberStories(6)
    
    // Serialize MongoDB objects and format for SocialProof component
    const serializedResults = results.map(story => {
      // Type guard to ensure we're working with text stories
      if (story.kind !== 'text') return null
      
      return {
        ...story,
        _id: story._id.toString(),
        kind: 'text' as const,
        name: story.memberName,
        role: story.membershipType + (story.company ? `, ${story.company}` : ''),
        text: story.story,
        avatarUrl: story.avatarUrl,
        createdAt: story.createdAt?.toISOString?.() || new Date().toISOString(),
        updatedAt: story.updatedAt?.toISOString?.() || new Date().toISOString(),
        publishedAt: story.publishedAt?.toISOString?.() || new Date().toISOString(),
      }
    }).filter(Boolean) // Remove any null entries
    
    return { success: true, data: serializedResults }
  } catch (error) {
    console.error('Error fetching social proof stories:', error)
    return { success: false, error: 'Failed to fetch social proof stories' }
  }
}
