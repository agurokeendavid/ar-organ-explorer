// Writes src/features/ar/modelMeta.json: per bundled GLB, its bounding box and the model-space
// origin of every named node. The AR view (ViroReact) needs these to normalise the model and to
// anchor part labels, and unlike Filament it can't read node positions at runtime.
//
// Usage: node scripts/build-model-meta.mjs          (rewrite the JSON)
//        node scripts/build-model-meta.mjs --check  (exit 1 if the JSON is stale)
//
// Run it whenever a file in assets/models changes. The numbers come from the GLB itself, so the
// UI still doesn't depend on any particular model geometry (AGENTS.md rule 5).

import fs from 'node:fs';
import path from 'node:path';
import { NodeIO, getBounds } from '@gltf-transform/core';

const MODELS_DIR = 'assets/models';
const OUT = 'src/features/ar/modelMeta.json';
const round = v => Math.round(v * 1e6) / 1e6;
const vec = a => a.map(round);

const io = new NodeIO();
const meta = {};
for (const file of fs.readdirSync(MODELS_DIR).filter(f => f.endsWith('.glb')).sort()) {
  const doc = await io.read(path.join(MODELS_DIR, file));
  const scene = doc.getRoot().getDefaultScene() ?? doc.getRoot().listScenes()[0];
  const { min, max } = getBounds(scene);
  const nodes = {};
  for (const node of doc.getRoot().listNodes()) {
    const name = node.getName();
    if (name) nodes[name] = vec(node.getWorldTranslation());
  }
  meta[file] = {
    center: vec(min.map((m, i) => (m + max[i]) / 2)),
    halfExtent: vec(min.map((m, i) => (max[i] - m) / 2)),
    nodes: Object.fromEntries(Object.entries(nodes).sort(([a], [b]) => a.localeCompare(b))),
  };
}

const json = JSON.stringify(meta, null, 2) + '\n';
if (process.argv.includes('--check')) {
  const current = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
  if (current !== json) {
    console.error(`${OUT} is stale: run node scripts/build-model-meta.mjs`);
    process.exit(1);
  }
  console.log(`${OUT} is up to date.`);
} else {
  fs.writeFileSync(OUT, json);
  console.log(`Wrote ${OUT} (${Object.keys(meta).length} models).`);
}
