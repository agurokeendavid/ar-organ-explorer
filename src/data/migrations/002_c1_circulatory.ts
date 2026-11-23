// C1: the heart lesson was replaced by the Circulatory System module (docs/content-delivery/
// 01-circulatory.md). The old four heart sections are not equivalent to the new ones, so their
// completions are moved to an archive table instead of silently counting toward new sections.
// Quiz attempts are kept as-is; a question_set column records which question set the stored
// positional answers refer to (legacy rows → '<organ>:legacy').
export const version = 2;

export const statements = [
  `CREATE TABLE IF NOT EXISTS lesson_progress_archive (
    organ_id       TEXT NOT NULL,
    section_index  INTEGER NOT NULL,
    completed_at   INTEGER NOT NULL,
    content_version TEXT NOT NULL,
    archived_at    INTEGER NOT NULL
  );`,
  `INSERT INTO lesson_progress_archive (organ_id, section_index, completed_at, content_version, archived_at)
    SELECT organ_id, section_index, completed_at, 'heart:legacy', CAST(strftime('%s','now') AS INTEGER) * 1000
    FROM lesson_progress WHERE organ_id = 'heart';`,
  `DELETE FROM lesson_progress WHERE organ_id = 'heart';`,
  `ALTER TABLE quiz_attempt ADD COLUMN question_set TEXT;`,
  `UPDATE quiz_attempt SET question_set = organ_id || ':legacy' WHERE question_set IS NULL;`,
];
