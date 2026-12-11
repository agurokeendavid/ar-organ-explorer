// C4 Skeletal model (runtime id `skeleton`). Nodes must match data/content.json →
// organs[skeleton].parts[].node.
//
// Every bone comes from the BodyParts3D 4.0 part_of set ('FJ…' files), so the whole skeleton
// shares one frame (3.0 and 4.0 are offset by 10–25 mm in the trunk; see digestive.mjs). The
// parts follow the source's two divisions (Skeletal System.docx › Two Main Divisions of the Human
// Skeleton): skull, vertebral column, rib cage and sternum (axial); shoulder girdle, arms and
// hands, pelvic girdle, legs and feet (appendicular).
// - 4.0 has no coccyx; the vertebral column ends at the sacrum and includes the intervertebral
//   disks, which 4.0 files under the vertebral column.
// - The skull leaves out the eyes, lacrimal glands and hyoid bone that 4.0 files under it.
// - The arms leave out the vessels, muscles (anconeus; left brachialis and coracobrachialis) and
//   the flexor retinaculum that 4.0 files under the free upper limb.
// - A whole skeleton is several hundred thousand triangles, so each part has a budget that
//   keeps the total under 40k (docs/04-ar-and-3d.md). The skull gets the most detail.
// - Paired parts (girdles, limbs) and the ring-shaped rib cage have box centres on another bone,
//   so their labels are anchored on one side with `near` (BodyParts3D mm).

export const name = 'skeleton';
export const file = 'skeleton.glb';

const SKULL = 'FMA46565';
const NOT_SKULL = [
  'FMA52749', // hyoid bone
  'FMA58082', // anterior chamber of left eyeball
  'FMA58236', 'FMA58237', // irises
  'FMA58239', 'FMA58240', // corneas
  'FMA58242', 'FMA58243', // lenses
  'FMA58271', 'FMA58272', // sclerae
  'FMA58299', 'FMA58300', // choroids
  'FMA58828', 'FMA58829', // vitreous bodies
  'FMA58839', 'FMA58840', // suspensory ligaments of the lenses
  'FMA59102', 'FMA59103', // lacrimal glands
];
const VERTEBRAL_COLUMN = 'FMA13478';
const RIB_CAGE = 'FMA7480';
const STERNUM = 'FMA7485';
const PECTORAL_GIRDLE = ['FMA24163', 'FMA24164']; // right and left clavicle + scapula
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
const PELVIC_GIRDLE = ['FMA16582', 'FMA16583']; // right and left hip bone
const FREE_LOWER_LIMB = ['FMA24882', 'FMA24883'];

const BONE = [0.93, 0.89, 0.8];

export const parts = ({ of, minus }) => [
  { node: 'skull', color: BONE, elements: minus(of(SKULL), of(...NOT_SKULL)), targetTris: 9000 },
  {
    node: 'vertebral_column',
    color: [0.9, 0.84, 0.72],
    elements: of(VERTEBRAL_COLUMN),
    targetTris: 6000,
    anchor: { near: [0, -60, 1000] },
  },
  {
    node: 'rib_cage',
    color: [0.95, 0.9, 0.78],
    elements: minus(of(RIB_CAGE), of(STERNUM)),
    targetTris: 6000,
    anchor: { near: [95, -175, 1160] },
  },
  { node: 'sternum', color: [0.88, 0.82, 0.7], elements: of(STERNUM), targetTris: 800 },
  {
    node: 'shoulder_girdle',
    color: [0.86, 0.8, 0.68],
    elements: of(...PECTORAL_GIRDLE),
    targetTris: 2400,
    anchor: { near: [-90, -140, 1345] },
  },
  {
    node: 'arms_hands',
    color: BONE,
    elements: minus(of(...FREE_UPPER_LIMB), of(...NOT_ARM_BONE)),
    targetTris: 6500,
    anchor: { near: [-200, -80, 1150] },
  },
  {
    node: 'pelvic_girdle',
    color: [0.88, 0.82, 0.7],
    elements: of(...PELVIC_GIRDLE),
    targetTris: 2000,
    anchor: { near: [-115, -110, 880] },
  },
  {
    node: 'legs_feet',
    color: BONE,
    elements: of(...FREE_LOWER_LIMB),
    targetTris: 7000,
    anchor: { near: [90, -60, 600] },
  },
];
