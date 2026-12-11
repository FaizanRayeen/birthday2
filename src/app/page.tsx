import { redirect } from 'next/navigation';
import { LoginGate } from '@/components/LoginGate';
import { getVerifiedServerSession } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const session = await getVerifiedServerSession();
  if (session) {
    redirect('/case');
  }
  return <LoginGate />;
}

