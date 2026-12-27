// Quizzes have 20 questions (client, 2026-12-27), so a half-finished quiz is kept: one row per
// pupil and topic with the answers checked so far, removed when the quiz is finished.
// `question_set` guards the positional answers: a draft of an older question set is ignored.
export const version = 6;

export const statements = [
  `CREATE TABLE quiz_draft (
    profile_id    INTEGER NOT NULL,
    organ_id      TEXT NOT NULL,
    question_set  TEXT NOT NULL,
    answers       TEXT NOT NULL,
    updated_at    INTEGER NOT NULL,
    PRIMARY KEY (profile_id, organ_id)
  );`,
];
