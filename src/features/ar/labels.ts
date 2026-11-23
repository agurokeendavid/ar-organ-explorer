// Part-label resolution shared by the 3D viewer and AR view.
// Labels attach to named GLB nodes; a missing node means "no label", never a guessed position.

import type { Vec3 } from './transform';

export type LabelPart = { name: string; node?: string };

/** AR view spec: up to 3 visible leader-line labels. */
export const MAX_VISIBLE_LABELS = 3;

export type ResolvedLabel = {
  partName: string;
  node: string;
  /** Node origin in model (asset) space. */
  modelPosition: Vec3;
};

/**
 * Resolves labels for parts whose node was found in the loaded model.
 * `nodePositions` is keyed by content.json node name (after alias mapping).
 */
export function resolveLabels(
  parts: readonly LabelPart[],
  nodePositions: Readonly<Record<string, Vec3>>,
): ResolvedLabel[] {
  const out: ResolvedLabel[] = [];
  for (const part of parts) {
    if (!part.node) continue;
    const pos = nodePositions[part.node];
    if (!pos) continue;
    out.push({ partName: part.name, node: part.node, modelPosition: pos });
  }
  return out;
}

/**
 * Picks which labels to show: the selected part first (if it has a label), then the
 * remaining parts in content order, up to `max`.
 */
export function visibleLabels(
  resolved: readonly ResolvedLabel[],
  selectedPart: string,
  max: number = MAX_VISIBLE_LABELS,
): ResolvedLabel[] {
  const selected = resolved.find(l => l.partName === selectedPart);
  const rest = resolved.filter(l => l.partName !== selectedPart);
  return (selected ? [selected, ...rest] : rest).slice(0, Math.max(0, max));
}
