import type { Question } from '../../data/content';

/** Share of correct answers that counts as "strong work" (4 of 5 in the original spec). */
export const STRONG_SCORE_RATIO = 0.8;

function joinSections(numbers: number[]): string {
  if (numbers.length === 1) return `section ${numbers[0]}`;
  const head = numbers.slice(0, -1).join(', ');
  return `sections ${head} and ${numbers[numbers.length - 1]}`;
}

/**
 * Results note (docs/02-screens.md §10), generalised from the heart pilot:
 * ≥ 80 % → "Strong work on the <system>.", otherwise point at the lesson sections the
 * missed questions draw on.
 */
export function getResultsNote(
  systemName: string,
  questions: readonly Question[],
  answers: readonly (number | null)[],
): string {
  const total = questions.length;
  const score = questions.filter((q, i) => answers[i] === q.answer).length;
  if (total > 0 && score / total >= STRONG_SCORE_RATIO) {
    return `Strong work on the ${systemName.toLowerCase()}.`;
  }
  const missedSections = [
    ...new Set(
      questions
        .filter((q, i) => answers[i] !== q.answer && q.section !== undefined)
        .map(q => (q.section as number) + 1),
    ),
  ].sort((a, b) => a - b);
  if (missedSections.length === 0) return 'Worth another look at the lesson.';
  return `Worth another look at ${joinSections(missedSections)}.`;
}
