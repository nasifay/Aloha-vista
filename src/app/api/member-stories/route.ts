import { NextRequest, NextResponse } from 'next/server'
import { listMemberStories } from '@/lib/member-stories'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const excludeId = searchParams.get('excludeId')
    
    const result = await listMemberStories(excludeId || undefined)
    
    return NextResponse.json(result)
  } catch (error) {
    console.error('Error fetching member stories:', error)
    return NextResponse.json(
      { error: 'Failed to fetch member stories' },
      { status: 500 }
    )
  }
}
