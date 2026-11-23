// Bundled organ models, keyed by the `model` filename in data/content.json.
// Metro needs static requires, so every file is listed here. heart.glb is the real C1 model
// (scripts/build-heart-model.mjs, BodyParts3D CC BY-SA 2.1 JP); the others are still
// generated placeholders (scripts/make-placeholder-models.mjs) for unpublished topics.
// Replace a file in assets/models with a real GLB of the same name and node names.

const modelSources: Record<string, number> = {
  'heart.glb': require('../../../assets/models/heart.glb'),
  'lungs.glb': require('../../../assets/models/lungs.glb'),
  'digestive-system.glb': require('../../../assets/models/digestive-system.glb'),
  'brain.glb': require('../../../assets/models/brain.glb'),
  'kidneys.glb': require('../../../assets/models/kidneys.glb'),
  'skeleton.glb': require('../../../assets/models/skeleton.glb'),
};

export function getModelSource(modelFile: string): number | undefined {
  return modelSources[modelFile];
}
