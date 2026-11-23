// Leader-line part labels drawn over the 3D stage (docs/02-screens.md §7).
// Anchors come from projecting named-node positions — never hardcoded coordinates.
// Pills sit against the nearest stage edge (labelLayout.ts) so they never leave the stage
// or overlap each other.

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, textStyles } from '../../theme/tokens';
import { LABEL_EDGE_INSET, layoutLabels } from './labelLayout';
import type { ScreenPoint } from './projection';

export type PlacedLabel = {
  partName: string;
  anchor: ScreenPoint;
  selected: boolean;
};

const DOT = 6;

export type LabelOverlayProps = {
  labels: readonly PlacedLabel[];
  stageWidth: number;
  stageHeight: number;
  onSelect: (partName: string) => void;
};

export function LabelOverlay({ labels, stageWidth, stageHeight, onSelect }: LabelOverlayProps) {
  const placements = layoutLabels(
    labels.map(l => ({ key: l.partName, anchor: l.anchor })),
    stageWidth,
    stageHeight,
  );
  const byName = new Map(labels.map(l => [l.partName, l]));
  const pillMaxWidth = Math.max(0, stageWidth / 2 - LABEL_EDGE_INSET);

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      {placements.map(p => (
        <View
          key={`line-${p.key}`}
          pointerEvents="none"
          style={[
            styles.line,
            {
              left: p.line.x,
              top: p.line.y,
              width: p.line.length,
              transform: [{ rotate: `${p.line.angleRad}rad` }],
            },
          ]}
        />
      ))}
      {placements.map(p => {
        const selected = byName.get(p.key)?.selected ?? false;
        return (
          <Pressable
            key={`pill-${p.key}`}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            onPress={() => onSelect(p.key)}
            hitSlop={8}
            style={[
              styles.pill,
              { top: p.pillY, maxWidth: pillMaxWidth },
              p.side === 'left' ? { left: LABEL_EDGE_INSET } : { right: LABEL_EDGE_INSET },
              selected && styles.pillSelected,
            ]}
          >
            <Text numberOfLines={1} style={[styles.text, selected && styles.textSelected]}>
              {p.key}
            </Text>
          </Pressable>
        );
      })}
      {placements.map(p => (
        <View
          key={`dot-${p.key}`}
          pointerEvents="none"
          style={[styles.dot, { left: p.anchor.x - DOT / 2, top: p.anchor.y - DOT / 2 }]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  dot: {
    position: 'absolute',
    width: DOT,
    height: DOT,
    borderRadius: DOT / 2,
    backgroundColor: colors.text.primary,
  },
  line: {
    position: 'absolute',
    height: 1,
    transformOrigin: 'left center',
    backgroundColor: colors.label.line,
  },
  pill: {
    position: 'absolute',
    transform: [{ translateY: '-50%' }],
    backgroundColor: colors.label.bg,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing[10],
    paddingVertical: spacing[5],
  },
  pillSelected: {
    backgroundColor: colors.primary.default,
    borderColor: colors.primary.default,
  },
  text: {
    ...textStyles.labelSm,
    color: colors.text.primary,
  },
  textSelected: {
    color: colors.text.onDark,
  },
});
