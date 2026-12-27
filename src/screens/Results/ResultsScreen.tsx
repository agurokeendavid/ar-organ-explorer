import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { RootStackScreenProps } from '../../app/navigation/types';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { Confetti, Pop, Rise } from '../../components/Motion';
import { Robot } from '../../components/Robot';
import { Screen } from '../../components/Screen';
import { getOrgan, getQuestions } from '../../data/content';
import { getAppBadgeName } from '../../features/achievements/appBadges';
import { getResultsNote } from '../../features/quiz/resultsNote';
import { edge, maxWidth, radius, spacing, raised } from '../../theme/tokens';
import { themed, useUi } from '../../theme/ui';

export function ResultsScreen({
  route,
  navigation,
}: RootStackScreenProps<'Results'>) {
  const { organId, answers, newBadgeKeys } = route.params;
  const { colors, text, layout } = useUi();
  const styles = useStyles();
  const questions = getQuestions(organId);
  const score = answers.filter(
    (answer, i) => answer === questions[i]?.answer,
  ).length;
  const total = questions.length;
  const note = getResultsNote(
    getOrgan(organId)?.system ?? '',
    questions,
    answers,
  );
  const tone = colors.groups.assess;
  // A 20-question quiz needs smaller stars to stay within two or three rows.
  const starSize = total > 10 ? (layout.tablet ? 28 : 22) : layout.tablet ? 38 : 32;

  return (
    <Screen title="Results" group="assess" onBack={navigation.goBack}>
      <Rise style={styles.body}>
        {newBadgeKeys.length > 0 ? (
          <View style={styles.badges}>
            {newBadgeKeys.map(key => (
              <Pop key={key} style={styles.badge}>
                <Icon name="military-tech" size={24} color={colors.accent.on} />
                <Text style={[text.bodyStrong, { color: colors.accent.on }]}>
                  {getAppBadgeName(key)}
                </Text>
              </Pop>
            ))}
          </View>
        ) : null}

        <View
          style={[
            styles.score,
            { backgroundColor: tone.solid },
            raised(tone.edge, edge.card),
          ]}
        >
          <Robot mood="glad" size={layout.tablet ? 130 : 96} />
          <View style={styles.scoreText}>
            <View
              style={styles.stars}
              importantForAccessibility="no-hide-descendants"
            >
              {questions.map((question, i) => (
                <Icon
                  key={question.q}
                  name={i < score ? 'star' : 'star-border'}
                  size={starSize}
                  color={i < score ? colors.star.fill : tone.on}
                />
              ))}
            </View>
            <Text style={[text.score, { color: tone.on }]}>
              {score} / {total}
            </Text>
            <Text style={[text.bodyStrong, { color: tone.on }]}>{note}</Text>
          </View>
          {score === total ? <Confetti /> : null}
        </View>

        {questions.map((question, index) => {
          const answer = answers[index];
          const isAnswered = answer !== null && answer !== undefined;
          const isCorrect = isAnswered && answer === question.answer;
          const mark = !isAnswered
            ? { solid: colors.text.muted, on: colors.surface }
            : isCorrect
            ? colors.success
            : colors.error;

          return (
            <View
              key={question.q}
              style={[styles.review, { borderColor: mark.solid }]}
            >
              <View style={[styles.mark, { backgroundColor: mark.solid }]}>
                <Icon
                  name={!isAnswered ? 'remove' : isCorrect ? 'check' : 'close'}
                  size={24}
                  color={mark.on}
                />
              </View>
              <View style={styles.reviewText}>
                <Text
                  style={[text.smallStrong, { color: colors.text.primary }]}
                >
                  {question.q}
                </Text>
                <Text style={[text.small, { color: colors.text.body }]}>
                  {isAnswered
                    ? `You said: ${question.options[answer]}`
                    : 'Not answered'}
                </Text>
                {isCorrect ? null : (
                  <Text
                    style={[text.smallStrong, { color: colors.success.solid }]}
                  >
                    Correct answer: {question.options[question.answer]}
                  </Text>
                )}
                <Text style={[text.small, { color: colors.text.body }]}>
                  {question.why}
                </Text>
              </View>
            </View>
          );
        })}

        <View style={styles.actions}>
          <Button
            label="Try again"
            onPress={() => navigation.replace('Quiz', { organId })}
          />
          <Button
            label="Back to lessons"
            tone="link"
            onPress={() => navigation.popTo('Lessons')}
          />
        </View>
      </Rise>
    </Screen>
  );
}

const useStyles = themed(({ colors }) =>
  StyleSheet.create({
    body: {
      width: '100%',
      maxWidth: maxWidth.list,
      alignSelf: 'center',
      gap: spacing[14],
    },
    badges: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing[8] },
    badge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing[6],
      paddingHorizontal: spacing[14],
      paddingVertical: spacing[8],
      borderRadius: radius.pill,
      backgroundColor: colors.accent.solid,
    },
    score: {
      overflow: 'hidden',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing[14],
      padding: spacing[16],
      borderRadius: radius.xl,
    },
    scoreText: { flexShrink: 1, gap: spacing[4] },
    stars: { flexDirection: 'row', flexWrap: 'wrap' },
    review: {
      flexDirection: 'row',
      gap: spacing[12],
      padding: spacing[14],
      borderWidth: 2.5,
      borderRadius: radius.md,
      backgroundColor: colors.surface,
    },
    mark: {
      width: 38,
      height: 38,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radius.chip,
    },
    reviewText: { flex: 1, gap: spacing[6] },
    actions: { gap: spacing[10], marginTop: spacing[8] },
  }),
);
