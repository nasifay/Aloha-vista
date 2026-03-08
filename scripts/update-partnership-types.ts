import { config } from 'dotenv'
import { getMongoDb } from '@/lib/mongodb'

// Load environment variables
config({ path: '.env' })

// Only update partnership-types section with imageUrl support
const partnershipTypesData = {
  pageSlug: 'partners',
  sectionId: 'partnership-types',
  content: {
    title: "Partnership Types",
    subtitle: "Different ways to partner with us",
    cards: [
      {
        title: "Corporate Partnerships",
        description: "Strategic alliances with established companies for market expansion, technology integration, and joint venture opportunities.",
        tag: "Corporate",
        imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80",
        link: "/partners/corporate",
        benefits: ["Access to exclusive business networks", "Co-marketing and brand visibility", "Joint event hosting", "Priority partnership matching"]
      },
      {
        title: "Investor Partnerships",
        description: "Connect with venture capitalists, angel investors, and investment funds seeking qualified investment opportunities.",
        tag: "Investment",
        imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
        link: "/partners/investors",
        benefits: ["Curated investor introductions", "Deal flow access and screening", "Investment forum participation", "Due diligence support"]
      },
      {
        title: "International Partnerships",
        description: "Cross-border collaboration opportunities with businesses seeking global market entry and expansion.",
        tag: "Global",
        imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80",
        link: "/partners/international",
        benefits: ["International market access", "Cultural exchange programs", "Trade facilitation support", "Global networking events"]
      }
    ]
  }
}

async function updatePartnershipTypes() {
  try {
    console.log('Connecting to database...')
    const db = await getMongoDb()
    
    console.log('Updating partnership-types section...')
    
    // Update or insert the partnership-types section
    const result = await db.collection('pageContent').updateOne(
      { 
        pageSlug: partnershipTypesData.pageSlug, 
        sectionId: partnershipTypesData.sectionId 
      },
      { 
        $set: partnershipTypesData 
      },
      { upsert: true }
    )
    
    if (result.upsertedId) {
      console.log('✅ Created new partnership-types section with ID:', result.upsertedId)
    } else {
      console.log('✅ Updated partnership-types section successfully')
    }
    
    console.log('Partnership-types section now includes imageUrl fields for admin management!')
    
  } catch (error) {
    console.error('❌ Error updating partnership-types section:', error)
  } finally {
    process.exit(0)
  }
}

updatePartnershipTypes()
