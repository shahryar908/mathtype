'use client';

import { useCallback, useEffect, useState } from 'react';

interface UseLocalStorageReturn<T> {
  value: T;
  setValue: (next: T | ((previous: T) => T)) => void;
  remove: () => void;
  /** True once the stored value has been read (always false during SSR). */
  hydrated: boolean;
}

const STORAGE_PREFIX = 'mathstudio:';

/**
 * SSR-safe localStorage-backed state. Reads the stored value after mount
 * so server and client markup stay identical, and persists on every update.
 */
export function useLocalStorage<T>(key: string, initialValue: T): UseLocalStorageReturn<T> {
  const storageKey = `${STORAGE_PREFIX}${key}`;
  const [value, setValue] = useState<T>(initialValue);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw !== null) {
        setValue(JSON.parse(raw) as T);
      }
    } catch {
      // Ignore unreadable or corrupted entries.
    }
    setHydrated(true);
  }, [storageKey]);

  const setValueAndPersist = useCallback(
    (next: T | ((previous: T) => T)) => {
      setValue((previous) => {
        const resolved =
          typeof next === 'function' ? (next as (p: T) => T)(previous) : next;
        try {
          window.localStorage.setItem(storageKey, JSON.stringify(resolved));
        } catch {
          // Storage may be full or unavailable; keep in-memory state.
        }
        return resolved;
      });
    },
    [storageKey],
  );

  const remove = useCallback(() => {
    try {
      window.localStorage.removeItem(storageKey);
    } catch {
      // Ignore.
    }
    setValue(initialValue);
    // initialValue is captured at first render by design: this hook is for
    // simple lists and settings, so the identity is stable in practice.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey]);

  return { value, setValue: setValueAndPersist, remove, hydrated };
}
