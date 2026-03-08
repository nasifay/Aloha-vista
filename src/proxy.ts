import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

import { verifyAuthToken } from '@/lib/jwt'

const PUBLIC_AUTH_PATHS = [
  '/admin/auth/signin',
  '/admin/auth/forgot-password',
  '/admin/auth/reset-password',
]

export const config = {
  matcher: ['/admin/:path*'],
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  if (PUBLIC_AUTH_PATHS.some((path) => pathname.startsWith(path))) {
    const token = request.cookies.get('admin_token')?.value
    if (!token) {
      return NextResponse.next()
    }
    try {
      await verifyAuthToken(token)
      return NextResponse.redirect(new URL('/admin/dashboard', request.url))
    } catch {
      return NextResponse.next()
    }
  }

  const token = request.cookies.get('admin_token')?.value
  if (!token) {
    return NextResponse.redirect(new URL('/admin/auth/signin', request.url))
  }

  try {
    await verifyAuthToken(token)
    return NextResponse.next()
  } catch {
    return NextResponse.redirect(new URL('/admin/auth/signin', request.url))
  }
}
