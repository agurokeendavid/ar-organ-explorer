// Shared school tablets: every pupil gets a local profile with separate progress
// (README "Profiles and privacy"). Existing single-pupil data moves into the first profile,
// "Explorer 1", which is only created when there is data to keep.
export const version = 3;

const ACTIVITY_REST = "substr(key, length('activity:') + 1)";

export const statements = [
  `CREATE TABLE profile (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    name        TEXT NOT NULL,
    created_at  INTEGER NOT NULL
  );`,
  `INSERT INTO profile (id, name, created_at)
    SELECT 1, 'Explorer 1', CAST(strftime('%s','now') AS INTEGER) * 1000
    WHERE EXISTS (SELECT 1 FROM lesson_progress)
       OR EXISTS (SELECT 1 FROM quiz_attempt)
       OR EXISTS (SELECT 1 FROM ar_placement)
       OR EXISTS (SELECT 1 FROM badge)
       OR EXISTS (SELECT 1 FROM tutor_message)
       OR EXISTS (SELECT 1 FROM app_state WHERE key LIKE 'activity:%');`,

  `ALTER TABLE lesson_progress RENAME TO lesson_progress_v2;`,
  `CREATE TABLE lesson_progress (
    profile_id     INTEGER NOT NULL,
    organ_id       TEXT NOT NULL,
    section_index  INTEGER NOT NULL,
    completed_at   INTEGER NOT NULL,
    PRIMARY KEY (profile_id, organ_id, section_index)
  );`,
  `INSERT INTO lesson_progress (profile_id, organ_id, section_index, completed_at)
    SELECT 1, organ_id, section_index, completed_at FROM lesson_progress_v2;`,
  `DROP TABLE lesson_progress_v2;`,

  `ALTER TABLE badge RENAME TO badge_v2;`,
  `CREATE TABLE badge (
    profile_id  INTEGER NOT NULL,
    key         TEXT NOT NULL,
    earned_at   INTEGER,
    PRIMARY KEY (profile_id, key)
  );`,
  `INSERT INTO badge (profile_id, key, earned_at) SELECT 1, key, earned_at FROM badge_v2;`,
  `DROP TABLE badge_v2;`,

  `ALTER TABLE quiz_attempt ADD COLUMN profile_id INTEGER NOT NULL DEFAULT 1;`,
  `ALTER TABLE ar_placement ADD COLUMN profile_id INTEGER NOT NULL DEFAULT 1;`,
  `ALTER TABLE tutor_message ADD COLUMN profile_id INTEGER NOT NULL DEFAULT 1;`,

  `CREATE TABLE activity_progress (
    profile_id    INTEGER NOT NULL,
    organ_id      TEXT NOT NULL,
    activity_id   TEXT NOT NULL,
    completed_at  INTEGER NOT NULL,
    PRIMARY KEY (profile_id, organ_id, activity_id)
  );`,
  `INSERT INTO activity_progress (profile_id, organ_id, activity_id, completed_at)
    SELECT 1,
      substr(${ACTIVITY_REST}, 1, instr(${ACTIVITY_REST}, ':') - 1),
      substr(${ACTIVITY_REST}, instr(${ACTIVITY_REST}, ':') + 1),
      CAST(value AS INTEGER)
    FROM app_state WHERE key LIKE 'activity:%';`,
  `DELETE FROM app_state WHERE key LIKE 'activity:%';`,
];
