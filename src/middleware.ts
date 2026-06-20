import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyJwt } from './lib/auth';

const publicRoutes = ['/login', '/sifremi-unuttum', '/kayit'];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  if (pathname.startsWith('/_next') || pathname.startsWith('/api') || pathname.includes('.')) {
    return NextResponse.next();
  }

  const token = request.cookies.get('spordabugun_session')?.value;
  let payload = null;

  if (token) {
    payload = await verifyJwt(token);
  }

  // 1. Redirect to login if not authenticated and not on a public route
  if (!payload && !publicRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // 2. Redirect authenticated users away from public routes
  if (payload && publicRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // 3. KVKK check
  if (payload && !payload.hasAcceptedKvkk && pathname !== '/kvkk-onay') {
    return NextResponse.redirect(new URL('/kvkk-onay', request.url));
  }
  if (payload && payload.hasAcceptedKvkk && pathname === '/kvkk-onay') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
