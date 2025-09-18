/* ---------------------------------------------------------------------
   app/(main)/dashboard/view-schedule/ViewScheduleClient.js
   ------------------------------------------------------------------ */
'use client';
import { useState, useEffect, useCallback ,useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

/* UI pieces */
import ScheduleFilter  from '@components/ScheduleFilter';
import ScheduleTable   from '@components/ScheduleTable';
import Pagination      from '@components/Common/pagination';

/* ------------------------------------------------------------------ */

const PAGE_SIZE = 10;


/* util → dd-mm-yyyy  → yyyy-mm-dd */
const ymd = (d) =>
  !d || /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : d.split('-').reverse().join('-');

/* helper: ensure every element is a finite number ------------------- */
const toIds = (arr) =>
  arr
    .map((x) => (typeof x === 'object' && x !== null ? x.id : x))
    .map(Number)
    .filter(Number.isFinite);

export default function ViewScheduleClient({
  initialRows  = [],
  initialTotal = 0,
}) {
  /* ── local state ─────────────────────────────────────────────── */
  const [rows,     setRows]     = useState(initialRows);
  const [total,    setTotal]    = useState(initialTotal);
  const [currentPage, setCurrentPage] = useState(1);
  const [selected, setSelected] = useState([]);        // will store raw table selection

  /* filter state */
  const [filterType, setFilter] = useState('all');
  const [from,       setFrom]   = useState('');
  const [to,         setTo]     = useState('');
  const [date,       setDate]   = useState('');
  const [status,     setStatus] = useState('');
  const selectedIds = useMemo(() => toIds(selected), [selected]);
 
   const router  = useRouter();
   const params  = useSearchParams();
  

useEffect(() => {
  const pageFromParams   = parseInt(params.get('page') || '1', 10);
  const typeFromParams   = params.get('type') || 'all';
  const statusFromParams = params.get('status') || '';
  const fromFromParams   = params.get('from') || '';
  const toFromParams     = params.get('to') || '';
 const dateFromParams = params.get('from') || '';


  // Set filter state based on URL
  setCurrentPage(pageFromParams);
  setFilter(typeFromParams);
  setStatus(statusFromParams);
  setFrom(fromFromParams);
  setTo(toFromParams);
 if (typeFromParams === 'date' && dateFromParams) {
  setDate(dateFromParams);
}


  // Build the query string manually
  const qs = new URLSearchParams({
    page: String(pageFromParams),
    limit: String(PAGE_SIZE),
    type: typeFromParams,
    from:
      typeFromParams === 'between'
        ? ymd(fromFromParams)
        : typeFromParams === 'date'
          ? ymd(dateFromParams)
          : '',
    to:     typeFromParams === 'between' ? ymd(toFromParams) : '',
    status: typeFromParams === 'status'  ? statusFromParams : '',
  });

  fetch(`/api/schedule/view?${qs.toString()}`)
    .then(res => res.json())
    .then(({ rows, totalCount }) => {
      setRows(rows);
      setTotal(totalCount);
    });
}, [params]); // ✅ FIXED: include `params` as dependency




   const goToReschedule = useCallback(() => {
    if (!selectedIds.length) return;
    const slug = selectedIds.join(',');              // e.g. "847,846,845"
    router.push(`/dashboard/reschedule/${encodeURIComponent(slug)}`);
    console.log('⏩ pushing to', `/dashboard/reschedule/${selectedIds.join(',')}`);

  }, [selectedIds, router]);
 
  /* helper: build query string from local filter state */
  const buildQS = useCallback(
    (page = '1') =>
      new URLSearchParams({
        page,
        limit: String(PAGE_SIZE),
        type: filterType,
        from:
          filterType === 'between'
            ? ymd(from)
            : filterType === 'date'
              ? ymd(date)
              : '',
        to:     filterType === 'between' ? ymd(to) : '',
        status: filterType === 'status'  ? status  : '',
      }),
    [filterType, from, to, date, status],
  );

  /* fetch rows whenever pagination _or_ filter changes */
const fetchRows = useCallback(
  async (page = params.get('page') || '1') => {
    const qs  = buildQS(page);
    const res = await fetch(`/api/schedule/view?${qs}`);
    const { rows, totalCount } = await res.json();
    setRows(rows);
    setTotal(totalCount);
  },
  [buildQS, params]   //  ⬅︎ dependency array
);


 const handlePageChange = (newPage) => {
  setCurrentPage(newPage);
  const newParams = buildQS(String(newPage));
  router.replace(`?${newParams.toString()}`, { scroll: false });
  fetchRows(String(newPage));
};

  /* 2️⃣  when user clicks “Apply filter” -------------------------- */
const applyFilter = () => {
  setCurrentPage(1);
  setSelected([]);
  const newParams = buildQS('1');
  router.replace(`?${newParams.toString()}`, { scroll: false });
  fetchRows('1');
};


  /* ── derived: clean numeric IDs for link / button state ───────── */

 
 

  /* ── UI ───────────────────────────────────────────────────────── */
return (
  <>
    {/* ░░░░ Filter bar + Reschedule button ░░░░ */}
    <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-4">
      <ScheduleFilter
        filterType={filterType} setFilter={setFilter}
        from={from} setFrom={setFrom}
        to={to} setTo={setTo}
        date={date} setDate={setDate}
        status={status} setStatus={setStatus}
        onApply={applyFilter}
      />

      <button
        onClick={goToReschedule}
        disabled={!selectedIds.length}
        className={`hidden md:inline-block ml-0 md:ml-4 px-6 py-2 rounded-full text-white ${
          selectedIds.length
            ? 'bg-green-600 hover:bg-green-500'
            : 'bg-gray-400 cursor-not-allowed'
        }`}
      >
        Reschedule
      </button>
    </div>

    {/* ░░░░ Table + pagination ░░░░ */}
    <div className="w-full overflow-x-auto rounded-md border border-gray-200">
      <div className="w-full overflow-x-auto">{/*min-w-[1024px]*/}
        {rows.length === 0 ? (
          <p className="text-center">No results found.</p>
        ) : (
          <>
            <ScheduleTable
              logs={rows}
              selected={selected}
              setSelected={setSelected}
            />

            <div className="mt-6">
              <Pagination
                totalCount={total}
                itemsPerPage={PAGE_SIZE}
                currentPage={currentPage}
                onPageChange={handlePageChange}
              />
            </div>

            <div className="mt-4 md:hidden flex justify-center w-full">
              <button
                onClick={goToReschedule}
                disabled={!selectedIds.length}
                className={`px-6 py-2 rounded-full text-white ${
                  selectedIds.length
                    ? 'bg-green-600 hover:bg-green-500'
                    : 'bg-gray-400 cursor-not-allowed'
                }`}
              >
                Reschedule
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  </>
);
}