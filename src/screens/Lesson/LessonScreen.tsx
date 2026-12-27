import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import type { ScrollViewInstance } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { RootStackScreenProps } from '../../app/navigation/types';
import { useActiveOrgan } from '../../app/providers/ActiveOrganProvider';
import { Button } from '../../components/Button';
import { ComingSoon } from '../../components/ComingSoon';
import { Icon } from '../../components/Icon';
import { Rise } from '../../components/Motion';
import { OrganImage } from '../../components/OrganImage';
import { StepBars } from '../../components/ProgressBars';
import { RobotNote } from '../../components/RobotNote';
import { Screen } from '../../components/Screen';
import {
  getActivity,
  getOrgan,
  getOrganView,
  getQuestions,
  getSections,
} from '../../data/content';
import { isActivityComplete } from '../../data/repositories/activityProgress';
import { evaluateAndPersistBadges } from '../../data/repositories/badges';
import { markSectionComplete } from '../../data/repositories/lessonProgress';
import {
  isVideoWatched,
  markVideoWatched,
} from '../../data/repositories/videoWatch';
import { LessonBody } from '../../features/lessons/LessonBody';
import { sectionShowsModel } from '../../features/lessons/lessonModel';
import { getOrganImage, getOrganImageLabel } from '../../features/organs/organImages';
import { LessonVideo } from '../../features/videos/LessonVideo';
import { getVideo } from '../../features/videos/videoAssets';
import { edge, maxWidth, radius, spacing, raised } from '../../theme/tokens';
import { themed, useUi } from '../../theme/ui';

