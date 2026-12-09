# 03 — Navigation and state

## Route map

```
UiProvider (theme, window size) → ProfileProvider (pupils)
├─ no pupil chosen: IntroNavigator (native-stack)
│   ├─ Welcome      (tablet has no pupils)
│   ├─ Who          (tablet has pupils; first screen of every launch)
│   └─ NewName
└─ pupil chosen: PupilShell = PupilNavigator (native-stack, headers off) + NavBar
    ├─ Home
    ├─ Lessons
    ├─ Lesson      { organId, sectionIndex? }
    ├─ Activity    { organId, activityId }
    ├─ ARScan      { organId }
    ├─ Viewer      { organId, partName? }
    ├─ Quiz        { organId }
    ├─ Results     { organId, answers, newBadgeKeys }
    ├─ Progress
    ├─ Achievements
    ├─ EditName
    └─ Tutor
```

The NavBar (rail or bottom bar) resets to `[Home, target]`. Switching, adding or removing a pupil
remounts the pupil tree, so nothing carries over. Rotating never remounts the navigator.
Planned: ARView, Videos, Games.

## Screen state

Per-screen local state (`useState`/`useReducer`), matching the prototype:

| Screen | State |
|---|---|
| Lesson | `sectionIndex: 0..3` |
| ARView / Viewer | `selectedPart: string` (defaults to `organ.parts[0].name`) |
| ARView / Viewer | `tool: 'rotate' \| 'scale' \| 'move'`, `labelsVisible: boolean` (default true) |
| ARScan | `tracking: 'searching' \| 'found' \| 'lost' \| 'dark' \| 'unsupported'` |
| Quiz | `questionIndex`, `picked: number \| null`, `checked: boolean`, `answers: number[]` |
| Tutor | `messages: { id; fromBot; text }[]` (from `tutor_message`), `draft`, `busy` |

## Shared state

Keep it small. One context or Zustand store:

- `activeOrganId` — what the AR and Quiz tabs act on. Set whenever the user opens an organ or
  lesson. Default `heart`.
- `connectivity` — not used in v1. The tutor answers offline only and its status always reads
  "saved answers only" (docs/06). If an online tutor is added, NetInfo is display only and never
  gates navigation or content.
- `profile` — the pupil in use (`ProfileProvider`); repositories scope every query with it
  (`src/data/currentProfile.ts`).
- `theme` — light/dark, saved for the tablet in `app_state` (`setting:theme`).
- `progress` — read model over SQLite (per-system `done`/`total`, quiz scores, AR placements,
  streak). Invalidate after each write.

## Key transitions

| Trigger | Effect |
|---|---|
| Get started / New pupil | `NewName`; saving or skipping creates the profile and opens Home |
| Pupil card on Who | select the profile, open Home |
| Switch pupil | clear the profile, open Who |
| Home continue card | `Lesson { organId: activeOrgan, sectionIndex: first unfinished }` |
| Path step on Lessons | `Lesson`, `Activity` or `Quiz`; set `activeOrganId` |
| Activity completed | write `activity_progress`; the lesson re-reads it on focus |
| Lesson "Next section" | `sectionIndex + 1`; write `lesson_progress` |
| Lesson "Take the quiz" | `Quiz { organId }` with fresh state |
| Quiz "Check answer" | `checked = true`, append `picked` to `answers` |
| Quiz next / see results | advance, or `Results` (replace Quiz in the stack) and write `quiz_attempt` |
| "Try again" | `Quiz` with `questionIndex 0`, `answers []` |
| AR place | `ARView { organId, partName: firstPart }`; write `ar_placement` |
| Label / part chip tap | `selectedPart`, info sheet content follows |
| Reset in AR | tool → `rotate`, transform → default, part → first |
| Tutor saved-question chip / Send | write the question and the answer to `tutor_message`, then `evaluateAndPersistBadges()` |

## Progress writes

Write on completion, not on mount: a lesson section when the user advances past it, a quiz attempt
when results render, an AR placement when the model anchors. All writes are local and synchronous
enough to be fire-and-forget; never block the UI on them.
