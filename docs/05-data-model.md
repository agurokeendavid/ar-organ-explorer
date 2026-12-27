# 05 — Data model

Offline-first, local only. SQLite for progress and the tutor thread; bundled JSON for content.

## Bundled content

`data/content.json` ships in the app (import it, or seed SQLite from it on first launch).
Shape:

```ts
type Content = {
  organs: Organ[];
  sections: Record<string, Section[]>;   // organId → lesson sections
  quiz: Record<string, Question[]>;      // organId → questions
  tutor: { q: string; a: string; organId?: string; source?: string }[]; // saved offline answers
  badges: { list: BadgeEntry[] };
};

type Organ = {
  id: 'heart' | 'lungs' | 'digestive' | 'brain' | 'kidneys' | 'skeleton';
  name: string;          // "Heart"
  system: string;        // "Circulatory system"
  model: string;         // "heart.glb"
  blurb: string;
  lessonTitle: string;   // "How the heart works"
  totalLessons: number;
  stats: { value: string; label: string }[];   // exactly 2
  parts: { name: string; description: string; node?: string }[];
  views?: OrganView[];   // several models for one topic (Reproductive: male, female); the first is
                         // the default. Read through getOrganView(organ, viewId)
};

type Section  = { title: string; body: string; keyword: string; definition: string; figure: string;
                  showModel?: boolean; modelView?: string /* a views[].id */ };
type Question = { q: string; options: string[]; answer: number; why: string };
```

Only the heart currently has full lesson sections and quiz questions; the other five systems have
organ, parts and stats. Missing sections/questions must degrade gracefully: the Lessons row still
opens, and the lesson/quiz entry shows "Coming soon" instead of an empty reader.

## SQLite schema

```sql
CREATE TABLE lesson_progress (
  organ_id       TEXT NOT NULL,
  section_index  INTEGER NOT NULL,
  completed_at   INTEGER NOT NULL,
  PRIMARY KEY (organ_id, section_index)
);

CREATE TABLE quiz_attempt (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  organ_id    TEXT NOT NULL,
  score       INTEGER NOT NULL,
  total       INTEGER NOT NULL,
  answers     TEXT NOT NULL,          -- JSON array of picked indices
  taken_at    INTEGER NOT NULL
);

CREATE TABLE ar_placement (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  organ_id   TEXT NOT NULL,
  placed_at  INTEGER NOT NULL
);

CREATE TABLE badge (
  key        TEXT PRIMARY KEY,
  earned_at  INTEGER
);

CREATE TABLE tutor_message (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  from_bot  INTEGER NOT NULL,
  text      TEXT NOT NULL,
  sent_at   INTEGER NOT NULL
);

CREATE TABLE app_state (key TEXT PRIMARY KEY, value TEXT NOT NULL);
```

Migrations: numbered files under `src/data/migrations/`, applied by `PRAGMA user_version`. The block
above is version 1.

### Version 3: pupil profiles

- `profile (id, name, created_at)`.
- `profile_id` on `lesson_progress` and `badge` (in their primary keys), `quiz_attempt`,
  `ar_placement` and `tutor_message`.
- `activity_progress (profile_id, organ_id, activity_id, completed_at)` replaces the `activity:*` keys.
- `app_state` keeps only tablet-wide values (`setting:theme`).
- Existing data becomes the profile "Explorer 1"; a clean install starts with none.

### Version 4: videos

- `video_watch (profile_id, organ_id, watched_at)`, primary key `(profile_id, organ_id)`: one row
  once that topic's video has played to the end (first finish wins). Removed with its profile.

### Version 5: online tutor

- `tutor_cache (question_norm PRIMARY KEY, question, answer, model, created_at)`: ChatGPT answers
  kept for offline reuse (docs/06). Tablet-wide, not per profile; holds no names. Capped at the
  500 newest rows.
- `tutor_message.source` (`saved` | `ai` | `notice`, default `saved`): labels each reply in the chat.
- `app_state` keys `setting:tutorRemoteCalls` (JSON list of recent ChatGPT call times, for the
  5 per 10 minutes limit) and `setting:tutorRemoteDay` (`{ day, count }`, for the 40 per day
  limit). Both per device.

### Version 6: quiz drafts

- `quiz_draft (profile_id, organ_id, question_set, answers, updated_at)`, primary key
  `(profile_id, organ_id)`: the answers checked so far in an unfinished quiz. Removed when the quiz
  is finished or with its profile. Ignored when `question_set` is not the current one.

## Derived values

| UI value | Derivation |
|---|---|
| Home continue ratio ("3/8") | `COUNT(lesson_progress WHERE organ_id=?)` / `organ.totalLessons` |
| Continue bar % | same ratio, floor 4% so an empty bar still reads as a bar |
| Lessons row progress | same, per organ |
| Progress stat: lessons finished | distinct `(organ_id, section_index)` rows |
| Progress stat: quizzes taken | `COUNT(quiz_attempt)` |
| Progress stat: organs in AR | `COUNT(DISTINCT organ_id) FROM ar_placement` |
| Day streak | distinct `date(completed_at)` run ending today, across all activity tables |

## Badge rules

| Key | Condition |
|---|---|
| `first_lesson` | any `lesson_progress` row |
| `topic_<organId>` | every section of that topic completed (one per topic, e.g. Circulatory Expert) |
| `blood_traveler` | `activity_progress` for `heart` / `circulation-routes` |
| `quiz_starter` | any `quiz_attempt` |
| `quiz_ace` | a `quiz_attempt` with `score = total` (and `total > 0`) |
| `ar_beginner` | any `ar_placement` |
| `ar_adventurer` | `COUNT(DISTINCT organ_id) FROM ar_placement >= 3` |
| `curious_mind` | ≥ 5 tutor questions asked |
| `streak_3` | streak ≥ 3 (lessons, quizzes, AR and activities all count) |
| `full_explorer` | six topics are published and every section of each is completed (hidden topics never count; the badge is hidden until then, `minTopics: 6`) |
| `video_fan` | any `video_watch` row |
| `game_player`, `game_champion` | no rule until games are built |

Rules live in `src/data/badgeRules.ts`; names, wording, icons and which feature a badge needs live in
`content.json` → `badges.list`. Earned rows whose key is no longer listed (the old `lung_learner`)
are kept but not shown.
Evaluate after each write, in one function, so badge logic has a single home.

## Prototype seed data

The prototype shows Ana mid-way: heart 3/8, lungs 1/6, others 0. Ship the app **empty** —
that state is illustrative. Optionally add a dev-only "seed demo progress" action for
screenshots and the dissertation demo.
