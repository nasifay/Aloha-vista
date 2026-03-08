import { config } from 'dotenv'
import { getMongoDb } from '@/lib/mongodb'

// Load environment variables
config({ path: '.env' })

async function checkCollections() {
  try {
    console.log('Connecting to database...')
    const db = await getMongoDb()
    
    console.log('Checking collections...')
    const collections = await db.listCollections().toArray()
    console.log('Available collections:')
    collections.forEach(col => console.log(`- ${col.name}`))
    
    console.log('\nChecking pageContent collection...')
    const pageContent = await db.collection('pageContent').countDocuments()
    console.log(`pageContent documents: ${pageContent}`)
    
    console.log('Checking pagecontents collection...')
    const pagecontents = await db.collection('pagecontents').countDocuments()
    console.log(`pagecontents documents: ${pagecontents}`)
    
    console.log('\nChecking partnership-types in pageContent...')
    const partnershipContent = await db.collection('pageContent').findOne({
      pageSlug: 'partners',
      sectionId: 'partnership-types'
    })
    console.log('Found in pageContent:', partnershipContent ? 'YES' : 'NO')
    
    console.log('Checking partnership-types in pagecontents...')
    const partnershipContents = await db.collection('pagecontents').findOne({
      pageSlug: 'partners',
      sectionId: 'partnership-types'
    })
    console.log('Found in pagecontents:', partnershipContents ? 'YES' : 'NO')
    
  } catch (error) {
    console.error('❌ Error checking collections:', error)
  } finally {
    process.exit(0)
  }
}

checkCollections()
