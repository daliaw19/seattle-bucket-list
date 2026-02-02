import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const session = request.cookies.get('bucket-list-session');
  const isAuthPage = request.nextUrl.pathname === '/login';
  const isAuthenticated = session?.value === 'authenticated';

  // Redirect authenticated users away from login page
  if (isAuthPage && isAuthenticated) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // Allow through - page-level auth will handle redirects
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - uploads (user uploads)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|uploads|robots.txt).*)',
  ],
};
