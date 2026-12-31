import { useEffect, useRef } from 'react';

/** Moves focus to a new screen's heading, so keyboard and screen reader users land in it. */
export function useFocusOnShow<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => ref.current?.focus({ preventScroll: true }), []);
  return ref;
}
