// Pupil-facing pilot build switches (docs/08-content-update.md → Circulatory pilot checkpoint:
// "Keep unfinished topics and screens out of the pupil-facing pilot").
//
// - Topics: only organs with a `contentVersion` in data/content.json are listed (see
//   getPublishedOrgans). This applies to every build.
// - Screens whose milestone isn't built yet (AI Tutor = M9) are hidden from release builds and
//   stay reachable in debug builds for development.

import type { BadgeFeature } from '../data/content';

export const SHOW_UNFINISHED_SCREENS = __DEV__;

/**
 * Features a pupil can use in this build. Badges for any other feature (AR = M7, videos, games)
 * stay hidden on Achievements until the feature is added here.
 */
export const BUILT_FEATURES: ReadonlySet<BadgeFeature> = new Set<BadgeFeature>(
  SHOW_UNFINISHED_SCREENS ? ['tutor'] : [],
);
