import { getDb } from '../db';

export type Profile = { id: number; name: string; createdAt: number };

type ProfileRow = { id: number; name: string; created_at: number };

const PER_PROFILE_TABLES = [
  'lesson_progress',
  'quiz_attempt',
  'quiz_draft',
  'ar_placement',
  'badge',
  'tutor_message',
  'activity_progress',
  'video_watch',
];

export function getProfiles(): Profile[] {
  const result = getDb().execute<ProfileRow>(
    'SELECT id, name, created_at FROM profile ORDER BY id;',
  );
  return result.rows._array.map(row => ({
    id: row.id,
    name: row.name,
    createdAt: row.created_at,
  }));
}

export function createProfile(
  name: string,
  createdAt: number = Date.now(),
): Profile {
  const db = getDb();
  db.execute('INSERT INTO profile (name, created_at) VALUES (?, ?);', [
    name,
    createdAt,
  ]);
  const id =
    db.execute<{ id: number }>('SELECT last_insert_rowid() AS id;').rows.item(0)
      ?.id ?? 0;
  return { id, name, createdAt };
}

export function renameProfile(id: number, name: string): void {
  getDb().execute('UPDATE profile SET name = ? WHERE id = ?;', [name, id]);
}

/** Removes the pupil and everything saved for them. */
export function deleteProfile(id: number): void {
  const db = getDb();
  db.execute('BEGIN;');
  try {
    for (const table of PER_PROFILE_TABLES) {
      db.execute(`DELETE FROM ${table} WHERE profile_id = ?;`, [id]);
    }
    db.execute('DELETE FROM profile WHERE id = ?;', [id]);
    db.execute('COMMIT;');
  } catch (error) {
    db.execute('ROLLBACK;');
    throw error;
  }
}
