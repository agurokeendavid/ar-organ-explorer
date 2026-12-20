import React, {
  Component,
  ReactNode,
  useCallback,
  useMemo,
  useReducer,
  useRef,
  useState,
} from 'react';
import {
  ActivityIndicator,
  LayoutChangeEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  GestureDetector,
  usePanGesture,
  usePinchGesture,
  useSimultaneousGestures,
  useExclusiveGestures,
  useTapGesture,
} from 'react-native-gesture-handler';
import { RootStackScreenProps } from '../../app/navigation/types';
import { useImmersive } from '../../app/shell/immersive';
import { RobotNote } from '../../components/RobotNote';
import { Screen } from '../../components/Screen';
import { getOrgan, getOrganView } from '../../data/content';
import { ControlBar } from '../../features/ar/ControlBar';
import { ViewSwitch } from '../../features/ar/ViewSwitch';
import { LabelOverlay, PlacedLabel } from '../../features/ar/LabelOverlay';
import { resolveLabels, visibleLabels } from '../../features/ar/labels';
import { getModelSource } from '../../features/ar/modelAssets';
import { contentNodeName } from '../../features/ar/nodeAliases';
import {
  metresPerDpAtOrigin,
  projectToStage,
  viewerCameraFor,
} from '../../features/ar/projection';
import {
  initialInspectState,
  inspectReducer,
  modelToWorld,
} from '../../features/ar/transform';
import {
  LoadedModelInfo,
  OrganScene,
  PickFn,
} from '../../features/ar/viewer/OrganScene';
import {
  edge,
  minTouch,
  motion,
  radius,
  spacing,
  raised,
} from '../../theme/tokens';
import { themed, useUi } from '../../theme/ui';

/** 3D viewer with the organ's overview, stats and parts (the former Organ detail screen). */
export function ViewerScreen({
  route,
  navigation,
}: RootStackScreenProps<'Viewer'>) {
  const { organId, partName, view } = route.params;
  const organ = getOrgan(organId);
  const [viewId, setViewId] = useState(view ?? organ?.views?.[0]?.id);

  if (!organ) {
    return null;
  }

  return (
    <Viewer
      // A view is a different model with its own parts, so it starts fresh.
      key={`${organ.id}:${viewId}`}
      organId={organ.id}
      viewId={viewId}
      onViewChange={setViewId}
      partName={partName}
      onBack={navigation.goBack}
    />
  );
}

