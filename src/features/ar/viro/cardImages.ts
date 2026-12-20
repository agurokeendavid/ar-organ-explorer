// Card images the app tracks, keyed by AR_CARDS target. Each one is the exact picture printed in
// docs/ar-cards/body-explorer-ar-cards.pdf (both come from scripts/build-ar-cards.mjs).
// Metro needs static requires, so every card is listed here.

export const cardImages: Record<string, number | undefined> = {
  card_heart: require('../../../../assets/ar-cards/card_heart.png'),
  card_lungs: require('../../../../assets/ar-cards/card_lungs.png'),
  card_digestive: require('../../../../assets/ar-cards/card_digestive.png'),
  card_skeleton: require('../../../../assets/ar-cards/card_skeleton.png'),
  card_muscular: require('../../../../assets/ar-cards/card_muscular.png'),
  card_reproductive_male: require('../../../../assets/ar-cards/card_reproductive_male.png'),
  card_reproductive_female: require('../../../../assets/ar-cards/card_reproductive_female.png'),
};
