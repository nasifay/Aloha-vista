import { NextResponse } from 'next/server'

import { getMongoClient } from '@/lib/mongodb'

export async function GET() {
  try {
    const client = await getMongoClient()
    await client.db().command({ ping: 1 })
    return NextResponse.json({ ok: true })
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: 'Database connection failed' },
      { status: 500 }
    )
  }
}
