// lib/timezones.js
export const timezoneOptions = {
  US: [
    'US/Eastern', 'US/Central', 'US/Mountain', 'US/Pacific',
    'US/Alaska', 'US/Hawaii', 'US/Arizona', 'US/Indiana-Starke'
  ],
  America: [
    'America/New_York', 'America/Chicago', 'America/Denver',
    'America/Los_Angeles', 'America/Toronto', 'America/Vancouver',
    'America/Mexico_City', 'America/Sao_Paulo', 'America/Bogota',
    'America/Argentina/Buenos_Aires'
  ],
  Europe: [
    'Europe/London', 'Europe/Paris', 'Europe/Berlin', 'Europe/Madrid',
    'Europe/Rome', 'Europe/Moscow', 'Europe/Warsaw', 'Europe/Istanbul',
    'Europe/Zurich'
  ],
  Asia: [
    'Asia/Kolkata', 'Asia/Tokyo', 'Asia/Shanghai', 'Asia/Singapore',
    'Asia/Dubai', 'Asia/Hong_Kong', 'Asia/Seoul', 'Asia/Manila',
    'Asia/Jakarta', 'Asia/Bangkok', 'Asia/Kathmandu'
  ],
  Africa: [
    'Africa/Lagos', 'Africa/Cairo', 'Africa/Johannesburg', 'Africa/Nairobi',
    'Africa/Algiers', 'Africa/Accra', 'Africa/Casablanca'
  ],
  Australia: [
    'Australia/Sydney', 'Australia/Melbourne', 'Australia/Brisbane',
    'Australia/Perth', 'Australia/Adelaide', 'Australia/Darwin'
  ],
  Pacific: [
    'Pacific/Auckland', 'Pacific/Fiji', 'Pacific/Guam',
    'Pacific/Honolulu', 'Pacific/Tahiti'
  ],
  UTC: [
    'UTC', 'Etc/GMT', 'Etc/GMT+1', 'Etc/GMT-1', 'Etc/GMT+5', 'Etc/GMT-5'
  ]
};

export function getUTCOffsetLabel(zone) {
  try {
    const now       = new Date();
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone:     zone,
      timeZoneName: 'shortOffset'
    });
    const parts  = formatter.formatToParts(now);
    const offset = parts.find(p => p.type === 'timeZoneName')
                       ?.value.replace('GMT', 'UTC');
    return offset || 'UTC';
  } catch {
    return 'UTC';
  }
}


export default timezoneOptions;


