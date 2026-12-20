// Still pictures of the organs, keyed by organ id. Each is rendered from that organ's own GLB
// (scripts/artwork/render-organ.html), so it shows the same organ as the 3D viewer and carries
// the same licence (heart, lungs, digestive, skeleton, muscular, reproductive: BodyParts3D © DBCLS, CC BY-SA 2.1 JP;
// reproductive:female: HuBMAP Human Reference Atlas, CC BY 4.0). Organs without a reviewed
// model have no picture.
const images: Record<string, number> = {
  heart: require('../../../assets/images/heart.png'),
  lungs: require('../../../assets/images/lungs.png'),
  digestive: require('../../../assets/images/digestive.png'),
  skeleton: require('../../../assets/images/skeleton.png'),
  muscular: require('../../../assets/images/muscular.png'),
  reproductive: require('../../../assets/images/reproductive.png'),
  'reproductive:female': require('../../../assets/images/reproductive-female.png'),
};

/**
 * What a screen reader says for an organ's picture. The Circulatory picture shows only the heart;
 * the others show the whole system.
 */
export function getOrganImageLabel(
  organ: { id: string; name: string; views?: readonly { id: string; label: string }[] },
  view?: string,
): string {
  const viewLabel = (organ.views?.find(v => v.id === view) ?? organ.views?.[0])?.label.toLowerCase();
  const name = organ.id === 'heart' ? 'heart' : organ.name.toLowerCase();
  const subject = viewLabel ? `${viewLabel} ${name}` : name;
  return `3D model of the ${subject}`;
}

/** The picture of one of the organ's views (`<organId>:<view>`), or of the organ itself. */
export function getOrganImage(organId: string, view?: string): number | undefined {
  return images[`${organId}:${view}`] ?? images[organId];
}
