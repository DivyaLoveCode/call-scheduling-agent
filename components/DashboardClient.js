'use client';
import { useState, useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { setDate } from '@lib/DateHelper';
import { Card, CardHeader, CardTitle, CardContent } from '@components/ui/card';
import { PhoneCall, CheckCircle, XCircle } from 'lucide-react';

const fetchDashboardMetrics = async ({ queryKey }) => {
  const [_key, { date }] = queryKey;

  const res = await fetch('/api/dashboard-metrics', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ date }),
  });

  if (!res.ok) throw new Error('Failed to fetch metrics');
  return res.json();
};

export default function DashboardClient({ initialData }) {
  const router = useRouter();

  const [selectedDate, setSelectedDate] = useState(null);
  const [dateToFetch, setDateToFetch] = useState(null);

  const formattedPayload = useMemo(() => ({
    date: dateToFetch ? dateToFetch.toLocaleDateString('en-CA') : null,
  }), [dateToFetch]);

  const displayDate = useMemo(() =>
    dateToFetch ? setDate(dateToFetch, 'DD-MM-YYYY') : 'All Time',
  [dateToFetch]);

  const { data, isLoading, error } = useQuery({
    queryKey: ['dashboardMetrics', formattedPayload],
    queryFn: fetchDashboardMetrics,
    enabled: true,
    initialData,
  });
// const { data, isLoading, error } = useQuery({
//   queryKey: ['dashboardMetrics', formattedPayload],
//   queryFn: fetchDashboardMetrics,
//   enabled: true,
//   initialData: { total: 0, successRate: 0, failed: 0 },
// });


  useEffect(() => {
    setDateToFetch(null);
  }, []);


  // Redirect helpers
const goToViewSchedule = (type = 'all', status = '') => {
  const query = new URLSearchParams({
    page: '1',
    limit: '10',
    type,
  });

  if (type === 'status' && status) {
    query.set('status', status);
  }

  router.push(`/dashboard/view-schedule?${query.toString()}`);
};

  return (
    <div className="min-h-screen w-full px-4 py-6 bg-gray-50 overflow-x-auto">
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
    <div>
      <h1 className="text-2xl font-bold text-gray-800">Call Schedule Dashboard</h1>
      <p className="text-gray-600">
        Showing data for: <strong>{displayDate}</strong>
      </p>
    </div>
    <div className="flex items-center gap-4">
      <DatePicker
        selected={selectedDate}
        onChange={(date) => setSelectedDate(date)}
        isClearable
        dateFormat="dd-MM-yyyy"
        placeholderText="Select a date"
        className="w-52 border-2 border-orange-300 rounded-xl px-4 py-2 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-400"
      />
      <button
        onClick={() => setDateToFetch(selectedDate)}
        className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full"
      >
        Refresh
      </button>
    </div>
  </div>

  {isLoading ? (
    <p>Loading metrics...</p>
  ) : data ? (
    <div className="grid grid-cols-1  sm:grid-cols-2 md:grid-cols-4 xs:grid-cols-2 gap-4">
      {/* Repeat Cards */}
      {/* Card 1 */}
      <Card
        onClick={() => goToViewSchedule('all')}
        className="cursor-pointer hover:shadow-lg transition bg-gradient-to-r from-yellow-400/60 to-orange-500/60 border-2 border-[#f7aa2e] rounded-xl shadow-md text-white min-h-[160px]"
      >
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-black">Total Scheduled Calls</CardTitle>
          <PhoneCall className="h-6 w-6 text-blue-600" />
        </CardHeader>
        <CardContent>
          <p className="text-4xl font-bold text-blue-700">{data.total}</p>
        </CardContent>
      </Card>

      {/* Card 2 */}
      <Card
        onClick={() => goToViewSchedule('status', 'Success')}
        className="cursor-pointer hover:shadow-lg transition bg-gradient-to-r from-yellow-400/60 to-orange-500/60 border-2 border-[#f7aa2e] rounded-xl shadow-md text-white min-h-[160px]"
      >
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-black">Success Calls</CardTitle>
          <CheckCircle className="h-6 w-6 text-green-600" />
        </CardHeader>
        <CardContent>
          <p className="text-4xl font-bold text-green-600">{data.success}</p>
        </CardContent>
      </Card>

      {/* Card 3 */}
      <Card
        onClick={() => goToViewSchedule('status', 'Failed')}
        className="cursor-pointer hover:shadow-lg transition bg-gradient-to-r from-yellow-400/60 to-orange-500/60 border-2 border-[#f7aa2e] rounded-xl shadow-md text-white min-h-[160px]"
      >
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-black">Failed Calls</CardTitle>
          <XCircle className="h-6 w-6 text-red-600" />
        </CardHeader>
        <CardContent>
          <p className="text-4xl font-bold text-red-600">{data.failed}</p>
        </CardContent>
      </Card>
    </div>
  ) : (
    <p>No data found.</p>
  )}

  {error && (
    <p className="text-red-600 mt-4 text-center">Failed to load data. Please try again.</p>
  )}
</div>
  );
}

