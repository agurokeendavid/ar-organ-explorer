// Full-bleed screens (the AR camera, docs/02-screens.md §6) hide the nav bar/rail while they are
// focused. A tiny store rather than a context, so the shell re-renders only when it changes.

import { useEffect, useSyncExternalStore } from 'react';

let immersive = false;
const listeners = new Set<() => void>();

function set(value: boolean) {
  if (immersive === value) return;
  immersive = value;
  listeners.forEach(l => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Shell: whether the focused screen is full-bleed. */
export function useIsImmersive(): boolean {
  return useSyncExternalStore(subscribe, () => immersive);
}

/** Screen: hide the nav bar while `on` and this screen is mounted. */
export function useImmersive(on: boolean): void {
  useEffect(() => {
    set(on);
    return () => set(false);
  }, [on]);
}
