// AR Scanner state (docs/02-screens.md §6, docs/03-navigation-and-state.md → ARScan).
// Pure reducer: the Viro scene reports camera tracking, cards and surfaces; this decides which of
// the five tracking states the pupil sees and when the organ counts as placed.
//
// Two ways to anchor the organ (docs/decisions.md → "M7 AR entry"):
// - `card` (default): point the camera at the printed AR card; the model appears on the card.
// - `table`: no card to hand, so find a flat surface and tap to place (the earlier spec).

import type { CardMatch } from './arCards';

export type TrackingState = 'searching' | 'found' | 'lost' | 'dark' | 'unsupported';
export type ScanMode = 'card' | 'table';

/** Camera tracking as ViroReact reports it, reduced to what the UI distinguishes. */
export type CameraTracking = 'normal' | 'motion' | 'dark' | 'unavailable';

export type ScanState = {
  mode: ScanMode;
  camera: CameraTracking;
  /** The AR session has reported tracking (normal or limited) at least once: AR is running. */
  everTracked: boolean;
  /** Card mode: the published organ whose card was found, and whether it is in view now. */
  card: { organId: string; target: string; view?: string; inView: boolean } | null;
  /** Card mode: a card for a topic that isn't published yet is in view. */
  comingSoon: string | null;
  /** Table mode: a flat surface is under the reticle. */
  surfaceFound: boolean;
  /** The organ is anchored. From here on the screen is the AR view (§7). */
  placed: boolean;
  /** AR couldn't start (no ARCore session, or it never began tracking). */
  unsupported: boolean;
};

export type ScanAction =
  | { type: 'tracking'; camera: CameraTracking }
  | { type: 'cardInView'; match: CardMatch }
  | { type: 'cardOutOfView' }
  | { type: 'surface'; found: boolean }
  | { type: 'place' }
  | { type: 'setMode'; mode: ScanMode }
  | { type: 'startupTimedOut' }
  | { type: 'sessionFailed' };

/** How long AR may take to start tracking before the screen gives up and offers the 3D viewer. */
export const AR_STARTUP_TIMEOUT_MS = 20000;
/** A card must stay out of view this long before it counts as lost (stops flicker). */
export const CARD_LOST_DELAY_MS = 900;

export function initialScanState(mode: ScanMode = 'card'): ScanState {
  return {
    mode,
    camera: 'unavailable',
    everTracked: false,
    card: null,
    comingSoon: null,
    surfaceFound: false,
    placed: false,
    unsupported: false,
  };
}

export function scanReducer(state: ScanState, action: ScanAction): ScanState {
  switch (action.type) {
    case 'tracking':
      return {
        ...state,
        camera: action.camera,
        everTracked: state.everTracked || action.camera !== 'unavailable',
      };
    case 'cardInView': {
      if (state.mode !== 'card') return state;
      const { match } = action;
      if (match.kind === 'comingSoon') {
        return { ...state, comingSoon: match.organId };
      }
      if (match.kind !== 'organ') return state;
      // A card anchors the organ as soon as it is seen: that is the card flow's "place".
      return {
        ...state,
        comingSoon: null,
        card: { organId: match.organId, target: match.target, view: match.view, inView: true },
        placed: true,
      };
    }
    case 'cardOutOfView':
      return {
        ...state,
        comingSoon: null,
        card: state.card ? { ...state.card, inView: false } : null,
      };
    case 'surface':
      if (state.mode !== 'table' || state.surfaceFound === action.found) return state;
      return { ...state, surfaceFound: action.found };
    case 'place':
      // Placing needs a surface under the reticle, and happens once per session.
      if (state.mode !== 'table' || state.placed || !state.surfaceFound) return state;
      return { ...state, placed: true };
    case 'setMode':
      // Switching is only offered while scanning; an anchored organ keeps its anchor.
      if (state.placed || state.mode === action.mode) return state;
      return { ...initialScanState(action.mode), camera: state.camera, everTracked: state.everTracked };
    case 'startupTimedOut':
      return state.everTracked ? state : { ...state, unsupported: true };
    case 'sessionFailed':
      return { ...state, unsupported: true };
  }
}

/** The five tracking states of docs/02-screens.md §6. */
export function trackingState(state: ScanState): TrackingState {
  if (state.unsupported) return 'unsupported';
  if (state.camera === 'motion') return 'lost';
  if (state.camera === 'dark') return 'dark';
  // Tracking dropped after it had started (not the first seconds of a session).
  if (state.camera === 'unavailable' && state.everTracked) return 'lost';
  if (state.mode === 'card') {
    if (!state.card) return 'searching';
    return state.card.inView ? 'found' : 'lost';
  }
  return state.surfaceFound || state.placed ? 'found' : 'searching';
}

/** Whether the model should be drawn: anchored, and (card mode) its card in view. */
export function modelVisible(state: ScanState): boolean {
  if (!state.placed) return false;
  return state.mode === 'table' || (state.card?.inView ?? false);
}

/**
 * Maps ViroReact's onTrackingUpdated to CameraTracking (docs/04-ar-and-3d.md → Tracking states).
 * Viro: state 1 UNAVAILABLE, 2 LIMITED, 3 NORMAL; reason 1 NONE, 2 EXCESSIVE_MOTION,
 * 3 INSUFFICIENT_FEATURES, 4 INSUFFICIENT_LIGHT.
 */
export function cameraTrackingFromViro(state: number, reason: number): CameraTracking {
  if (state === 3) return 'normal';
  if (state === 2) {
    if (reason === 2) return 'motion';
    if (reason === 3 || reason === 4) return 'dark';
    return 'motion';
  }
  return 'unavailable';
}

/** Coach text under the reticle (scanning) or in the toast (AR view). Marked † are new copy. */
export function coachText(state: ScanState, organName?: (organId: string) => string | undefined): string {
  const tracking = trackingState(state);
  if (state.comingSoon && tracking !== 'lost' && tracking !== 'dark') {
    const name = organName?.(state.comingSoon);
    // † new app copy, pending teacher review
    return name
      ? `${name} is coming soon. Try another AR card.`
      : 'This body system is coming soon. Try another AR card.';
  }
  switch (tracking) {
    case 'dark':
      return 'Too dark to track — try more light';
    case 'lost':
      return state.mode === 'card'
        ? 'Move slowly and point at your AR card again.' // †
        : 'Move the phone slowly to find the surface again';
    case 'found':
      return state.mode === 'card' ? '' : 'Tap to place';
    case 'unsupported':
      return '';
    case 'searching':
      return state.mode === 'card'
        ? 'Point the camera at your AR card.' // †
        : 'Point at a flat surface, then tap to place.';
  }
}
