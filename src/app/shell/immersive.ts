// Full-bleed screens (the AR camera, docs/02-screens.md §6) hide the nav bar/rail while they are
// focused. A tiny store rather than a context, so the shell re-renders only when it changes.

import { useEffect, useSyncExternalStore } from 'react';

/** Screens asking for it. Counted, because `replace` mounts the new screen before the old leaves. */
let requests = 0;
const listeners = new Set<() => void>();

function request(change: 1 | -1) {
  requests += change;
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
  return useSyncExternalStore(subscribe, () => requests > 0);
}

/** Screen: hide the nav bar while `on` and this screen is mounted. */
export function useImmersive(on: boolean): void {
  useEffect(() => {
    if (!on) return;
    request(1);
    return () => request(-1);
  }, [on]);
}
