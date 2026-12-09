// Entry point to everything ViroReact. Screens load it with a dynamic import() only when AR is
// opened, so Viro's JS never runs at app start and never loads in unrelated tests.

import { isARSupportedOnDevice, ViroTelemetry } from '@reactvision/react-viro';
import { supportFromViro, type ArSupport } from '../arGate';

// No usage ping (AGENTS.md: no telemetry). Set before any navigator mounts; the manifest's
// com.reactvision.ViroTelemetryEnabled=false switches it off natively too.
ViroTelemetry.setEnabled(false);

/** ARCore availability for this device (checked at AR entry, never at app start). */
export async function checkArSupport(): Promise<ArSupport> {
  try {
    return supportFromViro(await isARSupportedOnDevice());
  } catch (error) {
    return supportFromViro(error);
  }
}

export { OrganARView } from './OrganARView';
export type { OrganARViewApi, OrganARViewProps, ProjectedLabel } from './OrganARView';
