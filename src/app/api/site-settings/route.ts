import { NextRequest, NextResponse } from 'next/server';
import { getMongoDb } from '@/lib/mongodb';
import { z } from 'zod';

const SiteSettingsSchema = z.object({
  logoUrl: z.string().optional().default('/logo.png'),
  logoAlt: z.string().optional().default('Aloha Vista Logo'),
  faviconUrl: z.string().optional().default('/favicon.ico'),
});

export async function GET() {
  try {
    const db = await getMongoDb();
    const collection = db.collection('siteSettings');
    
    // Get the first (and only) site settings document
    const doc = await collection.findOne({});
    
    if (!doc) {
      // Create default settings if none exist
      const defaultSettings = {
        logoUrl: '/logo.png',
        logoAlt: 'Aloha Vista Logo',
        faviconUrl: '/favicon.ico',
      };
      
      await collection.insertOne({
        ...defaultSettings,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      
      return NextResponse.json({
        success: true,
        data: defaultSettings
      });
    }
    
    return NextResponse.json({
      success: true,
      data: {
        logoUrl: doc.logoUrl,
        logoAlt: doc.logoAlt,
        faviconUrl: doc.faviconUrl,
      }
    });
  } catch (error) {
    console.error('Error fetching site settings:', error);
    return NextResponse.json({
      success: false,
      message: 'Failed to fetch site settings'
    }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = SiteSettingsSchema.safeParse(body);
    
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: 'Validation error', errors: parsed.error.issues },
        { status: 400 }
      );
    }
    
    const db = await getMongoDb();
    const collection = db.collection('siteSettings');
    
    // Update or insert site settings
    await collection.updateOne(
      {},
      {
        $set: {
          ...parsed.data,
          updatedAt: new Date(),
        },
      },
      { upsert: true }
    );
    
    // Revalidate all pages
    const { revalidatePath } = await import('next/cache');
    revalidatePath('/');
    
    return NextResponse.json({
      success: true,
      data: parsed.data
    });
  } catch (error) {
    console.error('Error updating site settings:', error);
    return NextResponse.json({
      success: false,
      message: 'Failed to update site settings'
    }, { status: 500 });
  }
}
