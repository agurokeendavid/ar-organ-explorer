import React, { useEffect, useState } from 'react';
import {
  Image,
  LayoutChangeEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { Shake } from '../../components/Motion';
import type { RouteActivity } from '../../data/content';
import {
  edge,
  minTouch,
  motion,
  radius,
  spacing,
  raised,
} from '../../theme/tokens';
import { themed, useUi } from '../../theme/ui';
import { currentStop, RouteActivityState } from './routeActivity';
import {
  assignSlots,
  Slot,
  SLOT_BLOOD,
  SLOT_POSITION,
  travelledVessels,
  Vessel,
  VESSEL_BLOOD,
} from './routeMapLayout';

const DROPS = {
  rich: require('../../../assets/images/drop-red.png'),
  poor: require('../../../assets/images/drop-blue.png'),
};
const DROP = { width: 42, height: 53 };
const VESSEL_WIDTH = 14;

type Props = {
  activity: RouteActivity;
  state: RouteActivityState;
  height: number;
  onTap: (stop: string) => void;
};

/** The four stops joined by vessels, drawn with plain views, and the blood drop on its way. */
export function RouteMap({ activity, state, height, onTap }: Props) {
  const { colors, text } = useUi();
  const styles = useStyles();
  const reduced = useReducedMotion();
  const [width, setWidth] = useState(0);

  const slots = assignSlots(activity.stops);
  const travelled = travelledVessels(activity, state);
  const here = currentStop(activity, state);
  const hereSlot: Slot = (here && slots.get(here)) || 'top';

  const x = useSharedValue(0);
  const y = useSharedValue(0);
  const targetX = (SLOT_POSITION[hereSlot].x / 100) * width - DROP.width / 2;
  const targetY = Math.max(
    spacing[2],
    (SLOT_POSITION[hereSlot].y / 100) * height - DROP.height - minTouch * 0.62,
  );

  useEffect(() => {
    const duration = reduced || x.value === 0 ? 0 : motion.drop.duration;
    const config = { duration, easing: Easing.inOut(Easing.ease) };
    x.value = withTiming(targetX, config);
    y.value = withTiming(targetY, config);
  }, [reduced, targetX, targetY, x, y]);

  const dropStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value }, { translateY: y.value }],
  }));

  const vesselColor = (vessel: Vessel) =>
    travelled.has(vessel) ? colors.blood[VESSEL_BLOOD[vessel]] : colors.track;

  return (
    <View
      style={[styles.map, { height }]}
      onLayout={(e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width)}
    >
      <View style={styles.ring} pointerEvents="none">
        <View style={styles.half}>
          <View
            style={[styles.topLeft, { borderColor: vesselColor('topLeft') }]}
          />
          <View
            style={[styles.topRight, { borderColor: vesselColor('topRight') }]}
          />
        </View>
        <View style={styles.half}>
          <View
            style={[
              styles.bottomLeft,
              { borderColor: vesselColor('bottomLeft') },
            ]}
          />
          <View
            style={[
              styles.bottomRight,
              { borderColor: vesselColor('bottomRight') },
            ]}
          />
        </View>
      </View>

      {[...slots].map(([stop, slot]) => {
        const isHere = !state.complete && stop === here;
        const isWrong = stop === state.wrongStop;
        const border = isHere
          ? colors.organ.solid
          : isWrong
          ? colors.error.solid
          : colors.text.muted;
        return (
          <View
            key={stop}
            pointerEvents="box-none"
            style={[
              styles.slot,
              {
                left: `${SLOT_POSITION[slot].x - 21}%`,
                top: `${SLOT_POSITION[slot].y - 16}%`,
              },
            ]}
          >
            <Shake active={isWrong}>
              <Pressable
                onPress={() => onTap(stop)}
                disabled={state.complete}
                accessibilityRole="button"
                accessibilityLabel={stop}
                accessibilityState={{
                  selected: isHere,
                  disabled: state.complete,
                }}
                accessibilityHint={isHere ? 'The blood is here' : undefined}
                style={({ pressed }) => [
                  styles.stop,
                  { borderColor: border },
                  raised(border, edge.button),
                  isHere && { backgroundColor: colors.organ.tint },
                  isWrong && { backgroundColor: colors.error.bg },
                  pressed && !isHere && styles.pressed,
                ]}
              >
                <Text style={[text.bodyStrong, styles.stopText]}>{stop}</Text>
              </Pressable>
            </Shake>
          </View>
        );
      })}

      {width > 0 ? (
        <Animated.View
          pointerEvents="none"
          importantForAccessibility="no-hide-descendants"
          style={[styles.drop, dropStyle]}
        >
          <Image source={DROPS[SLOT_BLOOD[hereSlot]]} style={DROP} />
        </Animated.View>
      ) : null}
    </View>
  );
}

const CURVE = 400;

const useStyles = themed(({ colors }) =>
  StyleSheet.create({
    map: {
      overflow: 'hidden',
      borderWidth: 3,
      borderColor: colors.groups.assess.solid,
      ...raised(colors.groups.assess.edge, edge.card),
      borderRadius: radius.xl,
      backgroundColor: colors.surface,
    },
    ring: {
      position: 'absolute',
      left: '21%',
      right: '21%',
      top: '24%',
      bottom: '15%',
    },
    half: { flex: 1, flexDirection: 'row' },
    topLeft: {
      flex: 1,
      borderLeftWidth: VESSEL_WIDTH,
      borderTopWidth: VESSEL_WIDTH,
      borderTopLeftRadius: CURVE,
    },
    topRight: {
      flex: 1,
      borderRightWidth: VESSEL_WIDTH,
      borderTopWidth: VESSEL_WIDTH,
      borderTopRightRadius: CURVE,
    },
    bottomLeft: {
      flex: 1,
      borderLeftWidth: VESSEL_WIDTH,
      borderBottomWidth: VESSEL_WIDTH,
      borderBottomLeftRadius: CURVE,
    },
    bottomRight: {
      flex: 1,
      borderRightWidth: VESSEL_WIDTH,
      borderBottomWidth: VESSEL_WIDTH,
      borderBottomRightRadius: CURVE,
    },
    slot: {
      position: 'absolute',
      width: '42%',
      height: '32%',
      justifyContent: 'center',
    },
    stop: {
      minHeight: 74,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: spacing[6],
      paddingVertical: spacing[8],
      borderWidth: 3,
      borderRadius: radius.md,
      backgroundColor: colors.bg,
    },
    stopText: { textAlign: 'center', color: colors.text.primary },
    pressed: { transform: [{ translateY: motion.pressShift }] },
    drop: { position: 'absolute', left: 0, top: 0 },
  }),
);
