// app/admin/dashboard/page.js
import CustomersClient from './CustomersClient';
import prisma from '@lib/prisma'; // configure this

export const metadata = {
  title: 'Admin Dashboard – Customers',
};

export default async function AdminDashboardPage() {
  const customers = await prisma.customer.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Customers</h1>
      <CustomersClient customers={customers} />
    </div>
  );
}
