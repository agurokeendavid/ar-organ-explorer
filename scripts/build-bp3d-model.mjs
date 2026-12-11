// Builds one organ GLB from BodyParts3D 4.0 ("part_of" OBJ set) using the part list in
// scripts/models/<organ>.mjs. heart.glb has its own script (build-heart-model.mjs).
//
// Usage:
//   1. Download and unzip, outside the repo:
//      - partof_BP3D_4.0_obj_99.zip and partof_element_parts.txt from
//        https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/
//      - BodyParts3D_3.0_obj_99.zip from https://dbarchive.biosciencedbc.jp/data/bodyparts3d/20110915/
//        (only needed by configs that use 'FMA…' whole-organ meshes, e.g. the lung lobes)
//   2. node scripts/build-bp3d-model.mjs <organ> <dir-with-FJ*.obj> <partof_element_parts.txt> [dir-with-FMA*.obj]
//      Add --inspect to print per-part sizes without writing a file.
//
// Then run node scripts/build-model-meta.mjs. Licence and part mapping are recorded in the
// topic's docs/content-delivery/<nn>-<topic>.md.

import { buildModel, loadElements } from './models/bp3d.mjs';

const args = process.argv.slice(2).filter(a => !a.startsWith('--'));
const [organ, objDir, elementListPath, objDir3] = args;
if (!organ || !objDir || !elementListPath) {
  console.error('usage: build-bp3d-model.mjs <organ> <objDir> <partof_element_parts.txt> [objDir3.0] [--inspect]');
  process.exit(1);
}
const config = await import(`./models/${organ}.mjs`);
const elements = loadElements(elementListPath);
await buildModel({
  name: config.name,
  parts: config.parts(elements),
  objDirs: { v4: objDir, v3: objDir3 },
  outPath: `assets/models/${config.file}`,
  generator: `ar-organ-explorer scripts/build-bp3d-model.mjs ${organ}`,
  inspect: process.argv.includes('--inspect'),
});
