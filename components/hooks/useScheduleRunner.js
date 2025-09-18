/* ---------------------------------------------------- */
/* useScheduleRunner.js – safest version                */
/* ---------------------------------------------------- */
'use client';
import { useCallback } from 'react';
import {
  nextValidUtcSlot,
  dateObjToUTC,
  toUtcISO,
  sendWithRetry,
  delay,
} from '@lib/schedule-helpers';

import { cleanAndFormatNumber } from '@utils/cleanAndFormatNumber';
import moment from 'moment-timezone';
import { normaliseTz } from '@lib/tz-aliases';
// Replace the entire old convertLocalToUtcInTz function

function convertLocalToUtcInTz(dateObj, timeZone) {
  if (!dateObj || !timeZone) return null;

  const dateStr = moment(dateObj).format('YYYY-MM-DD HH:mm:ss');
  const localMoment = moment.tz(dateStr, 'YYYY-MM-DD HH:mm:ss', timeZone);
  return localMoment.utc().toDate();
}



function formatLocalTime(date, timeZone = 'UTC') {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZone,
  });

  return formatter.format(new Date(date)).replace(',', '');
}

function formatLocalTimeISO(date, timeZone = 'UTC') {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).formatToParts(date).reduce((acc, part) => {
    acc[part.type] = part.value;
    return acc;
  }, {});
  return `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}:${parts.second}`;
}