function Viewer({
  organId,
  viewId,
  onViewChange,
  partName,
  onBack,
}: {
  organId: string;
  viewId?: string;
  onViewChange: (viewId: string) => void;
  partName?: string;
  onBack: () => void;
}) {
  const organ = getOrganView(getOrgan(organId)!, viewId);
  const { colors, text, layout } = useUi();
  const styles = useStyles();
  // A phone on its side has no height to spare: the nav bar goes and Back leads out.
  useImmersive(layout.short);
  const firstPart = organ.parts[0]?.name ?? '';
  const [state, dispatch] = useReducer(
    inspectReducer,
    initialInspectState(firstPart, partName),
  );
  const [stage, setStage] = useState({ width: 0, height: 0 });
  const [model, setModel] = useState<LoadedModelInfo | null>(null);
  const pickRef = useRef<PickFn | null>(null);

  const source = getModelSource(organ.model);
  const partNodes = useMemo(
    () => organ.parts.map(p => p.node).filter((n): n is string => !!n),
    [organ],
  );
  const activePart =
    organ.parts.find(p => p.name === state.selectedPart) ?? organ.parts[0];

  const selectPart = useCallback((name: string) => {
    dispatch({ type: 'selectPart', part: name });
  }, []);

  // --- gestures: one-finger drag uses the active tool, pinch always scales, tap picks ---
  const camera = useMemo(
    () => viewerCameraFor(stage.width, stage.height),
    [stage],
  );
  const metresPerDp = metresPerDpAtOrigin(camera, stage.height);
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
          const part = node
            ? organ.parts.find(p => p.node === node)
            : undefined;
          if (part) selectPart(part.name);
        })
        .catch(() => {
          // A failed pick is a missed tap, not an error state.
        });
    },
  });
  const gesture = useExclusiveGestures(
    useSimultaneousGestures(pan, pinch),
    tap,
  );

  // --- labels: project named-node positions through the same transform as the model ---
  const labels: PlacedLabel[] = useMemo(() => {
    if (!model || !state.labelsVisible || stage.width === 0) return [];
    const resolved = resolveLabels(organ.parts, model.nodePositions);
    const out: PlacedLabel[] = [];
    for (const label of visibleLabels(resolved, state.selectedPart)) {
      const world = modelToWorld(
        label.modelPosition,
        model.center,
        model.normScale,
        state.transform,
      );
      const anchor = projectToStage(world, camera, stage.width, stage.height);
      if (!anchor) continue;
      if (
        anchor.x < 0 ||
        anchor.y < 0 ||
        anchor.x > stage.width ||
        anchor.y > stage.height
      )
        continue;
      out.push({
        partName: label.partName,
        anchor,
        selected: label.partName === state.selectedPart,
      });
    }
    return out;
  }, [
    model,
    organ,
    stage,
    camera,
    state.labelsVisible,
    state.selectedPart,
    state.transform,
  ]);

  const onStageLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setStage({ width, height });
  };

  const viewSwitch =
    organ.views && viewId ? (
      <ViewSwitch
        views={organ.views}
        selected={viewId}
        onSelect={onViewChange}
      />
    ) : null;
  const controls = (
    <ControlBar
      tool={state.tool}
      labelsVisible={state.labelsVisible}
      onToolChange={tool => dispatch({ type: 'setTool', tool })}
      onToggleLabels={() => dispatch({ type: 'toggleLabels' })}
      onReset={() => dispatch({ type: 'reset', firstPart })}
    />
  );

  return (
    <Screen
      title="3D Viewer"
      subtitle={organ.name}
      group="model"
      onBack={onBack}
      fixed
      standalone={layout.short}
    >
      <View style={styles.panes}>
        <View style={styles.stagePane}>
          {layout.short ? null : viewSwitch}
          {/* The frame's border stays outside the measured stage, so labels line up. */}
          <View style={styles.frame}>
            <GestureDetector gesture={gesture}>
              <View
                style={styles.stage}
                onLayout={onStageLayout}
                collapsable={false}
              >
                {source != null ? (
                  <SceneErrorBoundary fallback={<StageError />}>
                    <OrganScene
                      organId={organ.id}
                      source={source}
                      partNodes={partNodes}
                      transform={state.transform}
                      camera={camera}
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
                    <ActivityIndicator
                      color={colors.primary.solid}
                      size="large"
                    />
                  </View>
                ) : null}
                <LabelOverlay
                  labels={labels}
                  stageWidth={stage.width}
                  stageHeight={stage.height}
                  onSelect={selectPart}
                />
                {organ.modelCredit && layout.tablet ? (
                  <Text
                    style={[text.credit, styles.credit]}
                    pointerEvents="none"
                  >
                    {organ.modelCredit}
                  </Text>
                ) : null}
              </View>
            </GestureDetector>
          </View>

          {layout.short ? null : controls}
        </View>

        <View style={styles.infoPane}>
          {layout.short ? viewSwitch : null}
          {layout.short ? controls : null}
          <ScrollView style={styles.fill} contentContainerStyle={styles.info}>
            {activePart ? (
              <RobotNote mood="happy">
                <Text style={[text.h3, { color: colors.text.primary }]}>
                  {activePart.name}
                </Text>
                <Text
                  style={[text.body, { color: colors.text.body }]}
                  accessibilityLiveRegion="polite"
                >
                  {activePart.description}
                </Text>
              </RobotNote>
            ) : null}

            <View style={styles.parts}>
              {organ.parts.map(part => {
                const selected = part.name === activePart?.name;
                return (
                  <Pressable
                    key={part.name}
                    onPress={() => selectPart(part.name)}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    style={({ pressed }) => [
                      styles.part,
                      selected && styles.partSelected,
                      pressed && styles.pressed,
                    ]}
                  >
                    <Text
                      style={[
                        text.bodyStrong,
                        styles.partLabel,
                        {
                          color: selected
                            ? colors.primary.on
                            : colors.text.primary,
                        },
                      ]}
                    >
                      {part.name}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Text style={[text.body, { color: colors.text.body }]}>
              {organ.blurb}
            </Text>
            <View style={styles.stats}>
              {organ.stats.map((stat, index) => {
                const tone =
                  colors.groups[index % 2 === 0 ? 'lessons' : 'progress'];
                return (
                  <View
                    key={stat.label}
                    accessible
                    style={[styles.stat, { backgroundColor: tone.solid }]}
                  >
                    <Text style={[text.h2, { color: tone.on }]}>
                      {stat.value}
                    </Text>
                    <Text style={[text.smallStrong, { color: tone.on }]}>
                      {stat.label}
                    </Text>
                  </View>
                );
              })}
            </View>
            {/* On a phone's small stage the credit would cover the labels. */}
            {organ.modelCredit && !layout.tablet ? (
              <Text style={[text.credit, { color: colors.text.muted }]}>
                {organ.modelCredit}
              </Text>
            ) : null}
          </ScrollView>
        </View>
      </View>
    </Screen>
  );
}

function StageError() {
  const { colors, text } = useUi();
  const styles = useStyles();
  return (
    <View style={styles.centered} pointerEvents="none">
      <Text
        style={[text.body, { color: colors.text.muted }]}
        accessibilityRole="alert"
      >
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

const useStyles = themed(({ colors, layout }) =>
  StyleSheet.create({
    panes: {
      flex: 1,
      flexDirection: layout.sideBySide ? 'row' : 'column',
      gap: layout.tablet ? spacing[18] : spacing[12],
    },
    // Upright phones give the model most of the height; the text below scrolls.
    stagePane: {
      flex: layout.sideBySide ? 1.15 : layout.tablet ? 1.25 : 2.1,
      gap: spacing[10],
    },
    frame: {
      flex: 1,
      overflow: 'hidden',
      borderWidth: 3,
      borderColor: colors.groups.model.solid,
      borderRadius: radius.xl,
    },
    stage: {
      flex: 1,
      backgroundColor: colors.stage.outer,
      experimental_backgroundImage: `radial-gradient(120% 100% at 50% 30%, ${colors.stage.inner} 0%, ${colors.stage.outer} 72%)`,
    },
    centered: {
      ...StyleSheet.absoluteFill,
      alignItems: 'center',
      justifyContent: 'center',
    },
    credit: {
      position: 'absolute',
      left: spacing[14],
      right: spacing[14],
      bottom: spacing[8],
      color: colors.text.muted,
    },
    fill: { flex: 1 },
    infoPane: { flex: 1, gap: spacing[10] },
    info: { gap: spacing[14], paddingBottom: spacing[12] },
    parts: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing[8] },
    part: {
      flexGrow: 1,
      flexBasis: '45%',
      minHeight: minTouch,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: spacing[8],
      paddingVertical: spacing[6],
      borderWidth: 2,
      borderColor: colors.border,
      ...raised(colors.border, edge.button),
      borderRadius: radius.sm,
      backgroundColor: colors.surface,
    },
    partSelected: {
      borderColor: colors.primary.solid,
      backgroundColor: colors.primary.solid,
      ...raised(colors.primary.edge, edge.button),
    },
    // Full chip width: Android can measure a shrink-wrapped label a hair too narrow, and then drops
    // its last word ("Arms and hands" was drawn as "Arms and").
    partLabel: { alignSelf: 'stretch', textAlign: 'center' },
    stats: { flexDirection: 'row', gap: spacing[12] },
    stat: { flex: 1, padding: spacing[14], borderRadius: radius.button },
    pressed: { transform: [{ translateY: motion.pressShift }] },
  }),
);
