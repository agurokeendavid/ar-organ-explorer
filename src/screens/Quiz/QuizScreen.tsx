import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { ScrollViewInstance } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { RootStackScreenProps } from '../../app/navigation/types';
import { useActiveOrgan } from '../../app/providers/ActiveOrganProvider';
import { Button } from '../../components/Button';
import { ComingSoon } from '../../components/ComingSoon';
import { Icon } from '../../components/Icon';
import { Confetti, Pop, Shake } from '../../components/Motion';
import { StepBars } from '../../components/ProgressBars';
import { Robot } from '../../components/Robot';
import { Screen } from '../../components/Screen';
import {
  getOrgan,
  getPublishedOrgans,
  getQuestions,
  getQuestionSetVersion,
  Organ,
} from '../../data/content';
import { evaluateAndPersistBadges } from '../../data/repositories/badges';
import { recordQuizAttempt } from '../../data/repositories/quizAttempt';
import {
  clearQuizDraft,
  getQuizDraft,
  saveQuizDraft,
} from '../../data/repositories/quizDraft';
import { getQuizGate, QuizGate } from '../../features/lessons/quizGate';
import { resumeQuiz } from '../../features/quiz/quizDraft';
import {
  edge,
  GroupKey,
  maxWidth,
  motion,
  radius,
  spacing,
  raised,
} from '../../theme/tokens';
import { themed, useUi } from '../../theme/ui';

const LETTER_TONES: GroupKey[] = ['model', 'videos', 'lessons', 'progress'];

/** Keyed by topic, so answers of one quiz never carry over into another. */
export function QuizScreen(props: RootStackScreenProps<'Quiz'>) {
  return <QuizRunner key={props.route.params.organId} {...props} />;
}

