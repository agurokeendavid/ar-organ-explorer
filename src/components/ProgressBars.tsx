import React from 'react';
import { StyleSheet, View } from 'react-native';
import { radius, spacing } from '../theme/tokens';
import { useUi } from '../theme/ui';

/** One rounded bar per step; the first `filled` are coloured. */
export function StepBars({
  count,
  filled,
  label,
}: {
  count: number;
  filled: number;
  label: string;
}) {
  const { colors } = useUi();
  return (
    <View style={styles.row} accessible accessibilityLabel={label}>
      {Array.from({ length: count }, (_, i) => (
        <View
          key={i}
          style={[
            styles.step,
            { backgroundColor: i < filled ? colors.organ.solid : colors.track },
          ]}
        />
      ))}
    </View>
  );
}

export function ProgressBar({
  ratio,
  fill,
  track,
}: {
  ratio: number;
  fill: string;
  track: string;
}) {
  const percent = Math.max(0, Math.min(1, ratio)) * 100;
  return (
    <View style={[styles.bar, { backgroundColor: track }]}>
      <View
        style={[styles.fill, { width: `${percent}%`, backgroundColor: fill }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing[6] },
  step: { flex: 1, height: 12, borderRadius: radius.pill },
  bar: { flex: 1, height: 14, borderRadius: radius.pill, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: radius.pill },
});
