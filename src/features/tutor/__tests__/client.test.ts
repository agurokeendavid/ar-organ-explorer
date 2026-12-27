import { content } from '../../../data/content';
import {
  BLOCKED_REPLY,
  DAILY_LIMIT_REPLY,
  createTutorClient,
  ERROR_REPLY,
  limitReply,
  OFF_TOPIC_REPLY,
  OFFLINE_REPLY,
  Tutor,
  TutorDeps,
} from '../client';
import { DayCount, localDay, RemoteLimiter } from '../limit';
import { NO_MATCH_REPLY } from '../matcher';
import { RemoteResult, RemoteTutor } from '../remote';
import { isBodyQuestion } from '../topic';

const entries = content.tutor;
const answerTo = (q: string) => entries.find(e => e.q === q)?.a;

function memoryCache() {
  const rows: { q: string; a: string; model: string }[] = [];
  return {
    rows,
    get: () => rows.map(({ q, a }) => ({ q, a })),
    save: (q: string, a: string, model: string) => {
      rows.push({ q, a, model });
    },
  };
}

function fakeRemote(result: RemoteResult | Error | 'hang'): RemoteTutor & {
  calls: string[];
} {
  const calls: string[] = [];
  return {
    model: 'test-model',
    calls,
    ask: async (q: string) => {
      calls.push(q);
      if (result === 'hang') return new Promise<never>(() => {});
      if (result instanceof Error) throw result;
      return result;
    },
  };
}

function memoryLimiter(day: DayCount | null = null) {
  let times: number[] = [];
  let stored = day;
  return new RemoteLimiter(
    { read: () => times, write: t => (times = t) },
    undefined,
    undefined,
    { read: () => stored, write: v => (stored = v) },
  );
}

function tutor(deps: TutorDeps = {}) {
  return new Tutor({
    entries: () => entries,
    cache: memoryCache(),
    isOnline: async () => true,
    limiter: memoryLimiter(),
    ...deps,
  });
}

const NEW_QUESTION = 'Why do we get goosebumps on our skin?';

describe('Tutor answer order', () => {
  it('without a key, answers saved questions and says when nothing matches', async () => {
    const t = tutor();
    expect(t.online).toBe(false);
    await expect(t.ask('What does the heart do?')).resolves.toEqual({
      text: answerTo('What does the heart do?'),
      source: 'saved',
    });
    await expect(t.ask(NEW_QUESTION)).resolves.toEqual({
      text: NO_MATCH_REPLY,
      source: 'notice',
    });
  });

  it('uses a matching teacher answer before ChatGPT', async () => {
    const remote = fakeRemote({ kind: 'answer', text: 'AI' });
    const reply = await tutor({ remote }).ask('What does the heart do?');
    expect(reply.source).toBe('saved');
    expect(remote.calls).toEqual([]);
  });

  it('asks ChatGPT for a new question and caches the answer', async () => {
    const cache = memoryCache();
    const remote = fakeRemote({
      kind: 'answer',
      text: 'Tiny muscles pull hairs up.',
    });
    const t = tutor({ remote, cache });
    await expect(t.ask(NEW_QUESTION)).resolves.toEqual({
      text: 'Tiny muscles pull hairs up.',
      source: 'ai',
    });
    expect(cache.rows).toEqual([
      {
        q: NEW_QUESTION,
        a: 'Tiny muscles pull hairs up.',
        model: 'test-model',
      },
    ]);
  });

  it('answers a cached question from the cache, even offline, without calling ChatGPT', async () => {
    const cache = memoryCache();
    cache.save(NEW_QUESTION, 'Cached answer.', 'm');
    const remote = fakeRemote({ kind: 'answer', text: 'fresh' });
    const t = tutor({ remote, cache, isOnline: async () => false });
    await expect(
      t.ask('why do we get goosebumps on our skin'),
    ).resolves.toEqual({
      text: 'Cached answer.',
      source: 'ai',
    });
    expect(remote.calls).toEqual([]);
  });

  it('needs a closer match for cached answers than for teacher answers', async () => {
    const cache = memoryCache();
    cache.save('Why do we get goosebumps on our skin?', 'Cached.', 'm');
    const remote = fakeRemote({ kind: 'answer', text: 'fresh' });
    // Shares "skin" only: not close enough to reuse the cached answer.
    const reply = await tutor({ remote, cache }).ask('Why does skin peel?');
    expect(reply.text).toBe('fresh');
  });

  it('says it is offline instead of calling ChatGPT', async () => {
    const remote = fakeRemote({ kind: 'answer', text: 'AI' });
    const reply = await tutor({ remote, isOnline: async () => false }).ask(
      NEW_QUESTION,
    );
    expect(reply).toEqual({ text: OFFLINE_REPLY, source: 'notice' });
    expect(remote.calls).toEqual([]);
  });

  it('turns away off-topic questions before sending them', async () => {
    const remote = fakeRemote({ kind: 'answer', text: 'AI' });
    const reply = await tutor({ remote }).ask(
      'Who won the football yesterday?',
    );
    expect(reply).toEqual({ text: OFF_TOPIC_REPLY, source: 'notice' });
    expect(remote.calls).toEqual([]);
  });

  it('shows the redirect when the model says the question is off topic', async () => {
    const cache = memoryCache();
    const remote = fakeRemote({ kind: 'off-topic' });
    const reply = await tutor({ remote, cache }).ask(
      'How big is a blue whale heart?',
    );
    expect(reply).toEqual({ text: OFF_TOPIC_REPLY, source: 'notice' });
    expect(cache.rows).toEqual([]);
  });

  it('shows a safe notice when moderation blocks the question or answer', async () => {
    const remote = fakeRemote({ kind: 'blocked' });
    const reply = await tutor({ remote }).ask(NEW_QUESTION);
    expect(reply).toEqual({ text: BLOCKED_REPLY, source: 'notice' });
  });

  it('shows an error notice when ChatGPT fails or is too slow', async () => {
    const failing = fakeRemote(new Error('500'));
    await expect(tutor({ remote: failing }).ask(NEW_QUESTION)).resolves.toEqual(
      {
        text: ERROR_REPLY,
        source: 'notice',
      },
    );
    const slow = fakeRemote('hang');
    await expect(
      tutor({ remote: slow, timeoutMs: 10 }).ask(NEW_QUESTION),
    ).resolves.toEqual({
      text: ERROR_REPLY,
      source: 'notice',
    });
  });

  it('stops after 5 ChatGPT calls and says how long to wait', async () => {
    const remote = fakeRemote({ kind: 'answer', text: 'AI' });
    const limiter = memoryLimiter();
    const t = tutor({
      remote,
      limiter,
      entries: () => [],
      cache: { get: () => [], save: () => {} },
    });
    for (let i = 0; i < 5; i++) {
      expect((await t.ask(`Why does my stomach growl ${i}?`)).source).toBe(
        'ai',
      );
    }
    const sixth = await t.ask('Why does my stomach growl again?');
    expect(sixth.source).toBe('notice');
    expect(sixth.text).toMatch(
      /^Let's take a short break! You can ask me a new question in about \d+ minutes?\./,
    );
    expect(remote.calls).toHaveLength(5);
    // Saved questions still work while the limit is reached.
    const withEntries = tutor({ remote, limiter });
    expect((await withEntries.ask('What does the heart do?')).source).toBe(
      'saved',
    );
  });

  it('stops for the day after 40 ChatGPT calls on the device', async () => {
    const remote = fakeRemote({ kind: 'answer', text: 'AI' });
    const limiter = memoryLimiter({ day: localDay(Date.now()), count: 40 });
    const reply = await tutor({
      remote,
      limiter,
      entries: () => [],
      cache: { get: () => [], save: () => {} },
    }).ask(NEW_QUESTION);
    expect(reply).toEqual({ text: DAILY_LIMIT_REPLY, source: 'notice' });
    expect(remote.calls).toEqual([]);
  });

  it('builds a keyless client in tests (no real key is ever read)', () => {
    expect(createTutorClient().online).toBe(false);
  });
});

