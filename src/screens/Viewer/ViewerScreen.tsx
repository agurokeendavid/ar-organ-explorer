import React, { Component, ReactNode, useCallback, useMemo, useReducer, useRef, useState } from 'react';
import { ActivityIndicator, LayoutChangeEvent, StyleSheet, Text, View } from 'react-native';
import {
  GestureDetector,
  usePanGesture,
  usePinchGesture,
  useSimultaneousGestures,
  useExclusiveGestures,
  useTapGesture,
} from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PartChip } from '../../components/PartChip';
import { ScreenBackHeader } from '../../components/ScreenBackHeader';
import { RootStackScreenProps } from '../../app/navigation/types';
import { getOrgan } from '../../data/content';
import { ControlBar } from '../../features/ar/ControlBar';
import { LabelOverlay, PlacedLabel } from '../../features/ar/LabelOverlay';
import { resolveLabels, visibleLabels } from '../../features/ar/labels';
import { getModelSource } from '../../features/ar/modelAssets';
import { contentNodeName } from '../../features/ar/nodeAliases';
import { PartInfoSheet } from '../../features/ar/PartInfoSheet';
import {
  metresPerDpAtOrigin,
  projectToStage,
  VIEWER_CAMERA,
} from '../../features/ar/projection';
import { initialInspectState, inspectReducer, modelToWorld } from '../../features/ar/transform';
import { LoadedModelInfo, OrganScene, PickFn } from '../../features/ar/viewer/OrganScene';
import { colors, radius, spacing, textStyles } from '../../theme/tokens';

export function ViewerScreen({ route, navigation }: RootStackScreenProps<'Viewer'>) {
  const { organId, partName } = route.params;
  const organ = getOrgan(organId);

  if (!organ) {
    return null;
  }

  return <Viewer key={organ.id} organId={organ.id} partName={partName} onBack={navigation.goBack} />;
}

