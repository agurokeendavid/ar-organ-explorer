import fs from 'fs';
import path from 'path';
import { content, getPublishedOrgans } from '../../../data/content';
import { gateFromPermission, supportFromViro } from '../arGate';
import { AR_CARDS, cardForOrgan, cardForTarget, isCardInView } from '../arCards';
import {
  arLabels,
  arModelPose,
  CARD_MODEL_SIZE_M,
  CARD_TILT_DEG,
  getModelMeta,
  isInFront,
  ModelMeta,
  pickPlacementHit,
  yawFacingCamera,
} from '../arModel';
import { visibleLabels } from '../labels';
import { recordPlacementOnce } from '../placements';
import {
  cameraTrackingFromViro,
  coachText,
  initialScanState,
  modelVisible,
  ScanAction,
  scanReducer,
  ScanState,
  trackingState,
} from '../scanState';
import { modelToWorld, NORMALIZED_SIZE_M, Vec3 } from '../transform';

const run = (actions: ScanAction[], start: ScanState = initialScanState()) => actions.reduce(scanReducer, start);
const normal: ScanAction = { type: 'tracking', camera: 'normal' };
const heartCard: ScanAction = { type: 'cardInView', match: { kind: 'organ', organId: 'heart', target: 'card_heart' } };

describe('scan tracking states (docs/02-screens.md §6)', () => {
  it('starts searching for a card, and a card in view anchors the organ', () => {
    const s0 = run([normal]);
    expect(trackingState(s0)).toBe('searching');
    expect(s0.placed).toBe(false);
    const s1 = run([normal, heartCard]);
    expect(trackingState(s1)).toBe('found');
    expect(s1.placed).toBe(true);
    expect(s1.card).toEqual({ organId: 'heart', target: 'card_heart', inView: true });
    expect(modelVisible(s1)).toBe(true);
  });

  it('a card leaving the view is "lost" and hides the model; seeing it again restores it', () => {
    const lost = run([normal, heartCard, { type: 'cardOutOfView' }]);
    expect(trackingState(lost)).toBe('lost');
    expect(lost.placed).toBe(true);
    expect(modelVisible(lost)).toBe(false);
    const back = scanReducer(lost, heartCard);
    expect(trackingState(back)).toBe('found');
    expect(modelVisible(back)).toBe(true);
  });

  it('maps limited tracking to lost (motion) and dark (features/light)', () => {
    expect(trackingState(run([normal, { type: 'tracking', camera: 'motion' }]))).toBe('lost');
    expect(trackingState(run([normal, { type: 'tracking', camera: 'dark' }]))).toBe('dark');
  });

  it('unavailable tracking is "searching" while starting, "lost" after tracking began', () => {
    expect(trackingState(initialScanState())).toBe('searching');
    expect(trackingState(run([normal, { type: 'tracking', camera: 'unavailable' }]))).toBe('lost');
  });

  it('a card for an unpublished topic says "coming soon" and places nothing', () => {
    const s = run([normal, { type: 'cardInView', match: { kind: 'comingSoon', organId: 'lungs' } }]);
    expect(s.placed).toBe(false);
    expect(s.comingSoon).toBe('lungs');
    expect(coachText(s, () => 'Respiratory system')).toBe('Respiratory system is coming soon. Try another AR card.');
    expect(trackingState(scanReducer(s, { type: 'cardOutOfView' }))).toBe('searching');
  });

  it('ignores unknown cards', () => {
    const s = run([normal, { type: 'cardInView', match: { kind: 'unknown' } }]);
    expect(s).toEqual(run([normal]));
  });

  it('table mode: searching → found → placed, and Place needs a surface', () => {
    const table = run([normal, { type: 'setMode', mode: 'table' }]);
    expect(trackingState(table)).toBe('searching');
    expect(coachText(table)).toBe('Point at a flat surface, then tap to place.');
    expect(scanReducer(table, { type: 'place' }).placed).toBe(false);
    const found = scanReducer(table, { type: 'surface', found: true });
    expect(trackingState(found)).toBe('found');
    expect(coachText(found)).toBe('Tap to place');
    const placed = scanReducer(found, { type: 'place' });
    expect(placed.placed).toBe(true);
    expect(modelVisible(placed)).toBe(true);
    // A surface flickering away after placing doesn't un-place the organ.
    expect(trackingState(scanReducer(placed, { type: 'surface', found: false }))).toBe('found');
  });

  it('table mode ignores cards; card mode ignores surfaces and Place', () => {
    const table = run([normal, { type: 'setMode', mode: 'table' }]);
    expect(scanReducer(table, heartCard)).toBe(table);
    const card = run([normal]);
    expect(scanReducer(card, { type: 'surface', found: true })).toBe(card);
    expect(scanReducer(card, { type: 'place' })).toBe(card);
  });

  it('switching mode keeps tracking but is not allowed once placed (one anchor per session)', () => {
    const table = run([normal, { type: 'setMode', mode: 'table' }]);
    expect(table.everTracked).toBe(true);
    expect(table.camera).toBe('normal');
    const placed = run([normal, heartCard]);
    expect(scanReducer(placed, { type: 'setMode', mode: 'table' })).toBe(placed);
  });

  it('gives up as unsupported only if tracking never started', () => {
    expect(trackingState(run([{ type: 'startupTimedOut' }]))).toBe('unsupported');
    expect(trackingState(run([normal, { type: 'startupTimedOut' }]))).toBe('searching');
    // A dim room keeps tracking "limited" for a long time; that is AR running, not unsupported.
    expect(trackingState(run([{ type: 'tracking', camera: 'dark' }, { type: 'startupTimedOut' }]))).toBe('dark');
    expect(trackingState(run([normal, { type: 'sessionFailed' }]))).toBe('unsupported');
  });

  it('uses the spec copy for lost and dark', () => {
    const table = run([normal, { type: 'setMode', mode: 'table' }]);
    expect(coachText(scanReducer(table, { type: 'tracking', camera: 'motion' }))).toBe(
      'Move the phone slowly to find the surface again',
    );
    expect(coachText(run([{ type: 'tracking', camera: 'dark' }]))).toBe('Too dark to track — try more light');
    expect(coachText(run([normal]))).toBe('Point the camera at your AR card.');
  });
});

