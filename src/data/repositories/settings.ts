import { getDb } from '../db';

// Settings that belong to the tablet, not to a pupil profile (app_state).

export function getSetting(key: string): string | undefined {
  const result = getDb().execute<{ value: string }>(
    'SELECT value FROM app_state WHERE key = ?;',
    [`setting:${key}`],
  );
  return result.rows.item(0)?.value;
}

export function setSetting(key: string, value: string): void {
  getDb().execute(
    'INSERT OR REPLACE INTO app_state (key, value) VALUES (?, ?);',
    [`setting:${key}`, value],
  );
}
