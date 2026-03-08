'use server'

import { getCurrentAdminSession } from '@/lib/auth-cookies'
import { listPilotSubmissions } from '@/lib/pilot-submissions'

export async function getPilotSubmissionsAction() {
  const session = await getCurrentAdminSession()
  if (!session) {
    throw new Error('Not authorized')
  }

  const results = await listPilotSubmissions()
  const serialized = results.map((submission) => ({
    ...submission,
    _id: submission._id.toString(),
    createdAt:
      submission.createdAt?.toISOString?.() ??
      new Date().toISOString(),
  }))
  return { results: serialized }
}
