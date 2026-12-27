import { evaluateBadges, FULL_EXPLORER_TOPICS } from '../../../data/badgeRules';
import { BadgeFeature, content } from '../../../data/content';
import { getBadgeName, getVisibleBadges, topicLabel } from '../badgeCatalog';

const heart = { id: 'heart' as const, system: 'Circulatory system' };
const lungs = { id: 'lungs' as const, system: 'Respiratory system' };
const brain = { id: 'brain' as const, system: 'Nervous system' };
const none = new Set<BadgeFeature>();
const all = new Set<BadgeFeature>(['ar', 'videos', 'tutor', 'games']);
const entries = content.badges.list;
const keys = (list: { key: string }[]) => list.map(badge => badge.key);

describe('badge catalog', () => {
  it('topicLabel drops the word "system"', () => {
    expect(topicLabel(heart)).toBe('Circulatory');
    expect(topicLabel(brain)).toBe('Nervous');
  });

  it('pilot build: Circulatory badges only, nothing for unbuilt features', () => {
    const visible = getVisibleBadges(entries, [heart], none);
    expect(keys(visible)).toEqual([
      'first_lesson',
      'topic_heart',
      'blood_traveler',
      'quiz_starter',
      'quiz_ace',
      'streak_3',
    ]);
    const expert = visible.find(badge => badge.key === 'topic_heart');
    expect(expert?.name).toBe('Circulatory Expert');
    expect(expert?.how).toBe('Finish the Circulatory topic');
  });

  it('shows feature badges once the feature is built', () => {
    const visible = keys(getVisibleBadges(entries, [heart], all));
    expect(visible).toEqual(
      expect.arrayContaining([
        'ar_beginner',
        'video_fan',
        'curious_mind',
        'game_player',
        'game_champion',
      ]),
    );
    // AR Adventurer needs three published topics to be earnable.
    expect(visible).not.toContain('ar_adventurer');
    expect(
      keys(getVisibleBadges(entries, [heart, lungs, brain], all)),
    ).toContain('ar_adventurer');
  });

  it('shows Full Explorer only once six topics are published, matching its rule', () => {
    const six = content.organs.slice(0, 6);
    expect(keys(getVisibleBadges(entries, six.slice(0, 5), all))).not.toContain('full_explorer');
    expect(keys(getVisibleBadges(entries, six, all))).toContain('full_explorer');
    const entry = entries.find(badge => badge.key === 'full_explorer');
    expect(entry?.minTopics).toBe(FULL_EXPLORER_TOPICS);
  });

  it('hides Blood Traveler when the Circulatory topic is not published', () => {
    expect(keys(getVisibleBadges(entries, [lungs], none))).not.toContain(
      'blood_traveler',
    );
  });

  it('every badge shown in the full app has a rule that can earn it, except unbuilt features', () => {
    const rules = evaluateBadges({
      lessonProgress: [],
      quizAttempts: [],
      arPlacements: [],
      activityProgress: [],
      videoWatches: [],
      tutorQuestionCount: 0,
      organSectionCounts: { heart: 4, lungs: 4, brain: 4 },
      publishedOrganIds: ['heart', 'lungs', 'brain'],
    });
    const withoutRule = keys(
      getVisibleBadges(entries, [heart, lungs, brain], all),
    ).filter(key => !(key in rules));
    expect(withoutRule).toEqual(['game_player', 'game_champion']);
  });

  it('names any key, including topics not yet published', () => {
    expect(getBadgeName('quiz_ace', entries, content.organs)).toBe('Quiz Ace');
    expect(getBadgeName('topic_lungs', entries, content.organs)).toBe(
      'Respiratory Expert',
    );
    expect(getBadgeName('lung_learner', entries, content.organs)).toBe(
      'lung_learner',
    );
  });
});
