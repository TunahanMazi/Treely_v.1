import { NextResponse, type NextRequest } from 'next/server'

// MVP mock auth — checks localStorage flag via cookie
// In production, this would verify Supabase session + role
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Admin routes: check for admin role cookie
  if (pathname.startsWith('/admin')) {
    const role = request.cookies.get('treely_role')?.value
    if (role !== 'admin') {
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }
  }

  // Protected user routes: check for logged-in cookie
  const protectedPaths = ['/dashboard', '/packages', '/profile', '/social']
  if (protectedPaths.some((p) => pathname.startsWith(p))) {
    const loggedIn = request.cookies.get('treely_logged_in')?.value
    if (loggedIn !== 'true') {
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*', '/packages/:path*', '/profile/:path*', '/social/:path*', '/admin/:path*'],
}
