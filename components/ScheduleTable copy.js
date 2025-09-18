/* components/ScheduleTable.js */
'use client';

import { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import { getDateTime } from 'utilities/DateHelper';


export default function ScheduleTable({ logs, onSelectionChange = () => { } }) {
  const [selected, setSelected] = useState([]);

  /* keep parent (ViewScheduleClient) in sync */
  useEffect(() => { onSelectionChange(selected); }, [selected, onSelectionChange]);

  const allChecked = selected.length === logs.length && logs.length > 0;

  const toggleAll = e =>
    setSelected(e.target.checked ? logs.map(l => l.id) : []);

  const toggleOne = id =>
    setSelected(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  return (
    <div className=" w-full">
      <table className="w-full text-lg bg-white border rounded shadow table-auto overflow-x-auto">
        <thead className="bg-gray-100">
          <tr className="text-left">
            <Th>
              <input
                type="checkbox"
                checked={allChecked}
                onChange={toggleAll}
                ref={el => { if (el) el.indeterminate = !!selected.length && !allChecked; }}
              />
            </Th>
            <Th>Name</Th><Th>Email</Th><Th>Number</Th><Th>URL</Th>
            <Th>Local&nbsp;Time</Th><Th>UTC&nbsp;Time</Th>
            <Th>Status</Th><Th>Created&nbsp;At</Th><Th>Call&nbsp;Status</Th>
          </tr>
        </thead>

        <tbody>
          {logs.map(l => (
            <tr key={l.id} className="border-t hover:bg-gray-50">
              <Td>
                <input
                  type="checkbox"
                  checked={selected.includes(l.id)}
                  onChange={() => toggleOne(l.id)}
                />
              </Td>
              <Td>{l.name}</Td>
              <Td>{l.email}</Td>
              <Td>{l.number}</Td>
              <Td>
                <a href={l.url} className="text-blue-600 underline" target="_blank" rel="noreferrer">
                  {l.url}
                </a>
              </Td>
              <Td>{getDateTime(l.localTime)}</Td>
              <Td>{getDateTime(l.utcTime)}</Td>


              <Td className={l.status === 'Success' ? 'text-green-600' : 'text-red-600'}>
                {l.status}
              </Td>
              <Td>{getDateTime(l.createdAt)}</Td>

              <Td>{l.callStatus ?? 'None'}</Td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* simple cell helpers */
function Th({ children }) { return <th className="px-3 py-2 font-medium whitespace-nowrap">{children}</th>; }
function Td({ children }) { return <td className="px-3 py-2 whitespace-nowrap">{children}</td>; }