export default function useScheduleRunner(opts) {
  const {
    rows,
    date,
    timezone,
    apiUrl,
    authToken,
    assistantId,
    phoneNumberId,
    setRunning,
    onFinish = () => {},
  } = opts;

 return useCallback(async () => {
  /* ---------- normalise & trim TZ once ---------- */
  const safeTz = normaliseTz((timezone || '').trim());

  // ── dev logs ───────────────────────────────────
  console.log('[🧪 debug] typeof date:', typeof date);
  console.log('[🧪 debug] instanceof Date:', date instanceof Date);
  console.log('[🧪 debug] valueOf:', date?.valueOf());
  console.log('▶ schedule-runner inputs', {
    apiUrl, timezone: safeTz, date, rows: rows?.length,
  });
  console.log('📋 Scheduling rows:', rows);

// ── rows validation ────────────────────────────
if (!Array.isArray(rows)) {
  console.error('❌ rows is not a valid array:', rows);
  alert('Internal error: rows is not iterable.');
  return;
}

if (!rows?.length) {
  alert('❌ No rows to schedule');
  return;
}
  /* ── basic guards ────────────────────────────── */
  if (!apiUrl)   return alert('API URL not set.');
  if (!safeTz)   return alert('Pick a timezone.');
  if (!(date instanceof Date) || Number.isNaN(date.valueOf())) {
    console.error('[sanity-check] date.valueOf() =', date.valueOf());
    return alert('Invalid date / time.');
  }

  /* ── browser TZ support guard ────────────────── */
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: safeTz }).format();
  } catch {
    alert(`"${safeTz}" is not a valid IANA time-zone`);
    return;
  }
  if (!authToken || !assistantId || !phoneNumberId) {
  alert('Missing required scheduling configuration.');
  return;
}
  /* ── convert first slot ───────────────────────── */
  let currentUtc;
  console.log('📆 typeof date:', typeof date, '| instanceof Date:', date instanceof Date);
  console.log('🧠 safeTz:', safeTz);
  console.log('🔍 Checking dateObjToUTC input:', date, safeTz);
  try {
  const zoned = convertLocalToUtcInTz(date, safeTz);
  console.log('🧭 dateObjToUTC result:', zoned);
  currentUtc = nextValidUtcSlot(zoned, safeTz);
  console.log('✅ first slot (UTC)', currentUtc.toISOString());
} catch (err) {
  console.error('❌ Date conversion or slot calculation failed:', err?.stack || err);
  alert('Date / timezone calculation failed.');
  return;
}


  /* ── main loop ───────────────────────────────── */
  setRunning(true);
  try {
    const GAP_MIN = 3;
    const limited = Array.isArray(rows) ? rows.slice(0, 5) : Array.from(rows || []).slice(0, 5);

    console.log('✅ limited rows:', limited.length, Array.isArray(limited));
    
    


    console.log('🚀 Calling API:', apiUrl);
    console.log('🔐 Token:', authToken);                      // process all rows

    const results = [];
    console.log('🧪 preparing to loop over', limited.length, 'rows');

    for (const [idx, row] of limited.entries()) {
      if (idx) currentUtc = new Date(currentUtc.getTime() + GAP_MIN * 60_000);
      console.log(`🌀 Row ${idx + 1} raw:`, row);

      currentUtc = nextValidUtcSlot(currentUtc, safeTz);
      let formattedNumber;
  try {
    formattedNumber = cleanAndFormatNumber(row.number);
  } catch (e) {
    console.error(`❌ Failed to format number for row ${idx + 1}:`, row.number, e);
    results.push({ ok: false, name: row.name });
    continue; // skip this row and move to next
  }
     if (!row || !row.name || !row.number) {
  console.error(`❌ Incomplete row at index ${idx}:`, row);
  results.push({ ok: false, name: row?.name || `Row ${idx + 1}` });
  continue;
}
let earliestAt;
try {
  earliestAt = toUtcISO(currentUtc, safeTz);
} catch (e) {
  console.error(`❌ Failed to format date for row ${idx + 1}:`, currentUtc, e);
  results.push({ ok: false, name: row.name });
  continue;
}

     const payload = {
          assistantId,
          assistantOverrides: {
            variableValues: {
              name: row.name,
              email: row.email,
              url: row.url,
            },
          },
          customer: {
            number: formattedNumber,
          },
          schedulePlan: {
            earliestAt,
          },
          phoneNumberId,
        };


      console.log('📤 scheduling call', idx + 1, payload);
      
    try {
  let ok = false; // ✅ initialize flag

  // If real API is uncommented, it sets `ok`
   const r = await sendWithRetry(apiUrl, authToken, payload);
   console.log('📥 status', r.status);
    ok = r.ok;

  //OR using direct fetch:
  const response = await fetch(apiUrl, {   //real api call comment for testing
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authToken}`,
    },
    body: JSON.stringify(payload),
  });

  ok = response.ok; // ✅ works if real API is active ,also comment this for testing purpose 

  results.push({ ok, name: row.name });

  const localTimeString = formatLocalTimeISO(currentUtc, safeTz); // → "23-07-2025 11:00:00"

  const logRes = await fetch('/api/schedule/log', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...row,
      utcTime: earliestAt,
      localTime: localTimeString,
      status: ok ? 'Success' : 'Failed',
      scheduleLog: ok ? 'Scheduled' : null, // ✅ null if commented or failed
      callStatus: null,
      apiUrl,
      authToken,
      assistantId,
      phoneNumberId,
      timezone: safeTz,
    }),
  });

  if (!logRes.ok) {
    console.error(`❌ Failed to log row ${row.name}:`, await logRes.text());
  } else {
    console.log(
      `📦 Logged reschedule for ${row.name} with status: ${ok ? 'Success' : 'Failed'}`
    );
  }
} catch (e) {
  console.error(`🚨 Schedule API call failed for ${row.name}`, e);
  results.push({ ok: false, name: row.name });

  await fetch('/api/schedule/log', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...row,
      phone         : formattedNumber,
      utcTime       : earliestAt,
      localTime     : localTimeString,
      status        : 'Failed',
      scheduleLog   : 'Failed',
      callStatus    : null,
      apiUrl,
      authToken,
      assistantId,
      phoneNumberId,
      timezone      : safeTz,
      error         : e.message,
    }),
  });
}

await delay(2000);

    }

    onFinish(results.filter(r => r.ok).length, results);
  } finally {
    setRunning(false);
  }
}, [
  rows,
  date,
  timezone,            // keep dependency as raw timezone
  apiUrl,
  authToken,
  assistantId,
  phoneNumberId,
  setRunning,
  onFinish,
])};
