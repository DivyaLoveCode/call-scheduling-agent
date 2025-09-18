import moment from "moment-timezone";

// Aneesh Start

export function createDate(year, month, format) {
  // Convert inputs to integers
  // console.log(month, "month initial");
  year = parseInt(year, 10);
  month = parseInt(month, 10);
  // console.log(month, "parsed");
  // Validate inputs
  // console.log(year, Number.isInteger(year), "year");
  // console.log(month, "month");
  if (!Number.isInteger(year) || year < 0) {
    return "";
  }

  if (!Number.isInteger(month) || month < 1 || month > 12) {
    return "";
  }

  // Create the date
  const date = moment({ year, month: month - 1, day: 1 }); // month is zero-based in moment.js
  // console.log(date, "date");
  if (format) {
    // Return the formatted date
    return date.format("YYYY-MM-DD");
  } else {
    return toDate(date);
  }
}

export function getLocalDateRangeStrings(date) {
  const start = moment(date).startOf('day').format('YYYY-MM-DD HH:mm:ss');
  const end = moment(date).endOf('day').format('YYYY-MM-DD HH:mm:ss');
  return { start, end };
}

export function getCurrentYear() {
  return moment().year();
}

export function getCurrentMonth(format) {
  const Format = format || "MM";
  return moment().format(Format);
}

export function getMonthName(month, format = "MMMM") {
  // Convert input to integer
  month = parseInt(month, 10);

  // Validate input
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    return "";
  }

  // Create a date with the given month and get the month name
  const Format = format || "MMMM";
  return moment()
    .month(month - 1)
    .format(Format);
}

export function getDate(date, format) {
  if (date && moment(date).isValid()) {
    const Format = format || "DD-MM-YYYY";
    return moment(date).format(Format);
  } else {
    return "";
  }
}

export function setDate(date, format = 'YYYY-MM-DD') {
  if (!date) return '';

  const d = moment(date);
  if (!d.isValid()) return '';

  const pad = (n) => n.toString().padStart(2, '0');
  const yyyy = d.year();
  const mm = pad(d.month() + 1);
  const dd = pad(d.date());

  switch (format) {
    case 'YYYY-MM-DD':
      return `${yyyy}-${mm}-${dd}`;
    case 'DD-MM-YYYY':
      return `${dd}-${mm}-${yyyy}`;
    case 'MM-DD-YYYY':
      return `${mm}-${dd}-${yyyy}`;
    default:
      return d.format(format); // fallback to moment formatting if needed
  }
}


/*export function setDate(date, format) {
  if (date && moment(date).isValid()) {
    const Format = format || "YYYY-MM-DD";
    return moment(date).format(Format);
  } else {
    return "";
  }
}*/

export function getDateTime(value, format = 'DD-MM-YYYY HH:mm:ss') {
  if (!value) return '—';

  // ✅ If it's a valid ISO string or Date object
  if (moment(value).isValid()) {
    return moment(value).format(format);
  }

  // ✅ Fallback: if it's already a string like '21-07-2025 14:33:00'
  if (typeof value === 'string') {
    const parts = value.split(' ');
    if (parts.length === 2) {
      const [date, time] = parts;
      const [d, m, y] = date.split('-');
      if (d.length === 2 && m.length === 2 && y.length === 4) {
        return `${d}-${m}-${y} ${time}`;
      }
    }
  }

  return '—';
}

export function getDateTime12(date, format) {
  if (date && moment(date).isValid()) {
    const Format = format || "DD-MM-YYYY hh:mm A";
    return moment(date).format(Format);
  } else {
    return "";
  }
}

export function setDateTime(date, format) {
  if (date && moment(date).isValid()) {
    const Format = format || "YYYY-MM-DD HH:mm:ss";
    return moment(date).format(Format);
  } else {
    return "";
  }
}

export function toDate(date) {
  // To get a copy of the native Date object
  if (date && moment(date).isValid()) {
    return moment(date).toDate();
  } else {
    return "";
  }
}

export function getNumberOfDays(startDate, endDate) {
  if (
    startDate &&
    moment(startDate).isValid() &&
    endDate &&
    moment(endDate).isValid()
  ) {
    const start = moment(startDate);
    const end = moment(endDate);
    return end.diff(start, "days");
  } else {
    return 0;
  }
}

