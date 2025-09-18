// app/(main)/dashboard/view-schedule/page.js
import { getServerSession }   from 'next-auth';
import { cookies }            from 'next/headers';        // <- if you read tokens directly
import { authOptions }        from '@lib/auth';
import { fetchScheduleRows }  from '@lib/server-queries';  // ← tiny helper shown next
import ViewScheduleClient     from './ViewScheduleClient'; // NOT dynamic — we want SSR

export const metadata = { title: 'View Schedule | Call-Scheduling-Agent' };

export default async function ViewSchedulePage() {
  /* ── auth ────────────────────────────── */
  const session = await getServerSession(authOptions);
  if (!session) {
    return (
      <p className="text-center mt-20 text-red-600 font-semibold">
        Access denied.&nbsp;
        <a href="/login" className="underline">Login</a> to continue.
      </p>
    );
  }

  /* ── pre-fetch first page (SEO + fast FCP) ─ */
  const { rows, totalCount } = await fetchScheduleRows({
    page: 1,
    limit: 10,
    type : 'all'
  });

  return (
    <div className="bg-gray-50 text-black min-h-screen p-6 overflow-x-hidden overflow-y-auto">
      <h1 className="text-2xl font-bold mb-8 text-center">Schedules Detail</h1>

      {/* 👉 everything below this line is still rendered on the server
          (it’s NOT a “use client” file), so the first table is crawled */}
      <ViewScheduleClient
        userId={session.user.id}
        initialRows={rows}
        initialTotal={totalCount}
      />
    </div>
  );
}
