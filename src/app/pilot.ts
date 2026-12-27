// Pupil-facing pilot build switches (docs/08-content-update.md → Circulatory pilot checkpoint:
// "Keep unfinished topics and screens out of the pupil-facing pilot").
//
// - Topics: only organs with a `contentVersion` in data/content.json are listed (see
//   getPublishedOrgans). This applies to every build.
// - Features: a screen joins the app when its milestone is built, and is added here so its
//   badges show on Achievements.

import type { BadgeFeature } from '../data/content';

/**
 * Features a pupil can use in this build. Badges for any other feature (games) stay
 * hidden on Achievements until the feature is added here.
 */
export const BUILT_FEATURES: ReadonlySet<BadgeFeature> = new Set<BadgeFeature>([
  'tutor',
  'ar',
  'videos',
]);
