import { getSections } from '../../data/content';
import { getProgressForOrgan } from '../../data/repositories/lessonProgress';
import { isVideoWatched } from '../../data/repositories/videoWatch';
import { getVideo } from '../videos/videoAssets';

export type QuizGateInput = {
  sectionCount: number;
  /** Finished section indexes. */
  doneSections: ReadonlySet<number>;
  hasVideo: boolean;
  videoDone: boolean;
};

export type QuizGate = {
  /** Every section read and, when the topic has one, the video watched. */
  unlocked: boolean;
  sectionsDone: number;
  sectionCount: number;
  hasVideo: boolean;
  /** The topic has a video and it isn't watched yet. */
  videoNeeded: boolean;
  /** Lesson step to send the pupil to: the first unfinished section, else the video step. */
  nextStep: number;
};

/**
 * A topic's quiz opens once its lesson is finished: every section, then the video
 * (client, 2026-12-27). Before that, every way into the quiz shows what is left instead.
 */
export function quizGate(input: QuizGateInput): QuizGate {
  const { sectionCount, doneSections, hasVideo, videoDone } = input;
  let firstUnfinished = -1;
  let sectionsDone = 0;
  for (let index = 0; index < sectionCount; index++) {
    if (doneSections.has(index)) sectionsDone++;
    else if (firstUnfinished < 0) firstUnfinished = index;
  }
  const videoNeeded = hasVideo && !videoDone;
  return {
    unlocked: firstUnfinished < 0 && !videoNeeded,
    sectionsDone,
    sectionCount,
    hasVideo,
    videoNeeded,
    nextStep: firstUnfinished >= 0 ? firstUnfinished : sectionCount,
  };
}

/** The current pupil's quiz gate for a topic. */
export function getQuizGate(organId: string): QuizGate {
  return quizGate({
    sectionCount: getSections(organId).length,
    doneSections: new Set(
      getProgressForOrgan(organId).map(row => row.section_index),
    ),
    hasVideo: !!getVideo(organId),
    videoDone: isVideoWatched(organId),
  });
}
