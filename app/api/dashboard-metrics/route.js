import { getDashboardMetricsServer } from '@lib/dashboard-metrics';

export async function POST(req) {
  try {
    const { date } = await req.json();
    const result = await getDashboardMetricsServer(date);
    return Response.json(result);
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 401 });
  }
}


/*import { prisma } from '@lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@lib/auth';

export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  const { date } = await req.json(); // expected format: '2025-07-14'
  const userId = Number(session.user.id);

  if (date && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
    // Filter logs by localTime starting with the selected date
    const logs = await prisma.scheduleLog.findMany({
      where: { userId },
    });

    const filtered = logs.filter((log) => {
      const raw = log.localTime; // e.g., "2025-07-14 23:41::09"
      const match = raw.slice(0, 10); // Extract "2025-07-14"
      return match === date;
    });

    const total = filtered.length;
    const success = filtered.filter((log) => log.status === 'Success').length;
    const failed = filtered.filter((log) => log.status === 'Failed').length;

    return Response.json({
      total,
      success,
      failed,
      successRate: total > 0 ? ((success / total) * 100).toFixed(2) : '0.00',
    });
  } else {
    // Fallback: fetch all-time stats for the user
    const where = { userId };

    const total = await prisma.scheduleLog.count({ where });
    const success = await prisma.scheduleLog.count({
      where: { ...where, status: 'Success' },
    });
    const failed = await prisma.scheduleLog.count({
      where: { ...where, status: 'Failed' },
    });

    return Response.json({
      total,
      success,
      failed,
      successRate: total > 0 ? ((success / total) * 100).toFixed(2) : '0.00',
    });
  }
}*/





