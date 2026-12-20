import React, { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { radius, spacing } from '../theme/tokens';
import { themed, useUi } from '../theme/ui';
import { Robot, RobotMood } from './Robot';

/** Warm note card with the robot beside it. */
export function RobotNote({
  children,
  mood = 'glad',
}: {
  children: ReactNode;
  mood?: RobotMood;
}) {
  const { layout } = useUi();
  const styles = useStyles();
  return (
    <View style={styles.card}>
      <Robot mood={mood} size={layout.tablet ? 78 : layout.compact ? 48 : 60} />
      <View style={styles.text}>{children}</View>
    </View>
  );
}

const useStyles = themed(({ colors }) =>
  StyleSheet.create({
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing[10],
      padding: spacing[14],
      borderRadius: radius.md,
      backgroundColor: colors.note,
    },
    text: { flex: 1, gap: spacing[4] },
  }),
);
