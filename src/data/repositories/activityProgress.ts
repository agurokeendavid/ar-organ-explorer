import { getDb } from '../db';

// Lesson activities (e.g. the circulation route tap-through) are stored in app_state as
// `activity:<organId>:<activityId>` → completion timestamp. First completion wins.

function key(organId: string, activityId: string): string {
  return `activity:${organId}:${activityId}`;
}

export function markActivityComplete(
  organId: string,
  activityId: string,
  completedAt: number = Date.now(),
): void {
  getDb().execute('INSERT OR IGNORE INTO app_state (key, value) VALUES (?, ?);', [
    key(organId, activityId),
    String(completedAt),
  ]);
}

export function isActivityComplete(organId: string, activityId: string): boolean {
  const result = getDb().execute<{ value: string }>('SELECT value FROM app_state WHERE key = ?;', [
    key(organId, activityId),
  ]);
  return result.rows._array.length > 0;
}
