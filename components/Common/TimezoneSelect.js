'use client';
import { normaliseTz } from '@lib/tz-aliases';
import Select from 'react-select';
import { timezoneOptions, getUTCOffsetLabel } from '@lib/timezones';

const tzGroups = Object.entries(timezoneOptions).map(([region, zones]) => ({
  label: region,
  options: zones.map(z => ({
    label: `${z} (${getUTCOffsetLabel(z)})`,
    value: z,
  })),
}));

const reactSelectStyles = {
  control: (base, state) => ({
    ...base,
    height: '2.5rem', // h-10
    minHeight: '2.5rem',
    borderRadius: '9999px', // fully rounded (rounded-full)
     borderWidth: '2px',
    borderColor: '#fdba74', // border-blue-300
    borderStyle: 'solid',
    backgroundColor: 'white',
    paddingLeft: '0.75rem', // px-4 left
    paddingRight: '0.75rem',
    boxShadow: state.isFocused ? '0 0 0 2px rgba(239, 155, 53, 0.5)' : 'none', // ring-2 ring-blue-400
    '&:hover': {
      borderColor: '#fdba74', // hover:border-blue-400
    },
  }),
  valueContainer: base => ({
    ...base,
    padding: '0',
    fontSize: '0.875rem',
  }),
  input: base => ({
    ...base,
    margin: 0,
    padding: 0,
    fontSize: '0.875rem',
  }),
  placeholder: base => ({
    ...base,
    fontSize: '0.875rem',
    color: '#6b7280', // text-gray-500
  }),
  singleValue: base => ({
    ...base,
    fontSize: '0.875rem',
    color: '#1f2937', // text-gray-800
  }),
  menu: base => ({
    ...base,
    marginTop: '0.25rem',
    borderRadius: '0.5rem',
    zIndex: 50,
  }),
  option: (base, { isFocused, isSelected }) => ({
    ...base,
    fontSize: '0.875rem',
    cursor: 'pointer',
    backgroundColor: isSelected
      ? '#dbeafe' // blue-100
      : isFocused
      ? '#f3f4f6' // gray-100
      : 'white',
    color: isSelected ? '#1d4ed8' : '#111827', // blue-700 / gray-900
  }),
};

export default function TimezoneSelect({ value, onChange }) {
  const selected =
    tzGroups.flatMap(g => g.options).find(o => o.value === value) || null;

  return (
    <Select
      instanceId="tz-picker"
      inputId="tz-picker-input"
      value={selected}
       onChange={(opt) => {
    const userSelectedTz = opt?.value ?? '';
    const safeTz = normaliseTz(userSelectedTz);
    onChange(safeTz); // send IANA-safe timezone
  }}
      options={tzGroups}
      placeholder="Select a timezone"
      isSearchable
      className="w-full"
      styles={reactSelectStyles}
    />
  );
}
