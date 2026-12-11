import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import {
  SESSION_COOKIE_NAME,
  SESSION_TTL_SECONDS,
  SessionPayload,
  signSessionToken,
  verifySessionToken,
} from './session-token';

export { SESSION_COOKIE_NAME, SESSION_TTL_SECONDS };

export function getAuthEnv() {
  const password = process.env.BIRTHDAY_SITE_PASSWORD ?? '';
  const secret = process.env.BIRTHDAY_SESSION_SECRET ?? '';
  return {
    configured: password.length > 0 && secret.length >= 16,
    password,
    secret,
  };
}

export function verifyPasswordConstantTime(candidate: string): boolean {
  const { configured, password } = getAuthEnv();
  if (!configured || typeof candidate !== 'string') {
    return false;
  }
  const hashA = crypto.createHash('sha256').update(candidate, 'utf8').digest();
  const hashB = crypto.createHash('sha256').update(password, 'utf8').digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export async function createSignedSession(): Promise<string> {
  const { configured, secret } = getAuthEnv();
  if (!configured) {
    throw new Error('Authentication environment variables are not properly configured.');
  }
  return signSessionToken(secret);
}

export async function getVerifiedServerSession(): Promise<SessionPayload | null> {
  const { secret } = getAuthEnv();
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token, secret);
}

export function shouldUseSecureCookie(req: Request): boolean {
  const proto = req.headers.get('x-forwarded-proto');
  if (proto) {
    return proto.split(',')[0].trim() === 'https';
  }
  return req.url.startsWith('https://') || process.env.VERCEL === '1';
}

