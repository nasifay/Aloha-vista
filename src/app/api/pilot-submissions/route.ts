import { NextResponse } from 'next/server'
import { z } from 'zod'

import { createPilotSubmission } from '@/lib/pilot-submissions'

const submissionSchema = z.object({
  services: z.array(z.string()).min(1),
  challenge: z.string().optional(),
  companySize: z.string().min(1),
  industry: z.string().min(1),
  source: z.string().optional(),
  fullName: z.string().min(1),
  email: z.string().email(),
  companyName: z.string().min(1),
  role: z.string().optional(),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const data = submissionSchema.parse(body)
    await createPilotSubmission(data)
    return NextResponse.json({ ok: true })
  } catch (error) {
    return NextResponse.json(
      { ok: false, message: 'Invalid request' },
      { status: 400 },
    )
  }
}
