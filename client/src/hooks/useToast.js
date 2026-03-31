import { useState, useCallback } from 'react';

export function useToast() {
  const [toast, setToast] = useState(null);

  const show = useCallback((msg, type = 'info') => {
    setToast({ msg, type, key: Date.now() });
    setTimeout(() => setToast(null), 3000);
  }, []);

  return { toast, show };
}
