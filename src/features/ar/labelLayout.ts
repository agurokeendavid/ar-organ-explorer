// Callout layout for part labels: pills sit against the nearest stage edge and a leader
// line runs from the pill to the projected node. Pure geometry, so it is unit-testable
// and the same rules apply in AR (M7).

import type { ScreenPoint } from './projection';

export type LabelInput = {
  key: string;
  anchor: ScreenPoint;
  /** Measured pill height, dp. A name that wraps to two lines, or large text, needs more room. */
  height?: number;
};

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
/** Minimum vertical distance between pill centres on the same side (one-line pills). */
export const LABEL_MIN_GAP = 46;
/** Half a one-line pill's height; pills are kept at least this far inside the top/bottom edges. */
export const LABEL_HALF_HEIGHT = 20;
/** Clear space kept between two pills that are taller than one line. */
export const LABEL_SPACE = LABEL_MIN_GAP - 2 * LABEL_HALF_HEIGHT;

const halfHeight = (l: LabelInput) => Math.max(LABEL_HALF_HEIGHT, (l.height ?? 0) / 2);

/** Height a side needs to show its pills without overlap. */
function sideHeight(group: readonly LabelInput[]): number {
  return group.reduce((sum, l) => sum + 2 * halfHeight(l), 0) + LABEL_SPACE * Math.max(0, group.length - 1);
}

/**
 * Pills go to the edge nearest their anchor. On a low stage (a phone) one side can hold fewer pills
 * than that, so the label nearest the middle moves across while the other side has room for it.
 */
function assignSides(labels: readonly LabelInput[], width: number, height: number) {
  const sides = {
    left: labels.filter(l => l.anchor.x < width / 2),
    right: labels.filter(l => l.anchor.x >= width / 2),
  };
  for (const [from, to] of [['left', 'right'], ['right', 'left']] as const) {
    while (sides[from].length > 1 && sideHeight(sides[from]) > height) {
      const nearest = sides[from].reduce((a, b) =>
        Math.abs(b.anchor.x - width / 2) < Math.abs(a.anchor.x - width / 2) ? b : a,
      );
      if (sideHeight([...sides[to], nearest]) > height) break;
      sides[from] = sides[from].filter(l => l !== nearest);
      sides[to] = [...sides[to], nearest];
    }
  }
  return sides;
}

export function layoutLabels(
  labels: readonly LabelInput[],
  width: number,
  height: number,
): LabelPlacement[] {
  const placements: LabelPlacement[] = [];
  const sides = assignSides(labels, width, height);
  for (const side of ['left', 'right'] as const) {
    const group = [...sides[side]].sort((a, b) => a.anchor.y - b.anchor.y);

    // Spread pill centres so neighbours keep LABEL_MIN_GAP, staying inside the stage.
    const half = group.map(halfHeight);
    const maxY = half.map(h => Math.max(h, height - h));
    const gap = (i: number) => half[i - 1] + half[i] + LABEL_SPACE;
    const ys = group.map((l, i) => Math.min(maxY[i], Math.max(half[i], l.anchor.y)));
    for (let i = 1; i < ys.length; i++) {
      ys[i] = Math.max(ys[i], ys[i - 1] + gap(i));
    }
    // If pushing down ran past the bottom, push back up from the end.
    const last = ys.length - 1;
    if (last >= 0 && ys[last] > maxY[last]) {
      ys[last] = maxY[last];
      for (let i = last - 1; i >= 0; i--) {
        ys[i] = Math.min(ys[i], ys[i + 1] - gap(i + 1));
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
