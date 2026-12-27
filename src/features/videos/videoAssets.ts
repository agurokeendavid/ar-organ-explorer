import type { OrganId } from '../../data/content';

// One bundled video per body system (client outline 3.1), the lesson's step before the quiz, so they play
// with no internet. Files live in assets/videos/<organ id>.mp4; docs/09-videos.md has the file
// spec and how they were made. Each needs a science teacher's check before pupils see it.

export type VideoAsset = {
  /** Bundled asset id, for `<Video source={...}>`. */
  source: number;
};

const videos: Partial<Record<OrganId, VideoAsset>> = {
  heart: { source: require('../../../assets/videos/heart.mp4') },
  lungs: { source: require('../../../assets/videos/lungs.mp4') },
  digestive: { source: require('../../../assets/videos/digestive.mp4') },
  skeleton: { source: require('../../../assets/videos/skeleton.mp4') },
  muscular: { source: require('../../../assets/videos/muscular.mp4') },
  reproductive: { source: require('../../../assets/videos/reproductive.mp4') },
};

export function getVideo(organId: string): VideoAsset | undefined {
  return videos[organId as OrganId];
}
