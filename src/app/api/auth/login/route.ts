import { NextResponse } from 'next/server';
import {
  SESSION_COOKIE_NAME,
  SESSION_TTL_SECONDS,
  createSignedSession,
  getAuthEnv,
  shouldUseSecureCookie,
  verifyPasswordConstantTime,
} from '@/lib/auth';
import {
  checkRateLimit,
  clearAttempts,
  getClientIp,
  recordFailedAttempt,
} from '@/lib/rateLimit';

const FUNNY_ERRORS = [
  'Access Denied! Wrong code. Even Sherlock would raise an eyebrow.',
  'Incorrect clearance code. Nice try, mysterious stranger — are you really Sukku?',
  'Security Alert! Wrong passcode. Mr. Plum’s heart remains under lock and key.',
  'Denied! That password is not on the suspect’s alibi list.',
];

export async function POST(req: Request) {
  const { configured } = getAuthEnv();
  if (!configured) {
    return NextResponse.json(
      { error: 'Server security configuration is incomplete.' },
      { status: 500 }
    );
  }

  const ip = getClientIp(req);
  const limit = checkRateLimit(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: `Too many wrong guesses! Detective HQ locked the vault for ${limit.retryAfterSec}s.`,
      },
      {
        status: 429,
        headers: {
          'Retry-After': String(limit.retryAfterSec),
          'Cache-Control': 'no-store',
        },
      }
    );
  }

  let password = '';
  try {
    const body = (await req.json()) as { password?: unknown };
    password = typeof body.password === 'string' ? body.password.trim() : '';
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }

  if (!password || !verifyPasswordConstantTime(password)) {
    const remaining = recordFailedAttempt(ip);
    const msg = FUNNY_ERRORS[remaining % FUNNY_ERRORS.length];
    return NextResponse.json(
      {
        error: `${msg} (${remaining} attempt${remaining === 1 ? '' : 's'} left before brief cooldown)`,
      },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  clearAttempts(ip);
  const token = await createSignedSession();
  const res = NextResponse.json(
    { ok: true },
    { status: 200, headers: { 'Cache-Control': 'no-store' } }
  );

  res.cookies.set({
    name: SESSION_COOKIE_NAME,
    value: token,
    httpOnly: true,
    sameSite: 'lax',
    secure: shouldUseSecureCookie(req),
    path: '/',
    maxAge: SESSION_TTL_SECONDS,
  });

  return res;
}