export function getDatesBetween(startDate, endDate) {
  if (
    startDate &&
    moment(startDate).isValid() &&
    endDate &&
    moment(endDate).isValid()
  ) {
    const start = moment(startDate);
    const end = moment(endDate);
    const dates = [];

    while (start <= end) {
      dates.push(start.format("YYYY-MM-DD"));
      start.add(1, "days");
    }

    return dates;
  } else {
    return [];
  }
}

export const getHourFromMinute = (totalMinutes, type = "number") => {
  if (totalMinutes === undefined || totalMinutes === null) {
    // throw new Error("totalMinutes is a required parameter");
    return 0;
  }

  const hours = Math.floor(Number(totalMinutes) / 60);
  const minutes = Math.round(Number(totalMinutes)) % 60;

  switch (type) {
    case "number":
      return `${hours}.${minutes}`;
    case "label":
      return `${hours} h ${minutes} min`;
    default:
      return hours.minutes;
  }
};

export const getDatesInMonth = (year, month) => {
  const dates = [];
  const startDate = moment(`${year}-${month}`, "YYYY-MM").startOf("month");
  const endDate = moment(`${year}-${month}`, "YYYY-MM").endOf("month");

  let date = startDate.clone();
  while (date.isSameOrBefore(endDate)) {
    dates.push(date.format("YYYY-MM-DD"));
    date.add(1, "days");
  }
  // console.log(year, "year");
  // console.log(month, "month");
  // console.log(dates, "dates");
  return dates;
};

/**
 * Checks if the given date is in the future.
 *
 * @param {string|Date|number} dateInput - The date to check (string, Date, or timestamp).
 * @param {string|Date|number} [currentDate] - Optional current date (default is today).
 * @param {string[]} [allowedFormats] - Optional list of allowed formats for parsing strings.
 * @returns {boolean} - True if the date is in the future, false otherwise.
 */
export function isFutureDate(dateInput, currentDate, allowedFormats = null) {
  // Define default formats if not provided
  const defaultFormats = ["YYYY-MM-DD", "DD-MM-YYYY"];
  const formatsToUse = allowedFormats || defaultFormats;

  // Parse the input date
  const inputDate = moment(dateInput, formatsToUse, true).startOf("day");
  // console.log(moment(dateInput, formatsToUse, true));
  const today = currentDate
    ? moment(currentDate, formatsToUse, true).startOf("day")
    : moment().startOf("day");

  // Validate the input date
  if (!inputDate.isValid()) {
    return false;
  }

  return inputDate.isAfter(today);
}

/**
 * Checks if a given date is a holiday (Saturday or Sunday).
 * @param {string | Date} date - The date to check.
 * @param {string} [format="YYYY-MM-DD"] - The expected format of the input date. Defaults to 'YYYY-MM-DD'.
 * @returns {boolean} - Returns true if the date is a holiday, otherwise false.
 */
export function isHoliday(date, format = "YYYY-MM-DD") {
  // Validate and parse the date using the provided or default format
  const dateObject = moment(date, format, true); // Strict parsing with the format

  // If the date is invalid, return false
  if (!dateObject.isValid()) {
    return false;
  }

  // Get the day of the week (0 = Sunday, 6 = Saturday)
  const dayOfWeek = dateObject.day();

  // Return true for Saturday (6) or Sunday (0)
  return dayOfWeek === 0 || dayOfWeek === 6;
}

// Aneesh End

export function formatDateToCustomString(dateString) {
  const formattedDate = moment(dateString, "YYYY-MM-DD HH:mm:ss").format(
    "DD-MM-YYYY hh:mm A"
  );
  return formattedDate;
}

// convert minute to Hour

export function convertMinutesToHoursAndMinutes(minutes) {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = Math.round(minutes % 60);
  return `${hours} hr ${remainingMinutes} min`;
}

export function getCurrentDayAndTime(timestamp) {
  // Convert the timestamp string to a Date object
  const date = new Date(timestamp);

  // Get the day of the week (0 = Sunday, 1 = Monday, ..., 6 = Saturday)
  const dayOfWeek = date.getDay();

  // Get the name of the day using an array of day names
  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const dayName = daysOfWeek[dayOfWeek];

  // Get the hours, minutes, and AM/PM indicator
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const amPM = hours >= 12 ? "PM" : "AM";

  // Convert hours to 12-hour format
  hours = hours % 12 || 12;

  // Format the time
  const time = `${hours}:${minutes < 10 ? "0" : ""}${minutes} ${amPM}`;

  return `${dayName} ${time}`;
}

export function convertMinutesToHours(minutes) {
  if (minutes >= 60) {
    const hours = Math.floor(minutes / 60);
    return `${hours} `;
  } else {
    return `${minutes} min`;
  }
}

