import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import type { ScrollViewInstance } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../../components/Button';
import { ScreenBackHeader } from '../../components/ScreenBackHeader';
import { useActiveOrgan } from '../../app/providers/ActiveOrganProvider';
import { RootStackScreenProps } from '../../app/navigation/types';
import { getActivity, getOrgan, getQuestions, getSections } from '../../data/content';
import {
  isActivityComplete,
  markActivityComplete,
} from '../../data/repositories/activityProgress';
import { evaluateAndPersistBadges } from '../../data/repositories/badges';
import { markSectionComplete } from '../../data/repositories/lessonProgress';
import { LessonBody } from '../../features/lessons/LessonBody';
import { RouteActivityCard } from '../../features/lessons/RouteActivityCard';
import { colors, radius, spacing, textStyles } from '../../theme/tokens';

export function LessonScreen({ route, navigation }: RootStackScreenProps<'Lesson'>) {
  const { organId, sectionIndex: initialSectionIndex = 0 } = route.params;
  const organ = getOrgan(organId);
  const sections = getSections(organId);
  const hasQuiz = getQuestions(organId).length > 0;
  const { setActiveOrganId } = useActiveOrgan();
  const scrollRef = useRef<ScrollViewInstance>(null);
  const [sectionIndex, setSectionIndex] = useState(
    Math.min(Math.max(initialSectionIndex, 0), Math.max(sections.length - 1, 0)),
  );

  const section = sections[sectionIndex];
  const activity = section?.activity ? getActivity(organId, section.activity) : undefined;
  const [activityDone, setActivityDone] = useState(false);
  const [activityDoneBefore, setActivityDoneBefore] = useState(false);

  useEffect(() => {
    setActiveOrganId(organId);
  }, [organId, setActiveOrganId]);

  useEffect(() => {
    const done = activity ? isActivityComplete(organId, activity.id) : false;
    setActivityDone(done);
    setActivityDoneBefore(done);
  }, [organId, activity]);

  const handleActivityComplete = useCallback(() => {
    if (!activity) return;
    markActivityComplete(organId, activity.id);
    setActivityDone(true);
  }, [organId, activity]);

  if (!organ || !section) {
    return (
      <SafeAreaView style={styles.root} edges={['top']}>
        <ScreenBackHeader title="Lesson" onBack={() => navigation.goBack()} />
        <View style={styles.comingSoon}>
          <Text style={[textStyles.h3, styles.comingSoonHeading]}>Coming soon</Text>
          <Text style={[textStyles.body, styles.comingSoonBody]}>
            This system's lesson isn't written yet.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const isLastSection = sectionIndex === sections.length - 1;
  const blockedByActivity = !!activity && !activityDone;

  const completeSection = () => {
    // INSERT OR IGNORE: the section is recorded once, whichever final action is used.
    markSectionComplete(organ.id, sectionIndex);
    evaluateAndPersistBadges();
  };

  const goToNextSection = () => {
    completeSection();
    setSectionIndex(sectionIndex + 1);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  };

  const takeQuiz = () => {
    completeSection();
    navigation.navigate('Quiz', { organId: organ.id });
  };

  const backToLessons = () => {
    completeSection();
    navigation.navigate('Tabs', { screen: 'LessonsTab' });
  };

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScreenBackHeader
        title={organ.lessonTitle}
        subtitle={`Section ${sectionIndex + 1} of ${sections.length}`}
        onBack={() => navigation.goBack()}
      />

      <View
        style={styles.stepBars}
        accessible
        accessibilityLabel={`Section ${sectionIndex + 1} of ${sections.length}`}
      >
        {sections.map((_, index) => (
          <View
            key={index}
            style={[styles.stepBar, index <= sectionIndex && styles.stepBarActive]}
          />
        ))}
      </View>

      <ScrollView ref={scrollRef} contentContainerStyle={styles.body}>
        {section.figure ? <View style={styles.figureStage} /> : null}

        <Text style={textStyles.h1} accessibilityRole="header">
          {section.title}
        </Text>
        <LessonBody body={section.body} />

        {section.keyword ? (
          <View style={styles.keywordCard}>
            <Text style={textStyles.labelStrong}>{section.keyword}</Text>
            <Text style={[textStyles.bodySm, styles.keywordDefinition]}>{section.definition}</Text>
          </View>
        ) : null}

        {section.showModel ? (
          <Button
            label="Open 3D viewer"
            variant="ghost"
            onPress={() => navigation.navigate('Viewer', { organId: organ.id })}
          />
        ) : null}

        {activity ? (
          <RouteActivityCard
            key={`${organ.id}:${activity.id}`}
            activity={activity}
            previouslyCompleted={activityDoneBefore}
            onComplete={handleActivityComplete}
          />
        ) : null}

        {isLastSection ? (
          <View style={styles.finalActions}>
            {hasQuiz ? <Button label="Take the quiz" onPress={takeQuiz} /> : null}
            <Button
              label="Back to lessons"
              variant={hasQuiz ? 'ghost' : 'primary'}
              onPress={backToLessons}
            />
          </View>
        ) : (
          <View style={styles.finalActions}>
            {blockedByActivity ? (
              <Text style={[textStyles.bodySm, styles.hint]}>{activity.continueHint}</Text>
            ) : null}
            <Button label="Next section" onPress={goToNextSection} disabled={blockedByActivity} />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg.app,
  },
  comingSoon: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[8],
    paddingHorizontal: spacing[24],
  },
  comingSoonHeading: {
    color: colors.text.primary,
  },
  comingSoonBody: {
    color: colors.text.body,
    textAlign: 'center',
  },
  stepBars: {
    flexDirection: 'row',
    gap: spacing[5],
    paddingHorizontal: spacing[20],
    paddingBottom: spacing[14],
  },
  stepBar: {
    flex: 1,
    height: 5,
    borderRadius: 4,
    backgroundColor: colors.border,
  },
  stepBarActive: {
    backgroundColor: colors.primary.default,
  },
  body: {
    paddingHorizontal: spacing[20],
    paddingBottom: spacing[20],
    gap: spacing[15],
  },
  figureStage: {
    height: 190,
    borderRadius: radius.lg,
    backgroundColor: colors.surface.sunken,
  },
  keywordCard: {
    backgroundColor: colors.surface.default,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing[14],
    gap: spacing[5],
  },
  keywordDefinition: {
    color: colors.text.secondary,
  },
  finalActions: {
    gap: spacing[10],
  },
  hint: {
    color: colors.text.secondary,
    textAlign: 'center',
  },
});
