import NetInfo from '@react-native-community/netinfo';
import { getTutorEntries, TutorEntry } from '../../data/content';
import {
  CachedAnswer,
  getCachedAnswers,
  saveCachedAnswer,
} from '../../data/repositories/tutorCache';
import type { MessageSource } from '../../data/repositories/tutorThread';
import { OPENAI_API_KEY, OPENAI_MODEL } from './config.generated';
import { RemoteLimiter } from './limit';
import { matchQuestion, NO_MATCH_REPLY } from './matcher';
import { DEFAULT_MODEL, OpenAITutor, RemoteTutor } from './remote';
import { isBodyQuestion } from './topic';

// The API boundary from docs/06-ai-tutor.md: the screen only talks to a TutorClient.
// Answer order for every question (owner decision 2026-12-27):
//   1. a teacher answer from content.json that matches closely  → 'saved'
//   2. a ChatGPT answer cached on the device that matches closely → 'ai'
//   3. ChatGPT, if a key is set, the question is about the body, the device is online and the
//      limits allow it (5 per 10 minutes, 40 per day) → 'ai', and the answer is cached for offline use
//   4. otherwise a short notice saying why → 'notice'

export type TutorReply = { text: string; source: MessageSource };

export interface TutorClient {
  /** True when ChatGPT can be asked (a key is built in). */
  readonly online: boolean;
  ask(question: string, ctx?: { organId?: string }): Promise<TutorReply>;
}

/** A cached AI answer must match more closely than a teacher answer: it was never reviewed. */
export const CACHE_THRESHOLD = 0.75;

/** A ChatGPT call (moderation + answer + moderation) that takes longer than this is dropped. */
export const REMOTE_TIMEOUT_MS = 10000;

// App copy (not anatomical content).
export const OFF_TOPIC_REPLY =
  'I can only answer questions about the human body. Try asking about an organ, a body system or how your body works!';
export const BLOCKED_REPLY =
  "Let's keep our questions about how the human body works. Try asking something else!";
export const OFFLINE_REPLY =
  "I don't have that one saved yet, and I need the internet to look it up. Try one of the questions below, or ask again when you're online.";
export const ERROR_REPLY =
  "I couldn't look that up just now. Try again in a moment, or pick one of the questions below.";
export const DAILY_LIMIT_REPLY =
  "That's all the new questions for today! Ask me again tomorrow. The questions below still work.";
export function limitReply(waitMs: number): string {
  const minutes = Math.max(1, Math.ceil(waitMs / 60000));
  return `Let's take a short break! You can ask me a new question in about ${minutes} minute${
    minutes === 1 ? '' : 's'
  }. The questions below still work.`;
}

export type TutorDeps = {
  entries?: () => readonly TutorEntry[];
  cache?: {
    get(): CachedAnswer[];
    save(question: string, answer: string, model: string): void;
  };
  remote?: RemoteTutor;
  isOnline?: () => Promise<boolean>;
  limiter?: Pick<RemoteLimiter, 'check' | 'record'>;
  timeoutMs?: number;
};

/** Online when NetInfo says so; unknown counts as online (the call then fails over safely). */
export async function netInfoOnline(): Promise<boolean> {
  try {
    const state = await NetInfo.fetch();
    return state.isConnected !== false && state.isInternetReachable !== false;
  } catch {
    return true;
  }
}

const notice = (text: string): TutorReply => ({ text, source: 'notice' });

export class Tutor implements TutorClient {
  private readonly entries: () => readonly TutorEntry[];
  private readonly cache: NonNullable<TutorDeps['cache']>;
  private readonly remote?: RemoteTutor;
  private readonly isOnline: () => Promise<boolean>;
  private readonly limiter: NonNullable<TutorDeps['limiter']>;
  private readonly timeoutMs: number;

  constructor(deps: TutorDeps = {}) {
    this.entries = deps.entries ?? getTutorEntries;
    this.cache = deps.cache ?? {
      get: getCachedAnswers,
      save: saveCachedAnswer,
    };
    this.remote = deps.remote;
    this.isOnline = deps.isOnline ?? netInfoOnline;
    this.limiter = deps.limiter ?? new RemoteLimiter();
    this.timeoutMs = deps.timeoutMs ?? REMOTE_TIMEOUT_MS;
  }

  get online(): boolean {
    return !!this.remote;
  }

  async ask(question: string): Promise<TutorReply> {
    const saved = matchQuestion(question, this.entries());
    if (saved) return { text: saved.entry.a, source: 'saved' };

    const cached = matchQuestion(question, this.cache.get(), CACHE_THRESHOLD);
    if (cached) return { text: cached.entry.a, source: 'ai' };

    const remote = this.remote;
    if (!remote) return notice(NO_MATCH_REPLY);
    if (!isBodyQuestion(question)) return notice(OFF_TOPIC_REPLY);
    if (!(await this.isOnline())) return notice(OFFLINE_REPLY);
    const limit = this.limiter.check();
    if (!limit.ok) {
      return notice(
        limit.reason === 'daily' ? DAILY_LIMIT_REPLY : limitReply(limit.waitMs),
      );
    }

    this.limiter.record();
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout> | undefined;
    const timeout = new Promise<never>((_, reject) => {
      timer = setTimeout(() => {
        controller.abort();
        reject(new Error('timeout'));
      }, this.timeoutMs);
    });
    try {
      const result = await Promise.race([
        remote.ask(question, controller.signal),
        timeout,
      ]);
      if (result.kind === 'off-topic') return notice(OFF_TOPIC_REPLY);
      if (result.kind === 'blocked') return notice(BLOCKED_REPLY);
      try {
        this.cache.save(question, result.text, remote.model);
      } catch {
        // A full or locked database must not hide an answer the pupil is waiting for.
      }
      return { text: result.text, source: 'ai' };
    } catch {
      return notice(ERROR_REPLY);
    } finally {
      clearTimeout(timer);
    }
  }
}

/** The app's tutor: ChatGPT when a key was built in (.env), saved answers otherwise. */
export function createTutorClient(): TutorClient {
  const remote = OPENAI_API_KEY
    ? new OpenAITutor(OPENAI_API_KEY, OPENAI_MODEL || DEFAULT_MODEL)
    : undefined;
  return new Tutor({ remote });
}
