'use client';

import { useState, useEffect } from 'react';

/** Returns true once the client has hydrated (safe to read localStorage-backed state) */
export function useHydration(): boolean {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
  }, []);
  return hydrated;
}
