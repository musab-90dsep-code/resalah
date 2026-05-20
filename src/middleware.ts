import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Decodes the body of a Firebase ID token.
 * This runs in Next.js's Edge runtime without requiring Node.js-specific Firebase Admin SDK.
 */
function decodeFirebaseToken(token: string) {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = atob(base64);
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Static assets/API routes paths bypass
  if (
    pathname.startsWith('/_next') ||
    pathname.includes('.') ||
    pathname.startsWith('/api')
  ) {
    return NextResponse.next();
  }

  const tokenCookie = request.cookies.get('token');
  const token = tokenCookie?.value;

  // Decoded payload containing custom claims
  const payload = token ? decodeFirebaseToken(token) : null;
  const isAuthenticated = !!payload && (payload.exp * 1000 > Date.now());

  // Determine if user has admin claims
  const isAdmin = isAuthenticated && (
    payload?.role === 'admin' ||
    payload?.admin === true ||
    payload?.email === 'admin@risalahtech.com'
  );

  // 1. Protection for Admin routes
  if (pathname.startsWith('/admin')) {
    if (!isAuthenticated) {
      const loginUrl = new URL('/auth/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
    if (!isAdmin) {
      // Not an admin, direct to dashboard overview
      return NextResponse.redirect(new URL('/dashboard/overview', request.url));
    }
  }

  // 2. Protection for general Client Dashboard routes
  if (pathname.startsWith('/dashboard')) {
    if (!isAuthenticated) {
      const loginUrl = new URL('/auth/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // 3. Prevent logged-in users from accessing login page
  if (pathname === '/auth/login' || pathname === '/login') {
    if (isAuthenticated) {
      if (isAdmin) {
        return NextResponse.redirect(new URL('/admin/overview', request.url));
      } else {
        return NextResponse.redirect(new URL('/dashboard/overview', request.url));
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/dashboard/:path*', '/auth/login', '/login'],
};
