// ChatGPT client for the online AI Tutor (docs/06-ai-tutor.md, docs/decisions.md "Online AI
// Tutor"). Pilot only: the app calls OpenAI directly with a key built into the APK. Before a Play
// Store release this must move behind the owner's own server (a proxy that keeps the key); only
// the URL and headers below change then.
//
// Guardrails: a fixed child-safe system prompt limited to the human body, the model must return
// an explicit about_human_body decision (structured output) that the app checks, the question and the answer both go through OpenAI moderation, and
// only the question is sent (never a name, profile or earlier messages).

const API = 'https://api.openai.com/v1';

/** Fast, cheap, not a reasoning model (reasoning models can spend the token budget thinking). */
export const DEFAULT_MODEL = 'gpt-4.1-mini';
export const MODERATION_MODEL = 'omni-moderation-latest';
export const MAX_ANSWER_TOKENS = 300;

export const SYSTEM_PROMPT = [
  'You are the friendly AI Tutor in AR Organ Explorer, a school app that teaches human anatomy to children aged 9 to 12.',
  'Reply in the JSON format given. Fill the fields in order:',
  '1. subject: what the question is mainly about, in 2 to 5 words.',
  '2. about_human_body: true only if the question is about the human body: organs, body systems, how the body works, growing up or staying healthy. Everyday body questions are true: hiccups, yawning, sneezing, sleep, growing, the senses, feelings in the body, and what food or drink does inside the body. False for anything else, even when it uses a body word like skin, legs or body: animals, plants, objects, what foods or things look like, other school subjects, games, famous people and general knowledge.',
  '3. answer: if about_human_body is false, an empty string. Otherwise 2 to 4 short, simple sentences (under 80 words) that a 10-year-old can understand. Accurate and kind. Plain text only: no lists, headings, emojis or markdown.',
  'Answer rules:',
  '- Do not give medical advice, diagnoses or treatments. If the question is about being sick, hurt or worried about their own body, give a short general science answer and suggest talking to a parent, teacher or doctor.',
  '- For questions about puberty or reproduction, give short, factual, age-appropriate answers like a school science textbook.',
  '- Never ask for or repeat personal information.',
].join('\n');

/** Structured output, so the app itself checks the topic decision instead of trusting free text. */
export const RESPONSE_FORMAT = {
  type: 'json_schema',
  json_schema: {
    name: 'tutor_reply',
    strict: true,
    schema: {
      type: 'object',
      properties: {
        subject: { type: 'string' },
        about_human_body: { type: 'boolean' },
        answer: { type: 'string' },
      },
      required: ['subject', 'about_human_body', 'answer'],
      additionalProperties: false,
    },
  },
} as const;

type TutorJson = { subject: string; about_human_body: boolean; answer: string };

export type RemoteResult =
  | { kind: 'answer'; text: string }
  | { kind: 'off-topic' }
  /** Moderation flagged the question or the answer. */
  | { kind: 'blocked' };

export interface RemoteTutor {
  readonly model: string;
  ask(question: string, signal?: AbortSignal): Promise<RemoteResult>;
}

type Fetch = typeof fetch;

/** Removes markdown the model may add anyway, so the bubble shows clean text. */
export function cleanAnswer(text: string): string {
  return text
    .replace(/\*\*|__|`/g, '')
    .replace(/^\s*(#+|[-*•]|\d+\.)\s+/gm, '')
    .replace(/\s*\n+\s*/g, ' ')
    .trim();
}

export class OpenAITutor implements RemoteTutor {
  constructor(
    private readonly apiKey: string,
    readonly model: string = DEFAULT_MODEL,
    private readonly fetchFn: Fetch = (...args) => fetch(...args),
  ) {}

  async ask(question: string, signal?: AbortSignal): Promise<RemoteResult> {
    // The question is moderated while the answer is being written, to keep the wait short.
    const [questionFlagged, reply] = await Promise.all([
      this.flagged(question, signal),
      this.complete(question, signal),
    ]);
    if (questionFlagged) return { kind: 'blocked' };
    if (!reply.about_human_body) return { kind: 'off-topic' };
    const text = cleanAnswer(reply.answer);
    if (!text) throw new Error('empty answer');
    if (await this.flagged(text, signal)) return { kind: 'blocked' };
    return { kind: 'answer', text };
  }

  private async post<T>(
    path: string,
    body: object,
    signal?: AbortSignal,
  ): Promise<T> {
    const response = await this.fetchFn(`${API}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify(body),
      signal,
    });
    if (!response.ok) throw new Error(`OpenAI ${path} ${response.status}`);
    return (await response.json()) as T;
  }

  private async complete(
    question: string,
    signal?: AbortSignal,
  ): Promise<TutorJson> {
    type Completion = {
      choices?: { message?: { content?: string | null } }[];
    };
    const data = await this.post<Completion>(
      '/chat/completions',
      {
        model: this.model,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: question },
        ],
        max_completion_tokens: MAX_ANSWER_TOKENS,
        response_format: RESPONSE_FORMAT,
      },
      signal,
    );
    const parsed = JSON.parse(data.choices?.[0]?.message?.content ?? '');
    if (typeof parsed?.about_human_body !== 'boolean') {
      throw new Error('unexpected reply');
    }
    return {
      subject: String(parsed.subject ?? ''),
      about_human_body: parsed.about_human_body,
      answer: String(parsed.answer ?? ''),
    };
  }

  private async flagged(input: string, signal?: AbortSignal): Promise<boolean> {
    type Moderation = { results?: { flagged?: boolean }[] };
    const data = await this.post<Moderation>(
      '/moderations',
      { model: MODERATION_MODEL, input },
      signal,
    );
    if (!data.results?.length) throw new Error('no moderation result');
    return data.results.some(r => r.flagged === true);
  }
}
