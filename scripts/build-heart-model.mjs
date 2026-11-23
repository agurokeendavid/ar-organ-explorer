// Builds assets/models/heart.glb from BodyParts3D 4.0 ("part_of" OBJ set).
//
// Source: BodyParts3D, (c) The Database Center for Life Science (DBCLS),
// licensed CC BY-SA 2.1 Japan — https://dbarchive.biosciencedbc.jp/en/bodyparts3d/
// The resulting GLB is an adaptation and is distributed under the same licence.
// Attribution and part mapping: docs/content-delivery/01-circulatory.md.
//
// Usage:
//   1. Download and unzip partof_BP3D_4.0_obj_99.zip and partof_element_parts.txt
//      from https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/
//      (keep the raw OBJs out of the repo).
//   2. node scripts/build-heart-model.mjs <dir-with-FJ*.obj> <partof_element_parts.txt> [out.glb]
//      Add --inspect to print per-part bounds without writing a file.
//
// Output: Y-up, metres, origin at the bounding-box centre, anterior facing +Z,
// one mesh node per part, named with the content.json `node` value.

import fs from 'node:fs';
import path from 'node:path';
import { Document, NodeIO } from '@gltf-transform/core';
import { weld, simplify } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';

const args = process.argv.slice(2).filter(a => !a.startsWith('--'));
const inspect = process.argv.includes('--inspect');
const [objDir, elementListPath, outPath = 'assets/models/heart.glb'] = args;
if (!objDir || !elementListPath) {
  console.error('usage: build-heart-model.mjs <objDir> <partof_element_parts.txt> [out.glb] [--inspect]');
  process.exit(1);
}

// FMA concept → element file ids, from the BodyParts3D part_of tree.
const conceptElements = new Map();
for (const line of fs.readFileSync(elementListPath, 'utf8').split(/\r?\n/).slice(1)) {
  const [concept, , fj] = line.split('\t');
  if (!concept || !fj) continue;
  if (!conceptElements.has(concept)) conceptElements.set(concept, []);
  conceptElements.get(concept).push(fj.trim());
}
const elementsOf = concept => conceptElements.get(concept) ?? [];
const minus = (a, b) => a.filter(x => !new Set(b).has(x));

// Part list. `node` must match data/content.json → organs[heart].parts[].node.
// Chambers are the BodyParts3D cavity meshes (blood volume of each chamber),
// which shows the four chambers without walls hiding them.
const PARTS = [
  { node: 'right_atrium', color: [0.29, 0.45, 0.85], elements: ['FJ2424'] }, // Cavity of right atrium
  { node: 'right_ventricle', color: [0.2, 0.36, 0.78], elements: ['FJ2423'] }, // Cavity of right ventricle
  { node: 'left_atrium', color: [0.88, 0.33, 0.33], elements: ['FJ2425'] }, // Cavity of left atrium
  { node: 'left_ventricle', color: [0.78, 0.2, 0.22], elements: ['FJ2422'] }, // Cavity of left ventricle
  {
    node: 'pulmonary_artery',
    color: [0.36, 0.52, 0.9],
    // pulmonary trunk + extrapulmonary parts of the right/left pulmonary arteries
    elements: [
      ...elementsOf('FMA8612'),
      ...minus(elementsOf('FMA50872'), elementsOf('FMA67994')),
      ...minus(elementsOf('FMA50873'), elementsOf('FMA67995')),
    ],
    nearHeartMm: 45,
  },
  {
    node: 'pulmonary_veins',
    color: [0.92, 0.45, 0.42],
    // the four pulmonary veins, minus their intrapulmonary parts
    elements: [
      ...minus(elementsOf('FMA49914'), elementsOf('FMA68002')),
      ...minus(elementsOf('FMA49911'), elementsOf('FMA68003')),
      ...minus(elementsOf('FMA49916'), elementsOf('FMA68004')),
      ...minus(elementsOf('FMA49913'), elementsOf('FMA68005')),
    ],
    nearHeartMm: 30,
  },
  // Context vessels: shown, not labelled (no source-backed description yet).
  { node: 'aorta', color: [0.85, 0.27, 0.27], elements: ['FJ3413', 'FJ3411'] },
  { node: 'superior_vena_cava', color: [0.3, 0.42, 0.8], elements: ['FJ3645'] },
  { node: 'inferior_vena_cava', color: [0.3, 0.42, 0.8], elements: elementsOf('FMA10951'), nearHeartMm: 25, clipBelowHeartMm: 20 },
];

