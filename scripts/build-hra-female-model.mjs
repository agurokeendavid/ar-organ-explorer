// Builds assets/models/reproductive-system-female.glb from the Human Reference Atlas (HRA) 3D
// reference organs of the Visible Human Female. BodyParts3D (the source of the other models) has
// no female organs. The HRA organs share one body frame, so their relative positions are kept.
//
// Source: HuBMAP CCF 3D Reference Object Library, https://humanatlas.io/3d-reference-library,
// CC BY 4.0. Uterus v1.2 (doi 10.48539/HBM627.VTKD.892 for v1.1), ovaries v1.3, fallopian tubes v1.2.
//
// Usage: download the five GLBs below into one folder outside the repo, then
//   node scripts/build-hra-female-model.mjs <folder>
//   node scripts/build-model-meta.mjs
// from https://cdn.humanatlas.io/digital-objects/ref-organ/<organ>/<version>/assets/<file>:
//   uterus-female/v1.2/…/3d-vh-f-uterus.glb
//   ovary-female-left/v1.3/…/3d-vh-f-ovary-l.glb       ovary-female-right/v1.3/…/3d-vh-f-ovary-r.glb
//   fallopian-tube-female-left/v1.2/…/3d-vh-f-fallopian-tube-l.glb   (and -right, -r)
//
// Output convention as in models/bp3d.mjs: Y up, metres, box centre at the origin, front = +Z, one
// node per part named as in data/content.json, each node at its label anchor. The HRA has no
// vagina mesh, only its upper end where it meets the cervix; that piece is the unlabelled
// `cervicovaginal_junction` node, so no label claims more than the source shows.

import path from 'node:path';
import { Document, NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptSimplifier } from 'meshoptimizer';
import { bounds } from './models/bp3d.mjs';

const dir = process.argv[2];
if (!dir) {
  console.error('usage: build-hra-female-model.mjs <folder with the HRA GLBs>');
  process.exit(1);
}
const OUT = 'assets/models/reproductive-system-female.glb';
const tube = side => [`3d-vh-f-fallopian-tube-${side}.glb`, /./];

// side: which of a pair carries the label (body's right = -X), spreading the labels out.
// anchorX (m): put the anchor there instead of mid-part. Near the uterus, the tube's label pill
// doesn't cover the tube and ovary it points to on a phone.
const PARTS = [
  {
    node: 'uterus',
    color: [0.8, 0.36, 0.4],
    // The outer regions only: the source's anterior/posterior walls cover the same surface again.
    from: [['3d-vh-f-uterus.glb', /_(body_of_uterus|fundus_of_uterus|cornua|lower_uterine_segment)$/]],
  },
  { node: 'cervix', color: [0.5, 0.36, 0.68], from: [['3d-vh-f-uterus.glb', /_cervix$/]] },
  {
    node: 'cervicovaginal_junction',
    color: [0.88, 0.7, 0.68],
    from: [['3d-vh-f-uterus.glb', /_cervicovaginal_junction$/]],
  },
  { node: 'fallopian_tubes', color: [0.92, 0.6, 0.32], from: [tube('r'), tube('l')], side: 1, anchorX: 0.034, targetTris: 14000 },
  {
    node: 'ovaries',
    color: [0.95, 0.82, 0.5],
    from: [
      ['3d-vh-f-ovary-r.glb', /./],
      ['3d-vh-f-ovary-l.glb', /./],
    ],
    side: -1,
  },
];

const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const docs = {};
const load = async f => (docs[f] ??= await io.read(path.join(dir, f)));
await MeshoptSimplifier.ready;

/** All triangles of the matching nodes in the shared body frame, welded by position. */
async function collect(from) {
  const positions = [];
  const indices = [];
  const seen = new Map();
  for (const [file, pattern] of from) {
    const nodes = (await load(file)).getRoot().listNodes().filter(n => n.getMesh() && pattern.test(n.getName()));
    if (!nodes.length) throw new Error(`no ${pattern} in ${file}`);
    for (const node of nodes) {
      const m = node.getWorldMatrix();
      for (const prim of node.getMesh().listPrimitives()) {
        const pos = prim.getAttribute('POSITION');
        const map = [];
        for (let i = 0; i < pos.getCount(); i++) {
          const [x, y, z] = pos.getElement(i, []);
          const p = [0, 1, 2].map(k => m[k] * x + m[4 + k] * y + m[8 + k] * z + m[12 + k]);
          const key = p.map(v => Math.round(v * 1e6)).join();
          if (!seen.has(key)) {
            seen.set(key, positions.length / 3);
            positions.push(...p);
          }
          map.push(seen.get(key));
        }
        const idx = prim.getIndices();
        const count = idx ? idx.getCount() : pos.getCount();
        for (let i = 0; i < count; i += 3) {
          const t = [0, 1, 2].map(k => map[idx ? idx.getScalar(i + k) : i + k]);
          if (t[0] !== t[1] && t[1] !== t[2] && t[0] !== t[2]) indices.push(...t);
        }
      }
    }
  }
  return { positions: new Float32Array(positions), indices: new Uint32Array(indices) };
}

