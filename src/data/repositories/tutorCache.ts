import { getDb } from '../db';
import { normalize } from '../../features/tutor/matcher';

// Answers fetched from ChatGPT, kept on the device for offline reuse (docs/06-ai-tutor.md).
// Shared by every profile on the tablet; holds only the question and the answer.

export type CachedAnswer = { q: string; a: string };

/** Keep the cache small; the oldest answers go first. */
export const CACHE_MAX = 500;

export function getCachedAnswers(): CachedAnswer[] {
  const result = getDb().execute<CachedAnswer>(
    'SELECT question AS q, answer AS a FROM tutor_cache ORDER BY created_at DESC;',
  );
  return result.rows._array;
}

export function saveCachedAnswer(
  question: string,
  answer: string,
  model: string,
  now: number = Date.now(),
): void {
  const db = getDb();
  db.execute(
    'INSERT OR REPLACE INTO tutor_cache (question_norm, question, answer, model, created_at) VALUES (?, ?, ?, ?, ?);',
    [normalize(question), question, answer, model, now],
  );
  db.execute(
    'DELETE FROM tutor_cache WHERE question_norm NOT IN (SELECT question_norm FROM tutor_cache ORDER BY created_at DESC LIMIT ?);',
    [CACHE_MAX],
  );
}
