'use client';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { nextValidUtcSlot, delay } from '@lib/schedule-helpers';
import { normaliseTz } from '@lib/tz-aliases';
import { toast } from 'react-toastify';
import TimezoneSelect from '@components/Common/TimezoneSelect';
import { cleanAndFormatNumber } from '@utils/cleanAndFormatNumber';
import CustomDatePicker from '@components/Common/CustomDatePicker';
import StyledInput from '@components/StyledInput';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@components/ui/table';
import moment from 'moment-timezone';

function formatLocalTime(date, timeZone = 'UTC') {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
    .formatToParts(new Date(date))
    .reduce((acc, part) => {
      acc[part.type] = part.value;
      return acc;
    }, {});

  return `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}:${parts.second}`;
}

function getUtcFromZonedTime(localISO, tz) {
  return moment.tz(localISO, tz).toDate();
}

export default function RescheduleClient({ initialRows, settings }) {
  const [rows] = useState(initialRows);
  const { apiUrl, assistantId, phoneNumberId, authToken } = settings;

  const [date, setDate] = useState('');
  const [timezone, setTimezone] = useState('');
  const [sending, setSending] = useState(false);

  const router = useRouter();
  const didShowToast = useRef(false);

  useEffect(() => {
    if (!timezone) {
      const browserTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      setTimezone(browserTz);

      if (!didShowToast.current) {
        toast.info(`Timezone auto-selected as ${browserTz}`, {
          position: 'top-right',
          autoClose: 3000,
        });
        didShowToast.current = true;
      }
    }
  }, [timezone]);

function firstSlotUtc(localDate, tz) {
  // ✅ Assume `localDate` is in local time already
  // Convert it to UTC based on provided timezone
  const zoned = moment.tz({
    year: localDate.getFullYear(),
    month: localDate.getMonth(),
    day: localDate.getDate(),
    hour: localDate.getHours(),
    minute: localDate.getMinutes(),
    second: localDate.getSeconds(),
  }, tz);
  return nextValidUtcSlot(zoned.toDate(), tz);
}



  /* function firstSlotUtc(localISO, tz) {
    const firstUtc = moment.tz(localISO, tz).toDate();
    return nextValidUtcSlot(firstUtc, tz);
  }*/

  async function handleSchedule() {
    if (!date || !timezone) return alert('Pick both date & timezone');
    if (!apiUrl) return alert('API URL missing in settings');

    const safeTz = normaliseTz(timezone);
    setSending(true);
    const GAP_MIN = 3;
    const results = [];

    try {
      console.log("📅 selected (local):", date.toString(), "| tz:", safeTz);
      let pointer = firstSlotUtc(date, safeTz);


      //let pointer = firstSlotUtc(date, safeTz);

      for (const row of rows) {
        const utcTime = pointer.toISOString();
        const localTimeString = formatLocalTime(pointer, safeTz);

        let formattedNumber;
        try {
          formattedNumber = cleanAndFormatNumber(row.number);
        } catch (e) {
          console.error('❌ Failed to format number:', row.number, e);
          results.push({ status: 'rejected', reason: 'Invalid number' });
          continue;
        }

        const earliestAt = utcTime;
        const payload = {
          assistantId,
          assistantOverrides: {
            variableValues: {
              name: row.name,
              email: row.email,
              url: row.url,
            },
          },
          customer: { number: formattedNumber },
          schedulePlan: { earliestAt },
          phoneNumberId,
        };

        console.log('📤 would send', payload);

        const API_ENABLED = false;
        let isSuccess = false;

        try {
          if (API_ENABLED) {
            const response = await fetch(apiUrl, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${authToken}`,
              },
              body: JSON.stringify(payload),
            });
            isSuccess = response.ok;
            if (!isSuccess) {
              results.push({ status: 'rejected', reason: await response.text() });
            } else {
              results.push({ status: 'fulfilled' });
            }
          } else {
            console.log('🔁 Skipped real API call (test mode enabled)');
          }

          const logPayload = {
  ...row,
  utcTime      : earliestAt,
  localTime    : localTimeString,
  status       : isSuccess ? 'Success' : 'Failed',
  scheduleLog  : isSuccess ? 'Rescheduled' : null,
  callStatus   : null,
  apiUrl,
  authToken,
  assistantId,
  phoneNumberId,
  phone        : formattedNumber,
  timezone     : safeTz,
};

          await fetch('/api/schedule/log', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(logPayload),
          });
        } catch (err) {
          results.push({ status: 'rejected', reason: err.message });

          await fetch('/api/schedule/log', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    ...row,
    utcTime     : earliestAt,
    localTime   : localTimeString,
    status      : 'Failed',
    scheduleLog : 'Failed',  // ← Correct value
    callStatus  : null,
    error       : err.message,
    apiUrl,
    authToken,
    assistantId,
    phoneNumberId,
    phone       : formattedNumber,
    timezone    : safeTz,
  }),
});

        }

        pointer = nextValidUtcSlot(
          new Date(pointer.getTime() + GAP_MIN * 60_000),
          safeTz
        );

        await delay(2000);
      }

      alert(`✅ Rescheduled ${rows.length} row(s).`);
      router.replace('/dashboard/view-schedule');
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">Reschedule</h1>

      {/* Wrap picker and table in vertical spacing block */}
      <div className="space-y-8">
        {/* ─── pickers ─── */}
        <div className="flex flex-col sm:flex-row gap-y-6 sm:gap-x-8 justify-center items-start mb-6">
<div className="w-72">
  <label className="block text-sm font-semibold text-gray-700 mb-2">
    Select Date &amp; Time
    {timezone && (
      <span className="ml-2 text-xs text-gray-500 font-normal">
        ({timezone})
      </span>
    )}
  </label>
  <CustomDatePicker
    //selected={date ? new Date(date) : null}
    selected={date}
    onChange={(val) => setDate(val)}

    //onChange={(val) => setDate(val?.toISOString() || '')}
    timeFormat="HH:mm"
    timeCaption="Time"
    dateFormat="yyyy-MM-dd h:mm aa"
    minDate={new Date()}
    timeZone={timezone || Intl.DateTimeFormat().resolvedOptions().timeZone}
    placeholderText="Select date and time"
    required
    customInput={<StyledInput />}
    showTimeInput
    wrapperClassName="w-72" // 🟠 Match TimezoneSelect width
  />
</div>


          {/*<div className="w-72">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Select Date &amp; Time
              {timezone && (
                <span className="ml-2 text-xs text-gray-500 font-normal">
                  ({timezone})
                </span>
              )}
            </label>
            <input
              type="datetime-local"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-2 rounded-full border-2 border-orange-300 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm transition"
            />
          </div>*/}

          <div className="w-72">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Select Time-zone
            </label>
            <TimezoneSelect value={timezone} onChange={setTimezone} />
          </div>
        </div>

        {/* ─── Table section ─── */}
        {rows.length > 0 && (
          <>
            <div className="w-full mx-auto overflow-x-auto border border-gray-300 rounded-md shadow-sm mt-12">
              <Table className="w-full text-md">
                <TableHeader>
                  <TableRow className="bg-[#f6881f] hover:bg-[#f6881f] text-white text-center">
                    <TableHead className="p-3 whitespace-nowrap">Name</TableHead>
                    <TableHead className="p-3 whitespace-nowrap">Email</TableHead>
                    <TableHead className="p-3 whitespace-nowrap">Phone</TableHead>
                    <TableHead className="p-3 whitespace-nowrap">URL</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((r) => (
                    <TableRow key={r.id} className="border-gray-300">
                      <TableCell className="p-3 text-center">{r.name}</TableCell>
                      <TableCell className="p-3 text-center">{r.email}</TableCell>
                      <TableCell className="p-3 text-center">{r.number}</TableCell>
                      <TableCell className="p-3 text-center">
                        <a
                          href={r.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-600 underline"
                        >
                          {r.url}
                        </a>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className="text-center mt-6">
              <button
                disabled={sending}
                onClick={handleSchedule}
                className={`px-8 py-3 rounded-full text-white font-semibold ${
                  sending
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-green-600 hover:bg-green-500'
                }`}
              >
                {sending ? 'Scheduling…' : 'Schedule'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
