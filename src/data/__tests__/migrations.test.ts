/// <reference types="node" />
// Runs the real migration SQL against Node's built-in SQLite (same engine family as
// react-native-nitro-sqlite) to check the C1 upgrade path.
import { migrations } from '../migrations';

type Db = {
  exec: (sql: string) => void;
  prepare: (sql: string) => { all: (...p: unknown[]) => Record<string, unknown>[]; run: (...p: unknown[]) => void };
};

function openMemoryDb(): Db | null {
  try {
    const { DatabaseSync } = require('node:sqlite');
    return new DatabaseSync(':memory:') as Db;
  } catch {
    return null;
  }
}

function migrate(db: Db, from: number, to: number) {
  for (const m of migrations.filter(x => x.version > from && x.version <= to)) {
    db.exec('BEGIN;');
    m.statements.forEach(s => db.exec(s));
    db.exec(`PRAGMA user_version = ${m.version};`);
    db.exec('COMMIT;');
  }
}

const db0 = openMemoryDb();
const maybe = db0 ? describe : describe.skip;

maybe('migration 002 (C1 circulatory)', () => {
  it('archives legacy heart progress, keeps other organs, tags old quiz attempts', () => {
    const db = openMemoryDb()!;
    migrate(db, 0, 1);
    const ins = db.prepare('INSERT INTO lesson_progress VALUES (?, ?, ?)');
    ins.run('heart', 0, 10);
    ins.run('heart', 2, 11);
    ins.run('lungs', 0, 12);
    db.prepare(
      'INSERT INTO quiz_attempt (organ_id, score, total, answers, taken_at) VALUES (?, ?, ?, ?, ?)',
    ).run('heart', 4, 5, '[1,2,2,0,1]', 13);

    migrate(db, 1, 2);

    expect(db.prepare('SELECT organ_id, section_index FROM lesson_progress').all()).toEqual([
      { organ_id: 'lungs', section_index: 0 },
    ]);
    const archived = db
      .prepare('SELECT organ_id, section_index, completed_at, content_version FROM lesson_progress_archive ORDER BY section_index')
      .all();
    expect(archived).toEqual([
      { organ_id: 'heart', section_index: 0, completed_at: 10, content_version: 'heart:legacy' },
      { organ_id: 'heart', section_index: 2, completed_at: 11, content_version: 'heart:legacy' },
    ]);
    expect(db.prepare('SELECT score, total, question_set FROM quiz_attempt').all()).toEqual([
      { score: 4, total: 5, question_set: 'heart:legacy' },
    ]);
  });

  it('works on a clean install (0 → 2)', () => {
    const db = openMemoryDb()!;
    migrate(db, 0, 2);
    db.prepare(
      'INSERT INTO quiz_attempt (organ_id, score, total, answers, taken_at, question_set) VALUES (?, ?, ?, ?, ?, ?)',
    ).run('heart', 5, 5, '[0,3,0,3,1]', 1, 'heart:c1');
    expect(db.prepare('SELECT question_set FROM quiz_attempt').all()).toEqual([{ question_set: 'heart:c1' }]);
    expect(db.prepare('SELECT COUNT(*) AS n FROM lesson_progress_archive').all()).toEqual([{ n: 0 }]);
  });
});

