// `buttons` control layout (docs/02-screens.md §7): Rotate / Scale / Move tool buttons plus
// labels-toggle and reset icon buttons. Shared by the 3D viewer and AR view.

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Icon } from '../../components/Icon';
import {
  edge,
  minTouch,
  motion,
  radius,
  spacing,
  raised,
} from '../../theme/tokens';
import { themed, useUi } from '../../theme/ui';
import type { Tool } from './transform';

const TOOLS: { tool: Tool; label: string }[] = [
  { tool: 'rotate', label: 'Rotate' },
  { tool: 'scale', label: 'Scale' },
  { tool: 'move', label: 'Move' },
];

export type ControlBarProps = {
  tool: Tool;
  labelsVisible: boolean;
  onToolChange: (tool: Tool) => void;
  onToggleLabels: () => void;
  onReset: () => void;
};

export function ControlBar({
  tool,
  labelsVisible,
  onToolChange,
  onToggleLabels,
  onReset,
}: ControlBarProps) {
  const { colors, text, layout } = useUi();
  const styles = useStyles();
  const tone = colors.groups.model;

  const face = (selected: boolean) =>
    selected
      ? {
          backgroundColor: tone.solid,
          borderColor: tone.solid,
          ...raised(tone.edge, edge.button),
        }
      : {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          ...raised(colors.border, edge.button),
        };
  const ink = (selected: boolean) => (selected ? tone.on : colors.text.primary);

  return (
    <View style={styles.bar}>
      {TOOLS.map(t => {
        const selected = t.tool === tool;
        return (
          <Pressable
            key={t.tool}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            onPress={() => onToolChange(t.tool)}
            style={({ pressed }) => [
              styles.button,
              styles.tool,
              face(selected),
              pressed && styles.pressed,
            ]}
          >
            <Text
              style={[
                layout.compact || layout.short ? text.smallStrong : text.bodyStrong,
                { color: ink(selected) },
              ]}
            >
              {t.label}
            </Text>
          </Pressable>
        );
      })}
      {/* Kept together, so large text never leaves one icon alone on a second row. */}
      <View style={styles.icons}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={labelsVisible ? 'Hide labels' : 'Show labels'}
          accessibilityState={{ selected: labelsVisible }}
          onPress={onToggleLabels}
          style={({ pressed }) => [
            styles.button,
            face(labelsVisible),
            pressed && styles.pressed,
          ]}
        >
          <Icon
            name={labelsVisible ? 'label' : 'label-off'}
            size={24}
            color={ink(labelsVisible)}
          />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Reset"
          onPress={onReset}
          style={({ pressed }) => [
            styles.button,
            face(false),
            pressed && styles.pressed,
          ]}
        >
          <Icon name="restart-alt" size={24} color={ink(false)} />
        </Pressable>
      </View>
    </View>
  );
}

const useStyles = themed(({ layout }) =>
  StyleSheet.create({
    bar: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: layout.compact || layout.short ? spacing[6] : spacing[8],
    },
    icons: {
      flexDirection: 'row',
      gap: layout.compact || layout.short ? spacing[6] : spacing[8],
    },
    button: {
      minWidth: minTouch,
      minHeight: minTouch,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: layout.compact || layout.short ? spacing[4] : spacing[8],
      borderWidth: 2,
      borderRadius: radius.sm,
    },
    tool: { flexGrow: 1 },
    pressed: { transform: [{ translateY: motion.pressShift }] },
  }),
);
