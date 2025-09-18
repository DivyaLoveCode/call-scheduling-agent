'use client';

import { useState, useEffect, useMemo } from 'react';

export default function useRescheduleRows(ids = []) {
  const [rows,    setRows]    = useState([]);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);

  const cleanedIds = useMemo(
    () => ids.map(x => (typeof x === 'object' ? x.id : x)).filter(Number.isFinite),
    [ids]
  );

  useEffect(() => {
    if (!cleanedIds.length) return;

    setLoading(true);
    fetch('/api/schedule/selected', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ids: cleanedIds }),
    })
      .then(res => res.ok ? res.json() : Promise.reject(res.statusText))
      .then(setRows)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [cleanedIds]); // ✅ proper stable dependency

  return { rows, loading, error };
}
