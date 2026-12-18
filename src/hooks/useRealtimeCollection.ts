'use client';

import { useEffect, useState } from 'react';

export function useRealtimeCollection<T>(
  subscribe: (onData: (items: T[]) => void) => () => void,
  initialValue: T[] = []
) {
  const [items, setItems] = useState<T[]>(initialValue);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribe((nextItems) => {
      setItems(nextItems);
      setIsLoading(false);
    });

    return unsubscribe;
  }, [subscribe]);

  return { items, isLoading };
}
