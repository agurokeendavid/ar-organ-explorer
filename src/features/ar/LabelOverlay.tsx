// Leader-line part labels drawn over the 3D stage (docs/02-screens.md §7).
// Anchors come from projecting named-node positions — never hardcoded coordinates.
// Pills sit against the nearest stage edge (labelLayout.ts) so they never leave the stage
// or overlap each other.

import React, { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { radius, spacing } from '../../theme/tokens';
import { themed, useUi } from '../../theme/ui';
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
  const { text } = useUi();
  const styles = useStyles();
  // Long names wrap instead of being cut off, so pill heights vary and are measured.
  const [heights, setHeights] = useState<Readonly<Record<string, number>>>({});
  const onPillLayout = useCallback((key: string, height: number) => {
    setHeights(prev => (prev[key] === height ? prev : { ...prev, [key]: height }));
  }, []);
  const placements = layoutLabels(
    labels.map(l => ({ key: l.partName, anchor: l.anchor, height: heights[l.partName] })),
    stageWidth,
    stageHeight,
  );
  const byName = new Map(labels.map(l => [l.partName, l]));
  const pillMaxWidth = Math.max(0, stageWidth / 2 - LABEL_EDGE_INSET);

  // A wrapped name would keep its pill at the full maximum width and hide the model, so the text
  // is narrowed to its longest line. Remembered per size, so a rotation or font change re-measures.
  const { fontScale } = useWindowDimensions();
  const [wrapWidths, setWrapWidths] = useState<Readonly<Record<string, number>>>({});
  const wrapKey = (key: string) => `${key}|${pillMaxWidth}|${fontScale}`;
  const onTextLayout = (key: string, lines: readonly { width: number }[]) => {
    if (lines.length < 2) return;
    const id = wrapKey(key);
    const width = Math.ceil(Math.max(...lines.map(line => line.width))) + 1;
    setWrapWidths(prev => (id in prev ? prev : { ...prev, [id]: width }));
  };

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
            // A new stage size starts a fresh pill: Android kept the old line breaks after rotating.
            key={`pill-${p.key}-${Math.round(pillMaxWidth)}`}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            onPress={() => onSelect(p.key)}
            onLayout={e => onPillLayout(p.key, e.nativeEvent.layout.height)}
            hitSlop={8}
            style={[
              styles.pill,
              { top: p.pillY, maxWidth: pillMaxWidth },
              p.side === 'left' ? { left: LABEL_EDGE_INSET } : { right: LABEL_EDGE_INSET },
              selected && styles.pillSelected,
            ]}
          >
            <Text
              onTextLayout={e => onTextLayout(p.key, e.nativeEvent.lines)}
              style={[
                text.smallStrong,
                styles.text,
                selected && styles.textSelected,
                { width: wrapWidths[wrapKey(p.key)] },
              ]}
            >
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

const useStyles = themed(({ colors }) =>
  StyleSheet.create({
    dot: {
      position: 'absolute',
      width: DOT,
      height: DOT,
      borderRadius: DOT / 2,
      backgroundColor: colors.label.text,
    },
    line: {
      position: 'absolute',
      height: 2,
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
      paddingHorizontal: spacing[12],
      paddingVertical: spacing[6],
    },
    pillSelected: {
      backgroundColor: colors.primary.solid,
      borderColor: colors.primary.solid,
    },
    text: { color: colors.label.text },
    textSelected: { color: colors.primary.on },
  }),
);
