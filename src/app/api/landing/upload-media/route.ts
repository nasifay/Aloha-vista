import { NextRequest, NextResponse } from 'next/server'
import { writeFile, mkdir, unlink } from 'fs/promises'
import { join } from 'path'
import { v4 as uuidv4 } from 'uuid'

export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData()
        const file = formData.get('file') as File
        const section = formData.get('section') as string

        if (!file) {
            return NextResponse.json({ error: 'No file provided' }, { status: 400 })
        }

        if (!section) {
            return NextResponse.json({ error: 'No section provided' }, { status: 400 })
        }

        // Check file size (20MB limit)
        const maxSize = 20 * 1024 * 1024 // 20MB
        if (file.size > maxSize) {
            return NextResponse.json({ error: 'File size must be less than 20MB' }, { status: 400 })
        }

        // Define section-specific paths and validation
        const sectionConfig = {
            hero: {
                dir: 'hero',
                allowedTypes: ['video/mp4', 'video/webm', 'video/ogg', 'image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'],
                oldPath: join(process.cwd(), 'public', 'videos', 'hero-wave.mp4'),
                newPath: join(process.cwd(), 'public', 'videos'),
                filename: 'hero-wave.mp4'
            },
            'services-1': {
                dir: 'services',
                allowedTypes: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'],
                oldPath: join(process.cwd(), 'public', 'images', 'services', 'business-networking.jpg'),
                newPath: join(process.cwd(), 'public', 'images', 'services'),
                filename: 'business-networking.jpg'
            },
            'services-2': {
                dir: 'services',
                allowedTypes: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'],
                oldPath: join(process.cwd(), 'public', 'images', 'services', 'event-management.jpg'),
                newPath: join(process.cwd(), 'public', 'images', 'services'),
                filename: 'event-management.jpg'
            },
            'services-3': {
                dir: 'services',
                allowedTypes: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'],
                oldPath: join(process.cwd(), 'public', 'images', 'services', 'partnership.jpg'),
                newPath: join(process.cwd(), 'public', 'images', 'services'),
                filename: 'partnership.jpg'
            },
            'services-4': {
                dir: 'services',
                allowedTypes: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'],
                oldPath: join(process.cwd(), 'public', 'images', 'services', 'vip-membership.jpg'),
                newPath: join(process.cwd(), 'public', 'images', 'services'),
                filename: 'vip-membership.jpg'
            },
            partners: {
                dir: 'partners',
                allowedTypes: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'],
                oldPath: join(process.cwd(), 'public', 'images', 'partners', 'partner-1.jpg'),
                newPath: join(process.cwd(), 'public', 'images', 'partners'),
                filename: 'partner-1.jpg'
            },
            testimonials: {
                dir: 'testimonials',
                allowedTypes: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'],
                oldPath: join(process.cwd(), 'public', 'images', 'testimonials', 'testimonial-1.jpg'),
                newPath: join(process.cwd(), 'public', 'images', 'testimonials'),
                filename: 'testimonial-1.jpg'
            },
            about: {
                dir: 'about',
                allowedTypes: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'],
                oldPath: join(process.cwd(), 'public', 'images', 'about', 'about-us.jpg'),
                newPath: join(process.cwd(), 'public', 'images', 'about'),
                filename: 'about-us.jpg'
            },
            cta: {
                dir: 'cta',
                allowedTypes: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'],
                oldPath: join(process.cwd(), 'public', 'images', 'cta', 'cta-bg.jpg'),
                newPath: join(process.cwd(), 'public', 'images', 'cta'),
                filename: 'cta-bg.jpg'
            }
        }

        const config = sectionConfig[section as keyof typeof sectionConfig]
        if (!config) {
            return NextResponse.json({ error: 'Invalid section' }, { status: 400 })
        }

        // Validate file type
        if (!config.allowedTypes.includes(file.type)) {
            return NextResponse.json({ 
                error: `Invalid file type. Allowed types: ${config.allowedTypes.join(', ')}` 
            }, { status: 400 })
        }

        // Create directory if it doesn't exist
        await mkdir(config.newPath, { recursive: true })

        // Delete old file if it exists
        try {
            await unlink(config.oldPath)
        } catch (error) {
            // File doesn't exist, continue
        }

        // Save new file
        const filePath = join(config.newPath, config.filename)
        const bytes = await file.arrayBuffer()
        const buffer = Buffer.from(bytes)
        await writeFile(filePath, buffer)

        // Return success response with new URL
        const publicUrl = config.filename.includes('.mp4') 
            ? `/videos/${config.filename}`
            : `/images/${config.dir}/${config.filename}`

        return NextResponse.json({ 
            success: true, 
            url: publicUrl,
            section: section,
            message: `${section === 'hero' ? 'Video' : 'Image'} updated successfully`
        })

    } catch (error) {
        console.error('Upload error:', error)
        return NextResponse.json({ error: 'Failed to upload media' }, { status: 500 })
    }
}
