import { config } from 'dotenv'
import { getMongoDb } from '@/lib/mongodb'

// Load environment variables
config({ path: '.env' })

async function checkPartnershipData() {
  try {
    console.log('Connecting to database...')
    const db = await getMongoDb()
    
    console.log('Checking partnership-types section...')
    
    const section = await db.collection('pagecontents').findOne({
      pageSlug: 'partners',
      sectionId: 'partnership-types'
    })
    
    if (section) {
      console.log('✅ Found partnership-types section')
      console.log('Content keys:', Object.keys(section.content))
      console.log('Cards count:', section.content.cards?.length || 0)
      
      if (section.content.cards && section.content.cards.length > 0) {
        section.content.cards.forEach((card, i) => {
          console.log(`\n--- Card ${i + 1} ---`)
          console.log('Keys:', Object.keys(card))
          console.log('Has imageUrl:', 'imageUrl' in card)
          console.log('imageUrl value:', card.imageUrl)
          console.log('Title:', card.title)
        })
      }
    } else {
      console.log('❌ No partnership-types section found')
    }
    
  } catch (error) {
    console.error('❌ Error checking partnership data:', error)
  } finally {
    process.exit(0)
  }
}

checkPartnershipData()
