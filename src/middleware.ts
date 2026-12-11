import { NextRequest, NextResponse } from 'next/server';
import { SESSION_COOKIE_NAME, verifySessionToken } from '@/lib/session-token';

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const secret = process.env.BIRTHDAY_SESSION_SECRET;
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = await verifySessionToken(token, secret);

  if (pathname.startsWith('/api/media')) {
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized: Classified clearance required.' },
        { status: 401, headers: { 'Cache-Control': 'private, no-store' } }
      );
    }
    return NextResponse.next();
  }

  if (pathname.startsWith('/case')) {
    if (!session) {
      const loginUrl = new URL('/', req.url);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/case/:path*', '/api/media/:path*'],
};

