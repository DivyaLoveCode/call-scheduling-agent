'use client';
import { useState } from 'react';
import { useSession } from 'next-auth/react';
import useSettings           from '@hooks/useSettings';
import useScheduleUpload     from '@hooks/useScheduleUpload';
import useScheduleValidation from '@hooks/useScheduleValidation';
import usePreviewSubmit      from '@hooks/usePreviewSubmit';
import useScheduleRunner     from '@hooks/useScheduleRunner';
import { normaliseTz } from '@lib/tz-aliases';
import ScheduleForm         from '@components/schedule/ScheduleForm';
import SchedulePreviewPanel from '@components/schedule/SchedulePreviewPanel';
import Pagination      from '@components/Common/pagination';
import { useMemo } from 'react';

export default function SchedulePage() {
  /* ---- session + settings ---- */
  const { data: session, status } = useSession();
  const { apiURL, assistantId, phoneNumberId, authToken } = useSettings();

  /* ---- local state ---- */
  const [date,      setDate]      = useState(null);
  const [timezone,  setTimezone]  = useState('');
  const [showTable, setShowTable] = useState(false);
  const [running,   setRunning]   = useState(false);
  const [resultList, setResultList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const PAGE_SIZE = 20;

  
  
  /* ---- file upload hook ---- */
  const {
    fileData, handleFileUpload, fileInputRef, resetUpload,
  } = useScheduleUpload();

  /* ---- validation + preview ---- */
  const { validateFields } = useScheduleValidation({ date, timezone, fileData });
  const handlePreviewSubmit = usePreviewSubmit(validateFields, setShowTable);
 const filteredRows = fileData.filter(
  r => r?.name && r?.email && r?.number && r?.url
);

// ✅ UseMemo here to avoid recalculating on every render
const paginatedData = useMemo(() => {
  return filteredRows.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );
}, [filteredRows, currentPage, PAGE_SIZE]); // Include PAGE_SIZE



if (filteredRows.length !== fileData.length) {
  console.warn(`⚠️ Skipped ${fileData.length - filteredRows.length} incomplete row(s)`);
}
  /* ---- schedule runner ---- */
  const handleSchedule = useScheduleRunner({
    rows: fileData,
    date,
    timezone: normaliseTz(timezone), 
    apiUrl: apiURL,
    authToken,
    assistantId,
    phoneNumberId,
    setRunning,
    onFinish: (okCnt, results) => {
      setResultList(results.map(r => ({
        name  : r.name,
        status: r.ok ? 'Success' : 'Failed',
      })));
      alert(`✅ Schedule sent for ${okCnt} of ${results.length} rows.`);
      setDate(null);
      setTimezone('');
      resetUpload();
      setShowTable(false);
    },
  });
  // Step 2: Create a safe wrapper function around it
const handleScheduleClick = async () => {
  console.log('📍 Schedule button clicked');

  if (!authToken || !assistantId || !phoneNumberId) {
    alert('Missing required scheduling configuration.');
    return;
  }

  if (!Array.isArray(fileData)) {
    console.error('❌ fileData is not an array:', fileData);
    alert('Internal error: file data not iterable.');
    return;
  }

  if (!fileData.length) {
    alert('❌ No rows to schedule');
    return;
  }
 if (!(date instanceof Date) || isNaN(date.getTime())) {
    alert('❌ Select a valid future date/time');
    return;
  }

  if (date < new Date()) {
    alert('❌ Date/time must be in the future');
    return;
  }

  console.log('📋 Scheduling rows:', fileData);

  await handleSchedule(); // ✅ now call the actual runner
};
  /* ---- guards ---- */
  if (status === 'loading') return <p className="text-center">Loading…</p>;
  if (!session) {
    return <p className="text-center text-red-500 font-semibold">Access Denied. Please log in.</p>;
  }

  /* ---- UI ---- */
  return (
    <div className="min-h-screen p-6 bg-gray-50 text-black">
      <h1 className="text-xl font-bold mb-6 text-center">Create Schedule</h1>

      <ScheduleForm
        date={date}            setDate={setDate}
        timezone={timezone}    setTimezone={setTimezone}
        onUpload={handleFileUpload}  fileInputRef={fileInputRef}
        onPreviewSubmit={handlePreviewSubmit}
      />

    {showTable && (
  <div className="w-full flex flex-col justify-center">
    {filteredRows.length === 0 ? (
      <p className="text-center">No results found.</p>
    ) : (
      <>
        <SchedulePreviewPanel
          rows={paginatedData}
          resultStatus={resultList}
          isScheduling={running}
          onScheduleClick={handleScheduleClick}
          date={date}
          timezone={timezone}
        />
        <div className="mt-6">
          <Pagination
            currentPage={currentPage}
            totalCount={filteredRows.length}
            itemsPerPage={PAGE_SIZE}
            onPageChange={setCurrentPage}
          />
        </div>
      </>
    )}
  </div>
)}

    </div>
  );
}
/* <SchedulePreviewPanel
  rows={fileData}
  resultStatus={resultList}
  isScheduling={running}
  onScheduleClick={handleScheduleClick} // use wrapper instead of raw runner
  date={date} 
  timezone={timezone}
/>*/