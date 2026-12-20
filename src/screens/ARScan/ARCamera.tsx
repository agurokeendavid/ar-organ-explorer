import React, { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import {
  AppState,
  LayoutChangeEvent,
  Pressable,
  ScrollView,
  StatusBar,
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
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
  cancelAnimation,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useImmersive } from '../../app/shell/immersive';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { getOrgan, getOrganView, getPublishedOrgans } from '../../data/content';
import { cardForTarget } from '../../features/ar/arCards';
import { arLabels, AR_METRES_PER_DP, getModelMeta } from '../../features/ar/arModel';
import { ControlBar } from '../../features/ar/ControlBar';
import { ViewSwitch } from '../../features/ar/ViewSwitch';
import { LabelOverlay, PlacedLabel } from '../../features/ar/LabelOverlay';
import { visibleLabels } from '../../features/ar/labels';
import { recordPlacementOnce } from '../../features/ar/placements';
import {
  AR_STARTUP_TIMEOUT_MS,
  CameraTracking,
  CARD_LOST_DELAY_MS,
  coachText,
  initialScanState,
  modelVisible,
  ScanMode,
  scanReducer,
  trackingState,
} from '../../features/ar/scanState';
import { initialInspectState, inspectReducer } from '../../features/ar/transform';
import { OrganARView, OrganARViewApi, ProjectedLabel } from '../../features/ar/viro';
import { maxWidth, minTouch, motion, radius, spacing } from '../../theme/tokens';
import { themed, useUi } from '../../theme/ui';

// AR camera: scanning (docs/02-screens.md §6) and, once the organ is anchored, the AR view (§7).
// Both are phases of one screen on purpose: a separate route would tear down the AR session and
// lose the anchor, and the spec requires the anchor to survive tool and label changes.

type Props = {
  organId: string;
  onClose: () => void;
  onOpenViewer: () => void;
  /** AR never started tracking (or the session failed): show the unsupported state. */
  onStartFailed: () => void;
};

export default function ARCamera({ organId, onClose, onOpenViewer, onStartFailed }: Props) {
  useImmersive(true);
  const { colors, text, layout } = useUi();
  const styles = useStyles();
  const insets = useSafeAreaInsets();

  const [scan, dispatchScan] = useReducer(scanReducer, 'card', initialScanState);
  const tracking = trackingState(scan);
  const placedOrganId = scan.mode === 'card' ? scan.card?.organId ?? null : scan.placed ? organId : null;
  const baseOrgan = getOrgan(placedOrganId ?? organId);
  // Which model of an organ with several views: the card decides, or the switch on a table.
  const [tableView, setTableView] = useState(() => getOrgan(organId)?.views?.[0]?.id);
  const viewId = scan.mode === 'card' ? scan.card?.view : tableView;
  const organ = baseOrgan && getOrganView(baseOrgan, viewId);
  const meta = organ ? getModelMeta(organ.model) : undefined;
  const firstPart = organ?.parts[0]?.name ?? '';

  const [inspect, dispatchInspect] = useReducer(inspectReducer, firstPart, first => initialInspectState(first));
  const [sheetOpen, setSheetOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [modelError, setModelError] = useState(false);
  const [stage, setStage] = useState({ width: 0, height: 0 });
  const [projected, setProjected] = useState<ProjectedLabel[]>([]);
  const apiRef = useRef<OrganARViewApi | null>(null);
  const published = useMemo(() => new Set(getPublishedOrgans().map(o => o.id)), []);

  // --- tracking and cards ---------------------------------------------------------------
  const lastCamera = useRef<CameraTracking | null>(null);
  const onTracking = useCallback((camera: CameraTracking) => {
    if (lastCamera.current === camera) return;
    lastCamera.current = camera;
    dispatchScan({ type: 'tracking', camera });
  }, []);

  const cardSeen = useRef<string | null>(null);
  const lostTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onCard = useCallback(
    (target: string, inView: boolean) => {
      if (inView) {
        if (lostTimer.current) {
          clearTimeout(lostTimer.current);
          lostTimer.current = null;
        }
        if (cardSeen.current === target) return;
        cardSeen.current = target;
        dispatchScan({ type: 'cardInView', match: cardForTarget(target, published) });
      } else if (cardSeen.current === target && !lostTimer.current) {
        lostTimer.current = setTimeout(() => {
          lostTimer.current = null;
          cardSeen.current = null;
          dispatchScan({ type: 'cardOutOfView' });
        }, CARD_LOST_DELAY_MS);
      }
    },
    [published],
  );
  useEffect(() => () => {
    if (lostTimer.current) clearTimeout(lostTimer.current);
  }, []);

  const onSurface = useCallback((found: boolean) => dispatchScan({ type: 'surface', found }), []);
  const onModelError = useCallback(() => setModelError(true), []);

  // AR that never starts tracking (often: ARCore not installed and no Play Store) → 3D viewer.
  // The clock runs only while the app is in front: ARCore's install prompt opens the Play Store,
  // and a pupil coming back from installing it gets a fresh start, not the fallback.
  useEffect(() => {
    let id: ReturnType<typeof setTimeout> | null = null;
    const start = () => {
      if (id) clearTimeout(id);
      id = setTimeout(() => dispatchScan({ type: 'startupTimedOut' }), AR_STARTUP_TIMEOUT_MS);
    };
    const stop = () => {
      if (id) clearTimeout(id);
      id = null;
    };
    start();
    const sub = AppState.addEventListener('change', state => (state === 'active' ? start() : stop()));
    return () => {
      stop();
      sub.remove();
    };
  }, []);
  useEffect(() => {
    if (scan.unsupported) onStartFailed();
  }, [scan.unsupported, onStartFailed]);

  // --- placement: written once per organ per session, then badges ---------------------------
  const placedThisSession = useRef(new Set<string>());
  useEffect(() => {
    if (scan.placed && placedOrganId) recordPlacementOnce(placedThisSession.current, placedOrganId);
  }, [scan.placed, placedOrganId]);

  // A different card's organ starts from its own first part.
  useEffect(() => {
    dispatchInspect({ type: 'reset', firstPart });
    setSheetOpen(false);
  }, [firstPart]);

  const place = useCallback(async () => {
    const ok = (await apiRef.current?.place()) ?? false;
    if (ok) dispatchScan({ type: 'place' });
  }, []);

  const setMode = (mode: ScanMode) => {
    cardSeen.current = null;
    dispatchScan({ type: 'setMode', mode });
  };

  // --- labels ------------------------------------------------------------------------------
  const resolved = useMemo(
    () => (organ && meta ? arLabels(organ.id, organ.parts, meta) : []),
    [organ, meta],
  );
  const shownLabels = useMemo(
    () => (inspect.labelsVisible ? visibleLabels(resolved, inspect.selectedPart) : []),
    [resolved, inspect.labelsVisible, inspect.selectedPart],
  );
  const visible = modelVisible(scan) && !modelError;
  // On a phone on its side the panel is a column on the right, and labels stay clear of it.
  const openWidth = layout.short
    ? Math.max(0, stage.width - SIDE_PANEL - insets.right - spacing[16])
    : stage.width;
  const placedLabels: PlacedLabel[] = useMemo(
    () =>
      visible
        ? projected
            .filter(p => p.x >= 0 && p.y >= 0 && p.x <= openWidth && p.y <= stage.height)
            .map(p => ({
              partName: p.partName,
              anchor: { x: p.x, y: p.y },
              selected: p.partName === inspect.selectedPart,
            }))
        : [],
    [visible, projected, stage, openWidth, inspect.selectedPart],
  );

  const selectPart = useCallback((name: string) => {
    dispatchInspect({ type: 'selectPart', part: name });
    setSheetOpen(true);
  }, []);

  // --- gestures: same rules as the 3D viewer; a tap places the organ on a table -------------
  const pan = usePanGesture({
    runOnJS: true,
    maxPointers: 1,
    enabled: scan.placed,
    onUpdate: e => dispatchInspect({ type: 'drag', dx: e.changeX, dy: e.changeY, metresPerDp: AR_METRES_PER_DP }),
  });
  const pinch = usePinchGesture({
    runOnJS: true,
    enabled: scan.placed,
    onUpdate: e => dispatchInspect({ type: 'pinch', scaleChange: e.scaleChange }),
  });
  const tap = useTapGesture({
    runOnJS: true,
    enabled: scan.mode === 'table' && !scan.placed && tracking === 'found',
    onDeactivate: e => {
      if (!e.canceled) place();
    },
  });
  const gesture = useExclusiveGestures(useSimultaneousGestures(pan, pinch), tap);

  const coach = coachText(scan, id => getOrgan(id)?.name);
  const scanning = !scan.placed;
  const toast = !scanning && (tracking === 'lost' || tracking === 'dark' || scan.comingSoon) ? coach : '';
  const activePart = organ?.parts.find(p => p.name === inspect.selectedPart) ?? organ?.parts[0];

  const onStageLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setStage({ width, height });
  };

  const topGap = insets.top + (layout.short || layout.compact ? spacing[10] : spacing[18]);
  // The panel never reaches the top bar, whatever the text size; what doesn't fit scrolls.
  const room = stage.height - topGap - minTouch - insets.bottom - spacing[28];
  const panelMaxHeight = Math.max(0, layout.short ? room : Math.min(room, stage.height * 0.6));

  return (
    <View style={styles.root} onLayout={onStageLayout}>
      <StatusBar barStyle="light-content" />
      <OrganARView
        mode={scan.mode}
        cardTarget={scan.card?.target ?? null}
        modelFile={organ?.model ?? null}
        modelVisible={visible}
        transform={inspect.transform}
        labels={shownLabels}
        lightColor={colors.camera.on}
        onTracking={onTracking}
        onCard={onCard}
        onSurface={onSurface}
        onLabels={setProjected}
        onModelError={onModelError}
        apiRef={apiRef}
        style={StyleSheet.absoluteFill}
      />
      <GestureDetector gesture={gesture}>
        <View style={StyleSheet.absoluteFill} collapsable={false} accessible={false} />
      </GestureDetector>

      {scanning ? (
        <View style={styles.center} pointerEvents="none">
          <Reticle solid={tracking === 'found' || !!scan.comingSoon} />
          {/* Below the ring, which stays at the exact centre: that is where the table hit test aims. */}
          {coach && !layout.short ? (
            <View style={[styles.coachWrap, { top: stage.height / 2 + RETICLE / 2 + spacing[16] }]}>
              <Text style={[text.bodyStrong, styles.coach]} accessibilityLiveRegion="polite">
                {coach}
              </Text>
            </View>
          ) : null}
        </View>
      ) : (
        <LabelOverlay
          labels={placedLabels}
          stageWidth={openWidth}
          stageHeight={stage.height}
          onSelect={selectPart}
        />
      )}

      {/* Top bar: close, organ name, help */}
      <View style={[
          styles.top,
          {
            paddingTop: topGap,
            paddingLeft: insets.left + spacing[18],
            paddingRight: insets.right + spacing[18],
          },
        ]} pointerEvents="box-none">
        <RoundButton icon="close" label="Close AR" onPress={onClose} />
        <View style={styles.pill}>
          <Text style={[text.smallStrong, styles.onCamera]} numberOfLines={1}>
            {organ?.name}
          </Text>
        </View>
        <RoundButton icon="help-outline" label="How AR works" onPress={() => setHelpOpen(true)} />
      </View>

      {toast ? (
        <View
          style={[styles.toast, { top: topGap + minTouch + spacing[10] }]}
          pointerEvents="none"
          accessibilityLiveRegion="polite"
        >
          <Text style={[text.bodyStrong, { color: colors.text.primary }]}>{toast}</Text>
        </View>
      ) : null}

      {/* Bottom panel */}
      <View style={[
          styles.bottomWrap,
          {
            paddingBottom: insets.bottom + PANEL_MARGIN(layout.compact),
            paddingLeft: insets.left + PANEL_MARGIN(layout.compact),
            paddingRight: insets.right + PANEL_MARGIN(layout.compact),
          },
        ]} pointerEvents="box-none">
        <ScrollView
          style={[styles.panel, { maxHeight: panelMaxHeight }]}
          contentContainerStyle={styles.panelContent}
        >
          {scanning && layout.short && coach ? (
            <Text
              style={[text.bodyStrong, { color: colors.text.primary }]}
              accessibilityLiveRegion="polite"
            >
              {coach}
            </Text>
          ) : null}
          {modelError ? (
            <Text style={[text.body, { color: colors.text.body }]} accessibilityRole="alert">
              This model couldn't be loaded.
            </Text>
          ) : null}
          {scanning && scan.mode === 'card' ? (
            <>
              <Text style={[text.body, { color: colors.text.body }]}>
                {/* † new app copy */}
                No AR card? Place the model on a table instead.
              </Text>
              <Button label="Place on a table" tone="plain" icon="table-restaurant" small onPress={() => setMode('table')} />
            </>
          ) : null}
          {scan.mode === 'table' && organ?.views && tableView ? (
            <ViewSwitch views={organ.views} selected={tableView} onSelect={setTableView} />
          ) : null}
          {scanning && scan.mode === 'table' ? (
            <>
              <Button
                label="Place organ"
                tone="model"
                icon="place"
                disabled={tracking !== 'found'}
                onPress={place}
              />
              <Button label="Scan an AR card instead" tone="link" small onPress={() => setMode('card')} />
            </>
          ) : null}
          {!scanning && organ ? (
            <>
              <ControlBar
                tool={inspect.tool}
                labelsVisible={inspect.labelsVisible}
                onToolChange={tool => dispatchInspect({ type: 'setTool', tool })}
                onToggleLabels={() => dispatchInspect({ type: 'toggleLabels' })}
                onReset={() => {
                  dispatchInspect({ type: 'reset', firstPart });
                  setSheetOpen(false);
                }}
              />
              {sheetOpen && activePart ? (
                <ScrollView
                  nestedScrollEnabled
                  style={layout.short ? null : { maxHeight: layout.height * (layout.compact ? 0.24 : 0.3) }}
                  contentContainerStyle={styles.sheet}>
                  <Text style={[text.h3, { color: colors.text.primary }]} accessibilityRole="header">
                    {activePart.name}
                  </Text>
                  <Text style={[text.body, { color: colors.text.body }]} accessibilityLiveRegion="polite">
                    {activePart.description}
                  </Text>
                  <Button label="Back to parts" tone="link" small icon="arrow-back" onPress={() => setSheetOpen(false)} />
                </ScrollView>
              ) : (
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
                  {organ.parts.map(part => {
                    const selected = part.name === inspect.selectedPart;
                    return (
                      <Pressable
                        key={part.name}
                        accessibilityRole="button"
                        accessibilityState={{ selected }}
                        onPress={() => selectPart(part.name)}
                        style={({ pressed }) => [styles.chip, selected && styles.chipSelected, pressed && styles.pressed]}
                      >
                        <Text
                          style={[text.bodyStrong, { color: selected ? colors.primary.on : colors.text.primary }]}
                        >
                          {part.name}
                        </Text>
                      </Pressable>
                    );
                  })}
                </ScrollView>
              )}
              {organ.modelCredit ? (
                <Text style={[text.credit, { color: colors.text.muted }]}>{organ.modelCredit}</Text>
              ) : null}
            </>
          ) : null}
        </ScrollView>
      </View>

      {helpOpen ? <Help onClose={() => setHelpOpen(false)} onOpenViewer={onOpenViewer} /> : null}
    </View>
  );
}

function RoundButton({ icon, label, onPress }: { icon: string; label: string; onPress: () => void }) {
  const { colors } = useUi();
  const styles = useStyles();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      hitSlop={(minTouch - 38) / 2}
      style={({ pressed }) => [styles.round, pressed && styles.pressed]}
    >
      <Icon name={icon} size={22} color={colors.camera.on} />
    </Pressable>
  );
}

