// app/(main)/dashboard/page.js
import { getServerSession } from 'next-auth';
import { authOptions } from '@lib/auth';
import { redirect } from 'next/navigation';
import DashboardPageClient from './DashboardPageClient'; // ⬅️ move client code to separate file

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect('/login');

  return <DashboardPageClient name={session.user.name} />;
}