function QuizRunner({ route, navigation }: RootStackScreenProps<'Quiz'>) {
  const { organId } = route.params;
  const organ = getOrgan(organId);
  const questions = getQuestions(organId);
  const { colors, text, layout } = useUi();
  const styles = useStyles();

  const scrollRef = useRef<ScrollViewInstance>(null);
  // A pupil who left halfway continues where they stopped.
  const questionSet = getQuestionSetVersion(organId);
  const [start] = useState(() =>
    resumeQuiz(getQuizDraft(organId), questionSet, questions),
  );
  const [questionIndex, setQuestionIndex] = useState(start.questionIndex);
  const [picked, setPicked] = useState(start.picked);
  const [checked, setChecked] = useState(start.checked);
  const [answers, setAnswers] = useState(start.answers);

  // Re-read on focus, so coming back from the lesson shows the quiz once it is unlocked.
  const [gate, setGate] = useState<QuizGate>(() => getQuizGate(organId));
  useFocusEffect(useCallback(() => setGate(getQuizGate(organId)), [organId]));

  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [questionIndex]);

  if (!organ || questions.length === 0) {
    return (
      <Screen title="Quiz" group="assess" onBack={navigation.goBack} centered>
        <ComingSoon message="This system's quiz isn't written yet." />
      </Screen>
    );
  }

  if (!gate.unlocked) {
    return (
      <QuizLocked
        organ={organ}
        gate={gate}
        onContinue={() =>
          navigation.replace('Lesson', {
            organId: organ.id,
            sectionIndex: gate.nextStep,
          })
        }
        onOpenQuiz={id => navigation.replace('Quiz', { organId: id })}
        onBack={navigation.goBack}
      />
    );
  }

  const question = questions[questionIndex];
  const isLastQuestion = questionIndex === questions.length - 1;
  const isCorrect = picked === question.answer;

  const handlePrimaryPress = () => {
    if (!checked) {
      if (picked === null) return;
      const next = [...answers, picked];
      setChecked(true);
      setAnswers(next);
      saveQuizDraft(organ.id, questionSet, next);
      return;
    }

    if (!isLastQuestion) {
      setQuestionIndex(questionIndex + 1);
      setPicked(null);
      setChecked(false);
      return;
    }

    const score = answers.filter(
      (answer, i) => answer === questions[i].answer,
    ).length;

    recordQuizAttempt(
      organ.id,
      score,
      questions.length,
      answers,
      Date.now(),
      questionSet,
    );
    clearQuizDraft(organ.id);
    // Results shows new badges itself, so no shell pop-up here.
    const newBadgeKeys = evaluateAndPersistBadges(Date.now(), {
      announce: false,
    });

    navigation.replace('Results', {
      organId: organ.id,
      answers,
      newBadgeKeys,
    });
  };

  const primaryLabel = !checked
    ? 'Check answer'
    : isLastQuestion
    ? 'See results'
    : 'Next question';
  const position = `${questionIndex + 1} of ${questions.length}`;
  const verdict = isCorrect ? colors.success : colors.error;
  const mood =
    checked && isCorrect
      ? 'glad'
      : !checked && picked !== null
      ? 'happy'
      : 'think';

  return (
    <Screen
      title={`${organ.name} quiz`}
      subtitle={position}
      group="assess"
      scrollRef={scrollRef}
      onBack={navigation.goBack}
    >
      <View style={styles.body}>
        <StepBars
          count={questions.length}
          filled={questionIndex + (checked ? 1 : 0)}
          label={`Question ${position}`}
        />
        <View style={styles.panes}>
          <View style={styles.questionCard}>
            <Robot
              size={layout.wide ? 118 : layout.tablet ? 104 : 62}
              mood={mood}
            />
            <Text
              style={[text.question, styles.question]}
              accessibilityRole="header"
            >
              {question.q}
            </Text>
          </View>

          <View style={styles.answers}>
            {question.options.map((option, index) => {
              const isPicked = picked === index;
              const showCorrect = checked && index === question.answer;
              const showWrong =
                checked && isPicked && index !== question.answer;
              const state = showCorrect
                ? colors.success
                : showWrong
                ? colors.error
                : null;
              const tone =
                colors.groups[LETTER_TONES[index % LETTER_TONES.length]];
              const border = state
                ? state.solid
                : isPicked && !checked
                ? colors.primary.solid
                : colors.border;

              return (
                <Shake key={`${questionIndex}-${index}`} active={showWrong}>
                  <Pressable
                    disabled={checked}
                    onPress={() => setPicked(index)}
                    accessibilityRole="radio"
                    accessibilityState={{
                      checked: isPicked,
                      disabled: checked,
                    }}
                    style={({ pressed }) => [
                      styles.option,
                      { borderColor: border },
                      raised(border, edge.button),
                      isPicked &&
                        !checked && { backgroundColor: colors.selected },
                      state && { backgroundColor: state.bg },
                      pressed && styles.pressed,
                    ]}
                  >
                    <View
                      style={[
                        styles.letter,
                        { backgroundColor: state ? state.solid : tone.solid },
                      ]}
                      importantForAccessibility="no-hide-descendants"
                    >
                      {state ? (
                        <Icon
                          name={showCorrect ? 'check' : 'close'}
                          size={26}
                          color={state.on}
                        />
                      ) : (
                        <Text
                          style={[text.bodyStrong, { color: tone.on }]}
                          maxFontSizeMultiplier={1.3}
                        >
                          {String.fromCharCode(65 + index)}
                        </Text>
                      )}
                    </View>
                    <Text style={[text.body, styles.optionText]}>{option}</Text>
                  </Pressable>
                </Shake>
              );
            })}

            {checked ? (
              <Pop
                key={questionIndex}
                style={[
                  styles.verdict,
                  { backgroundColor: verdict.bg, borderColor: verdict.solid },
                ]}
              >
                <View
                  accessibilityLiveRegion="polite"
                  style={styles.verdictText}
                >
                  <Text style={[text.h3, { color: verdict.solid }]}>
                    {isCorrect ? 'CORRECT' : 'NOT QUITE'}
                  </Text>
                  {!isCorrect &&
                  picked !== null &&
                  question.feedback?.[picked] ? (
                    <Text style={[text.body, { color: colors.text.body }]}>
                      {question.feedback[picked]}
                    </Text>
                  ) : null}
                  <Text style={[text.body, { color: colors.text.body }]}>
                    {question.why}
                  </Text>
                </View>
                {isCorrect ? <Confetti /> : null}
              </Pop>
            ) : null}

            <Button
              label={primaryLabel}
              onPress={handlePrimaryPress}
              disabled={picked === null}
            />
          </View>
        </View>
      </View>
    </Screen>
  );
}

/**
 * Shown instead of the questions until the topic's lesson is finished (every section, then the
 * video). Lists what is left, sends the pupil to the next lesson step, and offers the quizzes
 * that are already open.
 */
