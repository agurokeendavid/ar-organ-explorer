import React, { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { RootStackScreenProps } from '../../app/navigation/types';
import { Rise } from '../../components/Motion';
import { Screen } from '../../components/Screen';
import {
  evaluateAndPersistBadges,
  getEarnedBadgeKeys,
} from '../../data/repositories/badges';
import { getAppBadges } from '../../features/achievements/appBadges';
import { BadgeView } from '../../features/achievements/badgeCatalog';
import { Medal } from '../../features/achievements/Medal';
import { radius, spacing } from '../../theme/tokens';
import { themed, useUi } from '../../theme/ui';

const GAP = spacing[16];

/** Achievements (client outline 5.2): every badge this build offers, earned or not yet. */
export function AchievementsScreen({
  navigation,
}: RootStackScreenProps<'Achievements'>) {
  const { colors, text, layout } = useUi();
  const styles = useStyles();
  const [badges] = useState<BadgeView[]>(getAppBadges);
  const [earned, setEarned] = useState(() => new Set(getEarnedBadgeKeys()));
  const [gridWidth, setGridWidth] = useState(0);

  useFocusEffect(
    useCallback(() => {
      // Catches up on badges added after the pupil did the work (e.g. after an app update).
      evaluateAndPersistBadges(Date.now(), { announce: false });
      setEarned(new Set(getEarnedBadgeKeys()));
    }, []),
  );

  const columns = layout.wide ? 4 : layout.tablet ? 3 : 2;
  // Floored so rounding to device pixels never pushes the last card onto the next row.
  const cardWidth =
    gridWidth > 0
      ? Math.floor((gridWidth - GAP * (columns - 1)) / columns) - 1
      : undefined;
  const earnedCount = badges.filter(badge => earned.has(badge.key)).length;

  return (
    <Screen
      title="Achievements"
      subtitle={`${earnedCount} of ${badges.length} earned`}
      group="progress"
      onBack={navigation.goBack}
    >
      <Rise>
        <View
          style={styles.grid}
          onLayout={e => setGridWidth(e.nativeEvent.layout.width)}
        >
          {badges.map(badge => {
            const isEarned = earned.has(badge.key);
            const tone = colors.groups[badge.tone];
            return (
              <View
                key={badge.key}
                accessible
                accessibilityLabel={`${badge.name}. ${badge.how}. ${
                  isEarned ? 'Earned' : 'Not yet'
                }`}
                style={[
                  styles.card,
                  cardWidth ? { width: cardWidth } : styles.cardFallback,
                  isEarned
                    ? { borderColor: tone.solid }
                    : [styles.locked, { borderColor: colors.border }],
                ]}
              >
                <Medal
                  icon={badge.icon}
                  tone={badge.tone}
                  earned={isEarned}
                  size={layout.tablet ? 96 : 84}
                />
                <Text style={[text.h3, styles.centered, styles.name]}>
                  {badge.name}
                </Text>
                <Text
                  style={[
                    text.small,
                    styles.centered,
                    { color: colors.text.body },
                  ]}
                >
                  {badge.how}
                </Text>
                <Text
                  style={[
                    text.smallStrong,
                    {
                      color: isEarned
                        ? colors.success.solid
                        : colors.text.muted,
                    },
                  ]}
                >
                  {isEarned ? 'Earned' : 'Not yet'}
                </Text>
              </View>
            );
          })}
        </View>
      </Rise>
    </Screen>
  );
}

const useStyles = themed(({ colors }) =>
  StyleSheet.create({
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: GAP },
    card: {
      alignItems: 'center',
      gap: spacing[6],
      paddingHorizontal: spacing[10],
      paddingVertical: spacing[14],
      borderWidth: 3,
      borderRadius: radius.lg,
      backgroundColor: colors.surface,
    },
    cardFallback: { flexBasis: '45%', flexGrow: 1 },
    locked: { borderStyle: 'dashed' },
    centered: { textAlign: 'center' },
    name: { color: colors.text.primary },
  }),
);