function Viewer({
  organId,
  partName,
  onBack,
}: {
  organId: string;
  partName?: string;
  onBack: () => void;
}) {
  const organ = getOrgan(organId)!;
  const firstPart = organ.parts[0]?.name ?? '';
  const [state, dispatch] = useReducer(inspectReducer, initialInspectState(firstPart, partName));
  const [sheetOpen, setSheetOpen] = useState(partName != null);
  const [stage, setStage] = useState({ width: 0, height: 0 });
  const [model, setModel] = useState<LoadedModelInfo | null>(null);
  const pickRef = useRef<PickFn | null>(null);

  const source = getModelSource(organ.model);
  const partNodes = useMemo(
    () => organ.parts.map(p => p.node).filter((n): n is string => !!n),
    [organ],
  );
  const activePart = organ.parts.find(p => p.name === state.selectedPart) ?? organ.parts[0];

  const selectPart = useCallback((name: string) => {
    dispatch({ type: 'selectPart', part: name });
    setSheetOpen(true);
  }, []);

  // --- gestures: one-finger drag uses the active tool, pinch always scales, tap picks ---
  const metresPerDp = metresPerDpAtOrigin(VIEWER_CAMERA, stage.height);
  const pan = usePanGesture({
    runOnJS: true,
    maxPointers: 1,
    onUpdate: e => {
      dispatch({ type: 'drag', dx: e.changeX, dy: e.changeY, metresPerDp });
    },
  });
  const pinch = usePinchGesture({
    runOnJS: true,
    onUpdate: e => {
      dispatch({ type: 'pinch', scaleChange: e.scaleChange });
    },
  });
  const tap = useTapGesture({
    runOnJS: true,
    onDeactivate: e => {
      if (e.canceled) return;
      const pick = pickRef.current;
      if (!pick) return;
      pick(e.x, e.y)
        .then(name => {
          if (!name) return;
          const node = contentNodeName(organ.id, name, partNodes);
          const part = node ? organ.parts.find(p => p.node === node) : undefined;
          if (part) selectPart(part.name);
        })
        .catch(() => {
          // A failed pick is a missed tap, not an error state.
        });
    },
  });
  const gesture = useExclusiveGestures(useSimultaneousGestures(pan, pinch), tap);

  // --- labels: project named-node positions through the same transform as the model ---
  const labels: PlacedLabel[] = useMemo(() => {
    if (!model || !state.labelsVisible || stage.width === 0) return [];
    const resolved = resolveLabels(organ.parts, model.nodePositions);
    const out: PlacedLabel[] = [];
    for (const label of visibleLabels(resolved, state.selectedPart)) {
      const world = modelToWorld(label.modelPosition, model.center, model.normScale, state.transform);
      const anchor = projectToStage(world, VIEWER_CAMERA, stage.width, stage.height);
      if (!anchor) continue;
      if (anchor.x < 0 || anchor.y < 0 || anchor.x > stage.width || anchor.y > stage.height) continue;
      out.push({ partName: label.partName, anchor, selected: label.partName === state.selectedPart });
    }
    return out;
  }, [model, organ, stage, state.labelsVisible, state.selectedPart, state.transform]);

  const onStageLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setStage({ width, height });
  };

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <ScreenBackHeader title={`${organ.name} · 3D`} subtitle="no camera needed" onBack={onBack} />

      <GestureDetector gesture={gesture}>
        <View style={styles.stage} onLayout={onStageLayout} collapsable={false}>
          {source != null ? (
            <SceneErrorBoundary fallback={<StageError />}>
              <OrganScene
                organId={organ.id}
                source={source}
                partNodes={partNodes}
                transform={state.transform}
                onLoaded={setModel}
                pickRef={pickRef}
                style={StyleSheet.absoluteFill}
              />
            </SceneErrorBoundary>
          ) : (
            <StageError />
          )}
          {source != null && !model ? (
            <View style={styles.centered} pointerEvents="none">
              <ActivityIndicator color={colors.primary.default} />
            </View>
          ) : null}
          {organ.modelCredit ? (
            <Text style={[textStyles.micro, styles.credit]} pointerEvents="none">
              {organ.modelCredit}
            </Text>
          ) : null}
          <LabelOverlay
            labels={labels}
            stageWidth={stage.width}
            stageHeight={stage.height}
            onSelect={selectPart}
          />
        </View>
      </GestureDetector>

      <ControlBar
        tool={state.tool}
        labelsVisible={state.labelsVisible}
        onToolChange={tool => dispatch({ type: 'setTool', tool })}
        onToggleLabels={() => dispatch({ type: 'toggleLabels' })}
        onReset={() => dispatch({ type: 'reset', firstPart })}
      />

      {sheetOpen && activePart ? (
        <PartInfoSheet
          name={activePart.name}
          description={activePart.description}
          onBack={() => setSheetOpen(false)}
        />
      ) : (
        <View style={styles.partChips}>
          {organ.parts.map(part => (
            <PartChip
              key={part.name}
              label={part.name}
              selected={part.name === activePart?.name}
              onPress={() => selectPart(part.name)}
              style={styles.partChipPadding}
            />
          ))}
        </View>
      )}
    </SafeAreaView>
  );
}

function StageError() {
  return (
    <View style={styles.centered} pointerEvents="none">
      <Text style={[textStyles.bodySm, styles.stageMessage]} accessibilityRole="alert">
        This model couldn't be loaded.
      </Text>
    </View>
  );
}

class SceneErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg.app,
  },
  stage: {
    flex: 1,
    marginHorizontal: spacing[20],
    borderRadius: radius.xl,
    overflow: 'hidden',
    backgroundColor: colors.stage.outer,
    experimental_backgroundImage: `radial-gradient(120% 100% at 50% 30%, ${colors.stage.inner} 0%, ${colors.stage.outer} 72%)`,
  },
  centered: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stageMessage: {
    color: colors.text.muted,
  },
  credit: {
    position: 'absolute',
    left: spacing[12],
    right: spacing[12],
    bottom: spacing[8],
    color: colors.text.muted,
  },
  partChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[8],
    paddingHorizontal: spacing[20],
    paddingBottom: spacing[16],
  },
  partChipPadding: {
    paddingHorizontal: spacing[13],
    paddingVertical: spacing[8],
  },
});
