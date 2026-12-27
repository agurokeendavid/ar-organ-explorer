import { cleanAnswer, OpenAITutor, SYSTEM_PROMPT } from '../remote';

type Call = { url: string; body: any; headers: Record<string, string> };

function fakeFetch(opts: {
  answer?: string;
  offTopic?: boolean;
  raw?: string;
  flagQuestion?: boolean;
  flagAnswer?: boolean;
  status?: number;
}) {
  const calls: Call[] = [];
  const fn = (async (url: string, init: any) => {
    const body = JSON.parse(init.body);
    calls.push({ url, body, headers: init.headers });
    const ok = (json: object) => ({
      ok: (opts.status ?? 200) < 400,
      status: opts.status ?? 200,
      json: async () => json,
    });
    if (url.endsWith('/moderations')) {
      const isAnswer = body.input === cleanAnswer(opts.answer ?? '');
      const flagged = isAnswer ? !!opts.flagAnswer : !!opts.flagQuestion;
      return ok({ results: [{ flagged }] });
    }
    const content =
      opts.raw ??
      JSON.stringify({
        subject: 'x',
        about_human_body: !opts.offTopic,
        answer: opts.offTopic ? '' : opts.answer ?? '',
      });
    return ok({ choices: [{ message: { content } }] });
  }) as unknown as typeof fetch;
  return { fn, calls };
}

const Q = 'Why do we get goosebumps?';

describe('OpenAITutor', () => {
  it('sends only the question with the fixed system prompt, and returns the answer', async () => {
    const { fn, calls } = fakeFetch({
      answer: 'Tiny muscles pull your hairs up.',
    });
    const result = await new OpenAITutor('sk-test', 'm1', fn).ask(Q);
    expect(result).toEqual({
      kind: 'answer',
      text: 'Tiny muscles pull your hairs up.',
    });

    const chat = calls.find(c => c.url.endsWith('/chat/completions'))!;
    expect(chat.headers.Authorization).toBe('Bearer sk-test');
    expect(chat.body.model).toBe('m1');
    expect(chat.body.messages).toEqual([
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: Q },
    ]);
    // No identifiers of any kind go to OpenAI.
    expect(Object.keys(chat.body).sort()).toEqual([
      'max_completion_tokens',
      'messages',
      'model',
      'response_format',
    ]);
    // The question and the answer are both moderated.
    expect(
      calls.filter(c => c.url.endsWith('/moderations')).map(c => c.body.input),
    ).toEqual([Q, 'Tiny muscles pull your hairs up.']);
  });

  it('reports questions the model marks as not about the human body', async () => {
    const { fn } = fakeFetch({ offTopic: true });
    await expect(
      new OpenAITutor('k', 'm', fn).ask('Who won?'),
    ).resolves.toEqual({
      kind: 'off-topic',
    });
  });

  it('blocks flagged questions and flagged answers', async () => {
    const q = fakeFetch({ answer: 'fine', flagQuestion: true });
    await expect(new OpenAITutor('k', 'm', q.fn).ask(Q)).resolves.toEqual({
      kind: 'blocked',
    });
    const a = fakeFetch({ answer: 'bad', flagAnswer: true });
    await expect(new OpenAITutor('k', 'm', a.fn).ask(Q)).resolves.toEqual({
      kind: 'blocked',
    });
  });

  it('throws on HTTP errors and empty answers, so the app shows its notice', async () => {
    await expect(
      new OpenAITutor('k', 'm', fakeFetch({ status: 429 }).fn).ask(Q),
    ).rejects.toThrow();
    await expect(
      new OpenAITutor('k', 'm', fakeFetch({ answer: '' }).fn).ask(Q),
    ).rejects.toThrow();
    await expect(
      new OpenAITutor('k', 'm', fakeFetch({ raw: 'not json' }).fn).ask(Q),
    ).rejects.toThrow();
  });
});

describe('cleanAnswer', () => {
  it('strips markdown and joins lines', () => {
    expect(
      cleanAnswer(
        '**Bones** are strong.\n- They hold you up.\n\n1. They grow.',
      ),
    ).toBe('Bones are strong. They hold you up. They grow.');
  });
});