const built = [];
for (const part of PARTS) {
  let { positions, indices } = await collect(part.from);
  if (part.targetTris && indices.length / 3 > part.targetTris) {
    [indices] = MeshoptSimplifier.simplify(indices, positions, 3, part.targetTris * 3, 0.01);
  }
  // Keep only the vertices still in use.
  const remap = new Map();
  const used = [];
  const idx = Array.from(indices, i => {
    if (!remap.has(i)) {
      remap.set(i, used.length / 3);
      used.push(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]);
    }
    return remap.get(i);
  });
  built.push({ ...part, positions: Float32Array.from(used), indices: idx });
}

const all = built.map(p => bounds(p.positions));
const centre = [0, 1, 2].map(
  k => (Math.min(...all.map(b => b.min[k])) + Math.max(...all.map(b => b.max[k]))) / 2,
);

const doc = new Document();
const buffer = doc.createBuffer();
const root = doc.createNode('reproductive_female');
doc.createScene('reproductive_female').addChild(root);
let total = 0;
for (const p of built) {
  const pos = p.positions.map((v, i) => v - centre[i % 3]);
  // Label anchor: the part's front-most point near the middle of the part (of one side, for pairs).
  const sided = [];
  for (let i = 0; i < pos.length; i += 3) {
    if (!p.side || Math.sign(pos[i] - 0) === p.side) sided.push(pos[i], pos[i + 1], pos[i + 2]);
  }
  const b = bounds(sided);
  const mid = b.min.map((v, k) => (v + b.max[k]) / 2);
  let reach = [(b.max[0] - b.min[0]) / 5, (b.max[1] - b.min[1]) / 5];
  if (p.anchorX) {
    mid[0] = p.anchorX;
    reach = [0.003, Infinity];
  }
  let pivot = null;
  for (let i = 0; i < sided.length; i += 3) {
    if (Math.abs(sided[i] - mid[0]) > reach[0] || Math.abs(sided[i + 1] - mid[1]) > reach[1]) continue;
    if (!pivot || sided[i + 2] > pivot[2]) pivot = [sided[i], sided[i + 1], sided[i + 2]];
  }
  pivot ??= mid;
  const local = Float32Array.from(pos, (v, i) => v - pivot[i % 3]);
  const normal = new Float32Array(local.length);
  for (let i = 0; i < p.indices.length; i += 3) {
    const [a, c, d] = [0, 1, 2].map(k => p.indices[i + k] * 3);
    const u = [0, 1, 2].map(k => local[c + k] - local[a + k]);
    const v = [0, 1, 2].map(k => local[d + k] - local[a + k]);
    const f = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    for (const q of [a, c, d]) for (let k = 0; k < 3; k++) normal[q + k] += f[k];
  }
  for (let i = 0; i < normal.length; i += 3) {
    const len = Math.hypot(normal[i], normal[i + 1], normal[i + 2]) || 1;
    for (let k = 0; k < 3; k++) normal[i + k] /= len;
  }
  const accessor = (type, array) => doc.createAccessor().setType(type).setArray(array).setBuffer(buffer);
  const material = doc
    .createMaterial(`${p.node}_mat`)
    .setBaseColorFactor([...p.color, 1])
    .setRoughnessFactor(0.55)
    .setMetallicFactor(0)
    .setDoubleSided(true);
  const Index = local.length / 3 < 65536 ? Uint16Array : Uint32Array;
  const prim = doc
    .createPrimitive()
    .setAttribute('POSITION', accessor('VEC3', local))
    .setAttribute('NORMAL', accessor('VEC3', normal))
    .setIndices(accessor('SCALAR', Index.from(p.indices)))
    .setMaterial(material);
  root.addChild(doc.createNode(p.node).setTranslation(pivot).setMesh(doc.createMesh(p.node).addPrimitive(prim)));
  total += p.indices.length / 3;
  console.log(p.node.padEnd(26), `${p.indices.length / 3} tris`, pivot.map(v => (v * 1000).toFixed(1)).join(', '), 'mm');
}
doc.getRoot().getAsset().copyright =
  'Adapted from the HuBMAP CCF 3D Reference Object Library (Visible Human Female), CC BY 4.0';
doc.getRoot().getAsset().generator = 'ar-organ-explorer scripts/build-hra-female-model.mjs';
await new NodeIO().write(OUT, doc);
console.log(`Wrote ${OUT}: ${total} triangles`);
