import { getServerSession } from 'next-auth';
import { authOptions }      from '@lib/auth';
import { prisma }           from '@lib/prisma';

export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  const { ids = [] } = await req.json();
  if (!Array.isArray(ids) || !ids.length) {
    return new Response(JSON.stringify({ error: 'No ids' }), { status: 400 });
  }

  const rows = await prisma.scheduleLog.findMany({
    where : { id: { in: ids }, userId: Number(session.user.id) },
    select: { id: true, name: true, email: true, number: true, url: true }
  });

  return Response.json(rows);        // 200 by default
}
