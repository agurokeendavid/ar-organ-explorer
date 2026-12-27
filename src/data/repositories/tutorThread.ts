import { readProfileId, writeProfileId } from '../currentProfile';
import { getDb } from '../db';

/** Where a message came from: the pupil or a saved answer ('saved'), ChatGPT ('ai', live or
 * cached) or an app notice such as "you're offline" ('notice'). */
export type MessageSource = 'saved' | 'ai' | 'notice';

export type TutorMessageRow = {
  id: number;
  from_bot: number;
  text: string;
  sent_at: number;
  source: MessageSource;
};

export function appendMessage(
  text: string,
  fromBot: boolean,
  sentAt: number = Date.now(),
  source: MessageSource = 'saved',
): void {
  getDb().execute(
    'INSERT INTO tutor_message (profile_id, from_bot, text, sent_at, source) VALUES (?, ?, ?, ?, ?);',
    [writeProfileId(), fromBot ? 1 : 0, text, sentAt, source],
  );
}

export function getThread(): TutorMessageRow[] {
  const result = getDb().execute<TutorMessageRow>(
    'SELECT id, from_bot, text, sent_at, source FROM tutor_message WHERE profile_id = ? ORDER BY sent_at ASC, id ASC;',
    [readProfileId()],
  );
  return result.rows._array;
}

export function countUserQuestions(): number {
  const result = getDb().execute<{ count: number }>(
    'SELECT COUNT(*) as count FROM tutor_message WHERE profile_id = ? AND from_bot = 0;',
    [readProfileId()],
  );
  return result.rows.item(0)?.count ?? 0;
}
