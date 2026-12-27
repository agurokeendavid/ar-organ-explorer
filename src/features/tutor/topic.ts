import { content } from '../../data/content';
import { keywords } from './matcher';

// In-app topic check before a question is sent to ChatGPT (docs/06-ai-tutor.md). A question goes
// online only if it has at least one human-body or health word. It is a cheap first filter that
// costs no quota; the model's about_human_body decision is the second filter (remote.ts).
// Words are compared after keywords() (lower case, plurals made singular), so list singulars.

// prettier-ignore
const BODY_WORDS = `
  body human anatomy organ system cell tissue part health healthy science
  heart blood vein artery capillary pulse heartbeat beat pump circulation circulatory vessel
  aorta atrium atria ventricle valve plasma platelet vena cava
  oxygen carbon dioxide breath breathe breathing lung air airway windpipe trachea bronchus
  bronchi alveolus alveoli diaphragm respiration respiratory nose nostril mouth throat
  stomach intestine gut digest digestion digestive food eat eating chew swallow saliva tooth
  teeth tongue esophagus oesophagus liver pancreas gallbladder bile colon rectum anus poop
  poo vomit burp hungry hunger thirst thirsty nutrient vitamin protein
  brain nerve neuron spinal cord spine think thinking memory sleep dream sense smell taste
  touch hear hearing ear eye vision sight skin hair nail
  bone skeleton skeletal skull rib joint cartilage ligament tendon marrow calcium fracture
  muscle muscular move movement walk run exercise stretch flex bicep biceps tricep triceps
  kidney bladder urine pee wee
  reproduction reproductive puberty baby babies egg sperm ovary uterus womb testis testicle
  penis vagina hormone pregnant pregnancy born birth grow growth growing
  sneeze sneezing cough coughing yawn yawning hiccup hiccups fever germ sick cold sweat shiver
  heal healing wound scab bruise blister cramp ache pain hurt injury allergy
`;

let vocabulary: Set<string> | null = null;

/** Hand list plus the names the lessons already use: organs, systems, parts, key words. */
function getVocabulary(): Set<string> {
  if (vocabulary) return vocabulary;
  const words = new Set<string>(keywords(BODY_WORDS));
  const add = (text: string) => keywords(text).forEach(w => words.add(w));
  for (const organ of content.organs) {
    add(`${organ.name} ${organ.system}`);
    organ.parts.forEach(part => add(part.name));
    organ.views?.forEach(view => view.parts?.forEach(part => add(part.name)));
  }
  for (const sections of Object.values(content.sections)) {
    sections.forEach(section => add(section.keyword));
  }
  vocabulary = words;
  return words;
}

/** True when the question mentions at least one human-body or health word. */
export function isBodyQuestion(question: string): boolean {
  const vocab = getVocabulary();
  for (const word of keywords(question)) {
    if (vocab.has(word)) return true;
  }
  return false;
}
