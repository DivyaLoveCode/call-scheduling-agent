/* components/ScheduleTable.js */
'use client';
import { memo } from 'react';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@components/ui/table';
import { getDateTime } from 'utilities/DateHelper';
import { Check, X } from 'lucide-react';


/**
 * Fully-controlled schedule table.
 * `selected` and `setSelected` come from the parent (ViewScheduleClient).
 */
function ScheduleTable({ logs, selected = [], setSelected = () => { } }) {
  /* ── derived flags ───────────────────────────────────────────── */
  const allChecked = selected.length === logs.length && logs.length > 0;

  /* ── handlers ────────────────────────────────────────────────── */
  const toggleAll = (e) => {
    setSelected(e.target.checked ? logs.map((l) => l.id) : []);
  };

  const toggleOne = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  /* ── UI ──────────────────────────────────────────────────────── */
  return (
    <div className="w-full overflow-x-auto rounded-md border-0">
 {/*className='min-w-[1080px]'*/}
      <Table className="w-full table-auto border-collapse text-md">{/*className="min-w-full table-auto border-0 text-md min-w-[1280px]"*/}
        <TableHeader  style={{ background: '#f6881f'}}>
          <TableRow className="text-left hover:bg-transparent">
            <TableHead className={"p-4"}>
              <input
                type="checkbox"
                checked={allChecked}
                onChange={toggleAll}
                ref={(el) => {
                  if (el) el.indeterminate = !!selected.length && !allChecked;
                }}
              />
            </TableHead>
            <TableHead className={"p-4"}>Name</TableHead>
            <TableHead className={"p-4"}>Email</TableHead>
            <TableHead className={"p-4"}>Number</TableHead>
            <TableHead className={"p-4"}>URL</TableHead>
            <TableHead className={"p-4"}>Local&nbsp;Time</TableHead>
            <TableHead className={"p-4"}>UTC&nbsp;Time</TableHead>
            <TableHead className={"p-4"}>Status</TableHead>
            <TableHead className={"p-4"}>Created&nbsp;Date</TableHead>
            <TableHead className={"p-4"}>Call&nbsp;Status</TableHead>
            <TableHead className={"p-4"}>Schedule&nbsp;Log</TableHead>

          </TableRow>
        </TableHeader>

        <TableBody className="divide-y divide-gray-200">
          {logs.map((l) => (
           <TableRow
  key={l.id}
  className={`border-t hover:bg-gray-50 ${
    l.status === 'Scheduled' ? 'bg-green-50 rounded-full' : ''
  }`}
>

              <TableCell className={"p-4"}>
                <input
                  type="checkbox"
                  checked={selected.includes(l.id)}
                  onChange={() => toggleOne(l.id)}
                />
              </TableCell>
              <TableCell className={"p-4"}>{l.name}</TableCell>
              <TableCell className={"p-4 max-w-[200px] truncate"}>{l.email}</TableCell>
              <TableCell >{l.number}</TableCell>
              <TableCell className="p-4 max-w-[200px] truncate">
                <a
                  href={l.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 underline"
                >
                  {l.url}
                </a>
              </TableCell>
              <TableCell className={"p-4"}>{getDateTime(l.localTime, 'DD-MM-YYYY HH:mm:ss')}</TableCell>

              <TableCell className={"p-4"}>{getDateTime(l.utcTime)}</TableCell>
          <TableCell className="p-4">
  <span
    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium
      ${l.status === 'Success'
        ? 'bg-green-100 text-green-700'
        : l.status === 'Failed'
        ? 'bg-red-100 text-red-700'
        : 'bg-gray-100 text-gray-700'}
    `}
  >
    {l.status === 'Success' && <Check className="w-4 h-4" />}
    {l.status === 'Failed' && <X className="w-4 h-4" />}
    {l.status}
  </span>
</TableCell>


              <TableCell className={"p-4"}>{getDateTime(l.createdAt)}</TableCell>
              <TableCell className={"p-4"}>{l.callStatus ?? ''}</TableCell>
     <TableCell className="p-2 px-4 font-medium">
  {(l.scheduleLog === 'Scheduled' || l.scheduleLog === 'Rescheduled') ? (
    <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
      <svg
        className="w-4 h-4 text-green-600"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
      {l.scheduleLog}
    </span>
  ) : (
    l.scheduleLog ?? ''
  )}
</TableCell>




            </TableRow>
          ))}
        </TableBody>
      </Table>
    
  </div>
  );
}

export default memo(ScheduleTable);
