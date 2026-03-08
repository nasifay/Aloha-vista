import { NextRequest, NextResponse } from 'next/server'

// Mock database - in production, this would update your actual database
let mockImages: any[] = []

export async function PUT(request: NextRequest) {
    try {
        const { id, altText } = await request.json()

        if (!id) {
            return NextResponse.json({ error: 'Image ID is required' }, { status: 400 })
        }

        // Find and update the image in mock database
        const imageIndex = mockImages.findIndex(img => img.id === id)
        if (imageIndex === -1) {
            return NextResponse.json({ error: 'Image not found' }, { status: 404 })
        }

        // Update the image
        mockImages[imageIndex] = {
            ...mockImages[imageIndex],
            altText: altText || '',
            updatedAt: new Date().toISOString(),
        }

        return NextResponse.json({
            success: true,
            image: mockImages[imageIndex]
        })

    } catch (error) {
        console.error('Update error:', error)
        return NextResponse.json({ error: 'Failed to update image' }, { status: 500 })
    }
}
