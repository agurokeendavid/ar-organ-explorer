import { content } from '../../../data/content';
import { createTutorClient, OfflineTutorClient, TutorClient } from '../client';
import { keywords, matchQuestion, normalize, NO_MATCH_REPLY } from '../matcher';

const entries = content.tutor;
const answerTo = (q: string) => entries.find(e => e.q === q)?.a;
const matched = (text: string) => matchQuestion(text, entries)?.entry.q;

describe('normalize and keywords', () => {
  it('lower-cases and strips punctuation', () => {
    expect(normalize('  What does the HEART do?! ')).toBe(
      'what does the heart do',
    );
    expect(normalize("What's   a vein?")).toBe('whats a vein');
  });

  it('drops filler words and makes plurals singular', () => {
    expect([...keywords('Why do we need lungs?')]).toEqual(['need', 'lung']);
    expect([...keywords('arteries and veins')]).toEqual(['artery', 'vein']);
  });
});

describe('matchQuestion', () => {
  it('matches every saved question to itself', () => {
    for (const entry of entries) {
      expect(matched(entry.q)).toBe(entry.q);
    }
  });

  it('matches typed variations', () => {
    expect(matched('what does the heart do')).toBe('What does the heart do?');
    expect(matched('heart')).toBe('What does the heart do?');
    expect(matched('lungs')).toBe('What do the lungs do?');
    expect(matched('what does the diaphragm do')).toBe('What does the diaphragm do?');
    expect(matched('alveoli')).toBe('What are alveoli?');
    expect(matched('why do we breathe faster when running')).toBe(
      'Why do I breathe faster when I run?',
    );
    expect(matched('what happens to food')).toBe('What happens to food after we eat?');
    expect(matched('where does digestion start')).toBe('Where does digestion begin?');
    expect(matched('stomach')).toBe('What does the stomach do?');
    expect(matched('what does the small intestine do')).toBe('What does the small intestine do?');
    expect(matched('large intestine')).toBe('What does the large intestine do?');
    expect(matched('why do we need bones')).toBe('Why do we have bones?');
    expect(matched('how many bones do we have')).toBe('How many bones does an adult have?');
    expect(matched('main divisions of the skeleton')).toBe(
      'What are the two main divisions of the skeleton?',
    );
    expect(matched('types of joints')).toBe('What are the types of joints?');
    expect(matched('how do muscles move bones')).toBe('How do bones and muscles make us move?');
    expect(matched('healthy bones')).toBe('How can I keep my bones healthy?');
    expect(matched('Tell me about the brain')).toBe('What does our brain do?');
    expect(matched('what do muscles do')).toBe('What do muscles do?');
    expect(matched('types of muscles')).toBe('What are the three types of muscles?');
    expect(matched('what is contraction')).toBe('What are contraction and relaxation?');
    expect(matched('biceps')).toBe('What do the biceps and triceps do?');
    expect(matched('triceps')).toBe('What do the biceps and triceps do?');
    expect(matched('what is a tendon')).toBe('What are tendons?');
    expect(matched('healthy muscles')).toBe('How can I keep my muscles healthy?');
    expect(matched('why is my heart beating faster when I run?')).toBe(
      'Why does my heart beat faster when I run?',
    );
    expect(matched('arteries')).toBe(
      'What is the difference between arteries and veins?',
    );
    expect(matched('what do red blood cells do')).toBe(
      'What do red blood cells do?',
    );
    expect(matched('Pulmonary circulation')).toBe(
      'What are pulmonary and systemic circulation?',
    );
  });

  // Reproductive (C6) answers are saved but hidden from pupils until a teacher approves the
  // topic (getTutorEntries leaves them out). These cases use every saved answer, so they show
  // how the matcher will behave once the topic is published.
  it('matches typed Reproductive questions once the topic is published', () => {
    expect(matched('what is the reproductive system')).toBe('What is the reproductive system?');
    expect(matched('testes')).toBe('What do the testes do?');
    expect(matched('ovaries')).toBe('What do the ovaries do?');
    expect(matched('fertilization')).toBe('What is fertilization?');
    expect(matched('what is puberty')).toBe('What is puberty?');
    expect(matched('period menstruation')).toBe('What is menstruation?');
    expect(matched('healthy reproductive system')).toBe(
      'How can I keep my reproductive system healthy?',
    );
    // Earlier topics keep their answers.
    expect(matched('what does the heart do')).toBe('What does the heart do?');
    expect(matched('healthy muscles')).toBe('How can I keep my muscles healthy?');
  });

  it('returns null below the threshold', () => {
    expect(matched('What is your favourite colour?')).toBeUndefined();
    expect(matched('kidneys')).toBeUndefined();
    expect(matched('')).toBeUndefined();
    expect(matched('?!')).toBeUndefined();
    expect(matched('what is it')).toBeUndefined();
  });
});

describe('content', () => {
  it('lesson-based answers are copied verbatim from their lesson', () => {
    for (const entry of entries.filter(e => e.organId)) {
      const lesson = content.sections[entry.organId!]
        .map(s => `${s.body}\n${s.definition}`)
        .join('\n');
      // Joined answers (arteries and veins) are checked sentence by sentence.
      const parts = entry.a.split(/(?<=\.) (?=[A-Z])/);
      for (const part of parts) expect(lesson).toContain(part);
      expect(entry.source).toBeTruthy();
    }
  });
});

describe('OfflineTutorClient', () => {
  const client = new OfflineTutorClient();

  it('returns the saved answer verbatim', async () => {
    await expect(client.ask('What does the heart do?', {})).resolves.toEqual({
      text: answerTo('What does the heart do?'),
      source: 'offline',
    });
  });

  it('returns the fallback reply when nothing matches', async () => {
    await expect(client.ask('Who won the football?', {})).resolves.toEqual({
      text: NO_MATCH_REPLY,
      source: 'offline',
    });
  });
});

describe('createTutorClient', () => {
  const offline = new OfflineTutorClient();

  it('uses the offline client when no remote is configured', () => {
    expect(createTutorClient(undefined, offline)).toBe(offline);
  });

  it('falls back to offline when the remote fails', async () => {
    const failing: TutorClient = {
      ask: () => Promise.reject(new Error('down')),
    };
    const reply = await createTutorClient(failing, offline).ask('heart', {});
    expect(reply).toEqual({
      text: answerTo('What does the heart do?'),
      source: 'offline',
    });
  });

  it('falls back to offline when the remote is too slow', async () => {
    const slow: TutorClient = { ask: () => new Promise(() => {}) };
    const reply = await createTutorClient(slow, offline, 10).ask('lungs', {});
    expect(reply.source).toBe('offline');
  });

  it('uses the remote answer when it arrives in time', async () => {
    const remote: TutorClient = {
      ask: async () => ({ text: 'remote', source: 'remote' }),
    };
    await expect(
      createTutorClient(remote, offline).ask('x', {}),
    ).resolves.toEqual({
      text: 'remote',
      source: 'remote',
    });
  });
});
