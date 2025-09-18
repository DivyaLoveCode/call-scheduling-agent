// app/(main)/dashboard/DashboardPageClient.jsx
import { getDashboardMetricsServer } from '@lib/dashboard-metrics';
import DashboardClient from '@components/DashboardClient';

export default async function DashboardPageClient({ name }) {
  const metrics = await getDashboardMetricsServer(); // fetch all-time data

  return (
    <div>
      <div className="p-4 text-center">
        <h1 className=" font-roboto text-3xl font-bold text-sky-600 mb-2">
          Welcome {name} to Dashboard
        </h1>
        <p className="text-gray-600 mb-6">
          Below is your current call scheduling summary.
        </p>
      </div>

      {/* Pass server-fetched data into client component */}
      <DashboardClient initialData={metrics} />
    </div>
  );
}


// 'use client';

// import DashboardClient from "@components/DashboardClient";

// import dynamic from 'next/dynamic';
//  const DashboardClient = dynamic(() => import('@components/DashboardClient'), { ssr: false });

// export default function DashboardPageClient({ name }) {
//   return (
//     <div>
//       <div className="p-4 text-center">
//         <h1 className="text-3xl font-bold text-sky-600 mb-2">
//           Welcome {name} to Dashboard
//         </h1>
//         <p className="text-gray-600 mb-6">
//           Below is your current call scheduling summary.
//         </p>
//       </div>

//       <DashboardClient />
//     </div>
//   );
// }
