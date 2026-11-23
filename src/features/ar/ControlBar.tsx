// `buttons` control layout (docs/02-screens.md §7): dark bar with Rotate / Scale / Move
// tool pills plus labels-toggle and reset icon buttons. Shared by the 3D viewer and AR view.

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Icon } from '../../components/Icon';
import { colors, radius, spacing, textStyles } from '../../theme/tokens';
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
  return (
    <View style={styles.bar}>
      <View style={styles.tools}>
        {TOOLS.map(t => {
          const selected = t.tool === tool;
          return (
            <Pressable
              key={t.tool}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => onToolChange(t.tool)}
              hitSlop={6}
              style={[styles.pill, selected ? styles.pillSelected : styles.pillIdle]}
            >
              <Text style={[textStyles.chip, styles.pillLabel]}>{t.label}</Text>
            </Pressable>
          );
        })}
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={labelsVisible ? 'Hide labels' : 'Show labels'}
        accessibilityState={{ selected: labelsVisible }}
        onPress={onToggleLabels}
        style={[styles.iconButton, labelsVisible && styles.iconButtonOn]}
      >
        <Icon
          name={labelsVisible ? 'label' : 'label-off'}
          size={20}
          color={colors.text.onDark}
        />
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Reset"
        onPress={onReset}
        style={styles.iconButton}
      >
        <Icon name="restart-alt" size={20} color={colors.text.onDark} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[8],
    backgroundColor: colors.dark.surface,
    borderRadius: radius.xl,
    margin: spacing[16],
    padding: spacing[10],
  },
  tools: {
    flex: 1,
    flexDirection: 'row',
    gap: spacing[6],
  },
  pill: {
    paddingHorizontal: spacing[16],
    paddingVertical: spacing[9],
    borderRadius: radius.chip,
  },
  pillSelected: {
    backgroundColor: colors.primary.default,
  },
  pillIdle: {
    backgroundColor: colors.dark.control,
  },
  pillLabel: {
    color: colors.text.onDark,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: radius.chip,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.dark.control,
  },
  iconButtonOn: {
    backgroundColor: colors.primary.default,
  },
});
