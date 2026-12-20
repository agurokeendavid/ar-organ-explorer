// Still pictures of the organs, keyed by organ id. Each is rendered from that organ's own GLB
// (scripts/artwork/render-organ.html), so it shows the same organ as the 3D viewer and carries
// the same licence (heart, lungs, digestive, skeleton, muscular, reproductive: BodyParts3D © DBCLS, CC BY-SA 2.1 JP). Organs without a reviewed
// model have no picture.
const images: Record<string, number> = {
  heart: require('../../../assets/images/heart.png'),
  lungs: require('../../../assets/images/lungs.png'),
  digestive: require('../../../assets/images/digestive.png'),
  skeleton: require('../../../assets/images/skeleton.png'),
  muscular: require('../../../assets/images/muscular.png'),
  // Reproductive (C6) is hidden from pupils until a teacher approves it; the picture is only
  // shown on screens that list published topics.
  reproductive: require('../../../assets/images/reproductive.png'),
};

/**
 * What a screen reader says for an organ's picture. The Circulatory picture shows only the heart;
 * the others show the whole system.
 */
export function getOrganImageLabel(organ: { id: string; name: string }): string {
  const subject = organ.id === 'heart' ? 'heart' : organ.name.toLowerCase();
  return `3D model of the ${subject}`;
}

export function getOrganImage(organId: string): number | undefined {
  return images[organId];
}
