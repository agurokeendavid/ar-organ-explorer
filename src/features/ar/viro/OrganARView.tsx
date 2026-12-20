// ViroReact + ARCore scene for the AR Scanner / AR view (docs/04-ar-and-3d.md → Scene).
// Only this folder imports ViroReact, and only through ./index.ts, which switches the usage ping
// off before any navigator can mount (AGENTS.md: no telemetry).
//
// ViroARSceneNavigator
// └─ ViroARScene (onTrackingUpdated)
//    ├─ ViroAmbientLight, ViroSpotLight (casts the shadow)
//    ├─ card mode:  ViroARImageMarker per printed card → organ model on the card
//    └─ table mode: ViroNode at the hit-test point under the reticle → organ model
//       organ model = shadow quad + ViroNode (position, tilt) ⊃ ViroNode (turn, scale) ⊃
//                     Viro3DObject, label nodes (pose from arModelPose)
//
// One anchor per session: the card or table pose is set once; tool, label and part changes only
// change the inner node's transform, never the anchor.

import React, {
  createContext,
  MutableRefObject,
  ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { PixelRatio, StyleProp, ViewStyle } from 'react-native';
import {
  Viro3DObject,
  ViroAmbientLight,
  ViroARImageMarker,
  ViroARScene,
  ViroARSceneNavigator,
  ViroARTrackingTargets,
  ViroNode,
  ViroQuad,
  ViroSpotLight,
} from '@reactvision/react-viro';
import { AR_CARDS, CARD_WIDTH_M, isCardInView } from '../arCards';
import {
  AR_AMBIENT_INTENSITY,
  AR_SPOT_INTENSITY,
  arModelPose,
  getModelMeta,
  isInFront,
  pickPlacementHit,
  yawFacingCamera,
  type HitResult,
} from '../arModel';
import type { ResolvedLabel } from '../labels';
import { getModelSource } from '../modelAssets';
import { cameraTrackingFromViro, type CameraTracking, type ScanMode } from '../scanState';
import type { ModelTransform, Vec3 } from '../transform';
import { cardImages } from './cardImages';

ViroARTrackingTargets.createTargets(
  Object.fromEntries(
    AR_CARDS.filter(card => cardImages[card.target] != null).map(card => [
      card.target,
      { source: cardImages[card.target], orientation: 'Up', physicalWidth: CARD_WIDTH_M, type: 'Image' },
    ]),
  ),
);

/** A label anchor projected onto the AR view, in dp. */
export type ProjectedLabel = { partName: string; x: number; y: number };

export type OrganARViewApi = {
  /** Table mode: place the organ on the surface under the reticle. Resolves false if none. */
  place: () => Promise<boolean>;
};

export type OrganARViewProps = {
  mode: ScanMode;
  /** Card mode: tracking target of the card the model stands on. */
  cardTarget: string | null;
  modelFile: string | null;
  modelVisible: boolean;
  transform: ModelTransform;
  /** Labels to show (already limited to three); empty when labels are off. */
  labels: readonly ResolvedLabel[];
  lightColor: string;
  onTracking: (camera: CameraTracking) => void;
  onCard: (target: string, inView: boolean) => void;
  onSurface: (found: boolean) => void;
  onLabels: (labels: ProjectedLabel[]) => void;
  onModelError: () => void;
  apiRef: MutableRefObject<OrganARViewApi | null>;
  style?: StyleProp<ViewStyle>;
};

const SceneProps = createContext<OrganARViewProps | null>(null);

/** How often the reticle hit test (table mode) and the label projection run. */
const HIT_TEST_MS = 350;
const LABEL_MS = 120;

export function OrganARView(props: OrganARViewProps) {
  return (
    <SceneProps.Provider value={props}>
      <ViroARSceneNavigator
        autofocus
        worldAlignment="Gravity"
        numberOfTrackedImages={1}
        initialScene={{ scene: OrganScene as unknown as () => React.JSX.Element }}
        style={props.style}
      />
    </SceneProps.Provider>
  );
}

type NavigatorApi = {
  project: (point: Vec3) => Promise<{ screenPosition: [number, number] }>;
};

type CameraOrientation = { position: Vec3; forward: Vec3 };

function OrganScene({ arSceneNavigator }: { arSceneNavigator: NavigatorApi }) {
  const props = useContext(SceneProps)!;
  const { mode, cardTarget, apiRef, onSurface, onTracking } = props;
  const sceneRef = useRef<ViroARScene>(null);
  const lastHit = useRef<{ position: Vec3; yaw: number } | null>(null);
  const [tablePose, setTablePose] = useState<{ position: Vec3; yaw: number } | null>(null);

  // Table mode: is there a surface under the reticle? A hit test along the camera's centre ray,
  // a few times a second (no per-frame events cross the bridge).
  useEffect(() => {
    if (mode !== 'table' || tablePose) return;
    let alive = true;
    let found = false;
    const tick = async () => {
      const scene = sceneRef.current;
      if (!scene) return;
      try {
        const cam = (await scene.getCameraOrientationAsync()) as unknown as CameraOrientation;
        const results = (await scene.performARHitTestWithRay(cam.forward)) as HitResult[];
        const hit = pickPlacementHit(results ?? []);
        lastHit.current = hit ? { position: hit, yaw: yawFacingCamera(cam.forward) } : null;
        if (alive && !!hit !== found) {
          found = !!hit;
          onSurface(found);
        }
      } catch {
        // A failed hit test is a frame without a surface.
      }
    };
    const id = setInterval(tick, HIT_TEST_MS);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, [mode, tablePose, onSurface]);

  useEffect(() => {
    apiRef.current = {
      place: async () => {
        if (mode !== 'table') return false;
        const pose = lastHit.current;
        if (!pose) return false;
        setTablePose(pose);
        return true;
      },
    };
    return () => {
      apiRef.current = null;
    };
  }, [apiRef, mode]);

  // Leaving table mode (only possible before placing) forgets the pose.
  useEffect(() => {
    if (mode !== 'table') setTablePose(null);
  }, [mode]);

  return (
    <ViroARScene
      ref={sceneRef}
      onTrackingUpdated={(state: number, reason: number) => onTracking(cameraTrackingFromViro(state, reason))}
    >
      <ViroAmbientLight color={props.lightColor} intensity={AR_AMBIENT_INTENSITY} />
      <ViroSpotLight
        color={props.lightColor}
        intensity={AR_SPOT_INTENSITY}
        position={[0, 2, 0.4]}
        direction={[0, -1, -0.2]}
        innerAngle={10}
        outerAngle={45}
        attenuationStartDistance={3}
        attenuationEndDistance={6}
        castsShadow
        shadowOpacity={0.2}
        shadowMapSize={1024}
        shadowNearZ={0.1}
        shadowFarZ={4}
      />
      {mode === 'card'
        ? AR_CARDS.filter(card => cardImages[card.target] != null).map(card => (
            <ViroARImageMarker
              key={card.target}
              target={card.target}
              onAnchorFound={(a: { trackingMethod?: string }) => props.onCard(card.target, isCardInView(a?.trackingMethod))}
              onAnchorUpdated={(a: { trackingMethod?: string }) => props.onCard(card.target, isCardInView(a?.trackingMethod))}
              onAnchorRemoved={() => props.onCard(card.target, false)}
            >
              {cardTarget === card.target ? (
                <OrganModel key={props.modelFile} sceneNavigator={arSceneNavigator} sceneRef={sceneRef} />
              ) : null}
            </ViroARImageMarker>
          ))
        : null}
      {mode === 'table' && tablePose ? (
        <ViroNode position={tablePose.position} rotation={[0, tablePose.yaw, 0]}>
          <OrganModel key={props.modelFile} sceneNavigator={arSceneNavigator} sceneRef={sceneRef} />
        </ViroNode>
      ) : null}
    </ViroARScene>
  );
}

function OrganModel({
  sceneNavigator,
  sceneRef,
}: {
  sceneNavigator: NavigatorApi;
  sceneRef: MutableRefObject<ViroARScene | null>;
}): ReactNode {
  const props = useContext(SceneProps)!;
  const { mode, modelFile, modelVisible, transform, labels, onLabels, onModelError } = props;
  const meta = modelFile ? getModelMeta(modelFile) : undefined;
  const source = modelFile ? getModelSource(modelFile) : undefined;
  const labelNodes = useRef<Record<string, ViroNode | null>>({});

  // Label anchors: each label is an empty node at its part's origin inside the model, so its
  // world position follows the anchor and the transform. Project those onto the view.
  useEffect(() => {
    if (!modelVisible || labels.length === 0) {
      onLabels([]);
      return;
    }
    let alive = true;
    let last = '';
    const tick = async () => {
      const scene = sceneRef.current;
      if (!scene) return;
      try {
        const cam = (await scene.getCameraOrientationAsync()) as unknown as CameraOrientation;
        const out: ProjectedLabel[] = [];
        for (const label of labels) {
          const node = labelNodes.current[label.partName];
          if (!node) continue;
          const t = (await node.getTransformAsync()) as { position: Vec3 };
          if (!isInFront(cam.position, cam.forward, t.position)) continue;
          const { screenPosition } = await sceneNavigator.project(t.position);
          // Viro answers in physical pixels; the overlay works in dp.
          out.push({
            partName: label.partName,
            x: PixelRatio.roundToNearestPixel(screenPosition[0] / PixelRatio.get()),
            y: PixelRatio.roundToNearestPixel(screenPosition[1] / PixelRatio.get()),
          });
        }
        const key = out.map(p => `${p.partName}:${Math.round(p.x)},${Math.round(p.y)}`).join('|');
        if (alive && key !== last) {
          last = key;
          onLabels(out);
        }
      } catch {
        // Skip a frame; the next tick tries again.
      }
    };
    const id = setInterval(tick, LABEL_MS);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, [modelVisible, labels, onLabels, sceneNavigator, sceneRef]);

  if (!meta || source == null) return null;
  const pose = arModelPose(meta, transform, mode);
  return (
    <ViroNode visible={modelVisible}>
      {/* Shadow on the card or table, under the model. */}
      <ViroQuad rotation={[-90, 0, 0]} width={0.4} height={0.4} arShadowReceiver />
      <ViroNode position={pose.position} rotation={pose.tilt}>
        <ViroNode rotation={pose.rotation} scale={pose.scale}>
          <Viro3DObject
            source={source}
            type="GLB"
            position={pose.innerPosition}
            onError={onModelError}
          />
          {labels.map(label => (
            <ViroNode
              key={label.partName}
              ref={(node: ViroNode | null) => {
                labelNodes.current[label.partName] = node;
              }}
              position={[
                label.modelPosition[0] + pose.innerPosition[0],
                label.modelPosition[1] + pose.innerPosition[1],
                label.modelPosition[2] + pose.innerPosition[2],
              ]}
            />
          ))}
        </ViroNode>
      </ViroNode>
    </ViroNode>
  );
}