export function convertToUTC(dateTimeStr, timezone) {
  // Parse the date and time in the given timezone
  const timeInZone = moment.tz(dateTimeStr, "YYYY-MM-DD HH:mm:ss", timezone);

  // Convert time to UTC
  const utcTime = timeInZone.clone().utc();

  // Format the output
  return utcTime.format("YYYY-MM-DDTHH:mm:ss");
}

export function convertDateToUTC(dateStr, timezone) {
  // Parse the date and time in the given timezone
  const timeInZone = moment.tz(dateStr, "YYYY-MM-DD", timezone);

  // Convert time to UTC
  const utcTime = timeInZone.clone().utc();

  // Format the output
  return utcTime.format("YYYY-MM-DD");
}

export function convertTimeToUTC(TimeStr, timezone) {
  // Parse the date and time in the given timezone
  const timeInZone = moment.tz(TimeStr, "HH:mm:ss", timezone);

  // Convert time to UTC
  const utcTime = timeInZone.clone().utc();

  // Format the output
  return utcTime.format("YYYY-MM-DDTHH:mm:ss");
}

export const getUserTimeZone = () => {
  try {
    // Get the user's time zone from the browser
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch (error) {
    console.error("Error detecting time zone:", error);
    return "";
  }
};
export const getTimezoneCount = () => {
  return moment.tz.names().length;
};

export const getTimezones = () => {
  return moment.tz.names(); // Returns an array of timezone names
};

export const getTimezoneOffset = (timezone) => {
  return moment.tz(timezone).format("Z")
};


export function convertToTimezone(dateTimeStr, sourceTimezone, targetTimezone) {
  // Parse the date and time in the given source timezone
  const timeInSourceZone = moment.tz(dateTimeStr, "YYYY-MM-DD HH:mm:ss", sourceTimezone);

  // Convert time to the target timezone
  const timeInTargetZone = timeInSourceZone.clone().tz(targetTimezone);

  // Format the output
  return timeInTargetZone.format("YYYY-MM-DDTHH:mm:ss");
}


export function convertDateToTimezone(dateStr, sourceTimezone, targetTimezone) {
  // console.log(dateStr, sourceTimezone, targetTimezone,"dateStr, sourceTimezone, targetTimezone")
  // Parse the date  in the given source timezone
  const timeInSourceZone = moment.tz(dateStr, "YYYY-MM-DD", sourceTimezone);

  // Convert time to the target timezone
  const timeInTargetZone = timeInSourceZone.clone().tz(targetTimezone);

  // Format the output
  return timeInTargetZone.format("YYYY-MM-DD");
}
export function convertTimeToTimezone(TimeStr, sourceTimezone, targetTimezone) {
  // console.log(TimeStr, sourceTimezone, targetTimezone,"TimeStr, sourceTimezone, targetTimezone")
  // Parse the  time in the given source timezone
  const timeInSourceZone = moment.tz(TimeStr, "HH:mm:ss", sourceTimezone);

  // Convert time to the target timezone
  const timeInTargetZone = timeInSourceZone.clone().tz(targetTimezone);

  // Format the output
  return timeInTargetZone.format("HH:mm:ss");
}

export function formatTo12HourTime(time) {
  if (!time || typeof time !== "string") {
    console.error("Invalid time input:", time);
    return "Invalid Time";
  }

  const [hour, minute] = time.split(":").map(Number);
  
  // Ensure hour and minute are valid numbers
  if (isNaN(hour) || isNaN(minute) || hour < 0 || hour > 23 || minute < 0 || minute > 59) {
    console.error("Invalid time format:", time);
    return "Invalid Time";
  }

  const date = new Date();
  date.setHours(hour, minute, 0);

  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "numeric",
    hour12: true,
  }).format(date);
}

// Format time in hh:mm:ss AM/PMs
export function formatTime(time) {
  if (!time || typeof time !== "string") {
    console.error("Invalid time input:", time);
    return "Invalid Time";
  }

  const [hour, minute, second] = time.split(":").map(Number);

  // Validate hour, minute, and second
  if (
    isNaN(hour) || isNaN(minute) || isNaN(second) ||
    hour < 0 || hour > 23 || minute < 0 || minute > 59 || second < 0 || second > 59
  ) {
    console.error("Invalid time format:", time);
    return "Invalid Time";
  }

  const date = new Date();
  date.setHours(hour, minute, second);

  return new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(date);
}
