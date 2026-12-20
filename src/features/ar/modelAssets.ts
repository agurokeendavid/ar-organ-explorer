// Bundled organ models, keyed by the `model` filename in data/content.json.
// Metro needs static requires, so every file is listed here. heart.glb (C1,
// scripts/build-heart-model.mjs), lungs.glb (C2), digestive-system.glb (C3), skeleton.glb (C4), muscular-system.glb (C5) and reproductive-system.glb (C6, male; all
// scripts/build-bp3d-model.mjs) are real models from BodyParts3D (CC BY-SA 2.1 JP), and reproductive-system-female.glb
// (scripts/build-hra-female-model.mjs) is from the Human Reference Atlas (CC BY 4.0); the others are still generated placeholders (scripts/make-placeholder-models.mjs) for unpublished topics.
// Replace a file in assets/models with a real GLB of the same name and node names.

const modelSources: Record<string, number> = {
  'heart.glb': require('../../../assets/models/heart.glb'),
  'lungs.glb': require('../../../assets/models/lungs.glb'),
  'digestive-system.glb': require('../../../assets/models/digestive-system.glb'),
  'brain.glb': require('../../../assets/models/brain.glb'),
  'kidneys.glb': require('../../../assets/models/kidneys.glb'),
  'skeleton.glb': require('../../../assets/models/skeleton.glb'),
  'muscular-system.glb': require('../../../assets/models/muscular-system.glb'),
  'reproductive-system.glb': require('../../../assets/models/reproductive-system.glb'),
  'reproductive-system-female.glb': require('../../../assets/models/reproductive-system-female.glb'),
};

export function getModelSource(modelFile: string): number | undefined {
  return modelSources[modelFile];
}
