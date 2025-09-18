'use client';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@components/ui/table';
import Pagination from '@components/Common/pagination';

function DebugDump({ apiURL, timezone, date, rows }) {
  return (
    <pre className="text-xs bg-gray-100 p-2 rounded mb-2">
      {JSON.stringify({ apiURL, timezone, date, rows }, null, 2)}
    </pre>
  );
}

export default function SchedulePreviewPanel({
  rows,
  resultStatus,
  isScheduling,
  onScheduleClick,
  timezone,
  date,
}) {
  return (
    <div className="p-4">
      <h2 className="text-lg font-bold mb-4 text-center">Uploaded Data</h2>
      <div className="w-full overflow-hidden border border-gray-300 rounded-md">
        <Table className="text-md">
          <TableHeader className="bg-[#f6881f] text-white text-center">
            <TableRow className="text-center hover:bg-transparent">
              <TableHead className="p-3">Name</TableHead>
              <TableHead className="p-3">Email</TableHead>
              <TableHead className="p-3">Phone</TableHead>
              <TableHead className="p-3">URL</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((r, i) => (
              <TableRow
                key={i}
                className="text-center hover:bg-gray-50 border-t border-gray-200"
              >
                <TableCell className="p-3">{r.name}</TableCell>
                <TableCell className="p-3">{r.email}</TableCell>
                <TableCell className="p-3">{r.number}</TableCell>
                <TableCell className="p-3">{r.url}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {resultStatus?.length > 0 && (
          <div className="mt-4 text-sm">
            <h3 className="font-semibold mb-2">Schedule Result</h3>
            {resultStatus.map((s) => (
              <p key={s.name}>
                {s.name}:{' '}
                <span
                  className={
                    s.status === 'Success' ? 'text-green-600' : 'text-red-600'
                  }
                >
                  {s.status}
                </span>
              </p>
            ))}
          </div>
        )}

        {isScheduling && (
          <p className="text-blue-500 font-semibold mb-2">
            Scheduling in progress…
          </p>
        )}

        <div className="flex justify-end mr-4">
  <button
    onClick={() => {
      console.log('Schedule button clicked');
      onScheduleClick();
    }}
    disabled={isScheduling}
    className={`my-4 px-6 py-3 rounded-full text-white ${
      isScheduling ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600'
    }`}
  >
    {isScheduling ? 'Scheduling…' : 'Schedule'}
  </button>
</div>

      </div>
    </div>
  );
}
