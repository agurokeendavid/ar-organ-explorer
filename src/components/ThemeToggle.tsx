import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { radius, spacing } from '../theme/tokens';
import { themed, useUi } from '../theme/ui';
import { Icon } from './Icon';

/** Sun/moon switch between the light and dark themes. */
export function ThemeToggle() {
  const { colors, dark, toggleDark, layout } = useUi();
  const styles = useStyles();

  return (
    <Pressable
      onPress={toggleDark}
      accessibilityRole="switch"
      accessibilityLabel="Dark mode"
      accessibilityState={{ checked: dark }}
      style={styles.track}
    >
      {/* Narrow phones show only the theme in use, which leaves the title its room. */}
      {layout.compact && dark ? null : (
        <View
          style={[
            styles.side,
            { backgroundColor: dark ? colors.surface : colors.accent.solid },
          ]}
        >
          <Icon
            name="light-mode"
            size={22}
            color={dark ? colors.text.muted : colors.accent.on}
          />
        </View>
      )}
      {layout.compact && !dark ? null : (
        <View
          style={[
            styles.side,
            { backgroundColor: dark ? colors.primary.solid : colors.surface },
          ]}
        >
          <Icon
            name="dark-mode"
            size={21}
            color={dark ? colors.primary.on : colors.text.muted}
          />
        </View>
      )}
    </Pressable>
  );
}

const useStyles = themed(({ colors }) =>
  StyleSheet.create({
    track: {
      flexDirection: 'row',
      padding: spacing[3],
      gap: spacing[2],
      borderRadius: radius.pill,
      backgroundColor: colors.surface,
    },
    side: {
      width: 42,
      height: 42,
      borderRadius: radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
    },
  }),
);
