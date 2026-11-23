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
