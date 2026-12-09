// AR placement writes (docs/03-navigation-and-state.md → Progress writes: "an AR placement when the
// model anchors"). One row per organ per AR session, so a card that drifts in and out of view
// doesn't add rows, then badge evaluation (AR beginner, AR Adventurer).

import { recordArPlacement } from '../../data/repositories/arPlacement';
import { evaluateAndPersistBadges } from '../../data/repositories/badges';

export type PlacementDeps = {
  record: (organId: string, placedAt: number) => void;
  evaluate: (now: number) => void;
};

const defaultDeps: PlacementDeps = {
  record: recordArPlacement,
  evaluate: now => {
    evaluateAndPersistBadges(now);
  },
};

/**
 * Records that `organId` was anchored, unless it already was in this session.
 * Returns true when a row was written. Never throws: progress must not break AR.
 */
export function recordPlacementOnce(
  session: Set<string>,
  organId: string,
  now: number = Date.now(),
  deps: PlacementDeps = defaultDeps,
): boolean {
  if (session.has(organId)) return false;
  session.add(organId);
  try {
    deps.record(organId, now);
    deps.evaluate(now);
    return true;
  } catch {
    return false;
  }
}
