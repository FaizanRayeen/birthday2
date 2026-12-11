interface AttemptRecord {
  count: number;
  resetAt: number;
}

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 5 * 60 * 1000; // 5 minutes
const attempts = new Map<string, AttemptRecord>();

export function getClientIp(req: Request): string {
  const xff = req.headers.get('x-forwarded-for');
  if (xff) {
    return xff.split(',')[0].trim();
  }
  return req.headers.get('x-real-ip') || 'local-client';
}

export function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number; remaining: number } {
  const now = Date.now();
  const rec = attempts.get(ip);
  if (!rec || rec.resetAt <= now) {
    attempts.set(ip, { count: 0, resetAt: now + WINDOW_MS });
    return { allowed: true, retryAfterSec: 0, remaining: MAX_ATTEMPTS };
  }
  if (rec.count >= MAX_ATTEMPTS) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((rec.resetAt - now) / 1000)),
      remaining: 0,
    };
  }
  return {
    allowed: true,
    retryAfterSec: 0,
    remaining: MAX_ATTEMPTS - rec.count,
  };
}

export function recordFailedAttempt(ip: string): number {
  const now = Date.now();
  const rec = attempts.get(ip);
  if (!rec || rec.resetAt <= now) {
    attempts.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return MAX_ATTEMPTS - 1;
  }
  rec.count += 1;
  return Math.max(0, MAX_ATTEMPTS - rec.count);
}

export function clearAttempts(ip: string): void {
  attempts.delete(ip);
}

