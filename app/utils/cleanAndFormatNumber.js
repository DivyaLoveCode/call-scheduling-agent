// app/utils/formatNumber.js
export function cleanAndFormatNumber(number) {
  try {
    // Strip quotes, trim whitespace, and remove extensions like ext1234
    number = String(number).trim().replace(/^['"]+|['"]+$/g, '');
    number = number.replace(/(ext|x|extension)\s*\d+/gi, '').trim();

    // Remove all non-digit characters
    let digits = number.replace(/\D/g, '');

    // If it's a 10-digit number (US), prepend +1
    if (digits.length === 10) {
      return `+1${digits}`;
    }

    // If it starts with 1 and is 11 digits, assume it's already US-formatted, just add +
    if (digits.length === 11 && digits.startsWith('1')) {
      return `+${digits}`;
    }

    // If it's any other format, just add +
    return `+${digits}`;
  } catch {
    return number ?? '';
  }
}


/*export function cleanAndFormatNumber(number) {
  try {
    number = String(number).trim().replace(/^['"]+|['"]+$/g, '');
    number = number.replace(/(ext|x|extension)\s*\d+/i, '').trim();
    const digits = number.replace(/\D/g, '');

    if (digits.length === 10) {
      return `+1 (${digits.slice(0, 3)}) ${digits.slice(3, 6)} ${digits.slice(6)}`;
    } else if (digits.length === 11 && digits.startsWith('1')) {
      return `+1 (${digits.slice(1, 4)}) ${digits.slice(4, 7)} ${digits.slice(7)}`;
    } else if (digits.length > 11 && digits.startsWith('1')) {
      return `+1 (${digits.slice(-10, -7)}) ${digits.slice(-7, -4)} ${digits.slice(-4)}`;
    }
    return `+${digits}`;
  } catch {
    return number ?? '';
  }
}*/
