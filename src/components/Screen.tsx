import React, { ReactNode, Ref } from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { ScrollViewInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GroupKey, maxWidth, minTouch, radius, spacing } from '../theme/tokens';
import { themed, useUi } from '../theme/ui';
import { Icon } from './Icon';
import { ThemeToggle } from './ThemeToggle';

export type ScreenProps = {
  title: string;
  /** Small line above the title. */
  eyebrow?: string;
  /** Small line under the title. */
  subtitle?: string;
  /** Colours the header band; the chalkboard is used when there is no group. */
  group?: GroupKey;
  onBack?: () => void;
  /** Controls next to the title. */
  titleActions?: ReactNode;
  /** Centre short content vertically. */
  centered?: boolean;
  /** The screen lays out its own body (no page scroll). */
  fixed?: boolean;
  /** No navigation bar around this screen, so it pads the system bars itself. */
  standalone?: boolean;
  scrollRef?: Ref<ScrollViewInstance>;
  children: ReactNode;
};

/** Coloured header band (title, back, light/dark switch) over a centred, width-limited body. */
export function Screen({
  title,
  eyebrow,
  subtitle,
  group,
  onBack,
  titleActions,
  centered = false,
  fixed = false,
  standalone = false,
  scrollRef,
  children,
}: ScreenProps) {
  const { colors, text, dark, layout } = useUi();
  const styles = useStyles();
  const insets = useSafeAreaInsets();
  const gutter = layout.tablet
    ? spacing[32]
    : layout.compact
    ? spacing[14]
    : spacing[18];
  const band = group ? colors.groups[group] : null;
  const on = band ? band.on : colors.board.on;
  // Light status-bar icons on the board (wide windows always show it behind the status bar)
  // and on every light-theme band except yellow.
  const lightIcons = !band || layout.wide || (!dark && group !== 'lessons');
  const bottom = standalone || layout.wide ? insets.bottom : 0;
  const side = {
    paddingLeft: gutter + (standalone ? insets.left : 0),
    paddingRight: gutter + insets.right,
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle={lightIcons ? 'light-content' : 'dark-content'} />
      <View
        style={[
          styles.header,
          side,
          {
            paddingTop: insets.top + (layout.short ? spacing[6] : spacing[12]),
            paddingBottom: layout.short ? spacing[6] : spacing[12],
            backgroundColor: band ? band.solid : colors.board.bg,
            borderBottomColor: band ? band.edge : colors.board.wood,
          },
        ]}
      >
        {onBack ? (
          <Pressable
            onPress={onBack}
            accessibilityRole="button"
            accessibilityLabel="Back"
            style={({ pressed }) => [styles.back, pressed && styles.pressed]}
          >
            <Icon name="arrow-back" size={26} color={colors.text.primary} />
          </Pressable>
        ) : null}
        <View style={styles.fill}>
          {eyebrow ? (
            <Text style={[text.smallStrong, { color: on }]}>{eyebrow}</Text>
          ) : null}
          <View style={styles.titleRow}>
            <Text
              style={[text.h1, styles.title, { color: on }]}
              accessibilityRole="header"
            >
              {title}
            </Text>
            {titleActions}
          </View>
          {subtitle ? (
            <Text style={[text.smallStrong, { color: on }]}>{subtitle}</Text>
          ) : null}
        </View>
        <ThemeToggle />
      </View>
      {fixed ? (
        <View
          style={[
            styles.fill,
            styles.content,
            side,
            { paddingBottom: bottom + spacing[12] },
          ]}
        >
          <View style={[styles.column, styles.fill]}>{children}</View>
        </View>
      ) : (
        <ScrollView
          ref={scrollRef}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[
            styles.content,
            side,
            { paddingBottom: bottom + spacing[28] },
            centered && styles.centered,
          ]}
        >
          <View style={styles.column}>{children}</View>
        </ScrollView>
      )}
    </View>
  );
}

const useStyles = themed(({ colors, layout }) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.bg },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing[12],
      paddingBottom: spacing[12],
      borderBottomWidth: 6,
    },
    back: {
      width: minTouch,
      height: minTouch,
      borderRadius: radius.sm,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surface,
    },
    pressed: { opacity: 0.7 },
    titleRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' },
    title: { flexShrink: 1 },
    fill: { flex: 1 },
    content: {
      paddingTop: layout.tablet
        ? spacing[22]
        : layout.compact || layout.short
        ? spacing[12]
        : spacing[16],
    },
    centered: { flexGrow: 1, justifyContent: 'center' },
    column: { width: '100%', maxWidth: maxWidth.content, alignSelf: 'center' },
  }),
);
