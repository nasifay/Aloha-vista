import dotenv from 'dotenv'
dotenv.config({ path: '.env' })
import { MongoClient } from 'mongodb'

const uri = process.env.MONGODB_URI
if (!uri) {
    console.error('Missing MONGODB_URI in environment')
    process.exit(1)
}

const client = new MongoClient(uri)

const testMemberships = [
    {
        companyName: 'Blih Tech',
        contactName: 'Sarah Jenkins',
        fullName: 'Sarah Jenkins',
        jobTitle: 'Chief Strategy Officer',
        email: 'sarah@blihtech.com',
        phone: '+1 555-0101',
        secondaryPhone: '+1 555-0102',
        country: 'Ethiopia',
        nationality: 'British',
        businessType: 'Corporate Executive',
        industry: 'Technology',
        yearsInBusiness: '12',
        companySize: '100-500',
        businessRegistrationNumber: 'TR-987654',
        website: 'https://blih-tech.com',
        bio: 'Sarah is a veteran in the tech strategy space with over 15 years of experience in market expansion and strategic partnerships.',
        professionalPhoto: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200',
        portfolio: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        tier: 'VIP',
        status: 'pending',
        interestAreas: ['Strategic Partnerships', 'Market Expansion'],
        eventPreferences: ['Private Investor Meetings', 'Speaking Opportunities'],
        lookingFor: 'Investment and high-level networking',
        keyMarkets: 'GCC, Europe',
        invitationCode: 'VIP-ALOHA-2024',
        directoryConsent: true,
        agreementSignature: 'Sarah Jenkins',
        agreementDate: new Date().toISOString(),
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        companyName: 'Oceanic Ventures',
        contactName: 'David Chen',
        fullName: 'David Chen',
        jobTitle: 'Investment Director',
        email: 'david@oceanic.io',
        phone: '+65 9876 5432',
        country: 'Singapore',
        nationality: 'Singaporean',
        businessType: 'Investor Company',
        industry: 'Finance',
        yearsInBusiness: '8',
        companySize: '10-50',
        website: 'https://oceanic.io',
        bio: 'Focused on early-stage ocean conservation and sustainable maritime technology investments.',
        professionalPhoto: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200',
        tier: 'VIP',
        status: 'approved',
        interestAreas: ['Investment Opportunities'],
        eventPreferences: ['Networking Sessions'],
        lookingFor: 'Startups in the blue economy',
        keyMarkets: 'Southeast Asia',
        directoryConsent: true,
        agreementSignature: 'David Chen',
        agreementDate: new Date().toISOString(),
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        companyName: 'Green Horizon Ltd',
        contactName: 'Maria Rodriguez',
        fullName: 'Maria Rodriguez',
        jobTitle: 'Founder',
        email: 'maria@greenhorizon.es',
        phone: '+34 912 345 678',
        country: 'Spain',
        businessType: 'Startup Founder',
        industry: 'Sustainability',
        yearsInBusiness: '3',
        companySize: '1-10',
        website: 'https://greenhorizon.es',
        bio: 'Building the next generation of solar-powered logistics solutions for urban environments.',
        professionalPhoto: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200&h=200',
        tier: 'Starter',
        status: 'pending',
        interestAreas: ['Technology Collaboration'],
        eventPreferences: ['Exhibition Booth'],
        directoryConsent: false,
        agreementSignature: 'Maria Rodriguez',
        agreementDate: new Date().toISOString(),
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        companyName: 'Nile Digital Solutions',
        contactName: 'Abeba Kebede',
        fullName: 'Abeba Kebede',
        jobTitle: 'CEO',
        email: 'abeba@niledigital.et',
        phone: '+251 911 234 567',
        country: 'Ethiopia',
        nationality: 'Ethiopian',
        businessType: 'Company Owner',
        industry: 'Technology',
        yearsInBusiness: '5',
        companySize: '50-100',
        website: 'https://niledigital.et',
        bio: 'Leading digital transformation in Ethiopia with focus on fintech and e-commerce solutions.',
        professionalPhoto: 'https://images.unsplash.com/photo-1494790108755-2616b332c1ca?auto=format&fit=crop&q=80&w=200&h=200',
        tier: 'Professional',
        status: 'active',
        interestAreas: ['Investment Opportunities', 'Technology Collaboration'],
        eventPreferences: ['Speaking Opportunities', 'Private Investor Meetings'],
        lookingFor: 'Strategic partnerships for African market expansion',
        keyMarkets: 'Ethiopia, Kenya, Nigeria',
        directoryConsent: true,
        agreementSignature: 'Abeba Kebede',
        agreementDate: new Date().toISOString(),
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        companyName: 'Tokyo Innovation Partners',
        contactName: 'Takeshi Yamamoto',
        fullName: 'Takeshi Yamamoto',
        jobTitle: 'Managing Partner',
        email: 'takeshi@tokyo-innovation.jp',
        phone: '+81 3-1234-5678',
        country: 'Japan',
        nationality: 'Japanese',
        businessType: 'Investor Company',
        industry: 'Technology',
        yearsInBusiness: '15',
        companySize: '10-25',
        website: 'https://tokyo-innovation.jp',
        bio: 'Venture capital firm focusing on AI and robotics startups in Asia-Pacific region.',
        professionalPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200',
        tier: 'Enterprise',
        status: 'active',
        interestAreas: ['Investment Opportunities', 'Strategic Partnerships'],
        eventPreferences: ['Private Investor Meetings', 'Panel Discussions'],
        lookingFor: 'Early-stage AI and robotics startups',
        keyMarkets: 'Japan, South Korea, Singapore',
        directoryConsent: true,
        agreementSignature: 'Takeshi Yamamoto',
        agreementDate: new Date().toISOString(),
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        companyName: 'Munich Manufacturing GmbH',
        contactName: 'Klaus Mueller',
        fullName: 'Klaus Mueller',
        jobTitle: 'Technical Director',
        email: 'klaus@munich-manufacturing.de',
        phone: '+49 89 12345678',
        country: 'Germany',
        nationality: 'German',
        businessType: 'Corporate Executive',
        industry: 'Manufacturing',
        yearsInBusiness: '20',
        companySize: '500-1000',
        website: 'https://munich-manufacturing.de',
        bio: 'Specializing in precision engineering and industrial automation solutions.',
        professionalPhoto: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200',
        tier: 'VIP',
        status: 'suspended',
        interestAreas: ['Import / Export', 'Technology Collaboration'],
        eventPreferences: ['Exhibition Booth', 'Networking Sessions'],
        lookingFor: 'Distribution partners in European market',
        keyMarkets: 'Germany, Austria, Switzerland',
        directoryConsent: false,
        agreementSignature: 'Klaus Mueller',
        agreementDate: new Date().toISOString(),
        createdAt: new Date(),
        updatedAt: new Date()
    }
]

async function run() {
    await client.connect()
    const db = client.db()
    const memberships = db.collection('memberships')

    // Clear existing memberships to avoid duplicates if user wants a clean test
    // await memberships.deleteMany({})

    for (const member of testMemberships) {
        const existing = await memberships.findOne({ email: member.email.toLowerCase() })
        if (existing) {
            console.log('Member already exists:', member.email)
            await memberships.updateOne({ _id: existing._id }, { $set: { ...member, updatedAt: new Date() } })
            console.log('Updated existing member:', member.email)
        } else {
            await memberships.insertOne(member)
            console.log('Seeded membership:', member.email)
        }
    }
}

try {
    await run()
} catch (err) {
    console.error('Error seeding memberships:', err)
} finally {
    await client.close()
    process.exit(0)
}