export function LessonScreen({
  route,
  navigation,
}: RootStackScreenProps<'Lesson'>) {
  const { organId, sectionIndex: initialSectionIndex = 0 } = route.params;
  const organ = getOrgan(organId);
  const sections = getSections(organId);
  const hasQuiz = getQuestions(organId).length > 0;
  // The video is one more step after the last section, before the quiz.
  const video = getVideo(organId);
  const stepCount = sections.length + (video ? 1 : 0);
  const { setActiveOrganId } = useActiveOrgan();
  const { colors, text, layout } = useUi();
  const styles = useStyles();
  const scrollRef = useRef<ScrollViewInstance>(null);
  const [sectionIndex, setSectionIndex] = useState(
    Math.min(
      Math.max(initialSectionIndex, 0),
      Math.max(stepCount - 1, 0),
    ),
  );
  const onVideoStep = !!video && sectionIndex === sections.length;
  const [videoWatched, setVideoWatched] = useState(() =>
    isVideoWatched(organId),
  );

  const section = sections[sectionIndex];
  const activity = section?.activity
    ? getActivity(organId, section.activity)
    : undefined;
  const [activityDone, setActivityDone] = useState(false);

  useEffect(() => {
    setActiveOrganId(organId);
  }, [organId, setActiveOrganId]);

  // After the new section is laid out, so it always opens at its top.
  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [sectionIndex]);

  // Also re-read when coming back from the Activity screen.
  useFocusEffect(
    useCallback(() => {
      setActivityDone(
        activity ? isActivityComplete(organId, activity.id) : false,
      );
    }, [organId, activity]),
  );

  if (!organ || (!section && !onVideoStep)) {
    return (
      <Screen
        title="Lesson"
        group="lessons"
        onBack={navigation.goBack}
        centered
      >
        <ComingSoon message="This system's lesson isn't written yet." />
      </Screen>
    );
  }

  const isLastSection = sectionIndex === sections.length - 1;
  const quizLocked = !!video && !videoWatched;
  const blockedByActivity = !!activity && !activityDone;

  const completeSection = () => {
    // INSERT OR IGNORE: the section is recorded once, whichever final action is used.
    markSectionComplete(organ.id, sectionIndex);
    evaluateAndPersistBadges();
  };

  const goToNextSection = () => {
    completeSection();
    setSectionIndex(sectionIndex + 1);
  };

  const takeQuiz = () => {
    if (!onVideoStep) completeSection();
    navigation.navigate('Quiz', { organId: organ.id });
  };

  const backToLessons = () => {
    if (!onVideoStep) completeSection();
    navigation.popTo('Lessons');
  };

  const finishVideo = () => {
    markVideoWatched(organ.id);
    evaluateAndPersistBadges();
    setVideoWatched(true);
  };

  const position = onVideoStep
    ? 'Video'
    : `Section ${sectionIndex + 1} of ${sections.length}`;
  const stepBars = (
    <StepBars count={stepCount} filled={sectionIndex + 1} label={position} />
  );

  const finalActions = (
    <View style={styles.actions}>
      {hasQuiz && quizLocked ? (
        <Text style={[text.small, styles.hint]}>
          Watch the video to the end to unlock the quiz.
        </Text>
      ) : null}
      {hasQuiz ? (
        <Button
          label="Take the quiz"
          onPress={takeQuiz}
          disabled={quizLocked}
        />
      ) : null}
      <Button
        label="Back to lessons"
        tone={hasQuiz ? 'link' : 'primary'}
        onPress={backToLessons}
      />
    </View>
  );

  // The video step: one reading-width column with the player, after every section. A phone on its
  // side puts the title and buttons beside the player, so they stay on screen.
  if (onVideoStep && video) {
    const videoTitle = (
      <View style={styles.titleRow}>
        <View style={[styles.number, styles.videoNumber]}>
          <Icon name="play-circle" size={30} color={colors.groups.videos.on} />
        </View>
        <Text style={[text.h2, styles.title]} accessibilityRole="header">
          Watch the video
        </Text>
        {videoWatched ? (
          <View style={styles.chip}>
            <Icon name="check-circle" size={18} color={colors.success.solid} />
            <Text style={[text.smallStrong, { color: colors.success.solid }]}>
              Watched
            </Text>
          </View>
        ) : null}
      </View>
    );
    const player = (
      <LessonVideo
        video={video}
        label={organ.system}
        watched={videoWatched}
        onFinished={finishVideo}
      />
    );
    return (
      <Screen
        title={organ.lessonTitle}
        subtitle={position}
        group="lessons"
        onBack={navigation.goBack}
        scrollRef={scrollRef}
      >
        <View style={styles.single}>
          {stepBars}
          <Rise trigger={sectionIndex} style={styles.sheet}>
            {layout.short ? (
              <View style={styles.videoRow}>
                <View style={styles.fill}>{player}</View>
                <View style={[styles.fill, styles.videoSide]}>
                  {videoTitle}
                  {finalActions}
                </View>
              </View>
            ) : (
              <>
                {videoTitle}
                {player}
                {finalActions}
              </>
            )}
          </Rise>
        </View>
      </Screen>
    );
  }

  if (!section) return null;

  const showModelPane = sectionShowsModel(organ, section);
  const { modelView } = section;
  const { modelCredit } = getOrganView(organ, modelView);

  const sidePane = (
    <>
      {stepBars}
      {getOrganImage(organ.id) ? (
        <View style={styles.stage}>
          <OrganImage
            organId={organ.id}
            view={modelView}
            size={layout.wide ? 330 : layout.tablet ? 310 : 190}
            beat
            label={getOrganImageLabel(organ, modelView)}
          />
        </View>
      ) : null}
      {modelCredit ? (
        <Text style={[text.credit, { color: colors.text.muted }]}>
          {modelCredit}
        </Text>
      ) : null}
      <Button
        label="Open 3D viewer"
        tone="model"
        icon="view-in-ar"
        small
        onPress={() =>
          navigation.navigate('Viewer', { organId: organ.id, view: modelView })
        }
      />
    </>
  );

  const sheet = (
    <Rise trigger={sectionIndex} style={styles.sheet}>
      <View style={styles.titleRow}>
        <View style={styles.number}>
          <Text
            style={[text.h2, { color: colors.groups.lessons.on }]}
            maxFontSizeMultiplier={1.2}
          >
            {sectionIndex + 1}
          </Text>
        </View>
        <Text style={[text.h2, styles.title]} accessibilityRole="header">
          {section.title}
        </Text>
      </View>

      <LessonBody body={section.body} />

      {section.keyword ? (
        <RobotNote>
          <Text style={[text.h3, { color: colors.text.primary }]}>
            {section.keyword}
          </Text>
          <Text style={[text.body, { color: colors.text.body }]}>
            {section.definition}
          </Text>
        </RobotNote>
      ) : null}

      {activity ? (
        <Button
          label={`Activity: ${activity.title}`}
          tone="assess"
          icon={activityDone ? 'check-circle' : 'water-drop'}
          onPress={() =>
            navigation.navigate('Activity', {
              organId: organ.id,
              activityId: activity.id,
            })
          }
        />
      ) : null}

      {isLastSection && !video ? (
        finalActions
      ) : (
        <View style={styles.actions}>
          {blockedByActivity ? (
            <Text style={[text.small, styles.hint]}>
              {activity.continueHint}
            </Text>
          ) : null}
          <Button
            label={isLastSection ? 'Watch the video' : 'Next section'}
            icon={isLastSection ? 'play-circle' : undefined}
            onPress={goToNextSection}
            disabled={blockedByActivity}
          />
        </View>
      )}
    </Rise>
  );

  // A section without the model (organ with `lessonModel: 'flagged'`) gets one reading column with
  // the step bars above it, so no picture of other structures sits beside the text.
  if (!showModelPane) {
    return (
      <Screen
        title={organ.lessonTitle}
        subtitle={position}
        group="lessons"
        onBack={navigation.goBack}
        scrollRef={scrollRef}
      >
        <View style={styles.single}>
          {stepBars}
          {sheet}
        </View>
      </Screen>
    );
  }

  // Landscape windows: the picture column stays in place and only the reading sheet scrolls, so a
  // long section never leaves an empty column beside the text.
  if (layout.sideBySide) {
    return (
      <Screen
        title={organ.lessonTitle}
        subtitle={position}
        group="lessons"
        onBack={navigation.goBack}
        fixed
      >
        <View style={[styles.panes, styles.fill, styles.stretch]}>
          <ScrollView
            style={styles.side}
            contentContainerStyle={styles.sideContent}
          >
            {sidePane}
          </ScrollView>
          <ScrollView
            ref={scrollRef}
            style={styles.fill}
            contentContainerStyle={styles.sheetScroll}
          >
            {sheet}
          </ScrollView>
        </View>
      </Screen>
    );
  }

  return (
    <Screen
      title={organ.lessonTitle}
      subtitle={position}
      group="lessons"
      onBack={navigation.goBack}
      scrollRef={scrollRef}
    >
      <View style={styles.panes}>
        <View style={[styles.side, styles.sideContent]}>{sidePane}</View>
        {sheet}
      </View>
    </Screen>
  );
}