//     <div className="min-h-screen bg-gray-50 p-6">
//       <div className="flex items-center justify-between mb-6">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-800">Call Schedule Dashboard</h1>
//           <p className="text-gray-600">
//             Showing data for: <strong>{displayDate}</strong>
//           </p>
//         </div>
//         <div className="flex items-center gap-2">
//           <div className="relative z-50">
//             <DatePicker
//               selected={selectedDate}
//               onChange={(date) => setSelectedDate(date)}
//               isClearable
//               dateFormat="dd-MM-yyyy"
//               placeholderText="Select a date"
//               className="w-60 border-2 border-orange-300 rounded-xl px-4 py-2 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-400"
//               calendarClassName="z-50"
//               popperPlacement="bottom-start"
//               popperClassName="z-50"
//             />
//           </div>
//           <button
//             onClick={() => setDateToFetch(selectedDate)}
//             className="ml-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full"
//           >
//             Refresh
//           </button>
//         </div>
//       </div>

//       {isLoading ? (
//         <p>Loading metrics...</p>
//       ) : data ? (
//         <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">

          
//           <Card
//             onClick={() => goToViewSchedule('all')}
//             className="cursor-pointer hover:shadow-lg transition min-h-[180px] bg-[linear-gradient(to_right,rgba(247,170,46,0.6),rgba(214,94,25,0.6))] border-2 border-[#f7aa2e] rounded-xl shadow-md text-white"
//           >
//             <CardHeader className="flex flex-row items-center justify-between pb-2">
//               <CardTitle className="text-sm font-medium text-black">Total Scheduled Calls</CardTitle>
//               <PhoneCall className="h-6 w-6 text-blue-600" />
//             </CardHeader>
//             <CardContent>
//               <p className="text-4xl font-bold text-blue-700">{data.total}</p>
//             </CardContent>
//           </Card>

          
//           <Card
//             onClick={() => goToViewSchedule('status', 'Success')}
//             className="cursor-pointer hover:shadow-lg transition min-h-[180px] bg-[linear-gradient(to_right,rgba(247,170,46,0.6),rgba(214,94,25,0.6))] border-2 border-[#f7aa2e] rounded-xl shadow-md text-white"
//           >
//             <CardHeader className="flex flex-row items-center justify-between pb-2">
//               <CardTitle className="text-sm font-medium text-black">Success Calls</CardTitle>
//               <CheckCircle className="h-6 w-6 text-green-600" />
//             </CardHeader>
//             <CardContent>
//               <p className="text-4xl font-bold text-green-600">{data.success}</p>
//             </CardContent>
//           </Card>

          
//           <Card
//             onClick={() => goToViewSchedule('status', 'Failed')}
//             className="cursor-pointer hover:shadow-lg transition min-h-[180px] bg-[linear-gradient(to_right,rgba(247,170,46,0.6),rgba(214,94,25,0.6))] border-2 border-[#f7aa2e] rounded-xl shadow-md text-white"
//           >
//             <CardHeader className="flex flex-row items-center justify-between pb-2">
//               <CardTitle className="text-sm font-medium text-black">Failed Calls</CardTitle>
//               <XCircle className="h-6 w-6 text-red-600" />
//             </CardHeader>
//             <CardContent>
//               <p className="text-4xl font-bold text-red-600">{data.failed}</p>
//             </CardContent>
//           </Card>

//         </div>
//       ) : (
//         <p>No data found.</p>
//       )}

//       {error && (
//         <p className="text-red-600 mt-4 text-center">Failed to load data. Please try again.</p>
//       )}
//     </div>
//   );
// }
