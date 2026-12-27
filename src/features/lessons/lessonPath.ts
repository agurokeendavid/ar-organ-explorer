import type { Section } from '../../data/content';

export type PathStep = {
  kind: 'section' | 'activity' | 'video' | 'quiz';
  label: string;
  /** Lesson section the step belongs to (sections and activities); the video and quiz come after the last. */
  sectionIndex: number;
  state: 'done' | 'next' | 'open' | 'locked';
};

export type PathInput = {
  sections: readonly Section[];
  /** Finished section indexes. */
  doneSections: ReadonlySet<number>;
  activityLabel?: string;
  activityDone: boolean;
  /** The topic has a lesson video (the step between the last section and the quiz). */
  hasVideo?: boolean;
  videoDone?: boolean;
  hasQuiz: boolean;
  quizDone: boolean;
};

/**
 * The lesson as steps on a path: each section, its activity right after it, the video, then the
 * quiz. A section (and the video) opens once every section before it is finished; the quiz opens
 * once every section and the video are finished (client, 2026-12-27, see quizGate.ts); finished
 * steps stay open.
 */
export function buildLessonPath(input: PathInput): PathStep[] {
  const steps: Omit<PathStep, 'state'>[] = [];
  input.sections.forEach((section, index) => {
    steps.push({ kind: 'section', label: section.title, sectionIndex: index });
    if (section.activity && input.activityLabel) {
      steps.push({
        kind: 'activity',
        label: input.activityLabel,
        sectionIndex: index,
      });
    }
  });
  if (input.hasVideo) {
    steps.push({
      kind: 'video',
      label: 'Video',
      sectionIndex: input.sections.length,
    });
  }
  if (input.hasQuiz) {
    steps.push({
      kind: 'quiz',
      label: 'Quiz',
      sectionIndex: input.sections.length,
    });
  }

  const reachable = (index: number) =>
    Array.from({ length: index }, (_, i) => i).every(i =>
      input.doneSections.has(i),
    );
  const isDone = (step: Omit<PathStep, 'state'>) =>
    step.kind === 'quiz'
      ? input.quizDone
      : step.kind === 'activity'
      ? input.activityDone
      : step.kind === 'video'
      ? !!input.videoDone
      : input.doneSections.has(step.sectionIndex);

  let nextGiven = false;
  return steps.map(step => {
    if (isDone(step)) return { ...step, state: 'done' };
    if (!reachable(step.sectionIndex)) return { ...step, state: 'locked' };
    if (step.kind === 'quiz' && input.hasVideo && !input.videoDone)
      return { ...step, state: 'locked' };
    if (nextGiven) return { ...step, state: 'open' };
    nextGiven = true;
    return { ...step, state: 'next' };
  });
}
