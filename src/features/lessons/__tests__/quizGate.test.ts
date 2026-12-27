import { quizGate } from '../quizGate';

const gate = (done: number[], extra: { hasVideo?: boolean; videoDone?: boolean } = {}) =>
  quizGate({
    sectionCount: 4,
    doneSections: new Set(done),
    hasVideo: extra.hasVideo ?? true,
    videoDone: extra.videoDone ?? false,
  });

describe('quiz gate', () => {
  it('stays locked while sections are left, pointing at the first unfinished one', () => {
    const g = gate([0, 2], { videoDone: true });
    expect(g.unlocked).toBe(false);
    expect(g.sectionsDone).toBe(2);
    expect(g.nextStep).toBe(1);
  });

  it('stays locked until the video is watched, pointing at the video step', () => {
    const g = gate([0, 1, 2, 3]);
    expect(g.unlocked).toBe(false);
    expect(g.videoNeeded).toBe(true);
    expect(g.nextStep).toBe(4);
  });

  it('opens once every section and the video are done', () => {
    expect(gate([0, 1, 2, 3], { videoDone: true }).unlocked).toBe(true);
  });

  it('needs only the sections when the topic has no video', () => {
    const g = gate([0, 1, 2, 3], { hasVideo: false });
    expect(g.unlocked).toBe(true);
    expect(g.videoNeeded).toBe(false);
  });
});
