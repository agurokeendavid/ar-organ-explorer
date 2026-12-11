// C2 Respiratory model (runtime id `lungs`). Nodes must match data/content.json →
// organs[lungs].parts[].node.
//
// 'FJ…' elements are BodyParts3D 4.0 part_of files; 'FMA…' are whole-organ meshes from
// BodyParts3D 3.0, because 4.0 only has the lungs' inner airway and vessel trees, not their
// outer surface. The larynx and throat are in neither set, so there is a gap between the nose
// and the windpipe.

export const name = 'lungs';
export const file = 'lungs.glb';

export const parts = ({ of }) => [
  // External nose: nasal bones and nasal cartilages.
  { node: 'nose', color: [0.93, 0.68, 0.6], elements: of('FMA59515'), targetTris: 3000 },
  { node: 'trachea', color: [0.88, 0.85, 0.76], elements: of('FMA7394'), targetTris: 2500 },
  // Right and left main bronchus.
  { node: 'bronchi', color: [0.82, 0.78, 0.7], elements: of('FMA7395', 'FMA7396'), targetTris: 3000 },
  // Upper, middle and lower lobes.
  { node: 'right_lung', color: [0.93, 0.58, 0.62], elements: ['FMA7333', 'FMA7383', 'FMA7337'], targetTris: 10000 },
  // Upper and lower lobes.
  { node: 'left_lung', color: [0.9, 0.52, 0.57], elements: ['FMA7370', 'FMA7371'], targetTris: 9000 },
  // The crura (the long tails down the spine) are cut off just below the lungs (z 1115 mm).
  {
    node: 'diaphragm',
    color: [0.7, 0.28, 0.28],
    elements: ['FMA13295'],
    targetTris: 7000,
    clipBelowZ: 1085,
    anchor: 'front',
  },
];
