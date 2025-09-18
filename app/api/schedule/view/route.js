// /app/api/schedule/view/route.js
import { getServerSession } from 'next-auth';
import { authOptions }      from '@lib/auth';
import { prisma }           from '@lib/prisma';

export async function GET(req) {
  /* 1️⃣  Auth */
  const session = await getServerSession(authOptions);
  if (!session) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  /* 2️⃣  Resolve user */
  const user = await prisma.user.findUnique({
    where: { email: session.user.email }
  });
  if (!user) {
    return new Response(JSON.stringify({ error: 'User not found' }), { status: 404 });
  }

  /* 3️⃣  Parse query params */
  const { searchParams } = new URL(req.url);

  // pagination
  const page  = Math.max(1, parseInt(searchParams.get('page')  ?? '1', 10));
  const limit = Math.max(1, parseInt(searchParams.get('limit') ?? '10', 10));
  const skip  = (page - 1) * limit;

  // filters
  let type = searchParams.get('type') ?? 'all';
  const from      = searchParams.get('from');
  const to        = searchParams.get('to');
  const statusVal = searchParams.get('status');

  if (!from && !to && !statusVal) type = 'all';

  const where = { userId: user.id };

  if (type === 'between' && from && to) {
    where.utcTime = { gte: new Date(`${from}T00:00:00Z`), lte: new Date(`${to}T23:59:59Z`) };
  } else if (type === 'before' && to) {
    where.utcTime = { lte: new Date(`${to}T23:59:59Z`) };
  } else if (type === 'after' && from) {
    where.utcTime = { gte: new Date(`${from}T00:00:00Z`) };
  } else if (type === 'date' && from) {
    where.utcTime = { gte: new Date(`${from}T00:00:00Z`), lte: new Date(`${from}T23:59:59Z`) };
  } else if (type === 'status' && statusVal) {
    where.status = statusVal;
  }

  /* 4️⃣  Query DB (count + paginated rows) */
  const [totalCount, rows] = await prisma.$transaction([
    prisma.scheduleLog.count({ where }),
    prisma.scheduleLog.findMany({
      where,
      orderBy: { utcTime: 'desc' },
      skip,
      take: limit
    })
  ]);

  /* 5️⃣  Return structure expected by frontend */
  return Response.json({ rows, totalCount });  // 200 OK
}
