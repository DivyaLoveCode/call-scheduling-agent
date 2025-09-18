/* app/(main)/dashboard/reschedule/page.js */
/*import { getServerSession } from 'next-auth';
import { authOptions } from '@lib/auth';
import { prisma } from '@lib/prisma';
import RescheduleClient from './RescheduleClient';

export const metadata = {
  title: 'Reschedule | Call-Scheduling-Agent',
  description: 'Pick a new call time for the selected prospects',
};

export const dynamic = 'force-dynamic';

export default async function ReschedulePage(props) {
  // ✅ Safely normalize searchParams
  let idsParam = '';
  if (typeof props.searchParams === 'function') {
    // Next 15: async function that returns URLSearchParams
    const params = await props.searchParams();
    idsParam = params.get('ids') ?? '';
  } else if (props.searchParams?.get) {
    // Already URLSearchParams (or compatible)
    idsParam = props.searchParams.get('ids') ?? '';
  }

  const ids = idsParam
    .split(',')
    .map((id) => parseInt(id, 10))
    .filter((id) => !isNaN(id));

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
      where: { id: { in: ids }, userId },
      orderBy: { id: 'asc' },
    }),
    prisma.userSettings.findUnique({
      where: { userId },
    }),
  ]);

  if (!settings) {
    return (
      <p className="text-center mt-24 text-red-600">
        No API settings saved for this account.
      </p>
    );
  }

  return <RescheduleClient initialRows={rows} settings={settings} />;
}*/
