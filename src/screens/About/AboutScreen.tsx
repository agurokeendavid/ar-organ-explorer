import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  APP_DEVELOPER,
  APP_NAME,
  APP_VERSION,
  FONT_CREDIT,
} from '../../app/appInfo';
import { RootStackScreenProps } from '../../app/navigation/types';
import { Rise } from '../../components/Motion';
import { Screen } from '../../components/Screen';
import { getModelCredits } from '../../data/content';
import { radius, spacing } from '../../theme/tokens';
import { themed, useUi } from '../../theme/ui';

/**
 * About this app: version and credits. Every row has the same small type, so no single
 * credit stands out (the developer line is the last row, not a heading).
 */
export function AboutScreen({ navigation }: RootStackScreenProps<'About'>) {
  const { colors, text } = useUi();
  const styles = useStyles();

  const rows: { label: string; lines: string[] }[] = [
    { label: 'App', lines: [APP_NAME] },
    { label: 'Version', lines: [APP_VERSION] },
    {
      label: '3D models',
      // The row label already says it; the viewer shows the full credit.
      lines: getModelCredits().map(c => c.replace(/^3D model:\s*/, '')),
    },
    { label: 'Fonts', lines: [FONT_CREDIT] },
    { label: 'Developed by', lines: [APP_DEVELOPER] },
  ];

  return (
    <Screen title="About this app" onBack={navigation.goBack}>
      <Rise style={styles.card}>
        {rows.map(row => (
          <View
            key={row.label}
            accessible
            accessibilityLabel={`${row.label}: ${row.lines.join('. ')}`}
            style={styles.row}
          >
            <Text style={[text.smallStrong, { color: colors.text.muted }]}>
              {row.label}
            </Text>
            {row.lines.map(line => (
              <Text key={line} style={[text.small, { color: colors.text.body }]}>
                {line}
              </Text>
            ))}
          </View>
        ))}
      </Rise>
    </Screen>
  );
}

const useStyles = themed(({ colors }) =>
  StyleSheet.create({
    card: {
      gap: spacing[16],
      padding: spacing[18],
      borderWidth: 2,
      borderColor: colors.border,
      borderRadius: radius.lg,
      backgroundColor: colors.surface,
    },
    row: { gap: spacing[4] },
  }),
);
