import { NextResponse } from 'next/server';
import { SESSION_COOKIE_NAME, shouldUseSecureCookie } from '@/lib/auth';

export async function POST(req: Request) {
  const res = NextResponse.json(
    { ok: true },
    { status: 200, headers: { 'Cache-Control': 'no-store' } }
  );
  res.cookies.set({
    name: SESSION_COOKIE_NAME,
    value: '',
    httpOnly: true,
    sameSite: 'lax',
    secure: shouldUseSecureCookie(req),
    path: '/',
    maxAge: 0,
  });
  return res;
}