describe('cameraTrackingFromViro', () => {
  it('maps ViroReact tracking state and reason', () => {
    expect(cameraTrackingFromViro(3, 1)).toBe('normal');
    expect(cameraTrackingFromViro(2, 2)).toBe('motion');
    expect(cameraTrackingFromViro(2, 3)).toBe('dark');
    expect(cameraTrackingFromViro(2, 4)).toBe('dark');
    expect(cameraTrackingFromViro(2, 1)).toBe('motion');
    expect(cameraTrackingFromViro(1, 1)).toBe('unavailable');
  });
});

describe('AR cards → organs', () => {
  const published = new Set(['heart']);

  it('maps a published card to its organ, others to coming soon or unknown', () => {
    expect(cardForTarget('card_heart', published)).toEqual({ kind: 'organ', organId: 'heart', target: 'card_heart' });
    const cards = [...AR_CARDS, { target: 'card_lungs', organId: 'lungs' }];
    expect(cardForTarget('card_lungs', published, cards)).toEqual({ kind: 'comingSoon', organId: 'lungs' });
    expect(cardForTarget('card_nope', published)).toEqual({ kind: 'unknown' });
  });

  it('has a card for every published topic, each for a real organ with a model', () => {
    for (const organ of getPublishedOrgans()) expect(cardForOrgan(organ.id)).toBeDefined();
    for (const card of AR_CARDS) {
      const organ = content.organs.find(o => o.id === card.organId);
      expect(organ).toBeDefined();
      expect(getModelMeta(organ!.model)).toBeDefined();
    }
    expect(new Set(AR_CARDS.map(c => c.target)).size).toBe(AR_CARDS.length);
  });

  it('bundles the tracked image and the printable PDF for every card', () => {
    const root = path.join(__dirname, '../../../..');
    for (const card of AR_CARDS) {
      expect(fs.existsSync(path.join(root, 'assets/ar-cards', `${card.target}.png`))).toBe(true);
    }
    const images = fs.readFileSync(path.join(root, 'src/features/ar/viro/cardImages.ts'), 'utf8');
    for (const card of AR_CARDS) expect(images).toContain(`${card.target}: require(`);
    expect(fs.existsSync(path.join(root, 'docs/ar-cards/body-explorer-ar-cards.pdf'))).toBe(true);
  });

  it('counts only full tracking as "in view"', () => {
    expect(isCardInView(undefined)).toBe(true);
    expect(isCardInView('FULL_TRACKING')).toBe(true);
    expect(isCardInView('tracking')).toBe(true);
    expect(isCardInView('LAST_KNOWN_POSE')).toBe(false);
    expect(isCardInView('lastKnownPose')).toBe(false);
    expect(isCardInView('NOT_TRACKING')).toBe(false);
  });
});

