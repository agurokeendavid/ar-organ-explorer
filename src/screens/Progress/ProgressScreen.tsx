import React, { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { RootStackScreenProps } from '../../app/navigation/types';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { Rise } from '../../components/Motion';
import { OrganImage } from '../../components/OrganImage';
import { Screen } from '../../components/Screen';
import { countActivitiesComplete } from '../../data/repositories/activityProgress';
import { getAllQuizAttempts } from '../../data/repositories/quizAttempt';
import { getAllVideoWatches } from '../../data/repositories/videoWatch';
import { getBestAttempt, QuizAttemptRow } from '../../data/selectors';
import {
  getOrganProgressList,
  OrganProgress,
} from '../../features/lessons/organProgress';
import { edge, GroupKey, radius, spacing, raised } from '../../theme/tokens';
import { getVideo } from '../../features/videos/videoAssets';
import { themed, useUi } from '../../theme/ui';

type Report = {
  organs: OrganProgress[];
  attempts: QuizAttemptRow[];
  activities: number;
  /** Topics whose lesson video this pupil has watched to the end. */
  watched: Set<string>;
};

const load = (): Report => ({
  organs: getOrganProgressList(),
  attempts: getAllQuizAttempts(),
  activities: countActivitiesComplete(),
  watched: new Set(getAllVideoWatches().map(row => row.organ_id)),
});

/** Progress Report (client outline 5.1): completed lessons and quiz scores of this pupil. */
export function ProgressScreen({
  navigation,
}: RootStackScreenProps<'Progress'>) {
  const { colors, text, layout } = useUi();
  const styles = useStyles();
  const [report, setReport] = useState<Report>(load);

  useFocusEffect(useCallback(() => setReport(load()), []));

  const lessonsDone = report.organs.filter(o => o.ratio >= 1).length;
  const stats: {
    tone: GroupKey;
    icon: string;
    value: number;
    label: string;
  }[] = [
    {
      tone: 'lessons',
      icon: 'menu-book',
      value: lessonsDone,
      label: lessonsDone === 1 ? 'lesson finished' : 'lessons finished',
    },
    {
      tone: 'assess',
      icon: 'quiz',
      value: report.attempts.length,
      label: report.attempts.length === 1 ? 'quiz taken' : 'quizzes taken',
    },
    {
      tone: 'progress',
      icon: 'water-drop',
      value: report.activities,
      label:
        report.activities === 1 ? 'activity finished' : 'activities finished',
    },
  ];

  return (
    <Screen title="Your progress" group="progress" onBack={navigation.goBack}>
      <Rise style={styles.body}>
        <View style={styles.stats}>
          {stats.map(stat => {
            const tone = colors.groups[stat.tone];
            return (
              <View
                key={stat.label}
                accessible
                style={[
                  styles.stat,
                  { backgroundColor: tone.solid },
                  raised(tone.edge, edge.card),
                ]}
              >
                <Icon name={stat.icon} size={34} color={tone.on} />
                <Text
                  style={[text.score, { color: tone.on }]}
                  maxFontSizeMultiplier={1.3}
                >
                  {stat.value}
                </Text>
                <Text
                  style={[
                    text.smallStrong,
                    styles.statLabel,
                    { color: tone.on },
                  ]}
                >
                  {stat.label}
                </Text>
              </View>
            );
          })}
        </View>

        {report.organs.map(entry => {
          const best = getBestAttempt(entry.organ.id, report.attempts);
          return (
            <View key={entry.organ.id} style={styles.card}>
              <View style={styles.cardTop}>
                <OrganImage organId={entry.organ.id} size={72} />
                <Text
                  style={[text.h3, styles.cardName]}
                  accessibilityRole="header"
                >
                  {entry.organ.system}
                </Text>
              </View>
              <View
                style={styles.stars}
                importantForAccessibility="no-hide-descendants"
              >
                {Array.from({ length: entry.total }, (_, i) => (
                  <View key={i} style={styles.star}>
                    <Icon
                      name={i < entry.completed ? 'star' : 'star-border'}
                      size={layout.tablet ? 64 : 50}
                      color={
                        i < entry.completed
                          ? colors.star.fill
                          : colors.text.muted
                      }
                    />
                    <Text
                      style={[text.smallStrong, { color: colors.text.body }]}
                    >
                      {i + 1}
                    </Text>
                  </View>
                ))}
              </View>
              <View style={styles.cardBottom}>
                <Text style={[text.bodyStrong, { color: colors.text.primary }]}>
                  Sections: {entry.completed}/{entry.total}
                </Text>
                <Text style={[text.bodyStrong, { color: colors.text.primary }]}>
                  Best quiz score:{' '}
                  {best ? `${best.score} / ${best.total}` : 'Not taken yet'}
                </Text>
                {getVideo(entry.organ.id) ? (
                  <Text
                    style={[text.bodyStrong, { color: colors.text.primary }]}
                  >
                    Video:{' '}
                    {report.watched.has(entry.organ.id)
                      ? 'Watched'
                      : 'Not watched yet'}
                  </Text>
                ) : null}
              </View>
            </View>
          );
        })}

        <Button
          label="See achievements"
          tone="accent"
          icon="military-tech"
          onPress={() => navigation.navigate('Achievements')}
        />
      </Rise>
    </Screen>
  );
}

const useStyles = themed(({ colors }) =>
  StyleSheet.create({
    body: { gap: spacing[18] },
    stats: { flexDirection: 'row', gap: spacing[12] },
    stat: {
      flex: 1,
      alignItems: 'center',
      gap: spacing[4],
      paddingHorizontal: spacing[6],
      paddingVertical: spacing[14],
      borderRadius: radius.md,
    },
    statLabel: { textAlign: 'center' },
    card: {
      gap: spacing[14],
      padding: spacing[16],
      borderWidth: 3,
      borderColor: colors.organ.solid,
      ...raised(colors.organ.edge, edge.card),
      borderRadius: radius.lg,
      backgroundColor: colors.surface,
    },
    cardTop: { flexDirection: 'row', alignItems: 'center', gap: spacing[12] },
    cardName: { flex: 1, color: colors.text.primary },
    stars: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      flexWrap: 'wrap',
    },
    star: { alignItems: 'center' },
    cardBottom: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      gap: spacing[8],
    },
  }),
);
