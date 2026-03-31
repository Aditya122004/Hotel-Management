import { useState, useCallback } from 'react';

export function useConfirm() {
  const [confirm, setConfirm] = useState(null);

  const ask = useCallback((msg, cb) => {
    setConfirm({ msg, cb });
  }, []);

  const close = useCallback(() => setConfirm(null), []);

  return { confirm, ask, close };
}
