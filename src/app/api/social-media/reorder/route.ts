import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { reorderSocialMediaLinks } from '@/lib/social-media'

const ReorderSchema = z.array(z.object({
  id: z.string(),
  order: z.number().int().min(0),
}))

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    
    const validatedData = ReorderSchema.parse(body)
    
    await reorderSocialMediaLinks(validatedData)
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error reordering social media links:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.issues },
        { status: 400 }
      )
    }
    
    return NextResponse.json(
      { error: 'Failed to reorder social media links' },
      { status: 500 }
    )
  }
}
