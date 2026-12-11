import { getTutorEntries, TutorEntry } from '../../data/content';
import { matchQuestion, NO_MATCH_REPLY } from './matcher';

// The API boundary from docs/06-ai-tutor.md. The screen only talks to a TutorClient, so an
// online model can be added later without touching the UI. v1 ships the offline client only
// (client decision: saved answers only); no network client is wired and no key is shipped.

export type TutorReply = { text: string; source: 'offline' | 'remote' };

export interface TutorClient {
  ask(question: string, ctx: { organId?: string }): Promise<TutorReply>;
}

/** Answers from content.json → tutor, verbatim. Always available. */
export class OfflineTutorClient implements TutorClient {
  constructor(
    private readonly entries: readonly TutorEntry[] = getTutorEntries(),
  ) {}

  // Saved answers do not depend on the topic; ctx is there for a future remote client.
  async ask(
    question: string,
    _ctx?: { organId?: string },
  ): Promise<TutorReply> {
    const match = matchQuestion(question, this.entries);
    return { text: match ? match.entry.a : NO_MATCH_REPLY, source: 'offline' };
  }
}

/** docs/06: a remote answer that takes longer than this falls back to the offline client. */
export const REMOTE_TIMEOUT_MS = 3000;

/**
 * Not built. If an online tutor is ever approved, a RemoteTutorClient goes here and is passed
 * to createTutorClient. Its guardrails (docs/06):
 * - app → the project's own secure service → model provider. Never call a provider from the
 *   device and never ship a provider key in the app or the repo.
 * - a fixed system prompt limited to child-appropriate anatomy, with a topic check that
 *   redirects off-topic questions.
 * - no personal data in requests: never send the pupil's name or profile.
 * - transcripts are kept on the device only (tutor_message).
 */
export function createTutorClient(
  remote?: TutorClient,
  offline: TutorClient = new OfflineTutorClient(),
  timeoutMs: number = REMOTE_TIMEOUT_MS,
): TutorClient {
  if (!remote) return offline;
  return {
    async ask(question, ctx) {
      let timer: ReturnType<typeof setTimeout> | undefined;
      const timeout = new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error('timeout')), timeoutMs);
      });
      try {
        return await Promise.race([remote.ask(question, ctx), timeout]);
      } catch {
        return offline.ask(question, ctx);
      } finally {
        clearTimeout(timer);
      }
    },
  };
}
