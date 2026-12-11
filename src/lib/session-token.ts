// Edge & Node compatible HMAC-SHA256 session token signer/verifier using Web Crypto API

export const SESSION_COOKIE_NAME = 'case001_session';
export const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours

export interface SessionPayload {
  sub: string;
  iat: number;
  exp: number;
  jti: string;
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(input: string): Uint8Array | null {
  try {
    const padded = input.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((input.length + 3) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

async function importHmacKey(secret: string): Promise<CryptoKey> {
  const enc = new TextEncoder().encode(secret);
  return crypto.subtle.importKey(
    'raw',
    enc,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

export async function signSessionToken(secret: string): Promise<string> {
  if (!secret || secret.length < 16) {
    throw new Error('BIRTHDAY_SESSION_SECRET must be configured (at least 16 characters).');
  }
  const now = Math.floor(Date.now() / 1000);
  const rand = new Uint8Array(12);
  crypto.getRandomValues(rand);
  const payload: SessionPayload = {
    sub: 'sukku',
    iat: now,
    exp: now + SESSION_TTL_SECONDS,
    jti: toBase64Url(rand),
  };
  const payloadBytes = new TextEncoder().encode(JSON.stringify(payload));
  const payloadB64 = toBase64Url(payloadBytes);
  const key = await importHmacKey(secret);
  const sigBuf = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payloadB64));
  const sigB64 = toBase64Url(new Uint8Array(sigBuf));
  return `${payloadB64}.${sigB64}`;
}

export async function verifySessionToken(
  token: string | undefined | null,
  secret: string | undefined
): Promise<SessionPayload | null> {
  if (!token || !secret || secret.length < 16) {
    return null;
  }
  const parts = token.split('.');
  if (parts.length !== 2) {
    return null;
  }
  const [payloadB64, sigB64] = parts;
  const sigBytes = fromBase64Url(sigB64);
  if (!sigBytes) {
    return null;
  }
  try {
    const key = await importHmacKey(secret);
    const valid = await crypto.subtle.verify(
      'HMAC',
      key,
      sigBytes.buffer as ArrayBuffer,
      new TextEncoder().encode(payloadB64)
    );
    if (!valid) {
      return null;
    }
    const payloadBytes = fromBase64Url(payloadB64);
    if (!payloadBytes) {
      return null;
    }
    const parsed = JSON.parse(new TextDecoder().decode(payloadBytes)) as SessionPayload;
    const now = Math.floor(Date.now() / 1000);
    if (
      typeof parsed.exp !== 'number' ||
      typeof parsed.iat !== 'number' ||
      parsed.sub !== 'sukku' ||
      parsed.exp <= now
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

