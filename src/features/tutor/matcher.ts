import type { TutorEntry } from '../../data/content';

// Offline matcher for typed questions (docs/06-ai-tutor.md): normalise the text, keep the
// keywords, and score each saved question by keyword overlap (Dice coefficient). Answers are
// returned exactly as saved in content.json; nothing is generated.

/** Lowest score that still counts as a match. */
export const MATCH_THRESHOLD = 0.5;

/** App copy from docs/06-ai-tutor.md, used when no saved question is close enough. */
export const NO_MATCH_REPLY =
  "I don't have that one saved yet. Try one of the questions below.";

// prettier-ignore
const STOP_WORDS = new Set([
  'a', 'about', 'after', 'all', 'am', 'an', 'and', 'any', 'are', 'as', 'at', 'be', 'between', 'by', 'can',
  'could', 'did', 'do', 'does', 'explain', 'for', 'from', 'happens', 'have', 'has', 'how', 'i',
  'if', 'in', 'is', 'it', 'its', 'know', 'me', 'my', 'of', 'on', 'or', 'our', 'please', 'so',
  'tell', 'that', 'the', 'their', 'them', 'there', 'they', 'this', 'to', 'us', 'want', 'was',
  'we', 'were', 'what', 'whats', 'when', 'where', 'which', 'who', 'why', 'will', 'with',
  'would', 'you', 'your',
]);

/** Lower case, no punctuation or accents, single spaces. */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** Crude singular form, so "lungs" matches "lung" and "arteries" matches "artery". */
function stem(word: string): string {
  if (word.length > 4 && word.endsWith('ies')) return word.slice(0, -3) + 'y';
  if (word.length > 3 && word.endsWith('s') && !word.endsWith('ss')) {
    return word.slice(0, -1);
  }
  return word;
}

export function keywords(text: string): Set<string> {
  const words = normalize(text)
    .split(' ')
    .filter(word => word && !STOP_WORDS.has(word));
  return new Set(words.map(stem));
}

/** Dice coefficient of two keyword sets, 0…1. */
function overlapScore(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let shared = 0;
  a.forEach(word => {
    if (b.has(word)) shared += 1;
  });
  return (2 * shared) / (a.size + b.size);
}

/** Anything with a question and an answer: content.json entries or cached AI answers. */
export type QA = Pick<TutorEntry, 'q' | 'a'>;

export type TutorMatch<T extends QA = TutorEntry> = { entry: T; score: number };

/** The best saved question for typed text, or null when nothing reaches the threshold. */
export function matchQuestion<T extends QA>(
  text: string,
  entries: readonly T[],
  threshold: number = MATCH_THRESHOLD,
): TutorMatch<T> | null {
  const typed = normalize(text);
  if (!typed) return null;
  const exact = entries.find(entry => normalize(entry.q) === typed);
  if (exact) return { entry: exact, score: 1 };

  const words = keywords(text);
  let best: TutorMatch<T> | null = null;
  for (const entry of entries) {
    const score = overlapScore(words, keywords(entry.q));
    // Ties keep the earlier entry, so content order decides.
    if (score > (best?.score ?? 0)) best = { entry, score };
  }
  return best && best.score >= threshold ? best : null;
}
