import {
  getActivityForOrgan,
  getQuestions,
  getSections,
} from '../../../data/content';
import { buildLessonPath } from '../lessonPath';

const base = {
  sections: getSections('heart'),
  activityLabel: `Activity: ${getActivityForOrgan('heart')?.title}`,
  hasQuiz: getQuestions('heart').length > 0,
  activityDone: false,
  quizDone: false,
};
const states = (done: number[], extra = {}) =>
  buildLessonPath({ ...base, doneSections: new Set(done), ...extra }).map(
    s => s.state,
  );

describe('lesson path (Circulatory)', () => {
  it('lists the four sections, the activity after section 3, and the quiz', () => {
    const path = buildLessonPath({ ...base, doneSections: new Set() });
    expect(path.map(s => s.kind)).toEqual([
      'section',
      'section',
      'section',
      'activity',
      'section',
      'quiz',
    ]);
    expect(path[0].label).toBe('Introduction');
    expect(path[3].label).toBe('Activity: Follow the blood');
  });

  it('opens only the first section (and the quiz) for a new pupil', () => {
    expect(states([])).toEqual([
      'next',
      'locked',
      'locked',
      'locked',
      'locked',
      'open',
    ]);
  });

  it('unlocks as sections are finished', () => {
    expect(states([0, 1])).toEqual([
      'done',
      'done',
      'next',
      'open',
      'locked',
      'open',
    ]);
    expect(states([0, 1, 2], { activityDone: true })).toEqual([
      'done',
      'done',
      'done',
      'done',
      'next',
      'open',
    ]);
  });

  it('marks everything done at the end', () => {
    expect(
      states([0, 1, 2, 3], { activityDone: true, quizDone: true }),
    ).toEqual(new Array(6).fill('done'));
  });
});
