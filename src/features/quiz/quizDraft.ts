import type { Question } from '../../data/content';
import type { QuizDraftRow } from '../../data/repositories/quizDraft';

export type QuizPosition = {
  questionIndex: number;
  picked: number | null;
  checked: boolean;
  /** Picked option of each checked question, in question order. */
  answers: number[];
};

const START: QuizPosition = {
  questionIndex: 0,
  picked: null,
  checked: false,
  answers: [],
};

function parseAnswers(json: string): unknown {
  try {
    return JSON.parse(json);
  } catch {
    return null;
  }
}

/**
 * Where a pupil continues a quiz: the first question they haven't checked. When every question
 * is checked but the results were never opened, the last one, still showing its feedback.
 * A draft that doesn't fit the current questions is ignored.
 */
export function resumeQuiz(
  draft: QuizDraftRow | undefined,
  questionSet: string,
  questions: readonly Question[],
): QuizPosition {
  if (!draft || draft.question_set !== questionSet) return START;
  const answers = parseAnswers(draft.answers);
  if (
    !Array.isArray(answers) ||
    answers.length === 0 ||
    answers.length > questions.length ||
    !answers.every(
      (a, i) =>
        Number.isInteger(a) && a >= 0 && a < questions[i].options.length,
    )
  ) {
    return START;
  }
  if (answers.length === questions.length) {
    const last = answers.length - 1;
    return {
      questionIndex: last,
      picked: answers[last],
      checked: true,
      answers,
    };
  }
  return {
    questionIndex: answers.length,
    picked: null,
    checked: false,
    answers,
  };
}
