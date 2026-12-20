import { content } from '../../../data/content';
import { resolveLabels, visibleLabels } from '../labels';
import { contentNodeName, glbNodeName, nodeAliases } from '../nodeAliases';
import { metresPerDpAtOrigin, projectToStage, VIEWER_CAMERA, viewerCameraFor } from '../projection';
import {
  applyDrag,
  applyPinch,
  DEFAULT_TRANSFORM,
  initialInspectState,
  inspectReducer,
  MAX_OFFSET_M,
  MAX_USER_SCALE,
  MIN_USER_SCALE,
  modelToWorld,
  NORMALIZED_SIZE_M,
  normalizationScale,
  Vec3,
  wrapAngle,
} from '../transform';

describe('normalizationScale', () => {
  it('fits the longest axis to 0.18 m regardless of model units', () => {
    // centimetre-scale heart, metre-scale skeleton, millimetre-scale brain
    for (const half of [
      [0.06, 0.09, 0.05],
      [0.22, 0.85, 0.12],
      [70, 55, 85],
    ] as Vec3[]) {
      const k = normalizationScale(half);
      expect(Math.max(...half) * 2 * k).toBeCloseTo(NORMALIZED_SIZE_M, 10);
    }
  });

  it('returns 1 for a degenerate box', () => {
    expect(normalizationScale([0, 0, 0])).toBe(1);
  });
});

describe('scale caps', () => {
  it('clamps drag-scale to 0.5×–3×', () => {
    let t = DEFAULT_TRANSFORM;
    for (let i = 0; i < 100; i++) t = applyDrag(t, 'scale', 0, -50, 0);
    expect(t.userScale).toBe(MAX_USER_SCALE);
    for (let i = 0; i < 100; i++) t = applyDrag(t, 'scale', 0, 50, 0);
    expect(t.userScale).toBe(MIN_USER_SCALE);
  });

  it('clamps pinch to 0.5×–3× and ignores invalid deltas', () => {
    expect(applyPinch(DEFAULT_TRANSFORM, 10).userScale).toBe(MAX_USER_SCALE);
    expect(applyPinch(DEFAULT_TRANSFORM, 0.01).userScale).toBe(MIN_USER_SCALE);
    expect(applyPinch(DEFAULT_TRANSFORM, 0)).toBe(DEFAULT_TRANSFORM);
    expect(applyPinch(DEFAULT_TRANSFORM, Number.NaN)).toBe(DEFAULT_TRANSFORM);
  });
});

describe('rotate', () => {
  it('only changes Y rotation and wraps the angle', () => {
    const t = applyDrag(DEFAULT_TRANSFORM, 'rotate', 10_000, 300, 0.001);
    expect(t.userScale).toBe(1);
    expect(t.offset).toEqual([0, 0]);
    expect(t.rotationY).toBeGreaterThan(-Math.PI);
    expect(t.rotationY).toBeLessThanOrEqual(Math.PI);
  });

  it('wrapAngle keeps angles in (-π, π]', () => {
    expect(wrapAngle(3 * Math.PI)).toBeCloseTo(Math.PI, 10);
    expect(wrapAngle(-Math.PI)).toBeCloseTo(Math.PI, 10);
    expect(wrapAngle(0.5)).toBe(0.5);
  });
});

describe('move', () => {
  it('tracks the finger and clamps to the move cap', () => {
    const t = applyDrag(DEFAULT_TRANSFORM, 'move', 10, 20, 0.001);
    expect(t.offset[0]).toBeCloseTo(0.01, 10);
    expect(t.offset[1]).toBeCloseTo(-0.02, 10); // screen down = world down
    const far = applyDrag(DEFAULT_TRANSFORM, 'move', 1e6, -1e6, 0.001);
    expect(far.offset).toEqual([MAX_OFFSET_M, MAX_OFFSET_M]);
    expect(far.rotationY).toBe(0);
    expect(far.userScale).toBe(1);
  });
});

describe('modelToWorld', () => {
  it('centres, scales, rotates about Y, then offsets', () => {
    const center: Vec3 = [1, 1, 1];
    expect(modelToWorld([2, 1, 1], center, 0.5, DEFAULT_TRANSFORM)).toEqual([0.5, 0, 0]);
    const turned = modelToWorld([2, 1, 1], center, 0.5, {
      rotationY: Math.PI / 2,
      userScale: 2,
      offset: [0.1, 0.2],
    });
    // (1,0,0)·k=1 rotated +90° about Y → (0,0,-1), then offset
    expect(turned[0]).toBeCloseTo(0.1, 10);
    expect(turned[1]).toBeCloseTo(0.2, 10);
    expect(turned[2]).toBeCloseTo(-1, 10);
  });
});

