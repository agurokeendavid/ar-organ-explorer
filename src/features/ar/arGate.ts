// What the AR Scanner shows before the camera opens (docs/02-screens.md §6).
// Order: check ARCore at AR entry (never at app start), then the camera permission.
// Every way out ends in the 3D viewer, so AR is never required (docs/04-ar-and-3d.md).

export type ArGate =
  /** Checking ARCore and the permission. */
  | 'checking'
  /** "Camera access" explainer before the system prompt (prototype copy). */
  | 'explain'
  /** The pupil said no; the system will still ask again. */
  | 'denied'
  /** "Don't ask again" (or denied twice): only Settings can turn the camera on. */
  | 'blocked'
  /** No ARCore, no camera, or AR failed to start: the 3D viewer instead. */
  | 'unsupported'
  /** Camera allowed and ARCore present: open the AR session. */
  | 'ready';

/** ARCore availability, from ViroReact's isARSupportedOnDevice. */
export type ArSupport = 'supported' | 'unsupported' | 'transient';

/**
 * Viro resolves `{ isARSupported: true }` for SUPPORTED, and rejects with an Error whose message
 * is ARCore's state ("UNSUPPORTED", "UNKNOWN", "TRANSIENT") otherwise.
 */
export function supportFromViro(result: { isARSupported: boolean } | Error | string | unknown): ArSupport {
  if (result && typeof result === 'object' && 'isARSupported' in result) {
    return (result as { isARSupported: boolean }).isARSupported ? 'supported' : 'unsupported';
  }
  const message = result instanceof Error ? result.message : String(result);
  return /TRANSIENT/i.test(message) ? 'transient' : 'unsupported';
}

/** ARCore may answer "transient" for a moment after launch; ask again a few times. */
export const SUPPORT_RETRIES = 6;
export const SUPPORT_RETRY_MS = 500;

/** react-native-permissions RESULTS values. */
export type PermissionStatus = 'unavailable' | 'denied' | 'limited' | 'granted' | 'blocked';

/**
 * Gate after reading the camera permission.
 * - `check`: before asking. "denied" here means "not asked yet (or can ask again)", so the
 *   explainer comes first; `askedBefore` turns that into the "camera is off" state.
 * - `request`: the answer to the system prompt.
 */
export function gateFromPermission(
  status: PermissionStatus,
  phase: 'check' | 'request',
  askedBefore: boolean = false,
): ArGate {
  switch (status) {
    case 'granted':
    case 'limited':
      return 'ready';
    case 'blocked':
      return 'blocked';
    case 'unavailable':
      return 'unsupported';
    case 'denied':
      return phase === 'check' && !askedBefore ? 'explain' : 'denied';
  }
}