/** ~140 dp ring, pulsing while searching and solid once a card or surface is found. */
function Reticle({ solid }: { solid: boolean }) {
  const { layout } = useUi();
  const styles = useStyles();
  const reduced = useReducedMotion();
  const pulse = useSharedValue(1);

  useEffect(() => {
    if (solid || reduced) {
      cancelAnimation(pulse);
      pulse.value = 1;
      return;
    }
    pulse.value = withRepeat(
      withTiming(motion.reticle.scale, {
        duration: motion.reticle.duration / 2,
        easing: Easing.inOut(Easing.quad),
      }),
      -1,
      true,
    );
  }, [solid, reduced, pulse]);

  const animated = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
    opacity: solid ? 1 : 0.85,
  }));
  return <Animated.View style={[styles.reticle, layout.short && styles.reticleSmall, solid && styles.reticleSolid, animated]} />;
}

function Help({ onClose, onOpenViewer }: { onClose: () => void; onOpenViewer: () => void }) {
  const { colors, text } = useUi();
  const styles = useStyles();
  // † new app copy, pending teacher review
  const steps = [
    'Point the camera at the printed AR card for this body system. The model appears on the card.',
    'No card? Tap "Place on a table", point at a flat surface and tap to place.',
    'Then turn, scale and move the model, and tap a label to read about that part.',
  ];
  return (
    <View style={styles.helpScrim} accessibilityViewIsModal>
      <ScrollView style={styles.helpCard} contentContainerStyle={styles.helpContent}>
        <Text style={[text.h2, { color: colors.text.primary }]} accessibilityRole="header">
          How AR works
        </Text>
        {steps.map((step, i) => (
          <Text key={i} style={[text.body, { color: colors.text.body }]}>
            {`${i + 1}. ${step}`}
          </Text>
        ))}
        <Button label="Got it" tone="model" onPress={onClose} />
        <Button label="Open 3D viewer" tone="plain" small onPress={onOpenViewer} />
      </ScrollView>
    </View>
  );
}

