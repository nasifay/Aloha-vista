import { NextResponse } from 'next/server'

// Mock database - in production, this would come from your actual database
let mockImages: any[] = [
    {
        id: '1',
        name: 'Hero Background',
        url: '/images/hero-bg.jpg',
        section: 'hero',
        size: 2048576,
        createdAt: '2024-02-25T10:00:00Z',
        updatedAt: '2024-02-25T10:00:00Z',
    },
    {
        id: '2',
        name: 'About Us Image',
        url: '/images/about-us.jpg',
        section: 'about',
        size: 1024000,
        createdAt: '2024-02-24T15:30:00Z',
        updatedAt: '2024-02-24T15:30:00Z',
    },
    {
        id: '3',
        name: 'Services Icon',
        url: '/images/services-icon.png',
        section: 'services',
        size: 512000,
        createdAt: '2024-02-23T12:00:00Z',
        updatedAt: '2024-02-23T12:00:00Z',
    },
]

export async function GET() {
    try {
        return NextResponse.json({
            success: true,
            images: mockImages
        })
    } catch (error) {
        console.error('Failed to fetch images:', error)
        return NextResponse.json({ error: 'Failed to fetch images' }, { status: 500 })
    }
}
