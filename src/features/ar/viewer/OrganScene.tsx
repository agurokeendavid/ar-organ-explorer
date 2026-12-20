// Filament scene for the non-AR 3D viewer (docs/decisions.md → "3D viewer renderer").
// Renders one organ GLB, applies the shared ModelTransform to its root, reports the
// positions of named part nodes for labels, and exposes tap-to-pick by node name.
// The UI never depends on model geometry: everything is normalized from the AABB.

import React, { MutableRefObject, useEffect, useMemo } from 'react';
import { ViewStyle } from 'react-native';
import {
  Camera,
  DefaultLight,
  FilamentScene,
  FilamentView,
  ModelRenderer,
  useFilamentContext,
  useModel,
} from 'react-native-filament';
import type { BufferSource } from 'react-native-filament';
import { glbNodeName } from '../nodeAliases';
import type { ViewerCamera } from '../projection';
import { ModelTransform, normalizationScale, Vec3 } from '../transform';

export type LoadedModelInfo = {
  /** AABB centre in model space. */
  center: Vec3;
  /** Scale that fits the longest axis to NORMALIZED_SIZE_M. */
  normScale: number;
  /** Node origins in model space, keyed by content.json node name. Missing nodes are absent. */
  nodePositions: Record<string, Vec3>;
};

/** Resolves a stage tap (dp) to the GLB entity name under the finger, if any. */
export type PickFn = (x: number, y: number) => Promise<string | undefined>;

export type OrganSceneProps = {
  organId: string;
  source: BufferSource;
  /** content.json node names to resolve for labels. */
  partNodes: readonly string[];
  transform: ModelTransform;
  /** Must be the camera the labels are projected with. */
  camera: ViewerCamera;
  onLoaded: (info: LoadedModelInfo) => void;
  pickRef: MutableRefObject<PickFn | null>;
  style?: ViewStyle;
};

const CAMERA_TARGET: Vec3 = [0, 0, 0];

export function OrganScene({ style, camera, ...modelProps }: OrganSceneProps) {
  return (
    <FilamentScene>
      <FilamentView style={style} enableTransparentRendering>
        <Camera
          cameraPosition={[0, 0, camera.distance]}
          cameraTarget={CAMERA_TARGET}
          focalLengthInMillimeters={camera.focalLengthMm}
          near={camera.near}
          far={camera.far}
        />
        <DefaultLight />
        <OrganModel {...modelProps} />
      </FilamentView>
    </FilamentScene>
  );
}

function OrganModel({
  organId,
  source,
  partNodes,
  transform,
  onLoaded,
  pickRef,
}: Omit<OrganSceneProps, 'style' | 'camera'>) {
  const { transformManager, nameComponentManager, view } = useFilamentContext();
  const model = useModel(source);
  // useModel returns a fresh object every render; key on the asset, which is stable once loaded.
  const asset = model.state === 'loaded' ? model.asset : undefined;
  const rootEntity = model.state === 'loaded' ? model.rootEntity : undefined;
  const boundingBox = model.state === 'loaded' ? model.boundingBox : undefined;

  const loaded = useMemo(() => {
    if (!asset || !rootEntity || !boundingBox) return null;
    // Read node origins with the root at identity, i.e. in model space.
    transformManager.setTransform(rootEntity, transformManager.createIdentityMatrix());
    const nodePositions: Record<string, Vec3> = {};
    for (const node of partNodes) {
      const entity = asset.getFirstEntityByName(glbNodeName(organId, node));
      if (!entity) continue; // missing node → no label, never a guessed position
      const t = transformManager.getWorldTransform(entity).translation;
      nodePositions[node] = [t[0], t[1], t[2]];
    }
    const center: Vec3 = [boundingBox.center[0], boundingBox.center[1], boundingBox.center[2]];
    const halfExtent: Vec3 = [
      boundingBox.halfExtent[0],
      boundingBox.halfExtent[1],
      boundingBox.halfExtent[2],
    ];
    return { rootEntity, info: { center, normScale: normalizationScale(halfExtent), nodePositions } };
    // partNodes/organId are stable per screen; recompute only when the asset changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [asset, rootEntity, boundingBox, transformManager]);

  useEffect(() => {
    if (loaded) onLoaded(loaded.info);
  }, [loaded, onLoaded]);

  // world = T(offset) · Ry · S(k) · T(−center) — must match modelToWorld() in transform.ts.
  useEffect(() => {
    if (!loaded) return;
    const { rootEntity: root, info } = loaded;
    const k = info.normScale * transform.userScale;
    const c = info.center;
    transformManager.setEntityPosition(root, [-c[0], -c[1], -c[2]], false);
    transformManager.setEntityScale(root, [k, k, k], true);
    transformManager.setEntityRotation(root, transform.rotationY, [0, 1, 0], true);
    transformManager.setEntityPosition(
      root,
      [transform.offset[0], transform.offset[1], 0],
      true,
    );
  }, [loaded, transform, transformManager]);

  useEffect(() => {
    pickRef.current = async (x, y) => {
      const entity = await view.pickEntity(x, y);
      if (!entity) return undefined;
      return nameComponentManager.getEntityName(entity) ?? undefined;
    };
    return () => {
      pickRef.current = null;
    };
  }, [pickRef, view, nameComponentManager]);

  return <ModelRenderer model={model} />;
}