describe('projectToStage', () => {
  it('puts the origin at the stage centre and +Y above it', () => {
    expect(projectToStage([0, 0, 0], VIEWER_CAMERA, 400, 300)).toEqual({ x: 200, y: 150 });
    const up = projectToStage([0, 0.05, 0], VIEWER_CAMERA, 400, 300);
    expect(up!.y).toBeLessThan(150);
    const right = projectToStage([0.05, 0, 0], VIEWER_CAMERA, 400, 300);
    expect(right!.x).toBeGreaterThan(200);
  });

  it('rejects points behind the camera and empty stages', () => {
    expect(projectToStage([0, 0, 1], VIEWER_CAMERA, 400, 300)).toBeNull();
    expect(projectToStage([0, 0, 0], VIEWER_CAMERA, 0, 300)).toBeNull();
  });

  it('metresPerDp maps a full-height drag to the visible height at the origin', () => {
    const m = metresPerDpAtOrigin(VIEWER_CAMERA, 300);
    const top = projectToStage([0, (m * 300) / 2, 0], VIEWER_CAMERA, 400, 300);
    expect(top!.y).toBeCloseTo(0, 6);
  });

  it('frames the normalized model inside the stage at scale 1', () => {
    const top = projectToStage([0, NORMALIZED_SIZE_M / 2, 0], VIEWER_CAMERA, 400, 300)!;
    expect(top.y).toBeGreaterThan(0);
  });
});

describe('labels', () => {
  const parts = [
    { name: 'A', node: 'a' },
    { name: 'B', node: 'b' },
    { name: 'C' },
    { name: 'D', node: 'd' },
    { name: 'E', node: 'e' },
  ];
  const positions: Record<string, Vec3> = { a: [0, 0, 0], d: [1, 0, 0], e: [2, 0, 0] };

  it('skips parts with no node or a node missing from the model', () => {
    expect(resolveLabels(parts, positions).map(l => l.partName)).toEqual(['A', 'D', 'E']);
  });

  it('shows at most three, selected part first', () => {
    const resolved = resolveLabels(parts, positions);
    expect(visibleLabels(resolved, 'E').map(l => l.partName)).toEqual(['E', 'A', 'D']);
    expect(visibleLabels(resolved, 'B').map(l => l.partName)).toEqual(['A', 'D', 'E']);
    expect(visibleLabels(resolved, 'A', 2)).toHaveLength(2);
  });

  it('every organ in content declares a node for every part', () => {
    for (const organ of content.organs) {
      for (const part of organ.parts) expect(part.node).toBeTruthy();
    }
  });
});

describe('nodeAliases', () => {
  afterEach(() => {
    delete nodeAliases.heart;
  });

  it('passes names through by default and maps aliases both ways', () => {
    expect(glbNodeName('heart', 'aorta')).toBe('aorta');
    nodeAliases.heart = { aorta: 'Aorta_mesh' };
    expect(glbNodeName('heart', 'aorta')).toBe('Aorta_mesh');
    expect(contentNodeName('heart', 'Aorta_mesh', ['aorta', 'left_atrium'])).toBe('aorta');
    expect(contentNodeName('heart', 'nope', ['aorta'])).toBeUndefined();
  });
});

describe('inspectReducer', () => {
  it('reset restores rotate tool, default transform and first part', () => {
    let s = initialInspectState('Right atrium', 'Aorta');
    expect(s.selectedPart).toBe('Aorta');
    s = inspectReducer(s, { type: 'setTool', tool: 'move' });
    s = inspectReducer(s, { type: 'drag', dx: 50, dy: 50, metresPerDp: 0.001 });
    s = inspectReducer(s, { type: 'pinch', scaleChange: 2 });
    s = inspectReducer(s, { type: 'toggleLabels' });
    s = inspectReducer(s, { type: 'reset', firstPart: 'Right atrium' });
    expect(s).toEqual({
      tool: 'rotate',
      labelsVisible: false,
      selectedPart: 'Right atrium',
      transform: DEFAULT_TRANSFORM,
    });
  });

  it('drag uses the selected tool', () => {
    let s = initialInspectState('X');
    s = inspectReducer(s, { type: 'setTool', tool: 'scale' });
    s = inspectReducer(s, { type: 'drag', dx: 100, dy: -20, metresPerDp: 0.001 });
    expect(s.transform.rotationY).toBe(0);
    expect(s.transform.userScale).toBeGreaterThan(1);
  });
});

describe('viewerCameraFor', () => {
  it('keeps the normal camera on tall stages and comes closer on low ones', () => {
    expect(viewerCameraFor(600, 500)).toBe(VIEWER_CAMERA);
    expect(viewerCameraFor(0, 0)).toBe(VIEWER_CAMERA);
    expect(viewerCameraFor(326, 280).distance).toBeLessThan(VIEWER_CAMERA.distance);
  });

  it.each([[326, 280], [400, 250], [200, 340]])('fits the model in a %i×%i stage', (w, h) => {
    const cam = viewerCameraFor(w, h);
    const half = NORMALIZED_SIZE_M / 2;
    const corner = projectToStage([half, half, 0], cam, w, h)!;
    expect(corner.x).toBeLessThan(w);
    expect(corner.y).toBeGreaterThan(0);
  });
});
