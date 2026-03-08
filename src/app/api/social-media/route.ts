import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { 
  listSocialMediaLinks, 
  createSocialMediaLink, 
  updateSocialMediaLink, 
  deleteSocialMediaLink,
  reorderSocialMediaLinks 
} from '@/lib/social-media'
import { SocialMediaLinkSchema } from '@/lib/social-media-schema'

export async function GET() {
  try {
    const links = await listSocialMediaLinks()
    return NextResponse.json(links)
  } catch (error) {
    console.error('Error fetching social media links:', error)
    return NextResponse.json(
      { error: 'Failed to fetch social media links' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const validatedData = SocialMediaLinkSchema.parse(body)
    
    const result = await createSocialMediaLink(validatedData)
    
    return NextResponse.json(result, { status: 201 })
  } catch (error) {
    console.error('Error creating social media link:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.issues },
        { status: 400 }
      )
    }
    
    return NextResponse.json(
      { error: 'Failed to create social media link' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, ...data } = body
    
    if (!id) {
      return NextResponse.json(
        { error: 'ID is required' },
        { status: 400 }
      )
    }
    
    const validatedData = SocialMediaLinkSchema.partial().parse(data)
    
    await updateSocialMediaLink(id, validatedData)
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error updating social media link:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.issues },
        { status: 400 }
      )
    }
    
    return NextResponse.json(
      { error: 'Failed to update social media link' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json(
        { error: 'ID is required' },
        { status: 400 }
      )
    }
    
    await deleteSocialMediaLink(id)
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting social media link:', error)
    return NextResponse.json(
      { error: 'Failed to delete social media link' },
      { status: 500 }
    )
  }
}
