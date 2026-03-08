import { NextRequest, NextResponse } from 'next/server'

// Mock database - in production, this would delete from your actual database
let mockImages: any[] = []

export async function DELETE(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const id = searchParams.get('id')

        if (!id) {
            return NextResponse.json({ error: 'Image ID is required' }, { status: 400 })
        }

        // Find and delete the image from mock database
        const imageIndex = mockImages.findIndex(img => img.id === id)
        if (imageIndex === -1) {
            return NextResponse.json({ error: 'Image not found' }, { status: 404 })
        }

        // Remove the image from mock database
        mockImages.splice(imageIndex, 1)

        return NextResponse.json({
            success: true,
            message: 'Image deleted successfully'
        })

    } catch (error) {
        console.error('Delete error:', error)
        return NextResponse.json({ error: 'Failed to delete image' }, { status: 500 })
    }
}
