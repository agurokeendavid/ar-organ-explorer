// Printed AR cards (README → Approved direction: "AR Scanner"). Each card is a picture of the
// app's own 3D model; the app tracks the card image with ARCore Augmented Images and shows that
// organ on it. The card PNGs and the printable PDF come from scripts/build-ar-cards.mjs.
//
// A card exists only for a model that is final (README: "AR cards must be rendered from the
// final models"). Today that is the C1 heart, the C2 lungs, the C3 digestive system, the C4 skeleton, the C5 muscular system and the C6 reproductive system (one card each for male and female). A card whose topic isn't published yet shows
// "coming soon" instead of a placeholder model.
//
// Add new cards at the end: the position seeds the card's border shapes, so inserting one would
// change the later cards and the ones already printed would stop matching.

/** Printed width of every card image, metres. ARCore uses it to size and place the anchor. */
export const CARD_WIDTH_M = 0.08;

export type ArCard = {
  /** Tracking-target name registered with ViroARTrackingTargets. */
  target: string;
  organId: string;
  /** Model view the card shows, for an organ with several (Organ.views). */
  view?: string;
};

export const AR_CARDS: readonly ArCard[] = [
  { target: 'card_heart', organId: 'heart' },
  { target: 'card_lungs', organId: 'lungs' },
  { target: 'card_digestive', organId: 'digestive' },
  { target: 'card_skeleton', organId: 'skeleton' },
  { target: 'card_muscular', organId: 'muscular' },
  { target: 'card_reproductive_male', organId: 'reproductive', view: 'male' },
  { target: 'card_reproductive_female', organId: 'reproductive', view: 'female' },
];

export type CardMatch =
  | { kind: 'organ'; organId: string; target: string; view?: string }
  | { kind: 'comingSoon'; organId: string }
  | { kind: 'unknown' };

/** What a recognised card should do, given which topics are published. */
export function cardForTarget(
  target: string,
  publishedOrganIds: ReadonlySet<string>,
  cards: readonly ArCard[] = AR_CARDS,
): CardMatch {
  const card = cards.find(c => c.target === target);
  if (!card) return { kind: 'unknown' };
  return publishedOrganIds.has(card.organId)
    ? { kind: 'organ', organId: card.organId, target: card.target, view: card.view }
    : { kind: 'comingSoon', organId: card.organId };
}

/** The card for an organ, if one has been made. */
export function cardForOrgan(organId: string, cards: readonly ArCard[] = AR_CARDS): ArCard | undefined {
  return cards.find(c => c.organId === organId);
}

/**
 * Whether an image anchor update means the card is in the camera view. ARCore keeps reporting
 * an image at its last known pose after it leaves the view; only full tracking counts.
 * Viro passes ARCore's TrackingMethod through as a string (or omits it on older builds).
 */
export function isCardInView(trackingMethod: string | undefined): boolean {
  if (!trackingMethod) return true;
  const m = trackingMethod.toLowerCase().replace(/[^a-z]/g, '');
  if (m.includes('last') || m.includes('not') || m === 'none') return false;
  return true;
}
