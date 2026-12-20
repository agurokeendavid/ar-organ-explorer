import React, { useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useIsImmersive } from '../../app/shell/immersive';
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
 * It sits at the bottom of the content area (above the bottom bar, beside the rail), so it never
 * covers the screen title in the header band.
 */
export function BadgeToast({ onOpen }: { onOpen: () => void }) {
  const { colors, text, layout } = useUi();
  const insets = useSafeAreaInsets();
  const immersive = useIsImmersive();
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
      style={[
        styles.layer,
        // The bottom bar already pads for the system navigation; beside the rail, or with
        // the bar hidden (AR camera), nothing does.
        { bottom: (layout.wide || immersive ? insets.bottom : 0) + spacing[16] },
      ]}
    >
      <Pop key={names.join('|')}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`New badge: ${names.join(', ')}`}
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
