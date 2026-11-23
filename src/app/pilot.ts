// Pupil-facing pilot build switches (docs/08-content-update.md → Circulatory pilot checkpoint:
// "Keep unfinished topics and screens out of the pupil-facing pilot").
//
// - Topics: only organs with a `contentVersion` in data/content.json are listed (see
//   getPublishedOrgans). This applies to every build.
// - Screens whose milestone isn't built yet (AI Tutor = M9, Progress/Achievements = M8) are
//   hidden from release builds and stay reachable in debug builds for development.

export const SHOW_UNFINISHED_SCREENS = __DEV__;
