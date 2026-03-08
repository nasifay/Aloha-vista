import dotenv from 'dotenv'
dotenv.config({ path: '.env.local' })
import { MongoClient } from 'mongodb'

const uri = process.env.MONGODB_URI
if (!uri) {
  console.error('Missing MONGODB_URI in environment')
  process.exit(1)
}

const client = new MongoClient(uri)

async function run() {
  await client.connect()
  const db = client.db()
  const admins = db.collection('admins')

  const result = await admins.deleteMany({})
  console.log(`Deleted ${result.deletedCount} admin(s).`)
}

try {
  await run()
} finally {
  await client.close()
}
