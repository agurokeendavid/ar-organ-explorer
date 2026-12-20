import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { OrganView } from '../../data/content';
import { edge, minTouch, motion, radius, raised, spacing } from '../../theme/tokens';
import { themed, useUi } from '../../theme/ui';

export type ViewSwitchProps = {
  views: readonly OrganView[];
  selected: string;
  onSelect: (viewId: string) => void;
};

/** Switches between an organ's models (Reproductive: Male / Female). */
export function ViewSwitch({ views, selected, onSelect }: ViewSwitchProps) {
  const { colors, text } = useUi();
  const styles = useStyles();
  const tone = colors.groups.model;
  return (
    <View style={styles.row} accessibilityRole="radiogroup">
      {views.map(view => {
        const on = view.id === selected;
        return (
          <Pressable
            key={view.id}
            accessibilityRole="radio"
            accessibilityState={{ checked: on }}
            onPress={() => onSelect(view.id)}
            style={({ pressed }) => [styles.option, on && styles.optionOn, pressed && styles.pressed]}
          >
            <Text style={[text.bodyStrong, styles.label, { color: on ? tone.on : colors.text.primary }]}>
              {view.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const useStyles = themed(({ colors }) =>
  StyleSheet.create({
    row: { flexDirection: 'row', gap: spacing[8] },
    option: {
      flex: 1,
      minHeight: minTouch,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 2,
      borderColor: colors.border,
      borderRadius: radius.sm,
      backgroundColor: colors.surface,
      ...raised(colors.border, edge.button),
    },
    optionOn: {
      borderColor: colors.groups.model.solid,
      backgroundColor: colors.groups.model.solid,
      ...raised(colors.groups.model.edge, edge.button),
    },
    label: { alignSelf: 'stretch', textAlign: 'center' },
    pressed: { transform: [{ translateY: motion.pressShift }] },
  }),
);
