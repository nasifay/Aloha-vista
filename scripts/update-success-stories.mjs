#!/usr/bin/env node

/**
 * Update only the success-stories section in the page content.
 * This script preserves all existing data and only updates the social proof section.
 */

import dotenv from 'dotenv';
dotenv.config({ path: '.env' });
import { MongoClient } from 'mongodb';

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
    console.error('ERROR: MONGODB_URI environment variable is required.');
    process.exit(1);
}

// Success Stories content
const successStoriesContent = {
    title: "Success Stories",
    subtitle: "How businesses like yours are thriving with Aloha Vista",
    cards: [
        {
            title: "Exceptional Networking",
            description: "Aloha Vista connected us with partners that helped us expand into three new markets. The quality of connections is unmatched.",
            tag: "CEO",
            imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
            benefits: ["Market Expansion", "Quality Connections", "Professional Service"]
        },
        {
            title: "Strategic Growth",
            description: "The events and networking opportunities have been instrumental in our business growth. Highly recommended for serious business leaders.",
            tag: "Founder",
            imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
            benefits: ["Business Growth", "Quality Events", "Great ROI"]
        },
        {
            title: "Premium Platform",
            description: "The quality of professionals in this network is unmatched. Every event I've attended has led to meaningful conversations and real business outcomes.",
            tag: "Managing Director",
            imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
            benefits: ["Quality Network", "Real Results", "Professional Service"]
        }
    ]
};

async function updateSuccessStories() {
    const client = new MongoClient(MONGODB_URI);

    try {
        await client.connect();
        console.log('Connected to MongoDB');

        const db = client.db();
        const col = db.collection('pageContent');

        const now = new Date();

        // Update only the success-stories section
        const result = await col.updateOne(
            { pageSlug: 'landing', sectionId: 'success-stories' },
            {
                $set: {
                    content: successStoriesContent,
                    updatedAt: now,
                },
                $setOnInsert: {
                    pageSlug: 'landing',
                    sectionId: 'success-stories',
                },
            },
            { upsert: true }
        );

        if (result.upsertedCount > 0) {
            console.log('  ✓ Inserted: landing/success-stories');
        } else {
            console.log('  ↻ Updated:  landing/success-stories');
        }

        console.log('\nSuccess Stories section updated successfully!');
        console.log('All other page content remains unchanged.');
    } finally {
        await client.close();
    }
}

updateSuccessStories().catch((err) => {
    console.error('Update failed:', err);
    process.exit(1);
});
