export const TZ_ALIAS = {
  'US/Eastern': 'US/Eastern',
  'US/Central': 'US/Central',
  'US/Mountain': 'US/Mountain',
  'US/Pacific': 'US/Pacific',
  'US/Alaska': 'US/Alaska',
  'US/Hawaii': 'US/Hawaii',
  'US/Arizona': 'US/Arizona',
  'US/Indiana-Starke': 'US/Indiana-Starke',
  'UTC': 'UTC',
  'Etc/GMT': 'Etc/GMT',
  'Etc/GMT+1': 'Etc/GMT+1',
  'Etc/GMT-1': 'Etc/GMT-1',
  'Etc/GMT+5': 'Etc/GMT+5',
  'Etc/GMT-5': 'Etc/GMT-5',
};

export function normaliseTz(tz) {
  return TZ_ALIAS[tz] ?? tz;
}
