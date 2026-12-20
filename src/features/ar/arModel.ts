// Model pose and label anchors for the AR view (docs/04-ar-and-3d.md → Scene, Part labels).
// The same ModelTransform and label rules as the 3D viewer (transform.ts, labels.ts); only the
// mapping onto ViroReact nodes lives here. Pure functions, so they are unit-tested.

import { glbNodeName } from './nodeAliases';
import type { ScanMode } from './scanState';
import { resolveLabels, type LabelPart, type ResolvedLabel } from './labels';
import { normalizationScale, type ModelTransform, type Vec3 } from './transform';
import rawMeta from './modelMeta.json';

/** Bounding box and node origins of a bundled GLB (scripts/build-model-meta.mjs). */
export type ModelMeta = {
  center: Vec3;
  halfExtent: Vec3;
  /** Node origin in model space, keyed by the GLB node name. */
  nodes: Record<string, Vec3>;
};

const modelMeta = rawMeta as unknown as Record<string, ModelMeta>;

export function getModelMeta(modelFile: string): ModelMeta | undefined {
  return modelMeta[modelFile];
}

/** Finger travel → metres when moving the model in AR (about 0.6 mm per dp at arm's length). */
export const AR_METRES_PER_DP = 0.0006;

/**
 * Size (longest axis) and lean of a model on a printed card. ARCore finds an 8 cm card only from
 * about 25–30 cm away, with the tablet held over it. A full-size (18 cm) upright model would reach
 * most of the way to the lens and show only its top, so on a card the model is smaller and leans
 * back to face the pupil, like the picture printed on the card. It also faces the pupil when the
 * card is held up or shown on a screen.
 */
export const CARD_MODEL_SIZE_M = 0.13;
export const CARD_TILT_DEG = 70;

/**
 * AR light levels (ViroReact, default 1000). The models have flat colours, which wash out to white
 * at the usual levels; these keep them close to the 3D viewer. Tuned by rendering the app's models
 * with Viro's own engine (docs/decisions.md → "AR card view fix").
 */
export const AR_AMBIENT_INTENSITY = 100;
export const AR_SPOT_INTENSITY = 60;

/**
 * Pose for the ViroReact nodes of one placed organ:
 *   anchor ViroNode: position (on the anchor), tilt (X only, degrees; 0 on a table)
 *   model ViroNode: rotation (Y only, degrees), scale
 *   inner Viro3DObject: position = −center (model units, inside the scaled node)
 * The model rests on the card or table: it is lifted by its scaled half-height (for a leaning
 * model, by enough to clear the surface at any turn).
 * Move drags across the surface (x) and towards/away from the pupil (z).
 */
export type ArPose = {
  position: Vec3;
  tilt: Vec3;
  rotation: Vec3;
  scale: Vec3;
  innerPosition: Vec3;
};

export function arModelPose(meta: ModelMeta, t: ModelTransform, mode: ScanMode = 'table'): ArPose {
  const onCard = mode === 'card';
  const k = normalizationScale(meta.halfExtent, onCard ? CARD_MODEL_SIZE_M : undefined) * t.userScale;
  const tiltDeg = onCard ? CARD_TILT_DEG : 0;
  const tilt = (tiltDeg * Math.PI) / 180;
  const [hx, hy, hz] = meta.halfExtent;
  const lift = hy * Math.cos(tilt) + Math.hypot(hx, hz) * Math.sin(tilt);
  return {
    position: [t.offset[0], lift * k, -t.offset[1]],
    tilt: [-tiltDeg, 0, 0],
    rotation: [0, (t.rotationY * 180) / Math.PI, 0],
    scale: [k, k, k],
    innerPosition: [-meta.center[0], -meta.center[1], -meta.center[2]],
  };
}

/** Labels whose node exists in the model, with model-space positions (aliases applied). */
export function arLabels(organId: string, parts: readonly LabelPart[], meta: ModelMeta): ResolvedLabel[] {
  const positions: Record<string, Vec3> = {};
  for (const part of parts) {
    if (!part.node) continue;
    const pos = meta.nodes[glbNodeName(organId, part.node)];
    if (pos) positions[part.node] = pos;
  }
  return resolveLabels(parts, positions);
}

/**
 * Yaw (degrees) that turns the model's front (+Z) towards the camera when it is placed on a
 * table. `forward` is the camera's forward vector in world space.
 */
export function yawFacingCamera(forward: Vec3): number {
  const x = -forward[0];
  const z = -forward[2];
  if (Math.abs(x) < 1e-6 && Math.abs(z) < 1e-6) return 0;
  return (Math.atan2(x, z) * 180) / Math.PI;
}

export type HitResult = { type: string; transform: { position: Vec3 } };

/** Best AR hit-test result for placing on a table: a detected plane first, then any point. */
export function pickPlacementHit(results: readonly HitResult[]): Vec3 | null {
  const rank = (type: string) =>
    type === 'ExistingPlaneUsingExtent' ? 0 : type === 'ExistingPlane' ? 1 : type === 'EstimatedHorizontalPlane' ? 2 : 3;
  const usable = results.filter(r => rank(r.type) < 3);
  if (usable.length === 0) return null;
  const best = [...usable].sort((a, b) => rank(a.type) - rank(b.type))[0];
  return best.transform.position;
}

/** Whether a world point is in front of the camera (labels behind it are hidden). */
export function isInFront(cameraPosition: Vec3, forward: Vec3, p: Vec3): boolean {
  const d: Vec3 = [p[0] - cameraPosition[0], p[1] - cameraPosition[1], p[2] - cameraPosition[2]];
  return d[0] * forward[0] + d[1] * forward[1] + d[2] * forward[2] > 0.01;
}
