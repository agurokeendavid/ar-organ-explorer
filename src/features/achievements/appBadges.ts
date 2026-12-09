import { BUILT_FEATURES } from '../../app/pilot';
import { content, getPublishedOrgans } from '../../data/content';
import { BadgeView, getBadgeName, getVisibleBadges } from './badgeCatalog';

/** The badges shown on Achievements in this build. */
export function getAppBadges(): BadgeView[] {
  return getVisibleBadges(
    content.badges.list,
    getPublishedOrgans(),
    BUILT_FEATURES,
  );
}

export function getAppBadgeName(key: string): string {
  return getBadgeName(key, content.badges.list, content.organs);
}
