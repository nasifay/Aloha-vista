import dotenv from 'dotenv'
dotenv.config({ path: '.env' })
import { MongoClient } from 'mongodb'

const uri = process.env.MONGODB_URI
if (!uri) {
    console.error('Missing MONGODB_URI in environment')
    process.exit(1)
}

const client = new MongoClient(uri)

const partnersPageContent = [
    {
        pageSlug: 'partners',
        sectionId: 'hero',
        content: {
            badge: 'Strategic Partnerships',
            title: 'Building Success Together',
            description: 'Connect with strategic partners, investors, and collaborators through our exclusive networking platform.',
            primaryCTA: {
                text: 'Become a Partner',
                url: '/membership'
            },
            stats: [
                { value: '50+', label: 'Global Partners' },
                { value: '15+', label: 'Industries' },
                { value: '95%', label: 'Success Rate' }
            ]
        }
    },
    {
        pageSlug: 'partners',
        sectionId: 'partnership-types',
        content: {
            title: 'Choose your partnership model',
            cards: [
                {
                    title: 'Corporate Partnerships',
                    description: 'Strategic alliances with established companies for market expansion, technology integration, and joint venture opportunities.',
                    benefits: ['Access to exclusive business networks', 'Co-marketing and brand visibility', 'Joint event hosting', 'Priority partnership matching'],
                    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80',
                    tag: 'Corporate'
                },
                {
                    title: 'Investor Partnerships',
                    description: 'Connect with venture capitalists, angel investors, and investment funds seeking qualified investment opportunities.',
                    benefits: ['Curated investor introductions', 'Deal flow access and screening', 'Investment forum participation', 'Due diligence support'],
                    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
                    tag: 'Investor'
                },
                {
                    title: 'International Partnerships',
                    description: 'Cross-border collaboration opportunities with businesses seeking global market entry and expansion.',
                    benefits: ['International market access', 'Cultural exchange programs', 'Trade facilitation support', 'Global networking events'],
                    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80',
                    tag: 'International'
                }
            ]
        }
    },
    {
        pageSlug: 'partners',
        sectionId: 'partner-benefits',
        content: {
            title: 'Why Partner with Aloha Vista?',
            description: 'Our partnership program creates meaningful business connections that drive tangible results — a platform, tools, and network built for growth.',
            tags: [
                'Verified business connections',
                'Curated partnership opportunities',
                'Exclusive event access',
                'Professional matchmaking',
                'Partnership facilitation',
                'Growth acceleration support'
            ]
        }
    },
    {
        pageSlug: 'partners',
        sectionId: 'success-stories',
        content: {
            title: 'Partnership Success Stories',
            cards: [
                {
                    title: 'TechCorp Solutions',
                    tag: 'Technology Partnership',
                    description: '"Through Aloha Vista, we found our perfect strategic partner and expanded into three new markets within 6 months."',
                    subtitle: '300% Revenue Growth'
                },
                {
                    title: 'Apex Capital Group',
                    tag: 'Investor Partnership',
                    description: '"The quality of vetted deal flow and professional introductions accelerated our portfolio expansion beyond expectations."',
                    subtitle: '$50M Deals Closed'
                },
                {
                    title: 'Meridian Ventures',
                    tag: 'International Partnership',
                    description: '"Aloha Vista connected us with the right partners in Africa and the Middle East — markets we could not have penetrated alone."',
                    subtitle: '5 New Markets Entered'
                }
            ]
        }
    },
    {
        pageSlug: 'partners',
        sectionId: 'cta',
        content: {
            title: 'Ready to Grow Together?',
            description: 'Join our partnership program and connect with businesses, investors, and collaborators who can accelerate your growth.',
            primaryCTA: {
                text: 'Start Your Partnership Journey',
                url: '/membership'
            }
        }
    }
]

async function run() {
    try {
        await client.connect()
        const db = client.db()
        const collection = db.collection('pageContent')

        const now = new Date()

        for (const section of partnersPageContent) {
            const doc = {
                ...section,
                updatedAt: now
            }

            await collection.updateOne(
                { pageSlug: section.pageSlug, sectionId: section.sectionId },
                { $set: doc },
                { upsert: true }
            )
            console.log(`Seeded CMS section: ${section.pageSlug}/${section.sectionId}`)
        }

        console.log('CMS Seeding completed successfully')
    } catch (error) {
        console.error('CMS Seeding failed:', error)
    } finally {
        await client.close()
    }
}

run()
