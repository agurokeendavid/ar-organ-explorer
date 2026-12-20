// Projects world-space points onto the stage so RN label views can follow named nodes.
// Mirrors Filament's Camera.setLensProjection (24 mm sensor height) and a camera on +Z
// looking at the origin, which is how the viewer's camera is configured.

import type { Vec3 } from './transform';

/** Filament's lens projection assumes a 35 mm-film sensor height of 24 mm. */
const SENSOR_HEIGHT_MM = 24;

export type ViewerCamera = {
  /** Camera distance from the origin along +Z, metres. */
  distance: number;
  focalLengthMm: number;
  near: number;
  far: number;
};

/** Frames a NORMALIZED_SIZE_M model at ~60% of the stage height at user scale 1. */
export const VIEWER_CAMERA: ViewerCamera = {
  distance: 0.35,
  focalLengthMm: 28,
  near: 0.01,
  far: 10,
};

/** Stages lower than this (phones) bring the camera closer, so the model is not tiny. */
const LOW_STAGE_DP = 360;
const LOW_STAGE_DISTANCE = 0.3;
/** Below this width ÷ height the model's width is what has to fit, so the camera backs off. */
const NARROW_ASPECT = 0.85;

/** The viewer's camera for a stage of this size (dp). */
export function viewerCameraFor(width: number, height: number): ViewerCamera {
  if (width <= 0 || height <= 0 || height >= LOW_STAGE_DP) return VIEWER_CAMERA;
  const distance = LOW_STAGE_DISTANCE * Math.max(1, NARROW_ASPECT / (width / height));
  return { ...VIEWER_CAMERA, distance };
}

export function tanHalfFovY(cam: ViewerCamera): number {
  return SENSOR_HEIGHT_MM / 2 / cam.focalLengthMm;
}

export type ScreenPoint = { x: number; y: number };

/**
 * World point → stage coordinates in dp. Returns null when the point is behind the
 * camera or outside the near/far range.
 */
export function projectToStage(
  p: Vec3,
  cam: ViewerCamera,
  width: number,
  height: number,
): ScreenPoint | null {
  if (width <= 0 || height <= 0) return null;
  const depth = cam.distance - p[2];
  if (depth < cam.near || depth > cam.far) return null;
  const t = tanHalfFovY(cam);
  const aspect = width / height;
  const ndcX = p[0] / (depth * t * aspect);
  const ndcY = p[1] / (depth * t);
  return {
    x: ((ndcX + 1) / 2) * width,
    y: ((1 - ndcY) / 2) * height,
  };
}

/**
 * World metres represented by one dp of finger travel at the model's depth (z = 0).
 * Lets "move" track the finger regardless of stage size.
 */
export function metresPerDpAtOrigin(cam: ViewerCamera, height: number): number {
  if (height <= 0) return 0;
  return (2 * cam.distance * tanHalfFovY(cam)) / height;
}
