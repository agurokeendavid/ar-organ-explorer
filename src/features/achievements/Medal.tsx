import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Icon } from '../../components/Icon';
import { GroupKey } from '../../theme/tokens';
import { useUi } from '../../theme/ui';

type Props = {
  icon: string;
  tone: GroupKey;
  earned: boolean;
  /** Height in dp; the medal is a little narrower than tall. */
  size: number;
};

/**
 * Ribbon medal from the approved prototype: a coloured ring with the badge icon, over two
 * ribbon tails. Not-yet-earned medals are drawn in the neutral track colours.
 */
export function Medal({ icon, tone, earned, size }: Props) {
  const { colors } = useUi();
  const group = colors.groups[tone];
  const ring = earned ? group.solid : colors.track;
  const ribbon = earned ? group.edge : colors.border;
  const ink = earned ? group.ink : colors.text.muted;

  const disc = size * 0.76;
  const inner = disc * 0.77;
  const tailWidth = size * 0.2;
  const tailHeight = size * 0.42;

  return (
    <View
      style={{ width: disc, height: size }}
      importantForAccessibility="no-hide-descendants"
    >
      <View
        style={[
          styles.tail,
          {
            width: tailWidth,
            height: tailHeight,
            left: disc / 2 - tailWidth * 1.05,
            backgroundColor: ribbon,
            transform: [{ rotate: '18deg' }],
          },
        ]}
      />
      <View
        style={[
          styles.tail,
          {
            width: tailWidth,
            height: tailHeight,
            left: disc / 2 + tailWidth * 0.05,
            backgroundColor: ribbon,
            transform: [{ rotate: '-18deg' }],
          },
        ]}
      />
      <View
        style={[
          styles.center,
          {
            width: disc,
            height: disc,
            borderRadius: disc / 2,
            backgroundColor: ring,
          },
        ]}
      >
        <View
          style={[
            styles.center,
            {
              width: inner,
              height: inner,
              borderRadius: inner / 2,
              backgroundColor: colors.surface,
            },
          ]}
        >
          <Icon name={icon} size={inner * 0.58} color={ink} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tail: { position: 'absolute', bottom: 0, borderRadius: 3 },
  center: { alignItems: 'center', justifyContent: 'center' },
});
