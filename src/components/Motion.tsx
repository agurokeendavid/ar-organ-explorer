import React, { ReactNode, useEffect } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { motion } from '../theme/tokens';
import { useUi } from '../theme/ui';

type Props = { children: ReactNode; style?: StyleProp<ViewStyle> };

/** Fades in and rises. Change `trigger` to play it again. */
export function Rise({
  children,
  style,
  trigger,
}: Props & { trigger?: unknown }) {
  const reduced = useReducedMotion();
  const progress = useSharedValue(reduced ? 1 : 0);

  useEffect(() => {
    if (reduced) return;
    progress.value = 0;
    progress.value = withTiming(1, { duration: motion.rise.duration });
  }, [progress, reduced, trigger]);

  const animated = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: (1 - progress.value) * motion.rise.translateY }],
  }));

  return <Animated.View style={[animated, style]}>{children}</Animated.View>;
}

/** Pops in once. */
export function Pop({ children, style }: Props) {
  const reduced = useReducedMotion();
  const scale = useSharedValue(reduced ? 1 : 0.9);

  useEffect(() => {
    if (!reduced) {
      const duration = motion.pop.duration / 2;
      scale.value = withSequence(
        withTiming(1.04, { duration }),
        withTiming(1, { duration }),
      );
    }
  }, [reduced, scale]);

  const animated = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));
  return <Animated.View style={[animated, style]}>{children}</Animated.View>;
}

/** Shakes when `active` turns on. */
export function Shake({
  children,
  style,
  active,
}: Props & { active: boolean }) {
  const reduced = useReducedMotion();
  const x = useSharedValue(0);

  useEffect(() => {
    if (active && !reduced) {
      const { distance, duration } = motion.shake;
      x.value = withSequence(
        withTiming(-distance, { duration }),
        withTiming(distance, { duration }),
        withTiming(-distance, { duration }),
        withTiming(distance, { duration }),
        withTiming(0, { duration }),
      );
    }
  }, [active, reduced, x]);

  const animated = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value }],
  }));
  return <Animated.View style={[animated, style]}>{children}</Animated.View>;
}

const PIECES = [4, 13, 22, 31, 40, 49, 58, 67, 76, 85, 94];

function ConfettiPiece({
  left,
  color,
  delay,
}: {
  left: number;
  color: string;
  delay: number;
}) {
  const progress = useSharedValue(0);

  useEffect(() => {
    const { duration } = motion.confetti;
    progress.value = withDelay(
      delay,
      withTiming(1, { duration, easing: Easing.out(Easing.ease) }),
    );
  }, [delay, progress]);

  const animated = useAnimatedStyle(() => ({
    opacity: 1 - progress.value,
    transform: [
      { translateY: progress.value * motion.confetti.fall },
      { rotate: `${progress.value * 340}deg` },
    ],
  }));

  return (
    <Animated.View
      style={[
        styles.piece,
        { left: `${left}%`, backgroundColor: color },
        animated,
      ]}
    />
  );
}

/** One burst of falling paper. Nothing is drawn when the device asks for reduced motion. */
export function Confetti() {
  const { colors } = useUi();
  const reduced = useReducedMotion();
  if (reduced) return null;

  const { lessons, model, videos, progress } = colors.groups;
  const tones = [
    lessons.solid,
    colors.organ.solid,
    model.solid,
    videos.solid,
    progress.solid,
  ];
  return (
    <View
      style={StyleSheet.absoluteFill}
      pointerEvents="none"
      importantForAccessibility="no-hide-descendants"
    >
      {PIECES.map((left, i) => (
        <ConfettiPiece
          key={left}
          left={left}
          color={tones[i % tones.length]}
          delay={(i % 4) * 110}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  piece: {
    position: 'absolute',
    top: 0,
    width: 10,
    height: 14,
    borderRadius: 3,
  },
});
