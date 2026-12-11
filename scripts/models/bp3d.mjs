// Shared BodyParts3D → GLB builder for the C2–C6 organ models (see scripts/build-bp3d-model.mjs).
// heart.glb keeps its own script (scripts/build-heart-model.mjs), which this file follows.
//
// Source: BodyParts3D, (c) The Database Center for Life Science (DBCLS), CC BY-SA 2.1 Japan —
// https://dbarchive.biosciencedbc.jp/en/bodyparts3d/. Every GLB built here is an adaptation and
// is distributed under the same licence.
//
// Output convention (docs/04-ar-and-3d.md): Y-up, metres, origin at the bounding-box centre,
// anterior facing +Z, one mesh node per part named with the content.json `node` value. Each node
// sits at its label anchor and its vertices are stored relative to it.

import fs from 'node:fs';
import path from 'node:path';
import { Document, NodeIO } from '@gltf-transform/core';
import { weld, simplify } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';

/** FMA concept → element file ids, from partof_element_parts.txt. */
export function loadElements(elementListPath) {
  const map = new Map();
  for (const line of fs.readFileSync(elementListPath, 'utf8').split(/\r?\n/).slice(1)) {
    const [concept, , fj] = line.split('\t');
    if (!concept || !fj) continue;
    if (!map.has(concept)) map.set(concept, []);
    map.get(concept).push(fj.trim());
  }
  const of = (...concepts) => [...new Set(concepts.flatMap(c => map.get(c) ?? []))];
  const minus = (a, b) => {
    const drop = new Set(b);
    return a.filter(x => !drop.has(x));
  };
  return { of, minus };
}

