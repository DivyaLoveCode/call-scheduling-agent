/* app/(main)/dashboard/reschedule/[ids]/page.js */
import { getServerSession } from 'next-auth';
import { authOptions }      from '@lib/auth';
import { prisma }           from '@lib/prisma';
import RescheduleClient     from '../RescheduleClient';

export const metadata = {
  title:       'Reschedule | Call-Scheduling-Agent',
  description: 'Pick a new call time for the selected prospects',
};

export const dynamic = 'force-dynamic';

export default async function ReschedulePage({ params }) {
  const awaitedParams = await params;
  const { ids: encoded = '' } = awaitedParams;

  const decoded = decodeURIComponent(encoded);

  const ids = decoded
    .split(',')
    .map(Number)
    .filter(Number.isFinite);

  if (!ids.length) {
    return (
      <p className="text-center mt-24 text-red-600">
        No schedule&nbsp;IDs selected.
      </p>
    );
  }

  const session = await getServerSession(authOptions);
  if (!session) {
    return (
      <p className="text-center mt-24 text-red-600">
        Unauthenticated.
      </p>
    );
  }
  const userId = Number(session.user.id);

  const [rows, settings] = await prisma.$transaction([
    prisma.scheduleLog.findMany({
      where:  { id: { in: ids }, userId }, // drop userId if needed
      orderBy: { id: 'asc' },
    }),
    prisma.userSettings.findUnique({ where: { userId } }),
  ]);

  if (!rows.length) {
    return (
      <p className="text-center mt-24 text-red-600">
        Selected schedules not found.
      </p>
    );
  }

  if (!settings) {
    return (
      <p className="text-center mt-24 text-red-600">
        No API settings saved for this account.
      </p>
    );
  }

  return <RescheduleClient initialRows={rows} settings={settings} />;
}
