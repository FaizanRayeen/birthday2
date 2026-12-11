# CASE NO. 001 — THE HEART THEFT (Birthday Surprise Website)

Interactive, password-protected Next.js + TypeScript + Tailwind CSS birthday detective experience built for **Sukku**.

## Architecture & Security
- **Server-side authentication (`src/lib/auth.ts`, `src/middleware.ts`):**
  - Verifies `BIRTHDAY_SITE_PASSWORD` using constant-time SHA-256 `timingSafeEqual` (never embedded in client JS).
  - Signs `HttpOnly`, `SameSite=Lax` (and `Secure` over HTTPS / Vercel) session cookies (`case001_session`, 12-hour TTL) using HMAC-SHA256 via `BIRTHDAY_SESSION_SECRET`.
  - Includes per-instance sliding-window rate limiting (`5` failed attempts / `5` minutes) on `POST /api/auth/login` and logout/lock-case support (`POST /api/auth/logout`).
- **Private media delivery (`src/app/api/media/[...slug]/route.ts`):**
  - All 11 solo photos, 7 couple photos, 3 MP4 videos, `evidence_board.png`, `birthday_message.txt`, and detective SFX live inside `private-assets/` (outside `public/`).
  - Every `/api/media/*` request requires a valid signed session cookie and supports HTTP `Range` (`206 Partial Content`) streaming for mobile/desktop `<video>` playback.
- **Security limitation note:** `1112` is a simple 4-digit passcode intended for casual privacy, not high-security defense, and in-memory rate limiting resets per serverless instance on Vercel.

## Local Setup & Preview
1. Copy `.env.example` to `.env.local` and set:
   ```env
   BIRTHDAY_SITE_PASSWORD=1112
   BIRTHDAY_SESSION_SECRET=<generate-a-long-random-hex-secret>
   ```
2. Install dependencies & run locally:
   ```bash
   npm install
   npm run build
   npm run start
   ```
   Open `http://localhost:3000` (or `npm run dev` for development).

## Vercel Deployment Instructions
1. Import `09_BIRTHDAY_WEBSITE` as the **Root Directory** in Vercel (or deploy from `09_BIRTHDAY_WEBSITE/`).
2. In Vercel **Project Settings → Environment Variables**, add:
   - `BIRTHDAY_SITE_PASSWORD` = `1112` (or your chosen passcode)
   - `BIRTHDAY_SESSION_SECRET` = a strong random 32+ character string (e.g. `openssl rand -hex 32`)
3. Deploy — `next.config.ts` includes `outputFileTracingIncludes` so `private-assets/` is bundled cleanly into the serverless functions with zero public URL exposure.