describe('AR gate: ARCore and camera permission', () => {
  it('reads ViroReact support answers', () => {
    expect(supportFromViro({ isARSupported: true })).toBe('supported');
    expect(supportFromViro({ isARSupported: false })).toBe('unsupported');
    expect(supportFromViro(new Error('UNSUPPORTED'))).toBe('unsupported');
    expect(supportFromViro(new Error('UNKNOWN'))).toBe('unsupported');
    expect(supportFromViro(new Error('TRANSIENT'))).toBe('transient');
    expect(supportFromViro('AR Support Unknown.')).toBe('unsupported');
  });

  it('shows the explainer before asking, and the denial states after', () => {
    expect(gateFromPermission('denied', 'check')).toBe('explain');
    expect(gateFromPermission('denied', 'check', true)).toBe('denied');
    expect(gateFromPermission('denied', 'request')).toBe('denied');
    expect(gateFromPermission('blocked', 'check')).toBe('blocked');
    expect(gateFromPermission('blocked', 'request')).toBe('blocked');
    expect(gateFromPermission('granted', 'check')).toBe('ready');
    expect(gateFromPermission('granted', 'request')).toBe('ready');
    expect(gateFromPermission('unavailable', 'check')).toBe('unsupported');
  });
});

describe('AR model pose and labels', () => {
  const meta: ModelMeta = {
    center: [0.01, 0.02, -0.03],
    halfExtent: [0.05, 0.2, 0.1],
    nodes: { a_glb: [0.03, 0.1, 0], b: [-0.02, -0.15, 0.05] },
  };

  it('normalizes size, sits the model on the surface and keeps Y-only rotation', () => {
    const pose = arModelPose(meta, { rotationY: Math.PI / 2, userScale: 2, offset: [0.05, 0.1] });
    const k = (NORMALIZED_SIZE_M / 0.4) * 2;
    expect(pose.scale).toEqual([k, k, k]);
    expect(pose.position[0]).toBeCloseTo(0.05);
    expect(pose.position[1]).toBeCloseTo(0.2 * k); // lifted by its scaled half-height
    expect(pose.position[2]).toBeCloseTo(-0.1); // drag up moves away from the pupil
    expect(pose.rotation).toEqual([0, 90, 0]);
    expect(pose.innerPosition).toEqual([-0.01, -0.02, 0.03]);
    expect(pose.tilt).toEqual([-0, 0, 0]); // upright on a table
  });

  it('on a card the model is smaller, leans back to face the pupil and never dips into the card', () => {
    const pose = arModelPose(meta, { rotationY: 0, userScale: 1, offset: [0, 0] }, 'card');
    expect(pose.scale[0]).toBeCloseTo(CARD_MODEL_SIZE_M / 0.4);
    expect(pose.tilt).toEqual([-CARD_TILT_DEG, 0, 0]);
    const tilt = (CARD_TILT_DEG * Math.PI) / 180;
    for (const organ of content.organs) {
      for (const file of [organ.model, ...(organ.views ?? []).flatMap(v => v.model ?? [])]) {
        const m = getModelMeta(file)!;
        for (let yaw = 0; yaw < 2 * Math.PI; yaw += 0.3) {
          const p = arModelPose(m, { rotationY: yaw, userScale: 1, offset: [0, 0] }, 'card');
          const [hx, hy, hz] = m.halfExtent.map(h => h * p.scale[0]);
          const depth = hx * Math.abs(Math.sin(yaw)) + hz * Math.abs(Math.cos(yaw));
          const reach = hy * Math.cos(tilt) + depth * Math.sin(tilt);
          expect(p.position[1] - reach).toBeGreaterThanOrEqual(-1e-9);
          // The tablet finds a card from about 25 cm: the model stays well clear of the lens.
          expect(p.position[1] + reach).toBeLessThan(0.21);
        }
      }
    }
  });

  it('matches the viewer transform up to the lift and the move axis', () => {
    // Same scale and rotation as modelToWorld (transform.ts) with no offset.
    const t = { rotationY: 0.7, userScale: 1.5, offset: [0, 0] as [number, number] };
    const pose = arModelPose(meta, t);
    const p: Vec3 = [0.03, 0.1, 0];
    const viewer = modelToWorld(p, meta.center, pose.scale[0] / t.userScale, t);
    const local = p.map((v, i) => (v + pose.innerPosition[i]) * pose.scale[0]);
    const c = Math.cos(t.rotationY);
    const s = Math.sin(t.rotationY);
    expect(c * local[0] + s * local[2]).toBeCloseTo(viewer[0]);
    expect(local[1] + pose.position[1]).toBeCloseTo(viewer[1] + pose.position[1]);
    expect(-s * local[0] + c * local[2]).toBeCloseTo(viewer[2]);
  });

  it('resolves labels through node aliases and skips missing nodes', () => {
    const parts = [
      { name: 'A', node: 'a' },
      { name: 'B', node: 'b' },
      { name: 'C', node: 'missing' },
      { name: 'D' },
    ];
    const aliases = jest.requireActual('../nodeAliases').nodeAliases as Record<string, Record<string, string>>;
    aliases.test_organ = { a: 'a_glb' };
    try {
      expect(arLabels('test_organ', parts, meta).map(l => [l.partName, l.modelPosition])).toEqual([
        ['A', [0.03, 0.1, 0]],
        ['B', [-0.02, -0.15, 0.05]],
      ]);
    } finally {
      delete aliases.test_organ;
    }
  });

  it('labels every heart part on the real model, at most three at a time', () => {
    const heart = content.organs.find(o => o.id === 'heart')!;
    const labels = arLabels('heart', heart.parts, getModelMeta(heart.model)!);
    expect(labels.map(l => l.partName)).toEqual(heart.parts.filter(p => p.node).map(p => p.name));
    expect(visibleLabels(labels, heart.parts[3].name).map(l => l.partName)[0]).toBe(heart.parts[3].name);
    expect(visibleLabels(labels, heart.parts[0].name)).toHaveLength(3);
  });

  it('turns the model to face the camera when placed on a table', () => {
    expect(yawFacingCamera([0, 0, -1])).toBeCloseTo(0); // camera looks down −Z → model faces +Z
    expect(yawFacingCamera([1, -0.5, 0])).toBeCloseTo(-90);
    expect(yawFacingCamera([0, -1, 0])).toBe(0); // looking straight down: keep the default
  });

  it('prefers detected planes for placement and ignores feature points', () => {
    const at = (type: string, x: number) => ({ type, transform: { position: [x, 0, 0] as Vec3 } });
    expect(pickPlacementHit([at('FeaturePoint', 1), at('ExistingPlane', 2), at('ExistingPlaneUsingExtent', 3)])).toEqual([3, 0, 0]);
    expect(pickPlacementHit([at('EstimatedHorizontalPlane', 4)])).toEqual([4, 0, 0]);
    expect(pickPlacementHit([at('FeaturePoint', 1)])).toBeNull();
    expect(pickPlacementHit([])).toBeNull();
  });

  it('hides labels behind the camera', () => {
    expect(isInFront([0, 0, 0], [0, 0, -1], [0, 0, -0.5])).toBe(true);
    expect(isInFront([0, 0, 0], [0, 0, -1], [0, 0, 0.5])).toBe(false);
  });
});

