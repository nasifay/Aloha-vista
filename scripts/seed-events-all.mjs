import dotenv from 'dotenv'
dotenv.config({ path: '.env' })
import { MongoClient } from 'mongodb'

const uri = process.env.MONGODB_URI
if (!uri) {
    console.error('Missing MONGODB_URI in environment')
    process.exit(1)
}

const client = new MongoClient(uri)

const eventsPageCmsContent = [
    {
        pageSlug: 'events',
        sectionId: 'hero',
        content: {
            badge: 'Exclusive Networking',
            title: 'Premium Networking \nEvents',
            description: 'Connect with industry leaders at exclusive events designed to foster strategic partnerships and drive business growth.',
            primaryCTA: {
                text: 'View Upcoming Events',
                url: '#events-content'
            }
        }
    },
    {
        pageSlug: 'events',
        sectionId: 'featured-events',
        content: {
            title: 'Featured Events',
            description: 'Discover our most high-profile upcoming gatherings and summits.'
        }
    },
    {
        pageSlug: 'events',
        sectionId: 'cta',
        content: {
            title: 'Ready to Join Our Network?',
            description: 'Become a verified member and access exclusive networking events, partnership opportunities, and business development resources.',
            primaryCTA: {
                text: 'Start Your Membership Journey',
                url: '/membership'
            }
        }
    }
]

const initialEvents = [
    {
        title: 'Global Business Summit 2026',
        description: 'Annual gathering of international business leaders focused on cross-border partnerships and global trade dynamics.',
        type: 'Networking',
        category: 'Business',
        status: 'published',
        location: 'Addis Ababa, Ethiopia',
        venue: 'Skylight Hotel Convention Centre',
        startDate: new Date('2026-03-15T09:00:00Z'),
        endDate: new Date('2026-03-17T18:00:00Z'),
        maxAttendees: 500,
        currentAttendees: 0,
        featured: true,
        imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80',
        speakers: 'Dr. Arkebe Oqubay, Strive Masiyiwa',
        registrationUrl: '',
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        title: 'Tech Innovation Forum',
        description: 'Technology-focused networking event bringing together the brightest startups and strategic investors in the East African ecosystem.',
        type: 'Conference',
        category: 'Technology',
        status: 'published',
        location: 'Nairobi, Kenya',
        venue: 'Sarit Expo Centre',
        startDate: new Date('2026-04-08T08:30:00Z'),
        endDate: new Date('2026-04-09T17:00:00Z'),
        maxAttendees: 250,
        currentAttendees: 0,
        featured: false,
        imageUrl: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80',
        speakers: 'Juliana Rotich, Bitange Ndemo',
        registrationUrl: '',
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        title: 'Agri-Business Export Expo',
        description: 'A deep dive into agricultural supply chains, international trade regulations, and value-addition strategies for African produce.',
        type: 'Workshop',
        category: 'Business',
        status: 'published',
        location: 'Lagos, Nigeria',
        venue: 'Eko Hotels & Suites',
        startDate: new Date('2026-05-12T09:00:00Z'),
        endDate: new Date('2026-05-12T16:00:00Z'),
        maxAttendees: 150,
        currentAttendees: 0,
        featured: true,
        imageUrl: 'https://images.unsplash.com/photo-1530836361250-ee71c09daefb?auto=format&fit=crop&w=1200&q=80',
        speakers: 'Akinwumi Adesina, Aliko Dangote',
        registrationUrl: '',
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        title: 'Exclusive Investor Meetup',
        description: 'Private networking session for verified investors and high-growth potential businesses seeking strategic capital.',
        type: 'Networking',
        category: 'Investment',
        status: 'published',
        location: 'Dubai, UAE',
        venue: 'Burj Al Arab Jumeirah',
        startDate: new Date('2026-06-20T19:00:00Z'),
        endDate: new Date('2026-06-20T22:00:00Z'),
        maxAttendees: 50,
        currentAttendees: 0,
        featured: false,
        imageUrl: 'https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&w=1200&q=80',
        speakers: 'Sarah Al-Amiri',
        registrationUrl: '',
        createdAt: new Date(),
        updatedAt: new Date()
    }
]

async function run() {
    try {
        await client.connect()
        const db = client.db()
        const cmsCollection = db.collection('pageContent')
        const eventsCollection = db.collection('events')

        const now = new Date()

        // 1. Seed CMS Data
        for (const section of eventsPageCmsContent) {
            const doc = {
                ...section,
                updatedAt: now
            }

            await cmsCollection.updateOne(
                { pageSlug: section.pageSlug, sectionId: section.sectionId },
                { $set: doc },
                { upsert: true }
            )
            console.log(`Seeded CMS section: ${section.pageSlug}/${section.sectionId}`)
        }

        // 2. Seed Events Data
        // Clear existing events to avoid duplicates in this seed run (optional, depends on preference)
        // await eventsCollection.deleteMany({}) 

        for (const event of initialEvents) {
            await eventsCollection.updateOne(
                { title: event.title, startDate: event.startDate },
                { $set: event },
                { upsert: true }
            )
            console.log(`Seeded Event: ${event.title}`)
        }

        console.log('Events Seeding completed successfully')
    } catch (error) {
        console.error('Events Seeding failed:', error)
    } finally {
        await client.close()
    }
}

run()