maybe('migration 003 (pupil profiles)', () => {
  it('moves single-pupil data into the first profile', () => {
    const db = openMemoryDb()!;
    migrate(db, 0, 2);
    db.prepare('INSERT INTO lesson_progress VALUES (?, ?, ?)').run('heart', 0, 10);
    db.prepare(
      'INSERT INTO quiz_attempt (organ_id, score, total, answers, taken_at, question_set) VALUES (?, ?, ?, ?, ?, ?)',
    ).run('heart', 4, 5, '[]', 13, 'heart:c1');
    db.prepare('INSERT INTO badge VALUES (?, ?)').run('first_lesson', 14);
    db.prepare('INSERT INTO app_state VALUES (?, ?)').run('activity:heart:circulation-routes', '15');
    db.prepare('INSERT INTO app_state VALUES (?, ?)').run('setting:theme', 'dark');

    migrate(db, 2, 3);

    expect(db.prepare('SELECT id, name FROM profile').all()).toEqual([
      { id: 1, name: 'Explorer 1' },
    ]);
    expect(db.prepare('SELECT * FROM lesson_progress').all()).toEqual([
      { profile_id: 1, organ_id: 'heart', section_index: 0, completed_at: 10 },
    ]);
    expect(db.prepare('SELECT profile_id, score FROM quiz_attempt').all()).toEqual([
      { profile_id: 1, score: 4 },
    ]);
    expect(db.prepare('SELECT * FROM badge').all()).toEqual([
      { profile_id: 1, key: 'first_lesson', earned_at: 14 },
    ]);
    expect(db.prepare('SELECT * FROM activity_progress').all()).toEqual([
      { profile_id: 1, organ_id: 'heart', activity_id: 'circulation-routes', completed_at: 15 },
    ]);
    expect(db.prepare('SELECT key FROM app_state').all()).toEqual([{ key: 'setting:theme' }]);
  });

  it('creates no profile on a clean install, and keeps pupils apart', () => {
    const db = openMemoryDb()!;
    migrate(db, 0, 3);
    expect(db.prepare('SELECT COUNT(*) AS n FROM profile').all()).toEqual([{ n: 0 }]);

    const ins = db.prepare('INSERT INTO lesson_progress VALUES (?, ?, ?, ?)');
    ins.run(1, 'heart', 0, 1);
    ins.run(2, 'heart', 0, 2);
    expect(db.prepare('SELECT COUNT(*) AS n FROM lesson_progress WHERE profile_id = 2').all()).toEqual([
      { n: 1 },
    ]);
  });
});

maybe('migration 005 (online tutor)', () => {
  it('labels old tutor messages as saved answers and adds the answer cache', () => {
    const db = openMemoryDb()!;
    migrate(db, 0, 4);
    db.prepare(
      'INSERT INTO tutor_message (profile_id, from_bot, text, sent_at) VALUES (?, ?, ?, ?)',
    ).run(1, 1, 'old answer', 1);

    migrate(db, 4, 5);

    expect(db.prepare('SELECT text, source FROM tutor_message').all()).toEqual([
      { text: 'old answer', source: 'saved' },
    ]);
    const cache = db.prepare(
      'INSERT OR REPLACE INTO tutor_cache (question_norm, question, answer, model, created_at) VALUES (?, ?, ?, ?, ?)',
    );
    cache.run('why yawn', 'Why yawn?', 'a1', 'm', 1);
    cache.run('why yawn', 'why yawn', 'a2', 'm', 2);
    expect(db.prepare('SELECT answer FROM tutor_cache').all()).toEqual([
      { answer: 'a2' },
    ]);
  });
});

maybe('migration 006 (quiz drafts)', () => {
  it('keeps one draft per pupil and topic, and leaves old attempts alone', () => {
    const db = openMemoryDb()!;
    migrate(db, 0, 5);
    db.prepare(
      'INSERT INTO quiz_attempt (profile_id, organ_id, score, total, answers, taken_at, question_set) VALUES (?, ?, ?, ?, ?, ?, ?)',
    ).run(1, 'heart', 4, 5, '[0,3,0,3,1]', 1, 'heart:c1');

    migrate(db, 5, 6);

    const save = db.prepare('INSERT OR REPLACE INTO quiz_draft VALUES (?, ?, ?, ?, ?)');
    save.run(1, 'heart', 'heart:v2', '[1]', 1);
    save.run(1, 'heart', 'heart:v2', '[1,2]', 2);
    save.run(2, 'heart', 'heart:v2', '[0]', 3);
    expect(
      db.prepare('SELECT profile_id, answers FROM quiz_draft ORDER BY profile_id').all(),
    ).toEqual([
      { profile_id: 1, answers: '[1,2]' },
      { profile_id: 2, answers: '[0]' },
    ]);
    expect(db.prepare('SELECT score, total FROM quiz_attempt').all()).toEqual([
      { score: 4, total: 5 },
    ]);
  });
});
