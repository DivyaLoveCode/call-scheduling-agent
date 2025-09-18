// hooks/usePreviewSubmit.js
import { useCallback } from 'react';

/**
 * Returns a stable onSubmit handler that:
 *   1. calls validateFields()
 *   2. alerts on error
 *   3. toggles setShowTable(true) when valid
 */
export default function usePreviewSubmit(validateFields, setShowTable) {
  return useCallback(
    e => {
      e.preventDefault();
      const res = validateFields();
      if (!res.isValid) return alert(res.message);
      setShowTable(true);
    },
    [validateFields, setShowTable]
  );
}
