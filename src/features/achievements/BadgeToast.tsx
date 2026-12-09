import React, { useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '../../components/Icon';
import { Pop } from '../../components/Motion';
import { onBadgesEarned } from '../../data/repositories/badges';
import { edge, radius, raised, spacing } from '../../theme/tokens';
import { useUi } from '../../theme/ui';
import { getAppBadges } from './appBadges';

const SHOW_MS = 4000;

/**
 * "New badge" pop-up over the pupil screens, for badges earned outside Results (lesson sections,
 * activities). Tapping it opens Achievements. Only badges shown on Achievements are announced.
 */
export function BadgeToast({ onOpen }: { onOpen: () => void }) {
  const { colors, text } = useUi();
  const insets = useSafeAreaInsets();
  const [names, setNames] = useState<string[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const unsubscribe = onBadgesEarned(keys => {
      const visible = getAppBadges().filter(badge => keys.includes(badge.key));
      if (visible.length === 0) return;
      const earnedNames = visible.map(badge => badge.name);
      setNames(earnedNames);
      AccessibilityInfo.announceForAccessibility(
        `New badge: ${earnedNames.join(', ')}`,
      );
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setNames([]), SHOW_MS);
    });
    return () => {
      unsubscribe();
      clearTimeout(timer.current);
    };
  }, []);

  if (names.length === 0) return null;

  return (
    <View
      pointerEvents="box-none"
      style={[styles.layer, { top: insets.top + spacing[12] }]}
    >
      <Pop key={names.join('|')}>
        <Pressable
          accessibilityRole="button"
          accessibilityHint="Opens Achievements"
          onPress={() => {
            setNames([]);
            onOpen();
          }}
          style={[
            styles.pill,
            { backgroundColor: colors.accent.solid },
            raised(colors.accent.edge, edge.button),
          ]}
        >
          <Icon name="military-tech" size={28} color={colors.accent.on} />
          <Text
            style={[text.bodyStrong, styles.label, { color: colors.accent.on }]}
          >
            New badge: {names.join(', ')}
          </Text>
        </Pressable>
      </Pop>
    </View>
  );
}

const styles = StyleSheet.create({
  layer: {
    position: 'absolute',
    left: spacing[16],
    right: spacing[16],
    alignItems: 'center',
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[8],
    minHeight: 52,
    paddingHorizontal: spacing[18],
    paddingVertical: spacing[10],
    borderRadius: radius.pill,
  },
  label: { flexShrink: 1 },
});