function QuizLocked({
  organ,
  gate,
  onContinue,
  onOpenQuiz,
  onBack,
}: {
  organ: Organ;
  gate: QuizGate;
  onContinue: () => void;
  onOpenQuiz: (organId: Organ['id']) => void;
  onBack: () => void;
}) {
  const { colors, text, layout } = useUi();
  const styles = useLockedStyles();
  const { setActiveOrganId } = useActiveOrgan();
  const [openQuizzes] = useState(() =>
    getPublishedOrgans().filter(
      o =>
        o.id !== organ.id &&
        getQuestions(o.id).length > 0 &&
        getQuizGate(o.id).unlocked,
    ),
  );
  const sectionsLeft = gate.sectionsDone < gate.sectionCount;

  const checklist: { done: boolean; label: string }[] = [
    {
      done: !sectionsLeft,
      label: `Sections read: ${gate.sectionsDone}/${gate.sectionCount}`,
    },
  ];
  if (gate.hasVideo) {
    checklist.push({
      done: !gate.videoNeeded,
      label: gate.videoNeeded ? 'Video: Not watched yet' : 'Video: Watched',
    });
  }

  return (
    <Screen
      title={`${organ.name} quiz`}
      group="assess"
      onBack={onBack}
      centered
    >
      <View style={styles.card}>
        <Robot size={layout.tablet ? 104 : 72} mood="think" />
        <Text
          style={[text.h2, styles.center, { color: colors.text.primary }]}
          accessibilityRole="header"
        >
          Finish the lesson first
        </Text>
        <Text style={[text.body, styles.center, { color: colors.text.body }]}>
          {gate.hasVideo
            ? `Read every section and watch the video to unlock the ${organ.name} quiz.`
            : `Read every section to unlock the ${organ.name} quiz.`}
        </Text>
        <View style={styles.checklist}>
          {checklist.map(item => (
            <View key={item.label} style={styles.checkRow}>
              <Icon
                name={item.done ? 'check-circle' : 'radio-button-unchecked'}
                size={24}
                color={item.done ? colors.success.solid : colors.text.muted}
              />
              <Text
                style={[
                  text.bodyStrong,
                  styles.checkLabel,
                  { color: colors.text.primary },
                ]}
              >
                {item.label}
              </Text>
            </View>
          ))}
        </View>
        <Button
          label={sectionsLeft ? 'Continue the lesson' : 'Watch the video'}
          icon={sectionsLeft ? 'menu-book' : 'play-circle'}
          onPress={onContinue}
          style={styles.full}
        />
        {openQuizzes.length > 0 ? (
          <View style={styles.others}>
            <Text
              style={[text.smallStrong, styles.center, { color: colors.text.muted }]}
            >
              Quizzes you can take now
            </Text>
            {openQuizzes.map(o => (
              <Button
                key={o.id}
                label={`${o.name} quiz`}
                icon="quiz"
                tone="assess"
                small
                onPress={() => {
                  setActiveOrganId(o.id);
                  onOpenQuiz(o.id);
                }}
              />
            ))}
          </View>
        ) : null}
      </View>
    </Screen>
  );
}

const useLockedStyles = themed(({ colors, layout }) =>
  StyleSheet.create({
    card: {
      width: '100%',
      maxWidth: maxWidth.reading,
      alignSelf: 'center',
      alignItems: 'center',
      gap: spacing[16],
      padding: layout.tablet ? spacing[22] : spacing[16],
      borderWidth: 2,
      borderColor: colors.border,
      borderRadius: radius.lg,
      backgroundColor: colors.surface,
    },
    center: { textAlign: 'center' },
    checklist: { alignSelf: 'stretch', gap: spacing[10] },
    checkRow: { flexDirection: 'row', alignItems: 'center', gap: spacing[10] },
    checkLabel: { flex: 1 },
    full: { alignSelf: 'stretch' },
    others: { alignSelf: 'stretch', gap: spacing[10] },
  }),
);

const useStyles = themed(({ colors, layout }) =>
  StyleSheet.create({
    body: { gap: spacing[16] },
    panes: {
      flexDirection: layout.wide ? 'row' : 'column',
      alignItems: layout.wide ? 'flex-start' : 'stretch',
      gap: spacing[18],
    },
    questionCard: {
      width: layout.wide ? '40%' : '100%',
      flexDirection: layout.wide ? 'column' : 'row',
      alignItems: 'flex-start',
      gap: spacing[10],
      padding: spacing[16],
      borderWidth: 3,
      borderColor: colors.groups.assess.solid,
      ...raised(colors.groups.assess.edge, edge.card),
      borderRadius: radius.lg,
      backgroundColor: colors.surface,
    },
    question: { color: colors.text.primary, flex: layout.wide ? undefined : 1 },
    answers: {
      flex: layout.wide ? 1 : undefined,
      maxWidth: layout.wide ? maxWidth.reading : undefined,
      gap: spacing[12],
    },
    option: {
      minHeight: 60,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing[12],
      paddingHorizontal: spacing[12],
      paddingVertical: spacing[10],
      borderWidth: 2.5,
      borderRadius: radius.button,
      backgroundColor: colors.surface,
    },
    letter: {
      width: 40,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radius.chip,
    },
    optionText: { flex: 1, color: colors.text.primary },
    verdict: {
      overflow: 'hidden',
      padding: spacing[16],
      borderWidth: 3,
      borderRadius: radius.md,
    },
    verdictText: { gap: spacing[6] },
    pressed: { transform: [{ translateY: motion.pressShift }] },
  }),
);
