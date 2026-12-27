import React from 'react';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import {
  GroupKey,
  edge,
  minTouch,
  motion,
  radius,
  spacing,
  raised,
} from '../theme/tokens';
import { themed, Ui, useUi } from '../theme/ui';
import { Icon } from './Icon';

export type ButtonTone =
  | 'primary'
  | 'accent'
  | GroupKey
  | 'plain'
  | 'link'
  | 'danger';

export type ButtonProps = {
  label: string;
  onPress?: () => void;
  tone?: ButtonTone;
  icon?: string;
  /** 58 dp tall by default; `small` is 50 dp. */
  small?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

function toneColors({ colors }: Ui, tone: ButtonTone) {
  switch (tone) {
    case 'plain':
      return { solid: colors.surface, on: colors.link, edge: colors.border };
    case 'danger':
      return {
        solid: colors.surface,
        on: colors.error.solid,
        edge: colors.border,
      };
    case 'link':
      return { solid: undefined, on: colors.link, edge: undefined };
    case 'primary':
    case 'accent':
      return colors[tone];
    default:
      return colors.groups[tone];
  }
}

/** Chunky button with a raised edge that sinks while pressed. */
export function Button({
  label,
  onPress,
  tone = 'primary',
  icon,
  small = false,
  disabled = false,
  style,
}: ButtonProps) {
  const ui = useUi();
  const styles = useStyles();
  const palette = disabled
    ? {
        solid: ui.colors.track,
        on: ui.colors.text.muted,
        edge: ui.colors.border,
      }
    : toneColors(ui, tone);
  const flat = tone === 'link';
  const outlined = !disabled && (tone === 'plain' || tone === 'danger');

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.base,
        small && styles.small,
        flat && styles.flat,
        icon ? styles.withIcon : null,
        outlined && styles.outlined,
        { backgroundColor: palette.solid, borderColor: palette.edge },
        palette.edge !== undefined && raised(palette.edge, edge.button),
        pressed && styles.pressed,
        style,
      ]}
    >
      {icon ? (
        <View style={styles.icon}>
          <Icon name={icon} size={24} color={palette.on} />
        </View>
      ) : null}
      <Text
        // Android can otherwise wrap a custom bold font one word early and hide the rest.
        textBreakStrategy="simple"
        style={[
          small || flat ? ui.text.bodyStrong : ui.text.button,
          styles.label,
          icon ? styles.iconLabel : null,
          { color: palette.on },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const useStyles = themed(() =>
  StyleSheet.create({
    base: {
      minHeight: 58,
      borderRadius: radius.button,
      // Stretched: the label is as wide as the button, so it never wraps early.
      alignItems: 'stretch',
      justifyContent: 'center',
      paddingHorizontal: spacing[16],
      paddingVertical: spacing[8],
    },
    small: { minHeight: 50, paddingHorizontal: spacing[12] },
    withIcon: { flexDirection: 'row', alignItems: 'center' },
    outlined: { borderWidth: 2 },
    flat: { minHeight: minTouch },
    pressed: { transform: [{ translateY: motion.pressShift }] },
    icon: { marginRight: spacing[8] },
    label: {
      textAlign: 'center',
      flexShrink: 1,
      paddingHorizontal: spacing[3],
    },
    // Beside an icon, a label shrunk to its exact measured width can lose its last word on
    // Android ("AI Tutor" drew as "AI"). Natural width, capped, wraps only when it must.
    iconLabel: { flexShrink: 0, maxWidth: '80%' },
  }),
);
