import type { OrganId } from '../../data/content';

// One bundled video per body system (Supplementary Videos, client outline 3.1), so they play
// with no internet. Files live in assets/videos/<organ id>.mp4; docs/09-videos.md has the file
// spec. Until a topic's real video is supplied and checked by a science teacher, it plays the
// short placeholder clip. To add a video: drop the file in, point its entry at it and remove
// `placeholder`.
const PLACEHOLDER = require('../../../assets/videos/placeholder.mp4');

export type VideoAsset = {
  /** Bundled asset id, for `<Video source={...}>`. */
  source: number;
  /** True while the topic only has the "Video coming soon" clip. */
  placeholder?: boolean;
};

const videos: Partial<Record<OrganId, VideoAsset>> = {
  heart: { source: PLACEHOLDER, placeholder: true },
  lungs: { source: PLACEHOLDER, placeholder: true },
  digestive: { source: PLACEHOLDER, placeholder: true },
  skeleton: { source: PLACEHOLDER, placeholder: true },
  muscular: { source: PLACEHOLDER, placeholder: true },
  reproductive: { source: PLACEHOLDER, placeholder: true },
};

export function getVideo(organId: string): VideoAsset | undefined {
  return videos[organId as OrganId];
}
