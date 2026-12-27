import React, { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { RootStackScreenProps } from '../../app/navigation/types';
import { useActiveOrgan } from '../../app/providers/ActiveOrganProvider';
import { useProfiles } from '../../app/providers/ProfileProvider';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { Rise } from '../../components/Motion';
import { OrganImage } from '../../components/OrganImage';
import { ProgressBar } from '../../components/ProgressBars';
import { Robot } from '../../components/Robot';
import { Screen } from '../../components/Screen';
import { getActivityForOrgan } from '../../data/content';
import {
  pickContinueOrgan,
  getOrganProgressList,
  OrganProgress,
} from '../../features/lessons/organProgress';
import {
  edge,
  GroupKey,
  minTouch,
  motion,
  radius,
  spacing,
  raised,
} from '../../theme/tokens';
import { themed, useUi } from '../../theme/ui';

const DAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

type Group = {
  key: GroupKey;
  name: string;
  icon: string;
  items: { label: string; onPress: () => void }[];
};

export function HomeScreen({ navigation }: RootStackScreenProps<'Home'>) {
  const { activeOrganId, setActiveOrganId } = useActiveOrgan();
  const { current, leave } = useProfiles();
  const { colors, text, layout } = useUi();
  const styles = useStyles();
  const [continueOrgan, setContinueOrgan] = useState<
    OrganProgress | undefined
  >();

  useFocusEffect(
    useCallback(() => {
      const next = pickContinueOrgan(getOrganProgressList(), activeOrganId);
      setContinueOrgan(next);
      // A finished topic hands over to the next one, so the Quiz tab follows Home.
      if (next && next.organ.id !== activeOrganId) setActiveOrganId(next.organ.id);
    }, [activeOrganId, setActiveOrganId]),
  );

  const organId = continueOrgan?.organ.id ?? activeOrganId;
  const activity = getActivityForOrgan(organId);
  const openLesson = () =>
    navigation.navigate('Lesson', {
      organId,
      sectionIndex: continueOrgan?.resumeAt,
    });

  // The client outline's groups. Only what is built is listed (README "App flow").
  const groups: Group[] = [
    {
      key: 'lessons',
      name: 'Lessons',
      icon: 'menu-book',
      items: [
        {
          label: 'Lesson Outline',
          onPress: () => navigation.navigate('Lessons'),
        },
        { label: 'Discussions and Activities', onPress: openLesson },
      ],
    },
    {
      key: 'model',
      name: 'AR and 3D',
      icon: 'view-in-ar',
      items: [
        {
          label: 'AR Scanner',
          onPress: () => navigation.navigate('ARScan', { organId }),
        },
        {
          label: '3D Viewer',
          onPress: () => navigation.navigate('Viewer', { organId }),
        },
      ],
    },
    {
      key: 'videos',
      name: 'Supplementary Videos',
      icon: 'play-circle',
      items: [
        {
          label: 'Instructional Videos',
          onPress: () => navigation.navigate('Videos', { organId }),
        },
      ],
    },
    {
      key: 'assess',
      name: 'Assessment',
      icon: 'quiz',
      items: [
        {
          label: 'Quiz',
          onPress: () => navigation.navigate('Quiz', { organId }),
        },
        ...(activity
          ? [
              {
                label: activity.title,
                onPress: () =>
                  navigation.navigate('Activity', {
                    organId,
                    activityId: activity.id,
                  }),
              },
            ]
          : []),
      ],
    },
    {
      key: 'progress',
      name: 'Learning Progress',
      icon: 'insert-chart',
      items: [
        {
          label: 'Progress Report',
          onPress: () => navigation.navigate('Progress'),
        },
        {
          label: 'Achievements',
          onPress: () => navigation.navigate('Achievements'),
        },
      ],
    },
    {
      key: 'tutor',
      name: 'AI Support',
      icon: 'smart-toy',
      items: [
        { label: 'AI Tutor', onPress: () => navigation.navigate('Tutor') },
      ],
    },
  ];

  return (
    <Screen
      eyebrow={DAY_NAMES[new Date().getDay()]}
      title={`Hi, ${current?.name ?? ''}`}
      titleActions={
        <View style={styles.actions}>
          <Pressable
            onPress={() => navigation.navigate('EditName')}
            accessibilityRole="button"
            accessibilityLabel="Change name"
            style={styles.action}
          >
            <Icon name="edit" size={23} color={colors.board.on} />
          </Pressable>
          <Pressable
            onPress={leave}
            accessibilityRole="button"
            accessibilityLabel="Switch pupil"
            style={styles.action}
          >
            <Icon name="swap-horiz" size={28} color={colors.board.on} />
          </Pressable>
        </View>
      }
    >
      <Rise style={styles.body}>
        {continueOrgan ? (
          <Pressable
            onPress={openLesson}
            accessibilityRole="button"
            accessibilityLabel={`Continue ${continueOrgan.organ.lessonTitle}, ${continueOrgan.completed} of ${continueOrgan.total} sections done`}
            style={({ pressed }) => [styles.board, pressed && styles.pressed]}
          >
            <OrganImage
              organId={organId}
              size={layout.wide ? 150 : layout.twoColumns ? 180 : layout.compact ? 84 : 108}
              beat
            />
            <View style={styles.boardText}>
              <View style={styles.pill}>
                <Text
                  style={[
                    text.smallStrong,
                    { color: colors.groups.lessons.on },
                  ]}
                >
                  CONTINUE
                </Text>
              </View>
              <Text style={[text.h2, { color: colors.board.on }]}>
                {continueOrgan.organ.lessonTitle}
              </Text>
              <View style={styles.progressRow}>
                <View style={styles.progress}>
                  <ProgressBar
                    ratio={continueOrgan.ratio}
                    fill={colors.star.fill}
                    track={colors.board.track}
                  />
                </View>
                <Text style={[text.smallStrong, { color: colors.board.on }]}>
                  {continueOrgan.completed}/{continueOrgan.total}
                </Text>
              </View>
            </View>
            {layout.twoColumns ? <Robot mood="glad" size={130} /> : null}
          </Pressable>
        ) : null}

        <View style={styles.grid}>
          {groups.map(group => {
            const tone = colors.groups[group.key];
            return (
              <View
                key={group.key}
                style={[
                  styles.card,
                  { backgroundColor: tone.solid },
                  raised(tone.edge, edge.card),
                ]}
              >
                <View style={styles.cardTop}>
                  <View style={styles.well}>
                    <Icon name={group.icon} size={38} color={tone.ink} />
                  </View>
                  <Text
                    style={[text.h2, styles.cardName, { color: tone.on }]}
                    accessibilityRole="header"
                  >
                    {group.name}
                  </Text>
                </View>
                <View style={styles.items}>
                  {group.items.map(item => (
                    <Button
                      key={item.label}
                      label={item.label}
                      tone="plain"
                      small
                      onPress={item.onPress}
                      style={styles.item}
                    />
                  ))}
                </View>
              </View>
            );
          })}
        </View>

        {/* Kept small and muted: version and credits, not a feature (owner, 2026-12-27). */}
        <Pressable
          onPress={() => navigation.navigate('About')}
          accessibilityRole="button"
          accessibilityLabel="About this app"
          style={({ pressed }) => [styles.about, pressed && styles.aboutPressed]}
        >
          <Icon name="info-outline" size={18} color={colors.text.muted} />
          <Text style={[text.small, { color: colors.text.muted }]}>
            About this app
          </Text>
        </Pressable>
      </Rise>
    </Screen>
  );
}

const useStyles = themed(({ colors, layout }) =>
  StyleSheet.create({
    actions: { flexDirection: 'row' },
    action: {
      width: minTouch,
      height: minTouch,
      alignItems: 'center',
      justifyContent: 'center',
    },
    body: { gap: spacing[18] },
    board: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.compact ? spacing[12] : spacing[16],
      paddingHorizontal: layout.tablet ? spacing[20] : spacing[12],
      paddingVertical: spacing[10],
      borderWidth: layout.compact ? 6 : 10,
      borderColor: colors.board.wood,
      ...raised(colors.board.woodEdge, edge.board),
      borderRadius: radius.lg,
      backgroundColor: colors.board.bg,
    },
    boardText: { flex: 1, gap: spacing[10] },
    pill: {
      alignSelf: 'flex-start',
      paddingHorizontal: spacing[12],
      paddingVertical: spacing[4],
      borderRadius: radius.pill,
      backgroundColor: colors.star.fill,
    },
    progressRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing[10],
    },
    progress: { flex: 1, flexDirection: 'row', maxWidth: 360 },
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing[16] },
    card: {
      flexGrow: 1,
      flexBasis: layout.twoColumns ? '45%' : '100%',
      gap: spacing[12],
      padding: spacing[14],
      borderRadius: radius.lg,
    },
    cardTop: { flexDirection: 'row', alignItems: 'center', gap: spacing[12] },
    well: {
      width: 60,
      height: 60,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radius.md,
      backgroundColor: colors.surface,
    },
    cardName: { flex: 1 },
    items: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing[8] },
    item: { flexGrow: 1 },
    pressed: { transform: [{ translateY: motion.pressShift }] },
    about: {
      alignSelf: 'center',
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing[6],
      minHeight: minTouch,
      paddingHorizontal: spacing[12],
    },
    aboutPressed: { opacity: 0.6 },
  }),
);