// Element ids: 'FJ…' files come from the 4.0 part_of set, 'FMA…' files from the 3.0 set
// (which still has whole-organ meshes such as the lung lobes). Both share one coordinate frame.
function readObj(objDirs, id) {
  const dir = id.startsWith('FMA') ? objDirs.v3 : objDirs.v4;
  if (!dir) throw new Error(`${id} needs the BodyParts3D ${id.startsWith('FMA') ? '3.0' : '4.0'} OBJ folder`);
  const file = path.join(dir, `${id}.obj`);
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

export function bounds(positions) {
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

// BodyParts3D axes (mm): +X = body's left, -Y = anterior, +Z = superior.
// glTF axes (m): +X = viewer's right (body's left in a front view), +Y = up, +Z = anterior.
// The swap (y,z)→(z,-y) is a proper rotation, so triangle winding is preserved.
const toGltf = (x, y, z) => [x / 1000, z / 1000, -y / 1000];

/**
 * parts: [{ node, color: [r,g,b], elements: [FJ…|FMA…], targetTris?, clipBelowZ?, anchor?: 'centre' | 'front' | { near: [x,y,z] } }]
 *   targetTris — simplify the part to about this many triangles (default: keep, light cleanup)
 *   clipBelowZ — drop triangles below this BodyParts3D height (mm), e.g. the diaphragm's crura
 *   anchor     — where the node origin (label anchor) goes: the part's bounding-box centre
 *                (default), or the front-most surface point near its centre, for shell-shaped
 *                parts whose box centre lies outside them (e.g. the diaphragm dome), or the part's
 *                vertex nearest a BodyParts3D point (mm), for a frame-shaped part whose centre and
 *                front lie on another organ (e.g. the large intestine around the small intestine).
 */
export async function buildModel({ name, parts, objDirs, outPath, generator, inspect = false }) {
  const built = [];
  for (const part of parts) {
    const positions = [];
    const indices = [];
    const used = [];
    for (const fj of part.elements) {
      const mesh = readObj(objDirs, fj);
      if (!mesh) continue;
      let tri = mesh.indices;
      if (part.clipBelowZ !== undefined) {
        // Keep triangles whose lowest corner is at or above this height (BodyParts3D z, mm).
        const kept = [];
        for (let i = 0; i < tri.length; i += 3) {
          const zs = [0, 1, 2].map(k => mesh.positions[tri[i + k] * 3 + 2]);
          if (Math.min(...zs) >= part.clipBelowZ) kept.push(tri[i], tri[i + 1], tri[i + 2]);
        }
        tri = kept;
      }
      // Compact to the referenced vertices so clipped-away geometry doesn't affect bounds.
      const remap = new Map();
      for (const i of tri) {
        if (!remap.has(i)) {
          remap.set(i, positions.length / 3);
          positions.push(mesh.positions[i * 3], mesh.positions[i * 3 + 1], mesh.positions[i * 3 + 2]);
        }
        indices.push(remap.get(i));
      }
      if (tri.length) used.push(fj);
    }
    if (positions.length === 0) throw new Error(`no geometry for ${part.node}`);
    built.push({ ...part, positions, indices, used });
  }

  const all = bounds(built.flatMap(p => p.positions));
  const centre = all.min.map((v, k) => (v + all.max[k]) / 2);

  if (inspect) {
    const size = all.max.map((v, k) => (v - all.min[k]).toFixed(0));
    console.log(`overall size (mm, BP3D x/y/z): ${size.join(' × ')}`);
    for (const p of built) {
      const b = bounds(p.positions);
      const c = b.min.map((v, k) => ((v + b.max[k]) / 2 - centre[k]).toFixed(0));
      console.log(p.node.padEnd(18), `tris=${p.indices.length / 3}`.padEnd(12), `files=${p.used.length}`.padEnd(10), `centre(mm)=${c.join(',')}`);
    }
    return;
  }

  const doc = new Document();
  const buffer = doc.createBuffer();
  const scene = doc.createScene(name);
  const root = doc.createNode(name);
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
    const pb = bounds(out);
    let pivot = pb.min.map((v, k) => (v + pb.max[k]) / 2);
    if (p.anchor === 'front') {
      // Front-most vertex within the middle third of the part's width and height.
      const w = (pb.max[0] - pb.min[0]) / 6;
      const h = (pb.max[1] - pb.min[1]) / 3;
      let best = null;
      for (let i = 0; i < out.length; i += 3) {
        if (Math.abs(out[i] - pivot[0]) > w || Math.abs(out[i + 1] - pivot[1]) > h) continue;
        if (!best || out[i + 2] > best[2]) best = [out[i], out[i + 1], out[i + 2]];
      }
      if (best) pivot = best;
    } else if (p.anchor?.near) {
      const [tx, ty, tz] = toGltf(...p.anchor.near.map((v, k) => v - centre[k]));
      let bestD = Infinity;
      for (let i = 0; i < out.length; i += 3) {
        const dist = (out[i] - tx) ** 2 + (out[i + 1] - ty) ** 2 + (out[i + 2] - tz) ** 2;
        if (dist < bestD) {
          bestD = dist;
          pivot = [out[i], out[i + 1], out[i + 2]];
        }
      }
    }
    for (let i = 0; i < out.length; i += 3) {
      out[i] -= pivot[0];
      out[i + 1] -= pivot[1];
      out[i + 2] -= pivot[2];
    }
    const position = doc.createAccessor().setType('VEC3').setArray(out).setBuffer(buffer);
    const index = doc.createAccessor().setType('SCALAR').setArray(new Uint32Array(p.indices)).setBuffer(buffer);
    const material = doc
      .createMaterial(`${p.node}_mat`)
      .setBaseColorFactor([...p.color, 1])
      .setRoughnessFactor(0.55)
      .setMetallicFactor(0)
      .setDoubleSided(true);
    const prim = doc.createPrimitive().setAttribute('POSITION', position).setIndices(index).setMaterial(material);
    const mesh = doc.createMesh(p.node).addPrimitive(prim);
    const node = doc.createNode(p.node).setTranslation(pivot).setMesh(mesh);
    node.setExtras({ targetTris: p.targetTris ?? null });
    root.addChild(node);
  }

  await MeshoptSimplifier.ready;
  await doc.transform(weld());
  // Per-part simplification to the part's triangle budget.
  for (const node of root.listChildren()) {
    const target = node.getExtras().targetTris;
    node.setExtras({});
    const prim = node.getMesh().listPrimitives()[0];
    const tris = prim.getIndices().getCount() / 3;
    const ratio = target ? Math.min(1, target / tris) : 1;
    const part = new Document();
    // simplify() works on a whole document, so run it on a throwaway copy of this primitive.
    const pBuf = part.createBuffer();
    const pos = part.createAccessor().setType('VEC3').setArray(prim.getAttribute('POSITION').getArray().slice()).setBuffer(pBuf);
    const idx = part.createAccessor().setType('SCALAR').setArray(prim.getIndices().getArray().slice()).setBuffer(pBuf);
    const pPrim = part.createPrimitive().setAttribute('POSITION', pos).setIndices(idx);
    part.createScene().addChild(part.createNode().setMesh(part.createMesh().addPrimitive(pPrim)));
    await part.transform(simplify({ simplifier: MeshoptSimplifier, ratio, error: target ? 0.02 : 0.0005 }));
    prim.getAttribute('POSITION').setArray(pPrim.getAttribute('POSITION').getArray());
    prim.getIndices().setArray(pPrim.getIndices().getArray());
  }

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
      const count = prim.getAttribute('POSITION').getCount();
      if (count < 65536) prim.getIndices().setArray(new Uint16Array(idx));
    }
  }
  // Drop accessors orphaned by the swaps above.
  for (const acc of doc.getRoot().listAccessors()) if (acc.listParents().length <= 1) acc.dispose();

  let tris = 0;
  const report = [];
  for (const node of root.listChildren()) {
    const t = node.getMesh().listPrimitives()[0].getIndices().getCount() / 3;
    tris += t;
    report.push(`  ${node.getName()}: ${t} tris`);
  }
  doc.getRoot().getAsset().copyright =
    'Adapted from BodyParts3D, (c) The Database Center for Life Science, CC BY-SA 2.1 JP';
  doc.getRoot().getAsset().generator = generator;
  await new NodeIO().write(outPath, doc);
  const size = fs.statSync(outPath).size;
  console.log(`wrote ${outPath}: ${tris} triangles, ${(size / 1024).toFixed(0)} KB`);
  console.log(report.join('\n'));
  for (const p of built) console.log(`  ${p.node} ← ${p.used.length} BodyParts3D files`);
}
