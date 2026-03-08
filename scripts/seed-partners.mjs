import dotenv from 'dotenv'
dotenv.config({ path: '.env' })
import { MongoClient } from 'mongodb'

const uri = process.env.MONGODB_URI
if (!uri) {
    console.error('Missing MONGODB_URI in environment')
    process.exit(1)
}

const client = new MongoClient(uri)

const partnersToSeed = [
    {
        name: 'TechBridge Solutions',
        imageUrl: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=300&q=80',
    },
    {
        name: 'Apex Capital Group',
        imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=300&q=80',
    },
    {
        name: 'Meridian Ventures',
        imageUrl: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=300&q=80',
    },
    {
        name: 'Global Trade Hub',
        imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=300&q=80',
    },
    {
        name: 'Nexus Partners',
        imageUrl: 'https://images.unsplash.com/photo-1577412647305-991150c7d163?auto=format&fit=crop&w=300&q=80',
    },
    {
        name: 'Summit Analytics',
        imageUrl: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=300&q=80',
    },
    {
        name: 'Horizon Finance',
        imageUrl: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=300&q=80',
    },
    {
        name: 'Catalyst Group',
        imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=300&q=80',
    },
]

async function run() {
    try {
        await client.connect()
        const db = client.db()
        const collection = db.collection('partners')

        // Optional: Clear existing partners to avoid duplicates during testing
        // await collection.deleteMany({})

        const now = new Date()
        const docs = partnersToSeed.map(partner => ({
            ...partner,
            createdAt: now,
            updatedAt: now,
            publishedAt: now,
        }))

        for (const doc of docs) {
            const existing = await collection.findOne({ name: doc.name })
            if (!existing) {
                await collection.insertOne(doc)
                console.log(`Seeded partner: ${doc.name}`)
            } else {
                console.log(`Partner already exists: ${doc.name}`)
            }
        }

        console.log('Seeding completed successfully')
    } catch (error) {
        console.error('Seeding failed:', error)
    } finally {
        await client.close()
    }
}

run()
