// C3 Digestive model (runtime id `digestive`). Nodes must match data/content.json →
// organs[digestive].parts[].node.
//
// 'FJ…' elements are BodyParts3D 4.0 part_of files; 'FMA…' are whole-organ meshes from
// BodyParts3D 3.0.
// - The mouth comes from 4.0 only (gums, tongue and the submandibular salivary glands). The
//   teeth exist only in 3.0, and 3.0's head sits about 10 mm off 4.0's, so they are left out
//   rather than floating beside the gums.
// - Every trunk organ comes from 3.0, so they share one frame: 4.0's versions sit 10–25 mm
//   lower than 3.0's (which would push the gallbladder out of the liver), and 4.0 splits the
//   liver, small intestine and large intestine into many segment, wall and vessel files.
// - The throat (pharynx) is in neither set, so there is a gap between the mouth and the gullet,
//   which hides the small offset between the two releases.

export const name = 'digestive';
export const file = 'digestive-system.glb';

export const parts = () => [
  // Upper and lower gums, tongue, right and left submandibular glands.
  {
    node: 'mouth',
    color: [0.9, 0.52, 0.55],
    elements: ['FJ1252', 'FJ1253', 'FJ2761', 'FJ2766', 'FJ2768'],
    targetTris: 3000,
  },
  { node: 'esophagus', color: [0.86, 0.6, 0.5], elements: ['FMA7131'], targetTris: 1500 },
  { node: 'stomach', color: [0.93, 0.6, 0.47], elements: ['FMA7148'], targetTris: 3500 },
  // Duodenum, jejunum and ileum.
  {
    node: 'small_intestine',
    color: [0.97, 0.76, 0.6],
    elements: ['FMA7206', 'FMA7207', 'FMA7208'],
    targetTris: 12000,
  },
  // Colon, appendix and rectum. The label sits on the front of the ascending colon (body's
  // right), because the frame's centre and front-middle are covered by the small intestine.
  {
    node: 'large_intestine',
    color: [0.8, 0.48, 0.42],
    elements: ['FMA14543nsn', 'FMA14542', 'FMA14544'],
    targetTris: 9000,
    anchor: { near: [-95, -200, 960] },
  },
  { node: 'liver', color: [0.58, 0.24, 0.22], elements: ['FMA7197'], targetTris: 3900 },
  { node: 'gallbladder', color: [0.42, 0.64, 0.36], elements: ['FMA7202'], targetTris: 1200 },
  { node: 'pancreas', color: [0.95, 0.8, 0.5], elements: ['FMA7198nsn'], targetTris: 2500 },
];
