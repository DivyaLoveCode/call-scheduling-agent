// lib/dashboard-metrics.js
import { prisma } from './prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from './auth';

export async function getDashboardMetricsServer(date = null) {
  const session = await getServerSession(authOptions);
  if (!session) {
    throw new Error('Unauthorized');
  }

  const userId = Number(session.user.id);

  if (date && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
    // Fetch all and filter manually
    const logs = await prisma.scheduleLog.findMany({
      where: { userId },
      select: { localTime: true, status: true },
    });

    const filtered = logs.filter((log) => log.localTime?.slice(0, 10) === date);

    const total = filtered.length;
    const success = filtered.filter((log) => log.status === 'Success').length;
    const failed = filtered.filter((log) => log.status === 'Failed').length;

    return {
      total,
      success,
      failed,
      successRate: total > 0 ? ((success / total) * 100).toFixed(2) : '0.00',
    };
  }

  // All-time stats
  const where = { userId };

  const total = await prisma.scheduleLog.count({ where });
  const success = await prisma.scheduleLog.count({ where: { ...where, status: 'Success' } });
  const failed = await prisma.scheduleLog.count({ where: { ...where, status: 'Failed' } });

  return {
    total,
    success,
    failed,
    successRate: total > 0 ? ((success / total) * 100).toFixed(2) : '0.00',
  };
}
