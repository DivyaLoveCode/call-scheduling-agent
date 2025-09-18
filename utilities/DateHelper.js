/* utilities/DateHelper.js */
import moment from 'moment';

/* ------------------------------------------------------------------ */
/* Internal helper                                                    */
/* ------------------------------------------------------------------ */

/**
 * Attempt to parse a value using ISO-8601 first,
 * then a list of backend formats we actually receive.
 * Returns a Moment or `null` if parsing fails.
 */
function parseDateFlexible(value) {
  if (!value) return null;

  // Accept native Date / epoch
  if (value instanceof Date || typeof value === 'number') {
    const m = moment(value);
    return m.isValid() ? m : null;
  }

  // Try strict ISO first
  if (moment(value, moment.ISO_8601, true).isValid()) {
    return moment(value);
  }

  // Fallback formats we know the backend returns
  const KNOWN_FORMATS = [
    'M/D/YYYY, h:mm:ss A',     // e.g. "7/17/2025, 11:12:00 AM"
    'YYYY-MM-DD HH:mm:ss',     // e.g. "2025-07-17 05:42:00"
    'YYYY-MM-DD',              // date only
    'HH:mm',                   // time only
  ];

  const parsed = moment(value, KNOWN_FORMATS, true);
  return parsed.isValid() ? parsed : null;
}

/* ------------------------------------------------------------------ */
/*   Year / month helpers                                             */
/* ------------------------------------------------------------------ */

export function createDate(year, month, asString = false) {
  const y = Number(year);
  const m = Number(month);
  if (!Number.isInteger(y) || y < 0 || !Number.isInteger(m) || m < 1 || m > 12)
    return '';

  const d = moment({ year: y, month: m - 1, day: 1 });
  return asString ? d.format('YYYY-MM-DD') : d.toDate();
}

export const getCurrentYear  = ()       => moment().year();
export const getCurrentMonth = (fmt='MM') => moment().format(fmt);

export function getMonthName(month, fmt = 'MMMM') {
  const m = Number(month);
  return Number.isInteger(m) && m >= 1 && m <= 12
    ? moment().month(m - 1).format(fmt)
    : '';
}

/* ------------------------------------------------------------------ */
/*   Generic date / time formatters                                   */
/* ------------------------------------------------------------------ */

export function getDate(value, fmt = 'DD-MM-YYYY') {
  const m = parseDateFlexible(value);
  return m ? m.format(fmt) : '';
}

export function setDate(value, fmt = 'YYYY-MM-DD') {
  return getDate(value, fmt);
}

export function getTime(value, fmt = 'hh:mm A') {
  const m = parseDateFlexible(value);
  return m ? m.format(fmt) : '';
}

export function setTime(value, fmt = 'HH:mm') {
  return getTime(value, fmt);
}

/* ---- Date-Time (24h) -------------------------------------------- */

export function getDateTime(value, fmt = 'DD-MM-YYYY HH:mm:ss') {
  const m = parseDateFlexible(value);
  return m ? m.format(fmt) : '';
}

/* ---- Date-Time setters kept for API parity ---------------------- */

export function setDateTime(value, fmt = 'YYYY-MM-DD HH:mm:ss') {
  return getDateTime(value, fmt);
}

/* ---- 12-hour variants ------------------------------------------ */

export function getDateTime12(value, fmt = 'DD-MM-YYYY hh:mm A') {
  return getDateTime(value, fmt);
}

export function setDateTime12(value, fmt = 'YYYY-MM-DD hh:mm A') {
  return getDateTime(value, fmt);
}

/* ------------------------------------------------------------------ */
/*   Misc utilities                                                   */
/* ------------------------------------------------------------------ */

export const toDate = (value) => {
  const m = parseDateFlexible(value);
  return m ? m.toDate() : '';
};

export function getNumberOfDays(start, end) {
  const s = parseDateFlexible(start);
  const e = parseDateFlexible(end);
  return s && e ? e.diff(s, 'days') : 0;
}

export function getDatesBetween(start, end) {
  const s = parseDateFlexible(start);
  const e = parseDateFlexible(end);
  if (!s || !e) return [];

  const dates = [];
  const ptr   = s.clone();
  while (ptr.isSameOrBefore(e)) {
    dates.push(ptr.format('YYYY-MM-DD'));
    ptr.add(1, 'days');
  }
  return dates;
}

export function getHourFromMinute(total, mode = 'number') {
  if (total == null) return 0;
  const hours    = Math.floor(Number(total) / 60);
  const minutes  = Math.round(Number(total)) % 60;

  if (mode === 'label') return `${hours} h ${minutes} min`;
  return `${hours}.${minutes}`;
}

export function getDatesInMonth(year, month) {
  const start = moment(`${year}-${month}`, 'YYYY-MM').startOf('month');
  const end   = start.clone().endOf('month');

  const res = [];
  const ptr = start.clone();
  while (ptr.isSameOrBefore(end)) {
    res.push(ptr.format('YYYY-MM-DD'));
    ptr.add(1, 'days');
  }
  return res;
}

export function isFutureDate(value, today = moment(), formats = null) {
  const fmt = formats || ['YYYY-MM-DD', 'DD-MM-YYYY'];
  const d   = moment(value, fmt, true).startOf('day');
  const now = moment(today).startOf('day');
  return d.isValid() && d.isAfter(now);
}

export function isHoliday(value, fmt = 'YYYY-MM-DD') {
  const d = moment(value, fmt, true);
  return d.isValid() && [0, 6].includes(d.day()); // Sun = 0, Sat = 6
}

export const getYesterdayDate = () => moment().subtract(1, 'day').startOf('day');


export function convertMinutesToHoursAndMinutes(min) {
  const h  = Math.floor(min / 60);
  const mm = Math.round(min % 60);
  return `${h} hr ${mm} min`;
}

export function getCurrentDayAndTime(ts) {
  const d = parseDateFlexible(ts);
  if (!d) return '';
  return `${d.format('ddd')} ${d.format('hh:mm A')}`;
}

export function convertMinutesToHours(min) {
  return min >= 60 ? `${Math.floor(min / 60)} hr` : `${min} min`;
}

export function getFirstDayOfCurrentMonth(fmt) {
  const d = moment().startOf('month');
  return fmt ? d.format(fmt) : d.toDate();
}

export const toHHMM = (hms = '') => {
  const [hh = '', mm = ''] = hms.split(':');
  return hh && mm ? `${hh}:${mm}` : '';
};
