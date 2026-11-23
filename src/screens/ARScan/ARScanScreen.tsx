import React from 'react';
import { Pressable, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { RootStackScreenProps } from '../../app/navigation/types';
import { getOrgan } from '../../data/content';
import { colors, radius, spacing, textStyles } from '../../theme/tokens';

// AR entry. The ViroReact/ARCore scene is milestone M7 and is not in this build, so every
// device gets the spec's "unsupported" state (docs/02-screens.md §6): a one-line explainer
// and the 3D viewer. No camera permission is requested, and no lesson, activity or quiz
// depends on AR (docs/04-ar-and-3d.md). When M7 lands, check ARCore availability here and
// show this state only when it is missing, the camera is denied, or the device is unsupported.

export function ARScanScreen({ route, navigation }: RootStackScreenProps<'ARScan'>) {
  const { organId } = route.params;
  const organ = getOrgan(organId);

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <StatusBar barStyle="light-content" />
      <View style={styles.topBar}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close"
          hitSlop={6}
          onPress={() => navigation.goBack()}
          style={styles.closeButton}
        >
          <Icon name="close" size={22} color={colors.text.onDark} />
        </Pressable>
        {organ ? (
          <View style={styles.namePill}>
            <Text style={[textStyles.labelSm, styles.namePillText]}>{organ.name}</Text>
          </View>
        ) : null}
        <View style={styles.topBarSpacer} />
      </View>

      <View style={styles.body}>
        <Icon name="view-in-ar" size={48} color={colors.dark.textMuted} />
        <Text style={[textStyles.h3, styles.heading]} accessibilityRole="header">
          AR isn't ready on this device yet.
        </Text>
        <Text style={[textStyles.body, styles.explainer]}>
          You can turn and explore the model in 3D instead.
        </Text>
      </View>

      <View style={styles.bottomBar}>
        <Button
          label="Open 3D viewer"
          onPress={() => navigation.replace('Viewer', { organId })}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.dark.frame,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing[18],
  },
  closeButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.dark.control,
  },
  topBarSpacer: {
    width: 38,
  },
  namePill: {
    borderRadius: radius.pill,
    paddingHorizontal: spacing[14],
    paddingVertical: spacing[6],
    backgroundColor: colors.dark.control,
  },
  namePillText: {
    color: colors.text.onDark,
  },
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[12],
    paddingHorizontal: spacing[24],
  },
  heading: {
    color: colors.text.onDark,
    textAlign: 'center',
  },
  explainer: {
    color: colors.dark.textMuted,
    textAlign: 'center',
  },
  bottomBar: {
    margin: spacing[16],
    padding: spacing[16],
    borderRadius: radius.xl,
    backgroundColor: colors.dark.surface,
  },
});
