import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { spacing } from '../theme/tokens';
import { useUi } from '../theme/ui';
import { Robot } from './Robot';

export function ComingSoon({ message }: { message: string }) {
  const { colors, text } = useUi();
  return (
    <View style={styles.root}>
      <Robot mood="think" size={140} />
      <Text style={[text.h2, { color: colors.text.primary }]}>Coming soon</Text>
      <Text style={[text.body, styles.message, { color: colors.text.body }]}>
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { alignItems: 'center', gap: spacing[10] },
  message: { textAlign: 'center' },
});