describe('RemoteLimiter', () => {
  it('allows 5 calls in 10 minutes and frees the oldest slot first', () => {
    const limiter = memoryLimiter();
    const t0 = 1_000_000;
    for (let i = 0; i < 5; i++) {
      expect(limiter.waitMs(t0 + i * 1000)).toBe(0);
      limiter.record(t0 + i * 1000);
    }
    expect(limiter.waitMs(t0 + 5000)).toBe(10 * 60 * 1000 - 5000);
    expect(limiter.waitMs(t0 + 10 * 60 * 1000)).toBe(0);
  });

  it('ignores stamps from a clock that was set backwards', () => {
    let times = [5e12, 5e12, 5e12, 5e12, 5e12];
    const limiter = new RemoteLimiter({
      read: () => times,
      write: t => (times = t),
    });
    expect(limiter.waitMs(1_000_000)).toBe(0);
  });
});

describe('daily limit', () => {
  const noon = new Date(2026, 11, 27, 12, 0).getTime();
  const nextMorning = new Date(2026, 11, 28, 7, 0).getTime();

  it('counts calls per local day and resets the next day', () => {
    const limiter = memoryLimiter();
    // Space the calls out so the 10-minute limit never applies.
    for (let i = 0; i < 40; i++)
      limiter.record(noon + i * 11 * 60 * 1000 - 8 * 3600 * 1000);
    expect(limiter.check(noon + 40 * 11 * 60 * 1000 - 8 * 3600 * 1000)).toEqual(
      {
        ok: false,
        reason: 'daily',
      },
    );
    expect(limiter.check(nextMorning)).toEqual({ ok: true });
  });

  it('reports the 10-minute limit with its wait', () => {
    const limiter = memoryLimiter();
    for (let i = 0; i < 5; i++) limiter.record(noon + i);
    expect(limiter.check(noon + 5)).toEqual({
      ok: false,
      reason: 'burst',
      waitMs: 10 * 60 * 1000 - 5,
    });
  });

  it('formats the day in device time', () => {
    expect(localDay(new Date(2026, 0, 5, 23, 59).getTime())).toBe('2026-01-05');
  });
});

describe('limitReply', () => {
  it('rounds up to whole minutes', () => {
    expect(limitReply(30_000)).toContain('about 1 minute.');
    expect(limitReply(9 * 60_000 + 1)).toContain('about 10 minutes.');
  });
});

describe('isBodyQuestion', () => {
  it.each([
    'Why do we yawn?',
    'How many bones are in my hand?',
    'What does the aorta do?',
    'Why does my tummy hurt when I run?',
    'How do lungs clean the air?',
  ])('lets "%s" through', q => expect(isBodyQuestion(q)).toBe(true));

  it.each([
    'Who won the football?',
    'What is 7 times 8?',
    'Tell me a joke',
    'Who is the president?',
    'What color is a red apple?',
  ])('stops "%s"', q => expect(isBodyQuestion(q)).toBe(false));
});
