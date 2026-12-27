import {
  ArPlacementRow,
  LessonProgressRow,
  QuizAttemptRow,
  getDayStreak,
  getOrgansInArCount,
} from './selectors';

export type ActivityProgressRow = {
  organ_id: string;
  activity_id: string;
  completed_at: number;
};

export type VideoWatchRow = {
  organ_id: string;
  watched_at: number;
};

/** The circulation route activity that earns Blood Traveler. */
export const BLOOD_TRAVELER_ACTIVITY = {
  organId: 'heart',
  activityId: 'circulation-routes',
};

/** Key of the per-topic "Expert" badge, e.g. `topic_heart` for Circulatory Expert. */
export const topicBadgeKey = (organId: string) => `topic_${organId}`;

/** Full Explorer is "all six organ systems", so it needs this many published topics. */
export const FULL_EXPLORER_TOPICS = 6;

export type BadgeContext = {
  lessonProgress: LessonProgressRow[];
  quizAttempts: QuizAttemptRow[];
  arPlacements: ArPlacementRow[];
  activityProgress: ActivityProgressRow[];
  videoWatches: VideoWatchRow[];
  tutorQuestionCount: number;
  /** Every organ id the app knows about, with the authored section count for that organ. */
  organSectionCounts: Record<string, number>;
  /** Topics pupils can see; hidden ones (Brain, Kidneys) never count towards Full Explorer. */
  publishedOrganIds: string[];
  now?: Date;
};

function isTopicFinished(ctx: BadgeContext, organId: string): boolean {
  const required = ctx.organSectionCounts[organId];
  if (!required) {
    return false;
  }
  const completed = new Set(
    ctx.lessonProgress
      .filter(row => row.organ_id === organId)
      .map(row => row.section_index),
  ).size;
  return completed >= required;
}

function isFullyExplored(ctx: BadgeContext): boolean {
  return (
    ctx.publishedOrganIds.length >= FULL_EXPLORER_TOPICS &&
    ctx.publishedOrganIds.every(organId => isTopicFinished(ctx, organId))
  );
}

/**
 * Which badges the pupil has earned, by key. Badges for features that are not built yet
 * (games) have no rule and so are never earned here.
 */
export function evaluateBadges(ctx: BadgeContext): Record<string, boolean> {
  const activityTimestamps = [
    ...ctx.lessonProgress.map(row => row.completed_at),
    ...ctx.quizAttempts.map(row => row.taken_at),
    ...ctx.arPlacements.map(row => row.placed_at),
    ...ctx.activityProgress.map(row => row.completed_at),
  ];
  const streak = getDayStreak(activityTimestamps, ctx.now);

  const topics = Object.fromEntries(
    Object.keys(ctx.organSectionCounts).map(organId => [
      topicBadgeKey(organId),
      isTopicFinished(ctx, organId),
    ]),
  );

  return {
    first_lesson: ctx.lessonProgress.length > 0,
    ...topics,
    blood_traveler: ctx.activityProgress.some(
      row =>
        row.organ_id === BLOOD_TRAVELER_ACTIVITY.organId &&
        row.activity_id === BLOOD_TRAVELER_ACTIVITY.activityId,
    ),
    quiz_starter: ctx.quizAttempts.length > 0,
    quiz_ace: ctx.quizAttempts.some(
      row => row.total > 0 && row.score === row.total,
    ),
    ar_beginner: ctx.arPlacements.length > 0,
    ar_adventurer: getOrgansInArCount(ctx.arPlacements) >= 3,
    video_fan: ctx.videoWatches.length > 0,
    curious_mind: ctx.tutorQuestionCount >= 5,
    streak_3: streak >= 3,
    full_explorer: isFullyExplored(ctx),
  };
}
