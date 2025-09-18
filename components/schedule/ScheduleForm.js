'use client';
import Select from 'react-select';
import CustomDatePicker from '@components/Common/CustomDatePicker';
import StyledInput from '@components/StyledInput';
import { useState, useCallback } from 'react';
import * as XLSX from 'xlsx';
import { cleanAndFormatNumber } from '@utils/cleanAndFormatNumber';
/* pull the raw list + helper */
import timezoneOptions, { getUTCOffsetLabel } from '@lib/timezones';
import { normaliseTz } from '@lib/tz-aliases';
import { downloadSample } from '@lib/schedule-helpers';

/* convert into react-select’s grouped format once */
const timezoneGroupedOptions = Object.entries(timezoneOptions).map(
  ([region, zones]) => ({
    label: region,
    options: zones.map(z => ({
      label: `${z} (${getUTCOffsetLabel(z)})`,
      value: z
    }))
  })
);

export default function ScheduleForm({
  date, setDate,
  timezone, setTimezone,
   fileInputRef,
    onUpload,
  onPreviewSubmit
}) {
  /* safe value for the Select */
 
  const selectedTZ =
    timezoneGroupedOptions
      .flatMap(g => g.options)
      .find(opt => opt.value === timezone) || null;

    


  return (
   <form onSubmit={onPreviewSubmit} className="w-full mb-6 px-4 text-[15px]">
  <div className="flex flex-wrap items-end gap-4 justify-between">

    {/* Date Field */}
    <div className="flex flex-col flex-1 min-w-[220px]">
      <label className="text-sm font-medium mb-1">
        Date&nbsp;
        {timezone && (
          <span className="text-xs text-gray-500 align-middle">
            ({timezone})
          </span>
        )}
      </label>
      <CustomDatePicker
        selected={date}
        onChange={(val) => setDate(val)}
        // showTimeSelect
        timeFormat="HH:mm"
        timeCaption="Time"
        dateFormat="yyyy-MM-dd h:mm aa"
        minDate={new Date()}
        timeZone={timezone || Intl.DateTimeFormat().resolvedOptions().timeZone}
        placeholderText="Select date and time"
        required
        customInput={<StyledInput />}
        showTimeInput
        
      />
    </div>

    {/* Timezone */}
    <div className="flex flex-col flex-1 min-w-[220px]">
      <label className="text-sm font-medium mb-1">Timezone</label>
      <Select
       value={selectedTZ}

        onChange={(option) => {
    const userSelectedTz = option?.value ?? '';
    const safeTz = normaliseTz(userSelectedTz);
    setTimezone(safeTz);
  }}

        options={timezoneGroupedOptions}
        placeholder="Select timezone"
        className="w-full"
        classNamePrefix="react-select"
        isSearchable
        styles={{
          control: (base, state) => ({
  ...base,
  height: 42,
  minHeight: 42,
  borderRadius: 14,
  borderWidth: '2px',           // Ensure thickness is explicitly set
  borderStyle: 'solid',    
  borderColor: '#fdba74',
  paddingLeft: '12px',
  paddingRight: '12px',
  fontSize: '0.875rem',
  boxShadow: state.isFocused ? '0 0 0 2px #fdba74' : 'none',
  '&:hover': {
    borderColor: '#fdba74',
  },
}),

          valueContainer: (base) => ({
            ...base,
            height: 42,
             
            padding: '0 8px',
          }),
          input: (base) => ({
            ...base,
            margin: 0,
            padding: 0,
          }),
        }}
      />
    </div>

    {/* File Upload */}
    <div className="flex flex-col flex-1 min-w-[220px]">
      <label className="text-sm font-medium mb-1">
        Upload File
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            downloadSample();
          }}
          className="ml-30 text-orange-600 hover:underline text-xs font-normal"
        >
          (Download Sample)
        </a>
      </label>
      <input
        type="file"
        accept=".csv,.txt,.xls,.xlsx"
        onChange={onUpload}
        ref={fileInputRef}
        className="w-full h-[42px] px-3 py-2 border-2 border-orange-300 rounded-lg text-sm"
        required
      />
    </div>

    {/* Submit Button */}
    <div className="flex flex-col flex-shrink-0 min-w-[150px]">
      <label className="text-sm font-medium mb-1 invisible">Submit</label>
      <button
        type="submit"
        className="w-full h-[42px] px-3 text-white font-medium rounded-full text-sm bg-[#f6881f] hover:bg-[#e67a12] transition-colors "
         
      >
        Submit
      </button>
    </div>
  </div>
</form>

  );
}
