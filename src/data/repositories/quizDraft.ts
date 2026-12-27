import { readProfileId, writeProfileId } from '../currentProfile';
import { getDb } from '../db';

export type QuizDraftRow = { question_set: string; answers: string };

export function getQuizDraft(organId: string): QuizDraftRow | undefined {
  const result = getDb().execute<QuizDraftRow>(
    'SELECT question_set, answers FROM quiz_draft WHERE profile_id = ? AND organ_id = ?;',
    [readProfileId(), organId],
  );
  return result.rows._array[0];
}

/** Saves the answers checked so far, replacing the pupil's earlier draft for this topic. */
export function saveQuizDraft(
  organId: string,
  questionSet: string,
  answers: number[],
  updatedAt: number = Date.now(),
): void {
  getDb().execute(
    'INSERT OR REPLACE INTO quiz_draft (profile_id, organ_id, question_set, answers, updated_at) VALUES (?, ?, ?, ?, ?);',
    [
      writeProfileId(),
      organId,
      questionSet,
      JSON.stringify(answers),
      updatedAt,
    ],
  );
}

export function clearQuizDraft(organId: string): void {
  getDb().execute(
    'DELETE FROM quiz_draft WHERE profile_id = ? AND organ_id = ?;',
    [writeProfileId(), organId],
  );
}