describe('model metadata (scripts/build-model-meta.mjs)', () => {
  it('has a box and every content node for each bundled model', () => {
    for (const organ of content.organs) {
      const meta = getModelMeta(organ.model);
      if (!meta) continue; // organs without a model file yet (Muscular, Reproductive)
      expect(Math.max(...meta.halfExtent)).toBeGreaterThan(0);
      for (const part of organ.parts) if (part.node) expect(meta.nodes[part.node]).toHaveLength(3);
    }
    expect(getModelMeta('heart.glb')).toBeDefined();
  });
});

describe('recordPlacementOnce', () => {
  it('writes once per organ per session, then evaluates badges', () => {
    const record = jest.fn();
    const evaluate = jest.fn();
    const session = new Set<string>();
    expect(recordPlacementOnce(session, 'heart', 1000, { record, evaluate })).toBe(true);
    expect(recordPlacementOnce(session, 'heart', 2000, { record, evaluate })).toBe(false);
    expect(recordPlacementOnce(session, 'lungs', 3000, { record, evaluate })).toBe(true);
    expect(record.mock.calls).toEqual([
      ['heart', 1000],
      ['lungs', 3000],
    ]);
    expect(evaluate.mock.calls).toEqual([[1000], [3000]]);
  });

  it('never throws into the AR screen', () => {
    const record = jest.fn(() => {
      throw new Error('db closed');
    });
    expect(recordPlacementOnce(new Set(), 'heart', 1, { record, evaluate: jest.fn() })).toBe(false);
  });

  it('defaults to the ar_placement repository and badge evaluation', () => {
    jest.isolateModules(() => {
      const recordArPlacement = jest.fn();
      const evaluateAndPersistBadges = jest.fn();
      jest.doMock('../../../data/repositories/arPlacement', () => ({ recordArPlacement }));
      jest.doMock('../../../data/repositories/badges', () => ({ evaluateAndPersistBadges }));
      const { recordPlacementOnce: fresh } = require('../placements');
      fresh(new Set(), 'heart', 42);
      expect(recordArPlacement).toHaveBeenCalledWith('heart', 42);
      expect(evaluateAndPersistBadges).toHaveBeenCalledWith(42);
    });
  });
});

describe('ViroReact usage ping is off (AGENTS.md: no telemetry)', () => {
  it('switches it off in JS and in the manifest', () => {
    const viro = require('@reactvision/react-viro');
    require('../viro');
    expect(viro.ViroTelemetry.setEnabled).toHaveBeenCalledWith(false);
    const manifest = fs.readFileSync(
      path.join(__dirname, '../../../../android/app/src/main/AndroidManifest.xml'),
      'utf8',
    );
    expect(manifest).toMatch(/com\.reactvision\.ViroTelemetryEnabled"\s+android:value="false"/);
    expect(manifest).toMatch(/com\.google\.ar\.core"\s+android:value="optional"/);
  });
});
