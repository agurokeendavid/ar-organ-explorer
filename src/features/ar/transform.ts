// Model transform + inspection state shared by the 3D viewer (M6) and AR view (M7).
// Pure functions only — no renderer imports — so the rules are unit-testable and
// the AR scene can reuse them unchanged.

export type Vec3 = [number, number, number];

/** Longest axis of every model after normalization, in metres (docs/04-ar-and-3d.md). */
export const NORMALIZED_SIZE_M = 0.18;
/** User scale caps, relative to the normalized size. */
export const MIN_USER_SCALE = 0.5;
export const MAX_USER_SCALE = 3;
/**
 * Move cap: how far the model may be dragged from its origin on each axis, in metres.
 * Not specified in the docs; one normalized model length keeps it on stage. See docs/decisions.md.
 */
export const MAX_OFFSET_M = NORMALIZED_SIZE_M;

/** Drag → transform sensitivities (per dp of finger travel). */
export const ROTATE_RAD_PER_DP = Math.PI / 240; // ~half a screen width = 180°
export const SCALE_PER_DP = 1 / 200;

export type Tool = 'rotate' | 'scale' | 'move';

export type ModelTransform = {
  /** Rotation about the vertical (Y) axis only, radians. */
  rotationY: number;
  /** Multiplier on top of the normalized size, clamped to [MIN_USER_SCALE, MAX_USER_SCALE]. */
  userScale: number;
  /** Translation in the horizontal/vertical screen plane, metres. */
  offset: [number, number];
};

export const DEFAULT_TRANSFORM: ModelTransform = {
  rotationY: 0,
  userScale: 1,
  offset: [0, 0],
};

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function clampUserScale(scale: number): number {
  return clamp(scale, MIN_USER_SCALE, MAX_USER_SCALE);
}

/** Wraps an angle to (-π, π] so long spins don't grow without bound. */
export function wrapAngle(radians: number): number {
  const twoPi = Math.PI * 2;
  let a = radians % twoPi;
  if (a <= -Math.PI) a += twoPi;
  if (a > Math.PI) a -= twoPi;
  return a;
}

/**
 * Scale factor that fits a bounding box's longest axis to `sizeM` (NORMALIZED_SIZE_M by default).
 * `halfExtent` is the AABB half-size in model units. Degenerate boxes return 1.
 */
export function normalizationScale(halfExtent: Vec3, sizeM: number = NORMALIZED_SIZE_M): number {
  const longest = Math.max(halfExtent[0], halfExtent[1], halfExtent[2]) * 2;
  if (!Number.isFinite(longest) || longest <= 0) return 1;
  return sizeM / longest;
}

/** Applies a one-finger drag (dp) for the active tool. */
export function applyDrag(
  t: ModelTransform,
  tool: Tool,
  dx: number,
  dy: number,
  metresPerDp: number,
): ModelTransform {
  switch (tool) {
    case 'rotate':
      return { ...t, rotationY: wrapAngle(t.rotationY + dx * ROTATE_RAD_PER_DP) };
    case 'scale':
      // Drag up grows, drag down shrinks.
      return { ...t, userScale: clampUserScale(t.userScale * (1 - dy * SCALE_PER_DP)) };
    case 'move':
      return {
        ...t,
        offset: [
          clamp(t.offset[0] + dx * metresPerDp, -MAX_OFFSET_M, MAX_OFFSET_M),
          clamp(t.offset[1] - dy * metresPerDp, -MAX_OFFSET_M, MAX_OFFSET_M),
        ],
      };
  }
}

/** Applies a pinch scale delta (1 = no change). Works regardless of the selected tool. */
export function applyPinch(t: ModelTransform, scaleChange: number): ModelTransform {
  if (!Number.isFinite(scaleChange) || scaleChange <= 0) return t;
  return { ...t, userScale: clampUserScale(t.userScale * scaleChange) };
}

/**
 * Maps a point in model (asset) space to world space:
 *   world = T(offset) · Ry(rotationY) · S(normScale · userScale) · (p − center)
 * The renderer applies exactly this order to the model root, so labels computed
 * here line up with the rendered mesh.
 */
export function modelToWorld(
  p: Vec3,
  center: Vec3,
  normScale: number,
  t: ModelTransform,
): Vec3 {
  const k = normScale * t.userScale;
  const x = (p[0] - center[0]) * k;
  const y = (p[1] - center[1]) * k;
  const z = (p[2] - center[2]) * k;
  const c = Math.cos(t.rotationY);
  const s = Math.sin(t.rotationY);
  return [c * x + s * z + t.offset[0], y + t.offset[1], -s * x + c * z];
}

// ---------------------------------------------------------------------------
// Screen state (docs/03-navigation-and-state.md: selectedPart, tool, labelsVisible)

export type InspectState = {
  tool: Tool;
  labelsVisible: boolean;
  selectedPart: string;
  transform: ModelTransform;
};

export type InspectAction =
  | { type: 'setTool'; tool: Tool }
  | { type: 'toggleLabels' }
  | { type: 'selectPart'; part: string }
  | { type: 'drag'; dx: number; dy: number; metresPerDp: number }
  | { type: 'pinch'; scaleChange: number }
  | { type: 'reset'; firstPart: string };

export function initialInspectState(firstPart: string, partName?: string): InspectState {
  return {
    tool: 'rotate',
    labelsVisible: true,
    selectedPart: partName ?? firstPart,
    transform: DEFAULT_TRANSFORM,
  };
}

export function inspectReducer(state: InspectState, action: InspectAction): InspectState {
  switch (action.type) {
    case 'setTool':
      return { ...state, tool: action.tool };
    case 'toggleLabels':
      return { ...state, labelsVisible: !state.labelsVisible };
    case 'selectPart':
      return { ...state, selectedPart: action.part };
    case 'drag':
      return {
        ...state,
        transform: applyDrag(state.transform, state.tool, action.dx, action.dy, action.metresPerDp),
      };
    case 'pinch':
      return { ...state, transform: applyPinch(state.transform, action.scaleChange) };
    case 'reset':
      // docs/03: tool → rotate, transform → default, part → first. Labels keep their toggle.
      return {
        ...state,
        tool: 'rotate',
        transform: DEFAULT_TRANSFORM,
        selectedPart: action.firstPart,
      };
  }
}
