// Rename map for supplied GLBs whose node names differ from the `node` values in
// data/content.json (docs/04-ar-and-3d.md → Part labels). Never hardcode coordinates;
// map names instead.
//
// Shape: { [organId]: { [contentNodeName]: glbNodeName } }
// Example: heart: { left_ventricle: 'LV_mesh' }
//
// Empty: the placeholders and the BodyParts3D models (scripts/build-heart-model.mjs,
// scripts/build-bp3d-model.mjs) name their part nodes with the content.json names directly.

export const nodeAliases: Record<string, Record<string, string>> = {};

/** The node name to look up in the GLB for a content.json node. */
export function glbNodeName(organId: string, contentNode: string): string {
  return nodeAliases[organId]?.[contentNode] ?? contentNode;
}

/** Reverse lookup: a picked GLB entity name → content.json node name, if it is a part. */
export function contentNodeName(
  organId: string,
  glbName: string,
  contentNodes: readonly string[],
): string | undefined {
  for (const node of contentNodes) {
    if (glbNodeName(organId, node) === glbName) return node;
  }
  return undefined;
}
