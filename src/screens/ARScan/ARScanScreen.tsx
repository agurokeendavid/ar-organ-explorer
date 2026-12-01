import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { RootStackScreenProps } from '../../app/navigation/types';
import { Button } from '../../components/Button';
import { Robot } from '../../components/Robot';
import { Screen } from '../../components/Screen';
import { getOrgan } from '../../data/content';
import { edge, maxWidth, radius, spacing, raised } from '../../theme/tokens';
import { themed, useUi } from '../../theme/ui';

// AR entry. The ViroReact/ARCore scene is milestone M7 and is not in this build, so every
// device gets the spec's "unsupported" state (docs/02-screens.md §6): a one-line explainer
// and the 3D viewer. No camera permission is requested, and no lesson, activity or quiz
// depends on AR (docs/04-ar-and-3d.md). When M7 lands, check ARCore availability here and
// show this state only when it is missing, the camera is denied, or the device is unsupported.

export function ARScanScreen({
  route,
  navigation,
}: RootStackScreenProps<'ARScan'>) {
  const { organId } = route.params;
  const { colors, text, layout } = useUi();
  const styles = useStyles();

  return (
    <Screen
      title="AR Scanner"
      subtitle={getOrgan(organId)?.name}
      group="model"
      onBack={navigation.goBack}
      centered
    >
      <View style={styles.card}>
        <Robot mood="think" size={layout.tablet ? 170 : 130} />
        <Text
          style={[text.h2, styles.centered, { color: colors.text.primary }]}
        >
          AR isn't ready on this device yet.
        </Text>
        <Text style={[text.body, styles.centered, { color: colors.text.body }]}>
          You can turn and explore the model in 3D instead.
        </Text>
        <Button
          label="Open 3D viewer"
          tone="model"
          icon="view-in-ar"
          style={styles.button}
          onPress={() => navigation.replace('Viewer', { organId })}
        />
      </View>
    </Screen>
  );
}

const useStyles = themed(({ colors }) =>
  StyleSheet.create({
    card: {
      width: '100%',
      maxWidth: maxWidth.form,
      alignSelf: 'center',
      alignItems: 'center',
      gap: spacing[14],
      padding: spacing[22],
      borderWidth: 3,
      borderColor: colors.groups.model.solid,
      ...raised(colors.groups.model.edge, edge.card),
      borderRadius: radius.xl,
      backgroundColor: colors.surface,
    },
    centered: { textAlign: 'center' },
    button: { alignSelf: 'stretch' },
  }),
);
