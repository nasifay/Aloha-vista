import { MongoClient } from 'mongodb'

let client: MongoClient | null = null
let clientPromise: Promise<MongoClient> | null = null

// In development, use a global variable so we can reuse the connection
// across module reloads caused by HMR (Hot Module Replacement).
declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined
}

function getClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI
  if (!uri) {
    throw new Error('Missing MONGODB_URI in environment')
  }

  if (process.env.NODE_ENV === 'development') {
    if (!global._mongoClientPromise) {
      client = new MongoClient(uri)
      global._mongoClientPromise = client.connect()
    }
    return global._mongoClientPromise
  } else {
    if (!clientPromise) {
      client = new MongoClient(uri)
      clientPromise = client.connect()
    }
    return clientPromise
  }
}

export async function getMongoClient() {
  return getClientPromise()
}

export async function getMongoDb() {
  const connectedClient = await getClientPromise()
  return connectedClient.db()
}
