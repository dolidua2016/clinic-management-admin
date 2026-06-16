import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check for session cookie (e.g., 'auth_token')
  const authToken = request.cookies.get('auth_token')?.value;

  const isAuthPage = pathname.startsWith('/login');
  const isDashboardPage = 
    pathname.startsWith('/dashboard') || 
    pathname.startsWith('/appointments') || 
    pathname.startsWith('/patients') || 
    pathname.startsWith('/billing') || 
    pathname.startsWith('/staff');

  if (isDashboardPage && !authToken) {
    // Redirect to login if trying to access dashboard pages without token
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (isAuthPage && authToken) {
    // Redirect to dashboard if logged in and trying to access login page
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/login',
    '/dashboard/:path*',
    '/appointments/:path*',
    '/patients/:path*',
    '/billing/:path*',
    '/staff/:path*',
  ],
};
