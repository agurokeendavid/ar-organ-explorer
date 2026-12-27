import { readProfileId, writeProfileId } from '../currentProfile';
import { getDb } from '../db';
import { content, getPublishedOrgans } from '../content';
import { evaluateBadges } from '../badgeRules';
import { getAllActivityProgress } from './activityProgress';
import { getAllArPlacements } from './arPlacement';
import { getAllProgress } from './lessonProgress';
import { getAllQuizAttempts } from './quizAttempt';
import { countUserQuestions } from './tutorThread';
import { getAllVideoWatches } from './videoWatch';

export function getEarnedBadgeKeys(): string[] {
  const result = getDb().execute<{ key: string }>(
    'SELECT key FROM badge WHERE profile_id = ? AND earned_at IS NOT NULL;',
    [readProfileId()],
  );
  return result.rows._array.map(row => row.key);
}

function markBadgeEarned(key: string, earnedAt: number): void {
  getDb().execute(
    'INSERT OR REPLACE INTO badge (profile_id, key, earned_at) VALUES (?, ?, ?);',
    [writeProfileId(), key, earnedAt],
  );
}

type Listener = (keys: string[]) => void;
const listeners = new Set<Listener>();

/** Called with newly earned badge keys, so the shell can celebrate them on any screen. */
export function onBadgesEarned(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * Single home for badge evaluation, per docs/05-data-model.md: call this
 * after every write to lesson_progress, quiz_attempt, activity_progress,
 * ar_placement, tutor_message or video_watch so newly-earned badges get persisted immediately.
 *
 * `announce: false` skips the shell pop-up, for screens that show new badges themselves
 * (Results).
 */
export function evaluateAndPersistBadges(
  now: number = Date.now(),
  { announce = true }: { announce?: boolean } = {},
): string[] {
  const organSectionCounts = Object.fromEntries(
    content.organs.map(organ => [
      organ.id,
      content.sections[organ.id]?.length ?? 0,
    ]),
  );

  const results = evaluateBadges({
    lessonProgress: getAllProgress(),
    quizAttempts: getAllQuizAttempts(),
    arPlacements: getAllArPlacements(),
    activityProgress: getAllActivityProgress(),
    videoWatches: getAllVideoWatches(),
    tutorQuestionCount: countUserQuestions(),
    organSectionCounts,
    publishedOrganIds: getPublishedOrgans().map(organ => organ.id),
    now: new Date(now),
  });

  const alreadyEarned = new Set(getEarnedBadgeKeys());
  const newlyEarned: string[] = [];

  for (const [key, earned] of Object.entries(results)) {
    if (earned && !alreadyEarned.has(key)) {
      markBadgeEarned(key, now);
      newlyEarned.push(key);
    }
  }

  if (announce && newlyEarned.length > 0) {
    listeners.forEach(listener => listener(newlyEarned));
  }
  return newlyEarned;
}
