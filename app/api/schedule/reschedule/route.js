import { getServerSession } from 'next-auth';
import { authOptions }      from '@lib/auth';
import { prisma }           from '@lib/prisma';

/**
 * Body  : { rows: [{ name,email,number,url,localTime,utcTime,status,...otherProps }] }
 * Effect: Insert one ScheduleLog per object, with optional responsePayload if scheduleLog is present.
 */
export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  const { rows } = await req.json();
  if (!Array.isArray(rows) || rows.length === 0) {
    return new Response(JSON.stringify({ error: 'Nothing to insert' }), { status: 400 });
  }

  const userId = Number(session.user.id);

  const data = rows.map((r) => ({
    userId,
    name        : r.name,
    email       : r.email,
    number      : r.number,
    url         : r.url,
    localTime   : r.localTime,
    utcTime     : new Date(r.utcTime),
    status      : r.status || 'Pending',
    callStatus  : null,
    scheduleLog : r.scheduleLog || null,
    responsePayload: r.scheduleLog
      ? {
          apiUrl        : r.apiUrl || null,
          authToken     : r.authToken || null,
          assistantId   : r.assistantId || null,
          phoneNumberId : r.phoneNumberId || null,
          name          : r.name,
          email         : r.email,
          phone         : r.phone || r.number,
          url           : r.url,
          timezone      : r.timezone || null,
          localTime     : r.localTime,
          utcTime       : r.utcTime,
          callStatus  : null,
          scheduleLog   : r.scheduleLog,
        }
      : null,
  }));

  await prisma.scheduleLog.createMany({
    data,
    skipDuplicates: true,
  });

  return new Response(JSON.stringify({ ok: true }), { status: 201 });
}


/*import { getServerSession } from 'next-auth';
import { authOptions }      from '@lib/auth';
import { prisma }           from '@lib/prisma';

export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  const { rows } = await req.json();
  if (!Array.isArray(rows) || rows.length === 0) {
    return new Response(JSON.stringify({ error: 'Nothing to insert' }), { status: 400 });
  }

  const userId = Number(session.user.id);

  // Create many — use createMany if you don’t need the generated IDs immediately
  await prisma.scheduleLog.createMany({
  data: rows.map(r => ({
    userId,
    name   : r.name,
    email  : r.email,
    number : r.number,
    url    : r.url,
    localTime: r.localTime,
    utcTime  : new Date(r.utcTime),
    status   : r.status || 'Pending',
    callStatus:null
  })),
  skipDuplicates: true
});


  return new Response(JSON.stringify({ ok: true }), { status: 201 });
}*/
