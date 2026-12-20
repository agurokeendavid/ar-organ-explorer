import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { RootStackScreenProps } from '../../app/navigation/types';
import { useProfiles } from '../../app/providers/ProfileProvider';
import { Icon } from '../../components/Icon';
import { Rise } from '../../components/Motion';
import { Robot } from '../../components/Robot';
import { Screen } from '../../components/Screen';
import { nameInitial } from '../../features/profiles/profileName';
import {
  edge,
  GroupKey,
  motion,
  radius,
  spacing,
  raised,
} from '../../theme/tokens';
import { themed, useUi } from '../../theme/ui';

const CARD_TONES: GroupKey[] = [
  'lessons',
  'model',
  'videos',
  'assess',
  'progress',
  'tutor',
];

/** Shared tablets: each pupil taps their own name. */
export function WhoScreen({ navigation }: RootStackScreenProps<'Who'>) {
  const { profiles, select } = useProfiles();
  const { colors, text, layout } = useUi();
  const styles = useStyles();

  return (
    <Screen title="Who is learning?" centered standalone>
      <Rise style={styles.root}>
        <Robot size={layout.tablet ? 140 : 116} />
        <View style={styles.cards}>
          {profiles.map((profile, index) => {
            const tone = colors.groups[CARD_TONES[index % CARD_TONES.length]];
            return (
              <Pressable
                key={profile.id}
                onPress={() => select(profile.id)}
                accessibilityRole="button"
                accessibilityLabel={profile.name}
                style={({ pressed }) => [
                  styles.card,
                  { backgroundColor: tone.solid },
                  raised(tone.edge, edge.card),
                  pressed && styles.pressed,
                ]}
              >
                <View style={styles.initial}>
                  <Text
                    style={[text.display, { color: colors.text.primary }]}
                    maxFontSizeMultiplier={1.2}
                  >
                    {nameInitial(profile.name)}
                  </Text>
                </View>
                <Text style={[text.h3, styles.name, { color: tone.on }]}>
                  {profile.name}
                </Text>
              </Pressable>
            );
          })}
          <Pressable
            onPress={() => navigation.navigate('NewName')}
            accessibilityRole="button"
            accessibilityLabel="New pupil"
            style={({ pressed }) => [
              styles.card,
              styles.newCard,
              pressed && styles.pressed,
            ]}
          >
            <Icon name="add" size={54} color={colors.link} />
            <Text style={[text.h3, styles.name, { color: colors.link }]}>
              New pupil
            </Text>
          </Pressable>
        </View>
      </Rise>
    </Screen>
  );
}

const useStyles = themed(({ colors, layout }) =>
  StyleSheet.create({
    root: { alignItems: 'center', gap: spacing[18] },
    cards: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: layout.compact ? spacing[12] : spacing[16],
    },
    card: {
      // Two across on a 360 dp phone too.
      width: layout.tablet ? 210 : layout.compact ? 148 : 160,
      minHeight: 172,
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing[12],
      paddingHorizontal: spacing[10],
      paddingVertical: spacing[16],
      borderRadius: radius.lg,
    },
    newCard: {
      borderWidth: 3,
      borderStyle: 'dashed',
      borderColor: colors.text.muted,
      backgroundColor: colors.surface,
    },
    initial: {
      width: 84,
      height: 84,
      borderRadius: radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surface,
    },
    name: { textAlign: 'center' },
    pressed: { transform: [{ translateY: motion.pressShift }] },
  }),
);
