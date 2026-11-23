// Info sheet for the selected part (docs/02-screens.md §7): name, its content.json
// sentence verbatim, and a ghost "Back to parts" row. Inline (not modal) so the model
// stays interactive above it.

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Icon } from '../../components/Icon';
import { colors, elevation, radius, spacing, textStyles } from '../../theme/tokens';

export type PartInfoSheetProps = {
  name: string;
  description: string;
  onBack: () => void;
};

export function PartInfoSheet({ name, description, onBack }: PartInfoSheetProps) {
  return (
    <View style={styles.sheet}>
      <Text style={styles.name}>{name}</Text>
      <Text style={[textStyles.bodySm, styles.description]}>{description}</Text>
      <Pressable
        accessibilityRole="button"
        onPress={onBack}
        style={({ pressed }) => [styles.backRow, pressed && styles.backRowPressed]}
      >
        <Icon name="arrow-back" size={18} color={colors.text.secondary} />
        <Text style={[textStyles.labelStrong, styles.backLabel]}>Back to parts</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    backgroundColor: colors.surface.default,
    borderTopLeftRadius: radius.md,
    borderTopRightRadius: radius.md,
    padding: spacing[16],
    gap: spacing[6],
    elevation: elevation.sheetOverCamera,
  },
  name: {
    ...textStyles.titleCard,
    color: colors.text.primary,
  },
  description: {
    color: colors.text.body,
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[6],
    minHeight: 44,
  },
  backRowPressed: {
    opacity: 0.6,
  },
  backLabel: {
    color: colors.text.secondary,
  },
});
