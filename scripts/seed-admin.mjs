import dotenv from 'dotenv'
dotenv.config({ path: '.env' })
import bcrypt from 'bcryptjs'
import { MongoClient } from 'mongodb'

const uri = process.env.MONGODB_URI
if (!uri) {
  console.error('Missing MONGODB_URI in environment')
  process.exit(1)
}

const email = process.env.SEED_ADMIN_EMAIL || 'blihops@gmail.com'
const password = process.env.SEED_ADMIN_PASSWORD || '12345678'

const superAdminEmail = 'admin@alohavista.com'
const superAdminPassword = 'Aloha@123'

const client = new MongoClient(uri)

async function run() {
  await client.connect()
  const db = client.db()
  const admins = db.collection('admins')

  // Seed first admin
  const existing = await admins.findOne({ email: email.toLowerCase() })
  if (existing) {
    console.log('Admin already exists:', email)
  } else {
    const hashed = await bcrypt.hash(password, 10)
    await admins.insertOne({
      email: email.toLowerCase(),
      password: hashed,
      createdAt: new Date(),
      role: 'super-admin',
    })
    console.log('Seeded admin:', email)
  }

  // Seed superadmin
  const existingSuperAdmin = await admins.findOne({ email: superAdminEmail.toLowerCase() })
  if (existingSuperAdmin) {
    console.log('Superadmin already exists:', superAdminEmail)
  } else {
    const hashedSuperAdmin = await bcrypt.hash(superAdminPassword, 10)
    await admins.insertOne({
      email: superAdminEmail.toLowerCase(),
      password: hashedSuperAdmin,
      createdAt: new Date(),
      role: 'super-admin',
    })
    console.log('Seeded superadmin:', superAdminEmail)
  }
}

try {
  await run()
} finally {
  await client.close()
}
