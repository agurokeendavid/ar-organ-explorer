// Supplementary Videos (client outline 3.1): one row per pupil and topic once the topic's video
// has been watched to the end. First finish wins; Video Fan is earned from these rows.
export const version = 4;

export const statements = [
  `CREATE TABLE video_watch (
    profile_id  INTEGER NOT NULL,
    organ_id    TEXT NOT NULL,
    watched_at  INTEGER NOT NULL,
    PRIMARY KEY (profile_id, organ_id)
  );`,
];
