import { MongoClient, ObjectId } from 'mongodb';
import * as dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const MONGODB_URI = process.env.MONGODB_URI;
const MONGODB_DB = process.env.MONGODB_DB || 'alohavista';

if (!MONGODB_URI) {
    console.error('MONGODB_URI is not defined');
    process.exit(1);
}

const socialMediaLinks = [
    {
        platform: 'linkedin',
        url: 'https://www.linkedin.com/company/aloha-vista',
        enabled: true,
        order: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        platform: 'twitter',
        url: 'https://twitter.com/alohavista',
        enabled: true,
        order: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        platform: 'facebook',
        url: 'https://facebook.com/alohavista',
        enabled: false,
        order: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        platform: 'instagram',
        url: 'https://instagram.com/alohavista',
        enabled: false,
        order: 3,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
];

async function seed() {
    const client = new MongoClient(MONGODB_URI!);

    try {
        await client.connect();
        console.log('Connected to MongoDB');
        const db = client.db(MONGODB_DB);
        const collection = db.collection('social-media-links');

        // Clear existing to ensure clean state
        await collection.deleteMany({});

        const result = await collection.insertMany(socialMediaLinks as any);
        console.log(`✅ Successfully seeded ${result.insertedCount} social media links`);
        
        // Verify the seeded data
        const count = await collection.countDocuments();
        console.log(`📊 Total social media links in database: ${count}`);
        
        const enabledLinks = await collection.find({ enabled: true }).toArray();
        console.log(`🟢 Enabled links: ${enabledLinks.length}`);
        enabledLinks.forEach(link => {
            console.log(`   - ${link.platform}: ${link.url}`);
        });
        
    } catch (error) {
        console.error('❌ Error seeding social media links:', error);
    } finally {
        await client.close();
    }
}

seed();
