import { getServerSession } from 'next-auth';
import { authOptions } from '@lib/auth';
import { prisma } from '@lib/prisma';

export async function GET(req) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  const userEmail = session.user.email;
  const user = await prisma.user.findUnique({ where: { email: userEmail } });
  if (!user) {
    return new Response(JSON.stringify({ error: 'User not found' }), { status: 404 });
  }

  const settings = await prisma.userSettings.findUnique({
    where: { userId: user.id }
  });

  return new Response(
    JSON.stringify({
      apiUrl: settings?.apiUrl ?? '',
      authToken: settings?.authToken ?? '',
      assistantId: settings?.assistantId ?? '',
      phoneNumberId: settings?.phoneNumberId ?? '',
      assistants: settings?.assistants ?? [],
      phone_numbers: settings?.phoneNumbers ?? []  // ✅ expected key in frontend
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    }
  );
}


export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  try {
    const userEmail = session.user.email;
    const body = await req.json();

    console.log('📩 Received form:', body);

    const user = await prisma.user.findUnique({ where: { email: userEmail } });
    if (!user) {
      return new Response(JSON.stringify({ error: 'User not found' }), { status: 404 });
    }

    const data = {
      userId: user.id,
      apiUrl: body.api_url,
      assistantId: body.assistant_id,
      phoneNumberId: body.phone_number_id,
      authToken: body.auth_token,
      assistants: body.assistants || [],
      phoneNumbers: body.phone_numbers || []
    };

    const updated = await prisma.userSettings.upsert({
      where: { userId: user.id },
      update: data,
      create: data
    });

    return new Response(JSON.stringify({ message: 'Settings saved', updated }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error('❌ Backend Error:', error);
    return new Response(JSON.stringify({ error: 'Failed to save settings' }), { status: 500 });
  }
}
