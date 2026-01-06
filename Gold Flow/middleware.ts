import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // Allow access to login page
  if (pathname === '/admin/login') {
    return NextResponse.next()
  }

  // For other admin routes, check for authentication
  if (pathname.startsWith('/admin')) {
    // In a client-side app, we'll handle auth redirects on the client
    // The middleware just allows the request to pass through
    // Individual pages will check auth and redirect if needed
    return NextResponse.next()
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
