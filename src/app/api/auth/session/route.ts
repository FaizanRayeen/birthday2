import { NextResponse } from 'next/server';
import { getVerifiedServerSession } from '@/lib/auth';

export async function GET() {
  const session = await getVerifiedServerSession();
  return NextResponse.json(
    { authenticated: Boolean(session) },
    { status: 200, headers: { 'Cache-Control': 'no-store' } }
  );
}

