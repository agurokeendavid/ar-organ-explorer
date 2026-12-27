import { readProfileId, writeProfileId } from '../currentProfile';
import type { VideoWatchRow } from '../badgeRules';
import { getDb } from '../db';

// Supplementary Videos: a topic's video counts as watched once it plays to the end.
// First finish wins.

export function markVideoWatched(
  organId: string,
  watchedAt: number = Date.now(),
): void {
  getDb().execute(
    'INSERT OR IGNORE INTO video_watch (profile_id, organ_id, watched_at) VALUES (?, ?, ?);',
    [writeProfileId(), organId, watchedAt],
  );
}

export function getAllVideoWatches(): VideoWatchRow[] {
  const result = getDb().execute<VideoWatchRow>(
    'SELECT organ_id, watched_at FROM video_watch WHERE profile_id = ?;',
    [readProfileId()],
  );
  return result.rows._array;
}
