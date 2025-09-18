// app/admin/dashboard/page.js
import { getServerSession } from 'next-auth';
import { authOptions } from '@lib/auth';
import { redirect } from 'next/navigation';

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);

  
  if (!session || session.user.role !== 'superadmin') {
    redirect('/admin'); // back to login
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Welcome, Super Admin</h1>
      <p className="mt-2 text-muted-foreground">Your dashboard panel here.</p>
    </div>
  );
}
