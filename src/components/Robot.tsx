import React, { useEffect } from 'react';
import { Image } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { motion } from '../theme/tokens';

export type RobotMood = 'happy' | 'glad' | 'think';

const SOURCES: Record<RobotMood, number> = {
  happy: require('../../assets/images/robot-happy.png'),
  glad: require('../../assets/images/robot-glad.png'),
  think: require('../../assets/images/robot-think.png'),
};

/** The robot guide. Decorative: never the only carrier of a message. */
export function Robot({
  mood = 'happy',
  size,
}: {
  mood?: RobotMood;
  size: number;
}) {
  const reduced = useReducedMotion();
  const y = useSharedValue(0);

  useEffect(() => {
    if (!reduced) {
      const { duration, translateY } = motion.robotBob;
      y.value = withRepeat(
        withTiming(translateY, { duration, easing: Easing.inOut(Easing.ease) }),
        -1,
        true,
      );
    }
    return () => cancelAnimation(y);
  }, [reduced, y]);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: y.value }],
  }));

  return (
    <Animated.View
      style={style}
      importantForAccessibility="no-hide-descendants"
    >
      <Image source={SOURCES[mood]} style={{ width: size, height: size }} />
    </Animated.View>
  );
}
