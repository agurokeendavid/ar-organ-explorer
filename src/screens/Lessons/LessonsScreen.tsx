import React, { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { RootStackScreenProps } from '../../app/navigation/types';
import { useActiveOrgan } from '../../app/providers/ActiveOrganProvider';
import { Icon } from '../../components/Icon';
import { Rise } from '../../components/Motion';
import { OrganImage } from '../../components/OrganImage';
import { Screen } from '../../components/Screen';
import {
  getActivityForOrgan,
  getQuestions,
  getSections,
} from '../../data/content';
import { isActivityComplete } from '../../data/repositories/activityProgress';
import { getProgressForOrgan } from '../../data/repositories/lessonProgress';
import { getQuizAttemptsForOrgan } from '../../data/repositories/quizAttempt';
import { isVideoWatched } from '../../data/repositories/videoWatch';
import { buildLessonPath, PathStep } from '../../features/lessons/lessonPath';
import {
  getOrganProgressList,
  OrganProgress,
} from '../../features/lessons/organProgress';
import { getVideo } from '../../features/videos/videoAssets';
import { edge, motion, radius, spacing, raised } from '../../theme/tokens';
import { themed, useUi } from '../../theme/ui';

type Row = OrganProgress & { path: PathStep[] };

function loadRows(): Row[] {
  return getOrganProgressList().map(entry => {
    const { id } = entry.organ;
    const activity = getActivityForOrgan(id);
    return {
      ...entry,
      path: buildLessonPath({
        sections: getSections(id),
        doneSections: new Set(
          getProgressForOrgan(id).map(row => row.section_index),
        ),
        activityLabel: activity ? `Activity: ${activity.title}` : undefined,
        activityDone: activity ? isActivityComplete(id, activity.id) : false,
        hasVideo: !!getVideo(id),
        videoDone: isVideoWatched(id),
        hasQuiz: getQuestions(id).length > 0,
        quizDone: getQuizAttemptsForOrgan(id).length > 0,
      }),
    };
  });
}

const STEP_STATE_LABEL: Record<PathStep['state'], string> = {
  done: 'finished',
  next: 'next',
  open: 'open',
  locked: 'locked',
};

export function LessonsScreen({ navigation }: RootStackScreenProps<'Lessons'>) {
  const { setActiveOrganId } = useActiveOrgan();
  const { colors, text, layout } = useUi();
  const styles = useStyles();
  const [rows, setRows] = useState<Row[]>(loadRows);

  useFocusEffect(useCallback(() => setRows(loadRows()), []));

  const openStep = (row: Row, step: PathStep) => {
    const organId = row.organ.id;
    setActiveOrganId(organId);
    if (step.kind === 'quiz') {
      navigation.navigate('Quiz', { organId });
    } else if (step.kind === 'activity') {
      const activity = getActivityForOrgan(organId);
      if (activity)
        navigation.navigate('Activity', { organId, activityId: activity.id });
    } else {
      navigation.navigate('Lesson', {
        organId,
        sectionIndex: step.sectionIndex,
      });
    }
  };

  const stepColors = (step: PathStep) => {
    if (step.state === 'locked') {
      return { bg: colors.track, on: colors.text.muted, edge: colors.border };
    }
    if (step.state === 'done') {
      return {
        bg: colors.success.solid,
        on: colors.success.on,
        edge: colors.border,
      };
    }
    const tone =
      colors.groups[
        step.kind === 'section'
          ? 'lessons'
          : step.kind === 'video'
          ? 'videos'
          : 'assess'
      ];
    return { bg: tone.solid, on: tone.on, edge: tone.edge };
  };

  const stepIcon = (step: PathStep) => {
    if (step.state === 'locked') return 'lock';
    if (step.state === 'done') return 'check';
    return step.kind === 'quiz'
      ? 'quiz'
      : step.kind === 'activity'
      ? 'water-drop'
      : step.kind === 'video'
      ? 'play-circle'
      : 'play-arrow';
  };

  const nodeSize = layout.wide ? 92 : layout.tablet ? 84 : 64;
  // Zigzag on tall windows.
  const shift = (index: number) =>
    layout.wide ? 0 : [0, 1, 2, 2, 1, 0][index % 6] * (layout.tablet ? 96 : 34);

  return (
    <Screen title="Lessons" group="lessons" onBack={navigation.goBack}>
      <Rise style={styles.body}>
        {rows.map(row => (
          <View key={row.organ.id} style={styles.system}>
            <Pressable
              onPress={() => {
                setActiveOrganId(row.organ.id);
                navigation.navigate('Lesson', {
                  organId: row.organ.id,
                  sectionIndex: row.resumeAt,
                });
              }}
              accessibilityRole="button"
              style={({ pressed }) => [styles.card, pressed && styles.pressed]}
            >
              <View style={styles.thumb}>
                <OrganImage
                  organId={row.organ.id}
                  size={layout.tablet ? 108 : 88}
                />
              </View>
              <View style={styles.cardText}>
                <Text style={[text.h3, { color: colors.text.primary }]}>
                  {row.organ.system}
                </Text>
                <Text style={[text.small, { color: colors.text.body }]}>
                  {row.organ.blurb}
                </Text>
                <Text style={[text.smallStrong, { color: colors.text.muted }]}>
                  {row.completed}/{row.total} sections
                </Text>
              </View>
            </Pressable>

            <View style={styles.path}>
              {row.path.map((step, index) => {
                const tone = stepColors(step);
                const locked = step.state === 'locked';
                return (
                  <Pressable
                    key={`${step.kind}-${step.sectionIndex}`}
                    disabled={locked}
                    onPress={() => openStep(row, step)}
                    accessibilityRole="button"
                    accessibilityLabel={`${step.label}, ${
                      STEP_STATE_LABEL[step.state]
                    }`}
                    accessibilityState={{ disabled: locked }}
                    style={({ pressed }) => [
                      styles.step,
                      { marginLeft: shift(index) },
                      pressed && styles.pressed,
                    ]}
                  >
                    <View
                      style={[
                        styles.node,
                        {
                          width: nodeSize,
                          height: nodeSize,
                          borderRadius: nodeSize,
                          backgroundColor: tone.bg,
                        },
                        raised(tone.edge, edge.card),
                        step.state === 'next' && styles.nodeNext,
                      ]}
                    >
                      <Icon
                        name={stepIcon(step)}
                        size={nodeSize * 0.46}
                        color={tone.on}
                      />
                    </View>
                    <Text
                      style={[
                        text.smallStrong,
                        styles.stepLabel,
                        {
                          color: locked
                            ? colors.text.muted
                            : colors.text.primary,
                        },
                      ]}
                    >
                      {step.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        ))}
      </Rise>
    </Screen>
  );
}

const useStyles = themed(({ colors, layout }) =>
  StyleSheet.create({
    body: { gap: spacing[24] },
    system: { gap: spacing[16] },
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing[14],
      padding: spacing[14],
      borderWidth: 3,
      borderColor: colors.organ.solid,
      ...raised(colors.organ.edge, edge.card),
      borderRadius: radius.lg,
      backgroundColor: colors.surface,
    },
    thumb: {
      padding: spacing[4],
      borderRadius: radius.button,
      backgroundColor: colors.organ.tint,
    },
    cardText: { flex: 1, gap: spacing[4] },
    path: {
      flexDirection: layout.wide ? 'row' : 'column',
      alignItems: layout.wide ? 'flex-start' : 'stretch',
      gap: layout.wide ? spacing[10] : spacing[12],
      padding: layout.tablet ? spacing[24] : spacing[16],
      borderWidth: 3,
      borderColor: colors.groups.lessons.solid,
      ...raised(colors.groups.lessons.edge, edge.card),
      borderRadius: radius.xl,
      backgroundColor: colors.surface,
    },
    step: {
      flex: layout.wide ? 1 : undefined,
      flexDirection: layout.wide ? 'column' : 'row',
      alignItems: 'center',
      gap: spacing[12],
    },
    node: { alignItems: 'center', justifyContent: 'center' },
    nodeNext: { borderWidth: 4, borderColor: colors.accent.solid },
    stepLabel: {
      flexShrink: 1,
      flexGrow: layout.wide ? 0 : 1,
      textAlign: layout.wide ? 'center' : 'left',
    },
    pressed: { transform: [{ translateY: motion.pressShift }] },
  }),
);
