// Online AI Tutor (docs/06-ai-tutor.md): answers fetched from ChatGPT are cached on the device so
// the same question can be answered again offline. The cache belongs to the tablet, not to a pupil
// (it holds questions and answers only, never a name). tutor_message gets a source so the chat can
// label each reply; rows from before this migration are saved answers.
export const version = 5;

export const statements = [
  `CREATE TABLE tutor_cache (
    question_norm TEXT PRIMARY KEY,
    question      TEXT NOT NULL,
    answer        TEXT NOT NULL,
    model         TEXT NOT NULL,
    created_at    INTEGER NOT NULL
  );`,
  `ALTER TABLE tutor_message ADD COLUMN source TEXT NOT NULL DEFAULT 'saved';`,
];
