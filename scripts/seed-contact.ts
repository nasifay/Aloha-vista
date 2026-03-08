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

const contactSubmissions = [
    {
        name: 'Henok Tadesse',
        email: 'henok@example.com',
        phone: '+251 911 223344',
        company: 'Blue Nile Tech',
        subject: 'partnership',
        priority: 'high',
        message: 'We are interested in exploring partnership opportunities for the upcoming B2B networking event in Addis. We specialize in digital infrastructure.',
        membershipInterest: true,
        eventInquiry: true,
        partnershipInquiry: true,
        status: 'pending',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
        updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
    },
    {
        name: 'Salem Kebede',
        email: 'salem@globalbiz.com',
        phone: '+251 922 556677',
        company: 'Global Biz Solutions',
        subject: 'membership',
        priority: 'normal',
        message: 'I would like to know more about the Professional Tier membership benefits and if there is a group discount for teams of 5 or more.',
        membershipInterest: true,
        eventInquiry: false,
        partnershipInquiry: false,
        status: 'reviewed',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
        updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 12),
    },
    {
        name: 'Marcus Chen',
        email: 'marcus@vc-ventures.com',
        phone: '+971 50 123 4567',
        company: 'VC Ventures Dubai',
        subject: 'event',
        priority: 'urgent',
        message: 'URGENT: I am trying to register for the Executive Dinner next week but the registration seems closed. Is there any waitlist?',
        membershipInterest: false,
        eventInquiry: true,
        partnershipInquiry: false,
        status: 'pending',
        createdAt: new Date(Date.now() - 1000 * 60 * 45), // 45 mins ago
        updatedAt: new Date(Date.now() - 1000 * 60 * 45),
    },
    {
        name: 'Aster Molla',
        email: 'aster@agri-growth.et',
        phone: '+251 944 889900',
        company: 'AgriGrowth Ethiopia',
        subject: 'general',
        priority: 'low',
        message: 'Just wanted to say thank you for the wonderful event last night. The networking sessions were very productive!',
        membershipInterest: false,
        eventInquiry: false,
        partnershipInquiry: false,
        status: 'responded',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48), // 2 days ago
        updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
    }
];

async function seed() {
    const client = new MongoClient(MONGODB_URI!);

    try {
        await client.connect();
        console.log('Connected to MongoDB');
        const db = client.db(MONGODB_DB);
        const collection = db.collection('contact_submissions');

        // Clear existing (optional, but good for testing "perfectly")
        // await collection.deleteMany({});

        const result = await collection.insertMany(contactSubmissions as any);
        console.log(`Successfully seeded ${result.insertedCount} contact submissions`);
    } catch (error) {
        console.error('Error seeding data:', error);
    } finally {
        await client.close();
    }
}

seed();
