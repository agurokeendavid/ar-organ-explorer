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

  it('opens only the first section for a new pupil', () => {
    expect(states([])).toEqual([
      'next',
      'locked',
      'locked',
      'locked',
      'locked',
      'locked',
    ]);
  });

  it('unlocks as sections are finished', () => {
    expect(states([0, 1])).toEqual([
      'done',
      'done',
      'next',
      'open',
      'locked',
      'locked',
    ]);
    expect(states([0, 1, 2], { activityDone: true })).toEqual([
      'done',
      'done',
      'done',
      'done',
      'next',
      'locked',
    ]);
  });

  it('opens the quiz once every section is finished', () => {
    expect(states([0, 1, 2, 3], { activityDone: true })[5]).toBe('next');
  });

  it('marks everything done at the end', () => {
    expect(
      states([0, 1, 2, 3], { activityDone: true, quizDone: true }),
    ).toEqual(new Array(6).fill('done'));
  });
});

describe('lesson path with a video', () => {
  const withVideo = (done: number[], extra = {}) =>
    buildLessonPath({
      ...base,
      doneSections: new Set(done),
      hasVideo: true,
      ...extra,
    });

  it('puts the video after the last section, before the quiz', () => {
    expect(withVideo([]).map(s => s.kind)).toEqual([
      'section',
      'section',
      'section',
      'activity',
      'section',
      'video',
      'quiz',
    ]);
  });

  it('locks the video until every section is finished', () => {
    expect(withVideo([0, 1, 2])[5].state).toBe('locked');
    expect(withVideo([0, 1, 2, 3], { activityDone: true })[5].state).toBe(
      'next',
    );
  });

  it('marks the video done once watched', () => {
    expect(
      withVideo([0, 1, 2, 3], { activityDone: true, videoDone: true })[5].state,
    ).toBe('done');
  });

  it('locks the quiz until the video is watched', () => {
    const done = { activityDone: true };
    expect(withVideo([0, 1, 2, 3], done)[6].state).toBe('locked');
    expect(withVideo([0, 1, 2, 3], { ...done, videoDone: true })[6].state).toBe(
      'next',
    );
  });
});
