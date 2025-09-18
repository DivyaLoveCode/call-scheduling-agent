// app/api/schedule/log/route.js
import { getServerSession } from 'next-auth';
import { authOptions } from '@lib/auth';
import { prisma } from '@lib/prisma';

export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  const userEmail = session.user.email;
  const body = await req.json();

  try {
    const user = await prisma.user.findUnique({ where: { email: userEmail } });
    if (!user) {
      return new Response(JSON.stringify({ error: 'User not found' }), { status: 404 });
    }

    const saved = await prisma.scheduleLog.create({
      data: {
        userId        : user.id,
        name          : body.name,
        email         : body.email,
        number        : body.number||body.phone||'',
        url           : body.url,
        localTime     : body.localTime,
        utcTime       : new Date(body.utcTime),
        status        : body.status,
        callStatus    : body.callStatus || null,
        scheduleLog   : body.scheduleLog || '',

       responsePayload: JSON.stringify({
  apiUrl        : body.apiUrl || null,
  assistantId   : body.assistantId || null,
  phoneNumberId : body.phoneNumberId || null,
  name          : body.name,
  email         : body.email,
  phone         : body.phone,
  url           : body.url,
  timezone      : body.timezone,
  localTime     : body.localTime,
  utcTime       : body.utcTime,
  callStatus    : body.callStatus || null,
  scheduleLog   : body.scheduleLog || 'Failed',
}),

      },
    });

    return new Response(JSON.stringify(saved), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (err) {
    console.error('❌ Failed to save schedule log:', err);
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), { status: 500 });
  }
}



/*import { getServerSession } from 'next-auth';
import { authOptions } from '@lib/auth';
import { prisma } from '@lib/prisma';

export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  const userEmail = session.user.email;
  const body = await req.json();

  try {
    const user = await prisma.user.findUnique({ where: { email: userEmail } });
    if (!user) return new Response(JSON.stringify({ error: 'User not found' }), { status: 404 });

    const { name, email, number, url, localTime, utcTime,status,scheduleLog} = body;

    const saved = await prisma.scheduleLog.create({
      data: {
        userId: user.id,
        name,
        email,
        number,
        url,
        localTime,
        utcTime: new Date(utcTime),
        status,
        callStatus: null ,
      scheduleLog: scheduleLog ?? null,},
    });

    return new Response(JSON.stringify(saved), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });

  } catch (err) {
    console.error('❌ Error saving log:', err);
    return new Response(JSON.stringify({ error: 'Failed to save schedule log' }), { status: 500 });
  }
}*/
