// C5 Muscular model (runtime id `muscular`). Nodes must match data/content.json →
// organs[muscular].parts[].node.
//
// Everything comes from BodyParts3D 4.0, so the model shares one frame (3.0 and 4.0 are offset by
// 10–25 mm in the trunk; see digestive.mjs). The 4.0 part_of set has no arm muscles, so the
// muscles are 4.0 'is_a' element files (isa_BP3D_4.0_obj_99.zip, same release: the 1,258 files
// both sets share have identical geometry). Pass the is_a OBJ folder as the 4.0 folder; it holds
// every part_of file too. Muscle file ids below are from isa_element_parts.txt.
//
// Scope: an upper-body study (trunk and both arms, no head or legs) with the muscles the lesson
// names (Muscular System.docx): biceps and triceps (How Muscles Work), the diaphragm and the
// muscles between the ribs (Function, item 5; "intercostal muscles" in the Summary) and the
// abdominal muscles (Function, item 3).
// - 4.0 has intercostal muscles for the body's left side only, so the right ribs are open and the
//   diaphragm shows through them.
// - 4.0 has no rectus abdominis, internal oblique or transversus abdominis. "Abdominal muscles" is
//   the left and right external oblique (whose files cover the front of the abdomen) and the linea
//   alba between them.
// - A pale, unlabelled `bones` node (rib cage, sternum, vertebral column, shoulder girdles, arm
//   bones, hip bones) shows where the muscles attach and that the biceps and triceps move the
//   forearm at the elbow. It has no content.json part, so it gets no label or chip and a tap on
//   it selects nothing.
// - Paired muscles have box centres on the midline, so their labels are anchored on one side with
//   `near` (BodyParts3D mm): biceps, triceps and abdominal muscles on the body's right, the
//   diaphragm on its right dome (seen through the open right ribs), the intercostals on the left.

export const name = 'muscular';
export const file = 'muscular-system.glb';

const BICEPS = [
  'FJ1478', 'FJ1478M', // long head of right / left biceps brachii
  'FJ1512', 'FJ1512M', // short head of right / left biceps brachii
];
const TRICEPS = [
  'FJ1479', 'FJ1479M', // long head of right / left triceps brachii
  'FJ1477', 'FJ1477M', // lateral head
  'FJ1480', 'FJ1480M', // medial head
];
const DIAPHRAGM = ['FJ3131'];
const INTERCOSTALS = [
  'FJ1451M', // external intercostal muscle (left side; 4.0 has no right-side file)
  'FJ1455M', // internal intercostal muscle (left)
];
const ABDOMINAL = [
  'FJ1452', 'FJ1452M', // right / left external oblique
  'FJ1448', // linea alba
];

// Bones, as in skeleton.mjs (part_of concepts).
const VERTEBRAL_COLUMN = 'FMA13478';
const RIB_CAGE = 'FMA7480'; // includes the sternum
const PECTORAL_GIRDLE = ['FMA24163', 'FMA24164'];
const FREE_UPPER_LIMB = ['FMA24880', 'FMA24881'];
const NOT_ARM_BONE = [
  'FMA13325', 'FMA13326', // cephalic veins
  'FMA22691', 'FMA22692', // brachial arteries
  'FMA22696', 'FMA22697', // deep brachial arteries
  'FMA22707', 'FMA22712', // right ulnar collateral arteries
  'FMA22909', 'FMA22910', // basilic veins
  'FMA22935', // right medial brachial vein
  'FMA37705', 'FMA37706', // anconeus muscles
  'FMA37669', // left brachialis muscle
  'FMA37666', // left coracobrachialis muscle
  'FMA40120', 'FMA40121', // flexor retinacula
];
const PELVIC_GIRDLE = ['FMA16582', 'FMA16583'];

export const parts = ({ of, minus }) => [
  {
    node: 'bones',
    color: [0.9, 0.88, 0.82],
    elements: [
      ...of(RIB_CAGE),
      ...of(VERTEBRAL_COLUMN),
      ...of(...PECTORAL_GIRDLE),
      ...minus(of(...FREE_UPPER_LIMB), of(...NOT_ARM_BONE)),
      ...of(...PELVIC_GIRDLE),
    ],
    targetTris: 17000,
  },
  {
    node: 'biceps',
    color: [0.82, 0.24, 0.22],
    elements: BICEPS,
    targetTris: 3200,
    anchor: { near: [-185, -105, 1180] },
  },
  {
    node: 'triceps',
    color: [0.6, 0.16, 0.2],
    elements: TRICEPS,
    targetTris: 3800,
    anchor: { near: [-215, -30, 1150] },
  },
  {
    node: 'diaphragm',
    color: [0.88, 0.45, 0.38],
    elements: DIAPHRAGM,
    targetTris: 3000,
    anchor: { near: [-80, -170, 1130] },
  },
  {
    node: 'intercostal_muscles',
    color: [0.74, 0.3, 0.32],
    elements: INTERCOSTALS,
    targetTris: 5500,
    anchor: { near: [125, -150, 1180] },
  },
  {
    node: 'abdominal_muscles',
    color: [0.78, 0.33, 0.28],
    elements: ABDOMINAL,
    targetTris: 5000,
    anchor: { near: [-70, -215, 920] },
  },
];
