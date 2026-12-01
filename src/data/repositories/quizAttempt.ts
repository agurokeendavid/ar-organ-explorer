import { readProfileId, writeProfileId } from '../currentProfile';
import { getDb } from '../db';
import { QuizAttemptRow } from '../selectors';

export function recordQuizAttempt(
  organId: string,
  score: number,
  total: number,
  answers: number[],
  takenAt: number = Date.now(),
  questionSet: string = `${organId}:legacy`,
): void {
  getDb().execute(
    'INSERT INTO quiz_attempt (profile_id, organ_id, score, total, answers, taken_at, question_set) VALUES (?, ?, ?, ?, ?, ?, ?);',
    [
      writeProfileId(),
      organId,
      score,
      total,
      JSON.stringify(answers),
      takenAt,
      questionSet,
    ],
  );
}

export function getQuizAttemptsForOrgan(organId: string): QuizAttemptRow[] {
  const result = getDb().execute<QuizAttemptRow>(
    'SELECT organ_id, score, total, taken_at FROM quiz_attempt WHERE profile_id = ? AND organ_id = ?;',
    [readProfileId(), organId],
  );
  return result.rows._array;
}

export function getAllQuizAttempts(): QuizAttemptRow[] {
  const result = getDb().execute<QuizAttemptRow>(
    'SELECT organ_id, score, total, taken_at FROM quiz_attempt WHERE profile_id = ?;',
    [readProfileId()],
  );
  return result.rows._array;
}
