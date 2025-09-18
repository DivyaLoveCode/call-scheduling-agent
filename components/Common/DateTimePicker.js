'use client';

import CustomDatePicker from './CustomDatePicker';
import { setHours, setMinutes } from 'date-fns';

export default function DateTimePicker({ value, onChange, min }) {
  const parsedValue = value ? new Date(value) : null;
  const minDate = min ? new Date(min) : null;

  return (
    <div>
      <label className="block mb-1 font-medium">Date</label>
      <CustomDatePicker
        selected={parsedValue}
        onChange={date => {
          if (!date) return;
          const iso = date.toISOString().slice(0, 16);
          onChange(iso);
        }}
        showTimeSelect
        timeIntervals={15}
        dateFormat="yyyy-MM-dd HH:mm"
        minDate={minDate}
        minTime={minDate ? setHours(setMinutes(new Date(minDate), 0), 0) : null}
        maxTime={setHours(setMinutes(new Date(), 59), 23)}
        placeholderText="Select date and time"
      />
    </div>
  );
}
