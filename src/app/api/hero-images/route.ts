import { NextRequest, NextResponse } from 'next/server';
import { getMongoDb } from '@/lib/mongodb';
import { HeroImageSchema, CreateHeroImageSchema, UpdateHeroImageSchema } from '@/lib/hero-images-schema';
import { z } from 'zod';

// GET all hero images or specific page
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = searchParams.get('page');

    const db = await getMongoDb();
    const collection = db.collection('hero-images');

    if (page) {
      // Get specific page hero image
      const heroImage = await collection.findOne({ page, isActive: true });
      if (!heroImage) {
        return NextResponse.json(
          { success: false, message: 'Hero image not found' },
          { status: 404 }
        );
      }
      return NextResponse.json({
        success: true,
        data: heroImage
      });
    } else {
      // Get all hero images
      const heroImages = await collection.find({}).sort({ page: 1 }).toArray();
      return NextResponse.json({
        success: true,
        data: heroImages
      });
    }
  } catch (error) {
    console.error('Error fetching hero images:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch hero images' },
      { status: 500 }
    );
  }
}

// POST new hero image
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate request body
    const validatedData = CreateHeroImageSchema.parse(body);
    
    const db = await getMongoDb();
    const collection = db.collection('hero-images');

    // Check if hero image for this page already exists
    const existing = await collection.findOne({ page: validatedData.page });
    if (existing) {
      return NextResponse.json(
        { success: false, message: 'Hero image for this page already exists. Use PUT to update.' },
        { status: 409 }
      );
    }

    // Create new hero image
    const heroImage = {
      ...validatedData,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await collection.insertOne(heroImage);
    
    return NextResponse.json({
      success: true,
      message: 'Hero image created successfully',
      data: { ...heroImage, _id: result.insertedId.toString() }
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, message: 'Validation error', errors: error.issues },
        { status: 400 }
      );
    }
    
    console.error('Error creating hero image:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to create hero image' },
      { status: 500 }
    );
  }
}

// PUT update hero image
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate request body
    const validatedData = UpdateHeroImageSchema.parse(body);
    
    if (!validatedData.page) {
      return NextResponse.json(
        { success: false, message: 'Page is required for updates' },
        { status: 400 }
      );
    }

    const db = await getMongoDb();
    const collection = db.collection('hero-images');

    // Update hero image
    const updateData = {
      ...validatedData,
      updatedAt: new Date(),
    };

    const result = await collection.updateOne(
      { page: validatedData.page },
      { $set: updateData }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { success: false, message: 'Hero image not found' },
        { status: 404 }
      );
    }

    // Return updated document
    const updatedHeroImage = await collection.findOne({ page: validatedData.page });
    
    return NextResponse.json({
      success: true,
      message: 'Hero image updated successfully',
      data: updatedHeroImage
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, message: 'Validation error', errors: error.issues },
        { status: 400 }
      );
    }
    
    console.error('Error updating hero image:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to update hero image' },
      { status: 500 }
    );
  }
}

// DELETE hero image
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = searchParams.get('page');

    if (!page) {
      return NextResponse.json(
        { success: false, message: 'Page parameter is required' },
        { status: 400 }
      );
    }

    const db = await getMongoDb();
    const collection = db.collection('hero-images');

    const result = await collection.deleteOne({ page });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { success: false, message: 'Hero image not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Hero image deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting hero image:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to delete hero image' },
      { status: 500 }
    );
  }
}
