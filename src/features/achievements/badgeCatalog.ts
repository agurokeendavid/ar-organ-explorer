import { topicBadgeKey } from '../../data/badgeRules';
import type { BadgeEntry, BadgeFeature, Organ } from '../../data/content';

export type BadgeView = {
  key: string;
  name: string;
  how: string;
  icon: string;
  tone: BadgeEntry['tone'];
};

/** "Circulatory system" → "Circulatory". */
export function topicLabel(organ: Pick<Organ, 'system'>): string {
  return organ.system.replace(/\s+system$/i, '');
}

const fill = (template: string, topic: string) =>
  template.split('{topic}').join(topic);

/**
 * The badges a pupil can see, in content order: per-topic badges for each published topic, and
 * nothing that needs an unbuilt feature or an unpublished topic.
 */
export function getVisibleBadges(
  entries: BadgeEntry[],
  publishedOrgans: Pick<Organ, 'id' | 'system'>[],
  builtFeatures: ReadonlySet<BadgeFeature>,
): BadgeView[] {
  const published = new Set<string>(publishedOrgans.map(organ => organ.id));
  return entries.flatMap(entry => {
    if (entry.feature && !builtFeatures.has(entry.feature)) return [];
    if (entry.topic && !published.has(entry.topic)) return [];
    if (entry.minTopics && published.size < entry.minTopics) return [];
    const view = {
      key: entry.key,
      name: entry.name,
      how: entry.how,
      icon: entry.icon,
      tone: entry.tone,
    };
    if (!entry.perTopic) return [view];
    return publishedOrgans.map(organ => {
      const topic = topicLabel(organ);
      return {
        ...view,
        key: topicBadgeKey(organ.id),
        name: fill(entry.name, topic),
        how: fill(entry.how, topic),
      };
    });
  });
}

/** Display name for any badge key, including topics that are not published yet. */
export function getBadgeName(
  key: string,
  entries: BadgeEntry[],
  organs: Pick<Organ, 'id' | 'system'>[],
): string {
  const direct = entries.find(entry => !entry.perTopic && entry.key === key);
  if (direct) return direct.name;
  const template = entries.find(entry => entry.perTopic);
  const organ = organs.find(o => topicBadgeKey(o.id) === key);
  if (template && organ) return fill(template.name, topicLabel(organ));
  return key;
}