const useStyles = themed(({ colors, layout }) =>
  StyleSheet.create({
    panes: {
      flexDirection: layout.sideBySide ? 'row' : 'column',
      alignItems: layout.sideBySide ? 'flex-start' : 'stretch',
      gap: spacing[20],
    },
    fill: { flex: 1 },
    stretch: { alignItems: 'stretch' },
    side: { width: layout.sideBySide ? '38%' : '100%', flexGrow: 0 },
    sideContent: { gap: spacing[12] },
    single: {
      width: '100%',
      maxWidth: layout.sideBySide ? maxWidth.reading : undefined,
      alignSelf: 'center',
      gap: spacing[20],
    },
    sheetScroll: { paddingBottom: spacing[16] },
    stage: {
      alignItems: 'center',
      justifyContent: 'center',
      padding: spacing[10],
      borderWidth: 3,
      borderColor: colors.organ.solid,
      ...raised(colors.organ.edge, edge.card),
      borderRadius: radius.lg,
      backgroundColor: colors.stage.outer,
    },
    sheet: {
      maxWidth: layout.sideBySide ? maxWidth.reading : undefined,
      gap: spacing[16],
      padding: layout.tablet ? spacing[22] : spacing[16],
      borderWidth: 2,
      borderColor: colors.border,
      borderRadius: radius.lg,
      backgroundColor: colors.surface,
    },
    titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing[12] },
    number: {
      width: 48,
      height: 48,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radius.sm,
      backgroundColor: colors.groups.lessons.solid,
    },
    title: { flex: 1, color: colors.text.primary },
    actions: { gap: spacing[10] },
    hint: { textAlign: 'center', color: colors.text.body },
    videoNumber: { backgroundColor: colors.groups.videos.solid },
    videoRow: { flexDirection: 'row', alignItems: 'center', gap: spacing[16] },
    videoSide: { gap: spacing[12] },
    chip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing[4],
      paddingHorizontal: spacing[10],
      paddingVertical: spacing[4],
      borderRadius: radius.pill,
      backgroundColor: colors.success.bg,
    },
  }),
);
