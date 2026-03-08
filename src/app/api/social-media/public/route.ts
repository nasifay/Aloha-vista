import { NextRequest, NextResponse } from 'next/server'
import { getEnabledSocialMediaLinks } from '@/lib/social-media'

export async function GET() {
  try {
    const links = await getEnabledSocialMediaLinks()
    return NextResponse.json(links)
  } catch (error) {
    console.error('Error fetching public social media links:', error)
    return NextResponse.json(
      { error: 'Failed to fetch social media links' },
      { status: 500 }
    )
  }
}
