import { readProfileId, writeProfileId } from '../currentProfile';
import { getDb } from '../db';
import { ArPlacementRow } from '../selectors';

export function recordArPlacement(
  organId: string,
  placedAt: number = Date.now(),
): void {
  getDb().execute(
    'INSERT INTO ar_placement (profile_id, organ_id, placed_at) VALUES (?, ?, ?);',
    [writeProfileId(), organId, placedAt],
  );
}

export function getAllArPlacements(): ArPlacementRow[] {
  const result = getDb().execute<ArPlacementRow>(
    'SELECT organ_id, placed_at FROM ar_placement WHERE profile_id = ?;',
    [readProfileId()],
  );
  return result.rows._array;
}
