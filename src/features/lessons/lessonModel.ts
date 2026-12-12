import type { Organ, Section } from '../../data/content';

/**
 * Whether a lesson section shows the organ picture, its credit and Open 3D viewer. Every section
 * does, unless the organ sets `lessonModel: 'flagged'`; then only sections with `showModel` do
 * (Reproductive: the model shows the male structures only, so the female section has no picture).
 */
export function sectionShowsModel(
  organ: Pick<Organ, 'lessonModel'>,
  section: Pick<Section, 'showModel'>,
): boolean {
  return organ.lessonModel !== 'flagged' || !!section.showModel;
}
