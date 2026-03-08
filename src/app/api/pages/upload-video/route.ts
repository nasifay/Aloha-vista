import { NextRequest, NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { v4 as uuidv4 } from 'uuid'

export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData()
        const file = formData.get('file') as File
        const sectionId = formData.get('sectionId') as string
        const pageSlug = formData.get('pageSlug') as string

        if (!file) {
            return NextResponse.json({ error: 'No file provided' }, { status: 400 })
        }

        // Check file size (50MB limit for videos)
        const maxSize = 50 * 1024 * 1024 // 50MB
        if (file.size > maxSize) {
            return NextResponse.json({ error: 'File size must be less than 50MB' }, { status: 400 })
        }

        // Validate file type - allow common video formats
        const allowedTypes = ['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime']
        if (!allowedTypes.includes(file.type)) {
            return NextResponse.json({ 
                error: 'Only video files are allowed (MP4, WebM, OGG, MOV)', 
                status: 400 
            })
        }

        // Create organized directory structure for videos
        const uploadsDir = join(process.cwd(), 'public', 'uploads', 'pages', pageSlug, sectionId, 'videos')
        await mkdir(uploadsDir, { recursive: true })

        // Generate unique filename with proper extension
        const fileExtension = file.name.split('.').pop()
        const uniqueFilename = `${uuidv4()}.${fileExtension}`
        const filePath = join(uploadsDir, uniqueFilename)

        // Convert file to buffer and save
        const bytes = await file.arrayBuffer()
        const buffer = Buffer.from(bytes)
        await writeFile(filePath, buffer)

        // Return the public URL
        const publicUrl = `/uploads/pages/${pageSlug}/${sectionId}/videos/${uniqueFilename}`

        return NextResponse.json({
            success: true,
            url: publicUrl,
            filename: uniqueFilename,
            originalName: file.name,
            size: file.size,
            pageSlug,
            sectionId
        })

    } catch (error) {
        console.error('Video upload error:', error)
        return NextResponse.json({ error: 'Failed to upload video' }, { status: 500 })
    }
}
