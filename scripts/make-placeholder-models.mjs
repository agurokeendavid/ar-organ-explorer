// Generates PLACEHOLDER organ models into assets/models/*.glb.
//
// These are not anatomy: each model is a translucent "body" ellipsoid plus one
// small sphere per part, and each sphere's glTF node is named after the
// `node` value in data/content.json. That proves the viewer's node-based
// label + picking logic end to end until real models are supplied.
//
// Each model uses a deliberately different overall size (cm-scale to
// metre-scale) so the bounding-box normalization is exercised too.
//
// Usage: node scripts/make-placeholder-models.mjs
// Replace any output file with a real GLB that has the same node names.

import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const content = JSON.parse(readFileSync(join(root, 'data/content.json'), 'utf8'));
const outDir = join(root, 'assets/models');
mkdirSync(outDir, { recursive: true });

// Placeholder layout per organ, in the model's own units. `body` is the
// ellipsoid radii; `parts` maps a content.json node name to [x, y, z, radius].
const layouts = {
  heart: {
    unit: 0.01, // centimetres
    color: [0.85, 0.35, 0.35],
    body: [6, 7, 5],
    parts: {
      right_atrium: [-3.5, 3, 2.5, 1.8],
      right_ventricle: [-2.5, -2.5, 3, 2.2],
      left_atrium: [3.5, 3, 1.5, 1.8],
      left_ventricle: [2.5, -2.5, 2.5, 2.4],
      aorta: [0.5, 7.5, 0, 1.5],
    },
  },
  lungs: {
    unit: 0.01,
    color: [0.9, 0.6, 0.65],
    body: [12, 13, 7],
    parts: {
      trachea: [0, 14, 0, 1.6],
      bronchi: [0, 8, 1, 1.8],
      alveoli: [-7, 0, 4, 2.4],
      diaphragm: [0, -13, 0, 3],
    },
  },
  digestive: {
    unit: 1, // metres
    color: [0.85, 0.6, 0.4],
    body: [0.14, 0.22, 0.08],
    parts: {
      oesophagus: [0, 0.22, 0, 0.025],
      stomach: [0.07, 0.1, 0.04, 0.04],
      liver: [-0.07, 0.11, 0.04, 0.045],
      small_intestine: [0, -0.06, 0.06, 0.045],
      large_intestine: [0.1, -0.12, 0.04, 0.04],
    },
  },
  brain: {
    unit: 0.001, // millimetres
    color: [0.9, 0.7, 0.75],
    body: [70, 55, 85],
    parts: {
      cerebrum: [0, 35, 20, 22],
      cerebellum: [0, -25, -55, 18],
      brain_stem: [0, -45, -15, 12],
      spinal_cord: [0, -80, -20, 9],
    },
  },
  kidneys: {
    unit: 0.01,
    color: [0.7, 0.4, 0.4],
    body: [10, 14, 4],
    parts: {
      left_kidney: [5.5, 6, 1.5, 3],
      right_kidney: [-5.5, 5, 1.5, 3],
      ureter: [3, -3, 2, 1.2],
      bladder: [0, -12, 2, 3.2],
    },
  },
  skeleton: {
    unit: 1,
    color: [0.92, 0.9, 0.82],
    body: [0.22, 0.85, 0.12],
    parts: {
      skull: [0, 0.78, 0, 0.1],
      ribs: [0, 0.38, 0.04, 0.12],
      spine: [0, 0.15, -0.06, 0.06],
      pelvis: [0, -0.05, 0, 0.11],
      femur: [0.1, -0.42, 0, 0.07],
    },
  },
};

// --- geometry: one shared low-poly unit UV sphere --------------------------
function unitSphere(rings = 14, segments = 20) {
  const pos = [];
  const nrm = [];
  const idx = [];
  for (let r = 0; r <= rings; r++) {
    const phi = (r / rings) * Math.PI;
    for (let s = 0; s <= segments; s++) {
      const theta = (s / segments) * Math.PI * 2;
      const x = Math.sin(phi) * Math.cos(theta);
      const y = Math.cos(phi);
      const z = Math.sin(phi) * Math.sin(theta);
      pos.push(x, y, z);
      nrm.push(x, y, z);
    }
  }
  const row = segments + 1;
  for (let r = 0; r < rings; r++) {
    for (let s = 0; s < segments; s++) {
      const a = r * row + s;
      const b = a + row;
      idx.push(a, a + 1, b, b, a + 1, b + 1);
    }
  }
  return { pos: new Float32Array(pos), nrm: new Float32Array(nrm), idx: new Uint16Array(idx) };
}

