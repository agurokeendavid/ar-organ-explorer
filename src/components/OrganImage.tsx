import React, { useEffect } from 'react';
import { Image } from 'react-native';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { getOrganImage } from '../features/organs/organImages';
import { motion } from '../theme/tokens';

export type OrganImageProps = {
  organId: string;
  /** One of the organ's `views`; default is the organ's own model. */
  view?: string;
  size: number;
  /** Gentle heartbeat. */
  beat?: boolean;
  /** Describe it for screen readers; leave out when the text beside it already does. */
  label?: string;
};

/** Still picture rendered from the organ's own 3D model. Renders nothing if there is none. */
export function OrganImage({
  organId,
  view,
  size,
  beat = false,
  label,
}: OrganImageProps) {
  const source = getOrganImage(organId, view);
  const reduced = useReducedMotion();
  const scale = useSharedValue(1);

  useEffect(() => {
    if (beat && !reduced) {
      const { scale: peak, step, rest } = motion.heartBeat;
      scale.value = withRepeat(
        withSequence(
          withTiming(peak, { duration: step }),
          withTiming(1, { duration: step }),
          withTiming(1 + (peak - 1) / 2, { duration: step }),
          withTiming(1, { duration: step }),
          withDelay(rest, withTiming(1, { duration: 1 })),
        ),
        -1,
      );
    }
    return () => cancelAnimation(scale);
  }, [beat, reduced, scale]);

  const style = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  if (!source) return null;

  return (
    <Animated.View
      style={style}
      accessible={!!label}
      accessibilityRole={label ? 'image' : undefined}
      accessibilityLabel={label}
      importantForAccessibility={label ? 'yes' : 'no-hide-descendants'}
    >
      <Image
        source={source}
        style={{ width: size, height: size }}
        resizeMode="contain"
      />
    </Animated.View>
  );
}
