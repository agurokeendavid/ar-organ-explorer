// Callout layout for part labels: pills sit against the nearest stage edge and a leader
// line runs from the pill to the projected node. Pure geometry, so it is unit-testable
// and the same rules apply in AR (M7).

import type { ScreenPoint } from './projection';

export type LabelInput = { key: string; anchor: ScreenPoint };

export type LabelPlacement = {
  key: string;
  anchor: ScreenPoint;
  side: 'left' | 'right';
  /** Vertical centre of the pill, dp. */
  pillY: number;
  /** Leader line from the stage-edge end (under the pill) to the anchor. */
  line: { x: number; y: number; length: number; angleRad: number };
};

export const LABEL_EDGE_INSET = 8;
/** Minimum vertical distance between pill centres on the same side. */
export const LABEL_MIN_GAP = 34;
/** Half a pill's height; pills are kept this far inside the top/bottom edges. */
export const LABEL_HALF_HEIGHT = 14;

export function layoutLabels(
  labels: readonly LabelInput[],
  width: number,
  height: number,
): LabelPlacement[] {
  const placements: LabelPlacement[] = [];
  for (const side of ['left', 'right'] as const) {
    const group = labels
      .filter(l => (l.anchor.x < width / 2 ? 'left' : 'right') === side)
      .sort((a, b) => a.anchor.y - b.anchor.y);

    // Spread pill centres so neighbours keep LABEL_MIN_GAP, staying inside the stage.
    const minY = LABEL_HALF_HEIGHT;
    const maxY = Math.max(minY, height - LABEL_HALF_HEIGHT);
    const ys = group.map(l => Math.min(maxY, Math.max(minY, l.anchor.y)));
    for (let i = 1; i < ys.length; i++) {
      ys[i] = Math.max(ys[i], ys[i - 1] + LABEL_MIN_GAP);
    }
    // If pushing down ran past the bottom, push back up from the end.
    if (ys.length > 0 && ys[ys.length - 1] > maxY) {
      ys[ys.length - 1] = maxY;
      for (let i = ys.length - 2; i >= 0; i--) {
        ys[i] = Math.min(ys[i], ys[i + 1] - LABEL_MIN_GAP);
      }
    }

    group.forEach((l, i) => {
      const startX = side === 'left' ? LABEL_EDGE_INSET : width - LABEL_EDGE_INSET;
      const dx = l.anchor.x - startX;
      const dy = l.anchor.y - ys[i];
      placements.push({
        key: l.key,
        anchor: l.anchor,
        side,
        pillY: ys[i],
        line: { x: startX, y: ys[i], length: Math.hypot(dx, dy), angleRad: Math.atan2(dy, dx) },
      });
    });
  }
  return placements;
}