function readObj(fj) {
  const file = path.join(objDir, `${fj}.obj`);
  if (!fs.existsSync(file)) return null;
  const positions = [];
  const indices = [];
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    if (line.startsWith('v ')) {
      const [, x, y, z] = line.trim().split(/\s+/);
      positions.push(+x, +y, +z);
    } else if (line.startsWith('f ')) {
      const ids = line.trim().split(/\s+/).slice(1).map(t => parseInt(t.split('/')[0], 10) - 1);
      for (let i = 1; i + 1 < ids.length; i++) indices.push(ids[0], ids[i], ids[i + 1]);
    }
  }
  return { positions, indices };
}

function bounds(positions) {
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < positions.length; i += 3) {
    for (let k = 0; k < 3; k++) {
      min[k] = Math.min(min[k], positions[i + k]);
      max[k] = Math.max(max[k], positions[i + k]);
    }
  }
  return { min, max };
}

// Heart box = union of the four chamber cavities; used to keep only vessel
// segments that actually touch the heart.
const chamberMeshes = ['FJ2422', 'FJ2423', 'FJ2424', 'FJ2425'].map(readObj);
const heartBox = bounds(chamberMeshes.flatMap(m => m.positions));
const distToHeart = b => {
  let d2 = 0;
  for (let k = 0; k < 3; k++) {
    const gap = Math.max(heartBox.min[k] - b.max[k], b.min[k] - heartBox.max[k], 0);
    d2 += gap * gap;
  }
  return Math.sqrt(d2);
};

// BodyParts3D axes (mm): +X = body's left, -Y = anterior, +Z = superior.
// glTF axes (m): +X = viewer's right (body's left in a front view), +Y = up, +Z = toward viewer (anterior).
const toGltf = (x, y, z) => [x / 1000, z / 1000, -y / 1000];

const built = [];
for (const part of PARTS) {
  const positions = [];
  const indices = [];
  const used = [];
  for (const fj of part.elements) {
    const mesh = readObj(fj);
    if (!mesh) continue;
    if (part.nearHeartMm !== undefined && distToHeart(bounds(mesh.positions)) > part.nearHeartMm) continue;
    let tri = mesh.indices;
    if (part.clipBelowHeartMm !== undefined) {
      // Keep only the segment near the heart (BP3D +Z is superior).
      const floor = heartBox.min[2] - part.clipBelowHeartMm;
      const kept = [];
      for (let i = 0; i < tri.length; i += 3) {
        const zs = [0, 1, 2].map(k => mesh.positions[tri[i + k] * 3 + 2]);
        if (Math.min(...zs) >= floor) kept.push(tri[i], tri[i + 1], tri[i + 2]);
      }
      tri = kept;
      if (tri.length === 0) continue;
    }
    // Compact to referenced vertices so clipped-away geometry doesn't affect bounds.
    const remap = new Map();
    for (const i of tri) {
      if (!remap.has(i)) {
        remap.set(i, positions.length / 3);
        positions.push(mesh.positions[i * 3], mesh.positions[i * 3 + 1], mesh.positions[i * 3 + 2]);
      }
      indices.push(remap.get(i));
    }
    used.push(fj);
  }
  if (positions.length === 0) throw new Error(`no geometry for ${part.node}`);
  built.push({ ...part, positions, indices, used });
}

const all = bounds(built.flatMap(p => p.positions));
const centre = all.min.map((v, k) => (v + all.max[k]) / 2);

if (inspect) {
  for (const p of built) {
    const b = bounds(p.positions);
    const c = b.min.map((v, k) => ((v + b.max[k]) / 2 - centre[k]).toFixed(1));
    const z = [b.min[2] - centre[2], b.max[2] - centre[2]].map(v => v.toFixed(0));
    console.log(p.node.padEnd(20), `tris=${p.indices.length / 3}`.padEnd(11), `centre(mm, BP3D)=${c.join(',')}`, `z=${z.join('..')}`, p.used.join(' '));
  }
  process.exit(0);
}

const doc = new Document();
const buffer = doc.createBuffer();
const scene = doc.createScene('heart');
const root = doc.createNode('heart');
scene.addChild(root);

