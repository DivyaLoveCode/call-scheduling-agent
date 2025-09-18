import { getServerSession } from 'next-auth'
import { authOptions } from '@lib/auth'
import { prisma } from '@lib/prisma'

export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  const body = await req.json();
  const userEmail = session.user.email;

  try {
    const user = await prisma.user.findUnique({ where: { email: userEmail } });
    const settings = await prisma.userSettings.findUnique({ where: { userId: user.id } });

    if (!settings?.authToken || !settings?.apiUrl) {
      return new Response(JSON.stringify({ error: 'Missing API credentials' }), { status: 400 });
    }

    // ✅ Log token, URL, and payload before calling the external API
    console.log('🔐 Using token:', settings.authToken);
    console.log('🌍 Using API URL:', settings.apiUrl);
    console.log("📦 Sending payload:", JSON.stringify(body, null, 2)); // ⬅️ Place it here

    const res = await fetch(settings.apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${settings.authToken}`
      },
      body: JSON.stringify(body)
    });
    if (!res.ok) {
  const err = await res.json();
  console.error("❌ Vapi API error response:", err);
  throw new Error(err?.message || 'Unknown error');
}

    const data = await res.json();
    console.log("📞 Vapi API response:", data);

    return new Response(JSON.stringify(data), {
      status: res.status,
      headers: { 'Content-Type': 'application/json' }
    });

  } catch (err) {
    console.error('❌ Error forwarding to Vapi:', err);
    return new Response(JSON.stringify({ error: 'Server error' }), { status: 500 });
  }
}