const partPalette = [
  [0.18, 0.37, 0.82],
  [0.85, 0.51, 0.17],
  [0.18, 0.56, 0.36],
  [0.6, 0.3, 0.75],
  [0.1, 0.6, 0.7],
];

function pad4(buf, fill = 0) {
  const rem = buf.length % 4;
  if (rem === 0) return buf;
  return Buffer.concat([buf, Buffer.alloc(4 - rem, fill)]);
}

function buildGlb(organ, layout) {
  const sphere = unitSphere();
  const posBuf = Buffer.from(sphere.pos.buffer);
  const nrmBuf = Buffer.from(sphere.nrm.buffer);
  const idxBuf = pad4(Buffer.from(sphere.idx.buffer));
  const bin = Buffer.concat([posBuf, nrmBuf, idxBuf]);
  const vertexCount = sphere.pos.length / 3;

  const materials = [
    {
      name: `${organ.id}_body`,
      pbrMetallicRoughness: {
        baseColorFactor: [...layout.color, 0.45],
        metallicFactor: 0,
        roughnessFactor: 0.7,
      },
      alphaMode: 'BLEND',
    },
  ];
  const meshes = [
    { name: `${organ.id}_body`, primitives: [{ attributes: { POSITION: 0, NORMAL: 1 }, indices: 2, material: 0 }] },
  ];
  const u = layout.unit;
  const nodes = [
    { name: `${organ.id}_root`, children: [] },
    { name: `${organ.id}_body`, mesh: 0, scale: layout.body.map(v => v * u) },
  ];
  nodes[0].children.push(1);

  organ.parts.forEach((part, i) => {
    if (!part.node) return;
    const spec = layout.parts[part.node];
    if (!spec) throw new Error(`No placeholder layout for ${organ.id}.${part.node}`);
    const [x, y, z, r] = spec;
    materials.push({
      name: part.node,
      pbrMetallicRoughness: {
        baseColorFactor: [...partPalette[i % partPalette.length], 1],
        metallicFactor: 0,
        roughnessFactor: 0.5,
      },
    });
    meshes.push({
      name: part.node,
      primitives: [{ attributes: { POSITION: 0, NORMAL: 1 }, indices: 2, material: materials.length - 1 }],
    });
    nodes.push({
      name: part.node,
      mesh: meshes.length - 1,
      translation: [x * u, y * u, z * u],
      scale: [r * u, r * u, r * u],
    });
    nodes[0].children.push(nodes.length - 1);
  });

  const gltf = {
    asset: { version: '2.0', generator: 'ar-organ-explorer placeholder' },
    extras: { placeholder: true },
    scene: 0,
    scenes: [{ nodes: [0] }],
    nodes,
    meshes,
    materials,
    buffers: [{ byteLength: bin.length }],
    bufferViews: [
      { buffer: 0, byteOffset: 0, byteLength: posBuf.length, target: 34962 },
      { buffer: 0, byteOffset: posBuf.length, byteLength: nrmBuf.length, target: 34962 },
      { buffer: 0, byteOffset: posBuf.length + nrmBuf.length, byteLength: sphere.idx.byteLength, target: 34963 },
    ],
    accessors: [
      { bufferView: 0, componentType: 5126, count: vertexCount, type: 'VEC3', min: [-1, -1, -1], max: [1, 1, 1] },
      { bufferView: 1, componentType: 5126, count: vertexCount, type: 'VEC3' },
      { bufferView: 2, componentType: 5123, count: sphere.idx.length, type: 'SCALAR' },
    ],
  };

  const json = pad4(Buffer.from(JSON.stringify(gltf), 'utf8'), 0x20);
  const header = Buffer.alloc(12);
  header.writeUInt32LE(0x46546c67, 0); // 'glTF'
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(12 + 8 + json.length + 8 + bin.length, 8);
  const jsonHead = Buffer.alloc(8);
  jsonHead.writeUInt32LE(json.length, 0);
  jsonHead.writeUInt32LE(0x4e4f534a, 4); // 'JSON'
  const binHead = Buffer.alloc(8);
  binHead.writeUInt32LE(bin.length, 0);
  binHead.writeUInt32LE(0x004e4942, 4); // 'BIN\0'
  return Buffer.concat([header, jsonHead, json, binHead, bin]);
}

for (const organ of content.organs) {
  const layout = layouts[organ.id];
  if (!layout) throw new Error(`No placeholder layout for organ ${organ.id}`);
  const file = join(outDir, organ.model);
  writeFileSync(file, buildGlb(organ, layout));
  console.log(`wrote ${organ.model}`);
}