for (const p of built) {
  const out = new Float32Array(p.positions.length);
  for (let i = 0; i < p.positions.length; i += 3) {
    const [x, y, z] = toGltf(
      p.positions[i] - centre[0],
      p.positions[i + 1] - centre[1],
      p.positions[i + 2] - centre[2],
    );
    out[i] = x;
    out[i + 1] = y;
    out[i + 2] = z;
  }
  // Label anchors use node origins, so each node sits at its part's bbox centre
  // and its vertices are stored relative to that.
  const pb = bounds(out);
  const pivot = pb.min.map((v, k) => (v + pb.max[k]) / 2);
  for (let i = 0; i < out.length; i += 3) {
    out[i] -= pivot[0];
    out[i + 1] -= pivot[1];
    out[i + 2] -= pivot[2];
  }
  p.pivot = pivot;
  // Axis swap (y,z)→(z,-y) is a proper rotation, so winding is preserved.
  const position = doc.createAccessor().setType('VEC3').setArray(out).setBuffer(buffer);
  const index = doc
    .createAccessor()
    .setType('SCALAR')
    .setArray(new Uint32Array(p.indices))
    .setBuffer(buffer);
  const material = doc
    .createMaterial(`${p.node}_mat`)
    .setBaseColorFactor([...p.color, 1])
    .setRoughnessFactor(0.55)
    .setMetallicFactor(0)
    .setDoubleSided(true);
  const prim = doc.createPrimitive().setAttribute('POSITION', position).setIndices(index).setMaterial(material);
  const mesh = doc.createMesh(p.node).addPrimitive(prim);
  root.addChild(doc.createNode(p.node).setTranslation(p.pivot).setMesh(mesh));
}

await MeshoptSimplifier.ready;
await doc.transform(
  weld(),
  simplify({ simplifier: MeshoptSimplifier, ratio: 1, error: 0.0005 }),
);

// Smooth vertex normals on the indexed mesh (gltf-transform's normals() unwelds).
for (const mesh of doc.getRoot().listMeshes()) {
  for (const prim of mesh.listPrimitives()) {
    const pos = prim.getAttribute('POSITION').getArray();
    const idx = prim.getIndices().getArray();
    const n = new Float32Array(pos.length);
    for (let i = 0; i < idx.length; i += 3) {
      const [a, b, c] = [idx[i] * 3, idx[i + 1] * 3, idx[i + 2] * 3];
      const e1 = [pos[b] - pos[a], pos[b + 1] - pos[a + 1], pos[b + 2] - pos[a + 2]];
      const e2 = [pos[c] - pos[a], pos[c + 1] - pos[a + 1], pos[c + 2] - pos[a + 2]];
      const f = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
      for (const v of [a, b, c]) for (let k = 0; k < 3; k++) n[v + k] += f[k];
    }
    for (let i = 0; i < n.length; i += 3) {
      const len = Math.hypot(n[i], n[i + 1], n[i + 2]) || 1;
      n[i] /= len;
      n[i + 1] /= len;
      n[i + 2] /= len;
    }
    prim.setAttribute('NORMAL', doc.createAccessor().setType('VEC3').setArray(n).setBuffer(buffer));
  }
}

// Shrink indices to 16-bit where possible (Filament + Viro both accept either).
for (const mesh of doc.getRoot().listMeshes()) {
  for (const prim of mesh.listPrimitives()) {
    const idx = prim.getIndices();
    const count = prim.getAttribute('POSITION').getCount();
    if (idx && count < 65536) idx.setArray(new Uint16Array(idx.getArray()));
  }
}

let tris = 0;
for (const mesh of doc.getRoot().listMeshes()) {
  for (const prim of mesh.listPrimitives()) tris += (prim.getIndices()?.getCount() ?? prim.getAttribute('POSITION').getCount()) / 3;
}

doc.getRoot().getAsset().copyright =
  'Adapted from BodyParts3D, (c) The Database Center for Life Science, CC BY-SA 2.1 JP';
doc.getRoot().getAsset().generator = 'ar-organ-explorer scripts/build-heart-model.mjs';

await new NodeIO().write(outPath, doc);
const size = fs.statSync(outPath).size;
console.log(`wrote ${outPath}: ${tris} triangles, ${(size / 1024).toFixed(0)} KB`);
for (const p of built) console.log(`  ${p.node}: ${p.used.join(' ')}`);
