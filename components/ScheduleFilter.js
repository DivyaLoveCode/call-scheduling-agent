'use client';
import React from 'react';

export default function ScheduleFilter({
  filterType, setFilter,
  from, setFrom,
  to, setTo,
  date, setDate,
  status, setStatus,
  onApply
}) {
  return (
    <div className="flex flex-col md:flex-wrap md:flex-row items-end gap-4 mb-6">{/*flex flex-wrap items-end gap-4 mb-6*/} 
      {/* Filter Type Dropdown */}
      <div>
        <label className="block mb-1 font-medium">Filter Type</label>
        <select
          value={filterType}
          onChange={(e) => setFilter(e.target.value)}
          className="border border-orange-400 bg-orange-50 py-2 px-6 rounded min-w-[200px]"
        >
          <option value="all">All</option>
          <option value="between">Between Dates</option>
          <option value="date">Specific Date</option>
          <option value="status">Status</option>
        </select>
      </div>

      {/* Date Filters */}
      {filterType === 'between' && (
        <>
          <DateInput label="From" value={from} onChange={setFrom} />
          <DateInput label="To" value={to} onChange={setTo} />
        </>
      )}
      {filterType === 'date' && (
        <DateInput label="Date" value={date} onChange={setDate} />
      )}

      {/* Status Filter */}
      {filterType === 'status' && (
        <div>
          <label className="block mb-1 font-medium">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border border-orange-400 bg-orange-50 p-2 rounded min-w-[140px]"
          >
            <option value="">— Select —</option>
            <option value="Success">Success</option>
            <option value="Failed">Failed</option>
          </select>
        </div>
      )}

      {/* Apply Filter Button */}
      <button
        onClick={onApply}
        className="px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-500"
      >
        Apply Filter
      </button>
    </div>
  );
}

function DateInput({ label, value, onChange }) {
  return (
    <div>
      <label className="block mb-1 font-medium">{label}</label>
      <input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="border border-orange-400 bg-orange-50 p-2 rounded"
      />
    </div>
  );
}
