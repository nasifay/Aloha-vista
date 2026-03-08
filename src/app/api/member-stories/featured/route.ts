import { NextRequest, NextResponse } from 'next/server'
import { listFeaturedMemberStories } from '@/lib/member-stories'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '6')
    
    const stories = await listFeaturedMemberStories(limit)
    
    return NextResponse.json(stories)
  } catch (error) {
    console.error('Error fetching featured member stories:', error)
    return NextResponse.json(
      { error: 'Failed to fetch featured member stories' },
      { status: 500 }
    )
  }
}
