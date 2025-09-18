import moment from 'moment-timezone';
import { normaliseTz } from './tz-aliases';

/**
 * Converts "YYYY-MM-DDTHH:mm" or "YYYY-MM-DDTHH:mm:ss" in local time zone to UTC Date.
 */
export function localStringToUTC(str, tz) {
  const iso = str.length === 16 ? `${str}:00` : str;
  tz = normaliseTz(tz);
  return moment.tz(iso, tz).toDate();
}

/**
 * Converts a Date object interpreted in given timezone to UTC Date.
 */
export function dateObjToUTC(dateObj, tz) {
  tz = normaliseTz(tz);
  return moment.tz(dateObj, tz).toDate();
}

/**
 * Converts a Date to UTC ISO string.
 */
export function toUtcISO(date) {
  return moment(date).utc().toISOString();
}

/**
 * Returns the next UTC Date that falls on a Mon–Fri between 11:00–16:59 local time.
 */
export function nextValidUtcSlot(baseUTC, tz) {
  tz = normaliseTz(tz);
  let m = moment.utc(baseUTC);

  while (true) {
    const local = m.clone().tz(tz);
    const hour = local.hour();
    const minute = local.minute();
    const weekday = local.day(); // 0 = Sunday, 6 = Saturday

    // 🧭 Debug logs — shows how baseUTC is interpreted in the target timezone
    console.log('🎯 baseUTC:', m.toISOString());
    console.log('🕐 local interpretation:', local.format('YYYY-MM-DD HH:mm:ss'), '| weekday:', weekday, '| hour:', hour, '| minute:', minute);

    // ✅ Check if local time is Mon–Fri AND between 11:00–16:59
    if (hour >= 11 && hour < 17 && weekday >= 1 && weekday <= 5) {
      return m.toDate(); // ✅ slot is valid
    }

    // ❌ Not valid → advance to next weekday 11:00
    do {
      local.add(1, 'day');
    } while (local.day() === 0 || local.day() === 6); // skip weekends

    local.hour(11).minute(0).second(0).millisecond(0);

    // Convert back to UTC for next loop iteration
    m = moment.tz(local.format('YYYY-MM-DDTHH:mm:ss'), tz).utc();
  }
}

/**
 * Simple delay helper
 */
export const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Retryable POST request to the scheduling API
 */
export async function sendWithRetry(url, token, payload, retries = 3) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      console.log(`→ [try ${attempt}] POST ${url}`, payload);

      const res = await fetch(url ?? '/api/schedule', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      console.log(`← [try ${attempt}] status ${res.status}`);

      if (res.status !== 429) return res; // Success or fatal error
    } catch (err) {
      console.error(`✖ fetch failed (try ${attempt})`, err);
      if (attempt === retries) throw err;
    }

    await delay((attempt + 1) * 2000); // exponential backoff
  }

  return { ok: false, status: 429 };
}

/**
 * Downloads a sample CSV schedule
 */
export function downloadSample(filename = 'sample_schedule.csv') {
  const rows = [
    ['name', 'email', 'number', 'url'],
    ['John Doe', 'john@example.com', '+15551234567', 'https://example.com'],
    ['Jane Smith', 'jane@domain.com', '+15559876543', 'https://demo.com'],
    ['Bob Lee', 'bob@site.com', '+15551231234', 'https://example.org'],
  ];

  const csv = rows.map((r) => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);

  const a = Object.assign(document.createElement('a'), {
    href: url,
    download: filename,
  });

  a.click();
  URL.revokeObjectURL(url);
}
