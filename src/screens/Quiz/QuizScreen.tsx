import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { ScrollViewInstance } from 'react-native';
import { RootStackScreenProps } from '../../app/navigation/types';
import { Button } from '../../components/Button';
import { ComingSoon } from '../../components/ComingSoon';
import { Icon } from '../../components/Icon';
import { Confetti, Pop, Shake } from '../../components/Motion';
import { StepBars } from '../../components/ProgressBars';
import { Robot } from '../../components/Robot';
import { Screen } from '../../components/Screen';
import {
  getOrgan,
  getQuestions,
  getQuestionSetVersion,
} from '../../data/content';
import { evaluateAndPersistBadges } from '../../data/repositories/badges';
import { recordQuizAttempt } from '../../data/repositories/quizAttempt';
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

export function QuizScreen({
  route,
  navigation,
}: RootStackScreenProps<'Quiz'>) {
  const { organId } = route.params;
  const organ = getOrgan(organId);
  const questions = getQuestions(organId);
  const { colors, text, layout } = useUi();
  const styles = useStyles();

  const scrollRef = useRef<ScrollViewInstance>(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    new Array(questions.length).fill(null),
  );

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

  const question = questions[questionIndex];
  const isLastQuestion = questionIndex === questions.length - 1;
  const isCorrect = picked === question.answer;

  const handlePrimaryPress = () => {
    if (!checked) {
      setChecked(true);
      setAnswers(prev => {
        const next = [...prev];
        next[questionIndex] = picked;
        return next;
      });
      return;
    }

    if (!isLastQuestion) {
      setQuestionIndex(questionIndex + 1);
      setPicked(null);
      setChecked(false);
      return;
    }

    const finalAnswers = [...answers];
    finalAnswers[questionIndex] = picked;
    const score = finalAnswers.filter(
      (answer, i) => answer === questions[i].answer,
    ).length;

    recordQuizAttempt(
      organ.id,
      score,
      questions.length,
      finalAnswers.map(a => a ?? -1),
      Date.now(),
      getQuestionSetVersion(organ.id),
    );
    // Results shows new badges itself, so no shell pop-up here.
    const newBadgeKeys = evaluateAndPersistBadges(Date.now(), {
      announce: false,
    });

    navigation.replace('Results', {
      organId: organ.id,
      answers: finalAnswers,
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
