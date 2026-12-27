import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  CommonActions,
  NavigationContainerRefWithCurrent,
} from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '../../components/Icon';
import { Robot } from '../../components/Robot';
import { radius, spacing } from '../../theme/tokens';
import { themed, useUi } from '../../theme/ui';
import {
  Destination,
  destinationFor,
  DESTINATIONS,
} from '../navigation/destinations';
import { RootStackParamList } from '../navigation/types';
import { useActiveOrgan } from '../providers/ActiveOrganProvider';

type Props = {
  navigation: NavigationContainerRefWithCurrent<RootStackParamList>;
  currentScreen: string | undefined;
};

const RAIL_WIDTH = 116;

/** Left rail on wide windows, bottom bar otherwise. Every entry opens fresh above Home. */
export function NavBar({ navigation, currentScreen }: Props) {
  const { colors, text, layout } = useUi();
  const styles = useStyles();
  const insets = useSafeAreaInsets();
  const { activeOrganId } = useActiveOrgan();
  const active = destinationFor(currentScreen);

  const open = (key: Destination['key']) => {
    if (!navigation.isReady()) return;
    const params = { organId: activeOrganId };
    const targets: Partial<
      Record<Destination['key'], { name: string; params?: object }>
    > = {
      lessons: { name: 'Lessons' },
      // AR is the entry point (M7); the scanner offers the 3D viewer when AR can't run.
      model: { name: 'ARScan', params },
      videos: { name: 'Videos', params },
      assess: { name: 'Quiz', params },
      progress: { name: 'Progress' },
      tutor: { name: 'Tutor' },
    };
    const target = targets[key];
    navigation.dispatch(
      CommonActions.reset({
        index: target ? 1 : 0,
        routes: target ? [{ name: 'Home' }, target] : [{ name: 'Home' }],
      }),
    );
  };

  const shown = DESTINATIONS.filter(item => layout.wide || !item.railOnly);
  const items = shown.map(item => {
    const selected = item.key === active;
    const palette =
      item.key === 'home'
        ? { solid: colors.selected, on: colors.link }
        : colors.groups[item.key];
    const ink = selected ? palette.on : colors.text.muted;
    return (
      <Pressable
        key={item.key}
        onPress={() => open(item.key)}
        accessibilityRole="tab"
        accessibilityLabel={item.label}
        accessibilityState={{ selected }}
        style={({ pressed }) => [
          layout.wide ? styles.railItem : styles.barItem,
          layout.short && styles.barItemShort,
          selected && { backgroundColor: palette.solid },
          pressed && styles.pressed,
        ]}
      >
        <Icon
          name={item.icon}
          size={layout.wide ? 30 : layout.short ? 24 : 27}
          color={ink}
        />
        <Text
          style={[
            text.nav,
            layout.short ? styles.labelShort : styles.label,
            { color: ink },
          ]}
          maxFontSizeMultiplier={1.3}
        >
          {item.label}
        </Text>
      </Pressable>
    );
  });

  if (layout.wide) {
    return (
      <View
        style={[
          styles.rail,
          { width: RAIL_WIDTH + insets.left, paddingLeft: insets.left },
        ]}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.railContent,
            {
              paddingTop: insets.top + spacing[10],
              paddingBottom: insets.bottom + spacing[10],
            },
          ]}
        >
          <Robot size={64} />
          {items}
        </ScrollView>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.bar,
        {
          paddingBottom: insets.bottom + spacing[4],
          paddingLeft: insets.left + spacing[4],
          paddingRight: insets.right + spacing[4],
        },
      ]}
    >
      {items}
    </View>
  );
}

const useStyles = themed(({ colors }) =>
  StyleSheet.create({
    rail: {
      backgroundColor: colors.surface,
      borderRightWidth: 2,
      borderRightColor: colors.border,
    },
    railContent: { alignItems: 'center', gap: spacing[6] },
    railItem: {
      width: 98,
      minHeight: 78,
      borderRadius: radius.button,
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing[4],
      paddingVertical: spacing[8],
    },
    bar: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      paddingTop: spacing[4],
      backgroundColor: colors.surface,
      borderTopWidth: 2,
      borderTopColor: colors.border,
    },
    barItem: {
      flex: 1,
      maxWidth: 130,
      minHeight: 62,
      borderRadius: radius.button,
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing[3],
      paddingVertical: spacing[6],
    },
    // A phone on its side: icon beside the label, so the bar takes less of the short height.
    barItemShort: {
      flexDirection: 'row',
      maxWidth: 200,
      minHeight: 48,
      gap: spacing[6],
      paddingVertical: spacing[3],
    },
    labelShort: { flexShrink: 1 },
    // Stretched to the item's width so Android never wraps a bold label one word early.
    label: { textAlign: 'center', alignSelf: 'stretch' },
    pressed: { opacity: 0.7 },
  }),
);
