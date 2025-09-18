// lib/server-queries.js
// ▸ used only from server components / route-handlers
// ▸ fetches one paginated page of schedule rows for SEO + SSR

'use server';                                    // optional but explicit
import qs from 'querystring';
import { headers, cookies } from 'next/headers'; // ⬅️  both are async now

/**
 * @param {object} opts
 * @param {number} opts.page   – 1-based page index
 * @param {number} opts.limit  – items per page
 * @param {object} [opts.rest] – any extra query filters (type, from, to, …)
 * @returns {Promise<{ rows: any[]; totalCount: number }>}
 */
export async function fetchScheduleRows({ page, limit, ...rest }) {
  /* build query-string ------------------------------------------------ */
  const query = qs.stringify({ page, limit, ...rest });

  /* 1️⃣  resolve absolute origin (http://localhost:3001 or https://site) */
  const hdrs     = await headers();                // <- await!
  const host     = hdrs.get('host');               // e.g. localhost:3001
  const protocol = host?.startsWith('localhost') ? 'http' : 'https';
  const baseURL  = `${protocol}://${host}`;

  /* 2️⃣  (optional) forward cookies so the internal API sees the session */
  const ck        = await cookies();               // <- await!
  const cookieHdr = ck
    .getAll()
    .map(c => `${c.name}=${c.value}`)
    .join('; ');                                   // empty string if none

  /* 3️⃣  make the request to your API route --------------------------- */
  const res = await fetch(`${baseURL}/api/schedule/view?${query}`, {
    headers: cookieHdr ? { cookie: cookieHdr } : undefined
  });

  if (!res.ok) throw new Error('Failed to fetch schedule rows');

  /* 4️⃣  { rows, totalCount } – exactly what ViewSchedule expects */
  return res.json();
}