const RETICLE = 140;
/** Panel width on a phone on its side; leaves the reticle in view at the centre. */
const SIDE_PANEL = 260;
const SMALL_RETICLE = 100;
const PANEL_MARGIN = (compact: boolean) => (compact ? spacing[10] : spacing[16]);

const useStyles = themed(({ colors, layout }) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.camera.bg },
    center: {
      ...StyleSheet.absoluteFill,
      alignItems: 'center',
      justifyContent: 'center',
    },
    coachWrap: {
      position: 'absolute',
      left: spacing[24],
      right: spacing[24],
      alignItems: 'center',
    },
    reticle: {
      width: RETICLE,
      height: RETICLE,
      borderRadius: RETICLE / 2,
      borderWidth: 2,
      borderColor: colors.camera.reticle,
    },
    reticleSmall: { width: SMALL_RETICLE, height: SMALL_RETICLE, borderRadius: SMALL_RETICLE / 2 },
    reticleSolid: { borderWidth: 3, borderColor: colors.camera.on },
    coach: {
      color: colors.camera.on,
      textAlign: 'center',
      maxWidth: maxWidth.form,
      textShadowColor: colors.camera.shadow,
      textShadowRadius: 8,
      textShadowOffset: { width: 0, height: 1 },
    },
    onCamera: { color: colors.camera.on },
    top: {
      position: 'absolute',
      left: 0,
      right: 0,
      top: 0,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: spacing[12],
    },
    round: {
      width: 38,
      height: 38,
      borderRadius: 19,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.camera.control,
    },
    pill: {
      flexShrink: 1,
      borderRadius: radius.pill,
      paddingVertical: 7,
      paddingHorizontal: 14,
      backgroundColor: colors.camera.pill,
    },
    toast: {
      position: 'absolute',
      alignSelf: 'center',
      maxWidth: maxWidth.form,
      marginHorizontal: spacing[16],
      paddingVertical: spacing[10],
      paddingHorizontal: spacing[16],
      borderRadius: radius.sm,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },
    bottomWrap: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      alignItems: layout.short ? 'flex-end' : 'center',
    },
    panel: {
      width: layout.short ? SIDE_PANEL : '100%',
      maxWidth: layout.tablet ? maxWidth.list : maxWidth.form,
      flexGrow: 0,
      borderRadius: radius.md,
      backgroundColor: colors.surface,
      opacity: 0.96,
    },
    panelContent: {
      gap: spacing[10],
      paddingVertical: layout.compact ? spacing[10] : spacing[14],
      paddingHorizontal: layout.compact ? spacing[10] : spacing[16],
    },
    chips: { gap: spacing[8], paddingVertical: spacing[2] },
    chip: {
      minHeight: minTouch,
      justifyContent: 'center',
      paddingHorizontal: spacing[14],
      borderRadius: radius.sm,
      borderWidth: 2,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    chipSelected: { backgroundColor: colors.primary.solid, borderColor: colors.primary.solid },
    sheet: { gap: spacing[8] },
    pressed: { transform: [{ translateY: motion.pressShift }] },
    helpScrim: {
      ...StyleSheet.absoluteFill,
      backgroundColor: colors.camera.pill,
      alignItems: 'center',
      justifyContent: 'center',
      padding: spacing[16],
    },
    helpCard: {
      width: '100%',
      maxWidth: maxWidth.form,
      flexGrow: 0,
      borderRadius: radius.xl,
      backgroundColor: colors.surface,
    },
    helpContent: {
      gap: spacing[12],
      padding: layout.compact ? spacing[16] : spacing[22],
    },
  }),
);
