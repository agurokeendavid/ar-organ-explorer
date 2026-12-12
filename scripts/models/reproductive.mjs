// C6 Reproductive model (runtime id `reproductive`). Nodes must match data/content.json →
// organs[reproductive].parts[].node. HIDDEN from pupils until a teacher approves the topic
// (docs/decisions.md → "C6 Reproductive stays hidden until a teacher approves").
//
// Everything comes from BodyParts3D 4.0 ('is_a' OBJ set, the same release and frame as the
// part_of set; see muscular.mjs). File ids are from isa_element_parts.txt, chosen one by one, so
// no unexpected structure is included.
//
// Scope: the MALE structures only, as isolated organs (no body, skin, bones or hair). BodyParts3D
// is built from one adult male and has no female reproductive organs, no sperm duct (vas
// deferens) and no scrotum mesh, so:
// - the female view the brief asks for is blocked until a freely licensed female mesh or a
//   teacher-supplied model is available (docs/content-delivery/06-reproductive.md);
// - "Sperm Duct (Vas Deferens)" and "Scrotum" have no node and no label.
// Labelled: testes, epididymis, urethra, penis, seminal vesicles, prostate gland (the source's
// part terms, Reproductive System.docx). Left out on purpose: the dorsal arteries and veins of the
// penis, the testicular arteries and veins, and pubic hair (FJ2815).
// - A pale, unlabelled `urinary_bladder` node shows where the urethra starts ("The urethra is a
//   tube that carries urine from the urinary bladder out of the body."). It has no content.json
//   part, so it gets no label or chip and a tap on it selects nothing.
// - Paired organs have box centres on the midline, so their labels are anchored on one side with
//   `near` (BodyParts3D mm): testes on the body's right, epididymis on the left, seminal vesicles
//   on the right.

export const name = 'reproductive';
export const file = 'reproductive-system.glb';

export const parts = () => [
  {
    node: 'urinary_bladder',
    color: [0.88, 0.85, 0.8],
    elements: ['FJ3149'], // urinary bladder (FMA15900)
    targetTris: 3000,
  },
  {
    node: 'testes',
    color: [0.86, 0.62, 0.52],
    elements: ['FJ3142', 'FJ3138'], // right / left testis (FMA7211 / 7212)
    targetTris: 3000,
    anchor: { near: [-21, -160, 704] },
  },
  {
    node: 'epididymis',
    color: [0.66, 0.42, 0.5],
    elements: ['FJ3141', 'FJ3136'], // right / left epididymis (FMA18256 / 18257)
    targetTris: 2500,
    anchor: { near: [18, -150, 714] },
  },
  {
    node: 'urethra',
    color: [0.95, 0.78, 0.3],
    elements: ['FJ3148'], // urethra (FMA19667)
    targetTris: 2000,
    anchor: { near: [0, -140, 740] },
  },
  {
    node: 'penis',
    color: [0.8, 0.55, 0.5],
    elements: [
      'FJ3132', // corpus cavernosum of penis (FMA19618)
      'FJ3133', // corpus spongiosum of penis (FMA19617)
      'FJ3134', // glans penis (FMA18247)
    ],
    targetTris: 6000,
    anchor: 'front',
  },
  {
    node: 'seminal_vesicles',
    color: [0.55, 0.62, 0.8],
    elements: ['FJ3143', 'FJ3137'], // right / left seminal vesicle (FMA19387 / 19388)
    targetTris: 3000,
    anchor: { near: [-20, -66, 805] },
  },
  {
    node: 'prostate_gland',
    color: [0.5, 0.72, 0.62],
    elements: ['FJ3139'], // prostate (FMA9600)
    targetTris: 2500,
    anchor: { near: [0, -90, 782] },
  },
];
