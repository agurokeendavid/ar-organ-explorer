import { getPublishedOrgans, getSections, Organ, OrganId } from '../../data/content';
import { getAllProgress } from '../../data/repositories/lessonProgress';
import {
  getContinueBarPercent,
  getContinueRatio,
  getFirstUnfinishedSection,
} from '../../data/selectors';

export type OrganProgress = {
  organ: Organ;
  completed: number;
  total: number;
  ratio: number;
  percent: number;
  /** Section the Continue action opens: the first unfinished one. */
  resumeAt: number;
};

export function getOrganProgressList(): OrganProgress[] {
  const allRows = getAllProgress();

  return getPublishedOrgans().map(organ => {
    const sectionCount = getSections(organ.id).length;
    // Ignore rows for sections that no longer exist so the ratio never exceeds 1.
    const progressRows = allRows.filter(
      row => row.organ_id !== organ.id || row.section_index < organ.totalLessons,
    );
    const { completed, total, ratio } = getContinueRatio(
      organ.id,
      progressRows,
      organ.totalLessons,
    );
    return {
      organ,
      completed,
      total,
      ratio,
      percent: getContinueBarPercent(ratio),
      resumeAt: getFirstUnfinishedSection(organ.id, progressRows, sectionCount),
    };
  });
}

export function getOrganProgress(organId: OrganId): OrganProgress | undefined {
  return getOrganProgressList().find(entry => entry.organ.id === organId);
}
