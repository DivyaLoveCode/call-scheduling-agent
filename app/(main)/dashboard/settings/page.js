/* app/(main)/dashboard/settings/page.js */
import SettingsForm          from '@components/settings/SettingsForm';
import { cookies }           from 'next/headers';
import { getServerSession }  from 'next-auth';
import { authOptions }       from '@lib/auth';

export const dynamic = 'force-dynamic';

export default async function SettingsPage() {
  /* 1️⃣  Auth guard */
  const session = await getServerSession(authOptions);
  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600 font-semibold">
        Access Denied. Please log in.
      </div>
    );
  }

  /* 2️⃣  Await the cookie store (fixes “sync-dynamic-apis” error) */
  const cookieStore = await cookies();
  const cookieHeader = cookieStore
    .getAll()
    .map((c) => `${c.name}=${c.value}`)
    .join('; ');

  /* 3️⃣  Fallback base URL */
  const base = process.env.API_BASE_URL || 'http://localhost:3000';

  /* 4️⃣  Fetch existing settings (no-store for SSR freshness) */
  const res  = await fetch(`${base}/api/settings`, {
    headers: { cookie: cookieHeader },
    cache  : 'no-store',
  });
  const data = res.ok ? await res.json() : {};

  /* 5️⃣  Build initial form values */
const initial = {
  api_url        : data.apiUrl        ?? '',
  assistant_id   : data.assistantId   ?? '',
  phone_number_id: data.phoneNumberId ?? '',  // ✅ camelCase to snake_case
  auth_token     : data.authToken     ?? '',
  assistants     : data.assistants    ?? [],
  phone_numbers  : data.phone_numbers ?? [],
};


  /* 6️⃣  Render client form */
  return (
    <div className="min-h-screen bg-gray-50 flex justify-center pt-6">
      <SettingsForm initial={initial} />
    </div>
  );
}
