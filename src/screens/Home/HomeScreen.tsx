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

/** Round picture size on a body-system tile. */
function medallionSize(layout: { tablet: boolean; compact: boolean }): number {
  return layout.tablet ? 96 : layout.compact ? 72 : 84;
}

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
  items: { label: string; icon?: string; onPress: () => void }[];
  /** Replaces the item buttons (the Lessons card's grid of body systems). */
  body?: React.ReactNode;
};

/** Tile colour per body system, after the client's menu mockup (2026-12-27). */
const SYSTEM_TONE: Record<string, 'model' | 'assess' | 'videos' | 'organ'> = {
  heart: 'model',
  lungs: 'model',
  digestive: 'assess',
  skeleton: 'assess',
  muscular: 'organ',
  reproductive: 'videos',
};

export function HomeScreen({ navigation }: RootStackScreenProps<'Home'>) {
  const { activeOrganId, setActiveOrganId } = useActiveOrgan();
  const { current, leave } = useProfiles();
  const { colors, text, layout } = useUi();
  const styles = useStyles();
  const medallion = medallionSize(layout);
  const [continueOrgan, setContinueOrgan] = useState<
    OrganProgress | undefined
  >();
  const [systems, setSystems] = useState<OrganProgress[]>([]);

  useFocusEffect(
    useCallback(() => {
      const list = getOrganProgressList();
      setSystems(list);
      const next = pickContinueOrgan(list, activeOrganId);
      setContinueOrgan(next);
      // A finished topic hands over to the next one, so the Quiz tab follows Home.
      if (next && next.organ.id !== activeOrganId)
        setActiveOrganId(next.organ.id);
    }, [activeOrganId, setActiveOrganId]),
  );

  const organId = continueOrgan?.organ.id ?? activeOrganId;
  const activity = getActivityForOrgan(organId);
  const openLesson = () =>
    navigation.navigate('Lesson', {
      organId,
      sectionIndex: continueOrgan?.resumeAt,
    });

  const openSystem = (system: OrganProgress) => {
    setActiveOrganId(system.organ.id);
    navigation.navigate('Lesson', {
      organId: system.organ.id,
      sectionIndex: system.resumeAt,
    });
  };

  const systemGrid = (
    <View style={styles.systems}>
      {systems.map(system => {
        const toneKey = SYSTEM_TONE[system.organ.id] ?? 'model';
        const tone =
          toneKey === 'organ' ? colors.organ : colors.groups[toneKey];
        return (
          <Pressable
            key={system.organ.id}
            onPress={() => openSystem(system)}
            accessibilityRole="button"
            accessibilityLabel={`${system.organ.system}, ${system.completed} of ${system.total} sections done`}
            style={({ pressed }) => [styles.system, pressed && styles.pressed]}
          >
            <View
              style={[
                styles.medallion,
                { backgroundColor: tone.tint, borderColor: tone.solid },
              ]}
            >
              <OrganImage organId={system.organ.id} size={medallion - 22} />
            </View>
            <View
              style={[
                styles.systemName,
                { backgroundColor: tone.solid },
                raised(tone.edge, 3),
              ]}
            >
              {/* "CIRCULATORY" / "SYSTEM" on two lines, shrunk to fit so no word breaks. */}
              <Text
                numberOfLines={2}
                adjustsFontSizeToFit
                minimumFontScale={0.55}
                textBreakStrategy="simple"
                style={[
                  text.smallStrong,
                  styles.systemText,
                  { color: tone.on },
                ]}
              >
                {system.organ.system.toUpperCase().replace(/\s+/, '\n')}
              </Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );

  // The client outline's groups. Only what is built is listed (README "App flow").
  // Lessons shows the six systems as tiles (client menu mockup, 2026-12-27); the Lessons tab
  // still opens the full outline.
  const groups: Group[] = [
    {
      key: 'lessons',
      name: 'Lessons',
      icon: 'menu-book',
      items: [],
      body: systems.length > 0 ? systemGrid : undefined,
    },
    {
      key: 'model',
      name: 'AR and 3D',
      icon: 'view-in-ar',
      items: [
        {
          label: 'AR Scanner',
          icon: 'crop-free',
          onPress: () => navigation.navigate('ARScan', { organId }),
        },
        {
          label: '3D Viewer',
          icon: 'view-in-ar',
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
          icon: 'play-circle',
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
          icon: 'quiz',
          onPress: () => navigation.navigate('Quiz', { organId }),
        },
        ...(activity
          ? [
              {
                label: activity.title,
                icon: 'water-drop',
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
          icon: 'insert-chart',
          onPress: () => navigation.navigate('Progress'),
        },
        {
          label: 'Achievements',
          icon: 'emoji-events',
          onPress: () => navigation.navigate('Achievements'),
        },
      ],
    },
    {
      key: 'tutor',
      name: 'AI Support',
      icon: 'smart-toy',
      items: [
        {
          label: 'AI Tutor',
          icon: 'smart-toy',
          onPress: () => navigation.navigate('Tutor'),
        },
      ],
    },
  ];

  // Lessons (with its grid of systems) gets a row of its own; the other groups share two
  // columns where they fit.
  const renderCard = (group: Group) => {
    const tone = colors.groups[group.key];
    return (
      <View
        key={group.key}
        style={[
          styles.card,
          group.body ? styles.wideCard : null,
          { backgroundColor: tone.solid },
          raised(tone.edge, edge.card),
        ]}
      >
        <View style={styles.cardTop}>
          <View style={styles.well}>
            <Icon name={group.icon} size={38} color={tone.ink} />
          </View>
          <View style={[styles.cardDivider, { backgroundColor: tone.on }]} />
          <Text
            style={[text.h2, styles.cardName, { color: tone.on }]}
            accessibilityRole="header"
          >
            {group.name}
          </Text>
        </View>
        {group.body ?? (
          <View style={styles.items}>
            {group.items.map(item => (
              <Button
                key={item.label}
                label={item.label}
                icon={item.icon}
                tone="plain"
                small
                onPress={item.onPress}
                style={styles.item}
              />
            ))}
          </View>
        )}
      </View>
    );
  };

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
              size={
                layout.wide
                  ? 150
                  : layout.twoColumns
                  ? 180
                  : layout.compact
                  ? 84
                  : 108
              }
              beat
            />
            <View style={styles.boardDivider} />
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
                    fill={colors.board.progress}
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

        {groups.filter(group => group.body).map(renderCard)}
        <View style={styles.grid}>
          {groups.filter(group => !group.body).map(renderCard)}
        </View>

        {/* Kept small and muted: version and credits, not a feature (owner, 2026-12-27). */}
        <Pressable
          onPress={() => navigation.navigate('About')}
          accessibilityRole="button"
          accessibilityLabel="About this app"
          style={({ pressed }) => [
            styles.about,
            pressed && styles.aboutPressed,
          ]}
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
    boardDivider: {
      alignSelf: 'stretch',
      width: 2,
      marginVertical: spacing[12],
      borderRadius: radius.pill,
      backgroundColor: colors.board.track,
    },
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
    wideCard: { flexBasis: 'auto' },
    cardTop: { flexDirection: 'row', alignItems: 'center', gap: spacing[12] },
    cardDivider: {
      width: 2,
      alignSelf: 'stretch',
      marginVertical: spacing[6],
      borderRadius: radius.pill,
      opacity: 0.35,
    },
    systems: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing[10] },
    system: {
      flexGrow: 1,
      flexBasis: layout.twoColumns ? '14%' : '30%',
      alignItems: 'center',
      gap: spacing[8],
      paddingHorizontal: spacing[6],
      paddingTop: spacing[10],
      paddingBottom: spacing[12],
      borderRadius: radius.md,
      backgroundColor: colors.surface,
      ...raised(colors.border, edge.button),
    },
    medallion: {
      width: medallionSize(layout),
      height: medallionSize(layout),
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 4,
      borderRadius: radius.pill,
      overflow: 'hidden',
    },
    systemName: {
      alignSelf: 'stretch',
      minHeight: minTouch,
      justifyContent: 'center',
      paddingHorizontal: spacing[6],
      paddingVertical: spacing[4],
      borderRadius: radius.md,
    },
    systemText: { textAlign: 'center' },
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
