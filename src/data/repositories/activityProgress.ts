import { readProfileId, writeProfileId } from '../currentProfile';
import type { ActivityProgressRow } from '../badgeRules';
import { getDb } from '../db';

// Lesson activities (e.g. the circulation route tap-through). First completion wins.

export function markActivityComplete(
  organId: string,
  activityId: string,
  completedAt: number = Date.now(),
): void {
  getDb().execute(
    'INSERT OR IGNORE INTO activity_progress (profile_id, organ_id, activity_id, completed_at) VALUES (?, ?, ?, ?);',
    [writeProfileId(), organId, activityId, completedAt],
  );
}

export function isActivityComplete(
  organId: string,
  activityId: string,
): boolean {
  const result = getDb().execute<{ completed_at: number }>(
    'SELECT completed_at FROM activity_progress WHERE profile_id = ? AND organ_id = ? AND activity_id = ?;',
    [readProfileId(), organId, activityId],
  );
  return result.rows._array.length > 0;
}

export function countActivitiesComplete(): number {
  const result = getDb().execute<{ count: number }>(
    'SELECT COUNT(*) AS count FROM activity_progress WHERE profile_id = ?;',
    [readProfileId()],
  );
  return result.rows.item(0)?.count ?? 0;
}

export function getAllActivityProgress(): ActivityProgressRow[] {
  const result = getDb().execute<ActivityProgressRow>(
    'SELECT organ_id, activity_id, completed_at FROM activity_progress WHERE profile_id = ?;',
    [readProfileId()],
  );
  return result.rows._array;
}
