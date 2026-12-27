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
    ├─ ARScan      { organId }   (AR Scanner and, once anchored, AR View: one AR session)
    ├─ Viewer      { organId, partName? }
    ├─ Quiz        { organId }
    ├─ Results     { organId, answers, newBadgeKeys }
    ├─ Progress
    ├─ Achievements
    ├─ EditName
    ├─ Tutor
    └─ About        (from the small link at the bottom of Home)
```

The NavBar (rail or bottom bar) resets to `[Home, target]`. Switching, adding or removing a pupil
remounts the pupil tree, so nothing carries over. Rotating never remounts the navigator.
AR View is a phase of `ARScan`, not a route, so the AR anchor survives (docs/decisions.md → M7).
The camera hides the nav bar (`useImmersive`). Videos are a step inside Lesson (`sectionIndex` = number of sections), not a route. Planned: Games.

## Screen state

Per-screen local state (`useState`/`useReducer`), matching the prototype:

| Screen | State |
|---|---|
| Lesson | `sectionIndex: 0..3` |
| ARView / Viewer | `selectedPart: string` (defaults to `organ.parts[0].name`) |
| ARView / Viewer | `tool: 'rotate' \| 'scale' \| 'move'`, `labelsVisible: boolean` (default true) |
| ARScan (gate) | `ArGate: 'checking' \| 'explain' \| 'denied' \| 'blocked' \| 'unsupported' \| 'ready'` (`src/features/ar/arGate.ts`) |
| ARScan (camera) | `ScanState` (`scanReducer` in `src/features/ar/scanState.ts`): `mode: 'card' \| 'table'`, camera tracking, card in view, surface found, `placed`; derived `tracking: 'searching' \| 'found' \| 'lost' \| 'dark' \| 'unsupported'` |
| Quiz | `questionIndex`, `picked: number \| null`, `checked: boolean`, `answers: number[]` |
| Tutor | `messages: { id; fromBot; text }[]` (from `tutor_message`), `draft`, `busy` |

## Shared state

Keep it small. One context or Zustand store:

- `activeOrganId` — what the AR and Quiz tabs act on. Set whenever the user opens an organ or
  lesson. Default `heart`.
- `connectivity` — used only by the AI Tutor (2026-12-27, docs/06): `useNetInfo` drives its
  subtitle, and `NetInfo.fetch()` skips the ChatGPT call when offline so the call limit is not
  spent. It never gates navigation or content; saved answers always work.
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
| Lesson "Take the quiz" | `Quiz { organId }`, continuing the saved draft if there is one |
| Quiz "Check answer" | `checked = true`, append `picked` to `answers`, save them to `quiz_draft` |
| Quiz next / see results | advance, or `Results` (replace Quiz in the stack) write `quiz_attempt` and delete the `quiz_draft` |
| "Try again" | `Quiz` with `questionIndex 0`, `answers []` |
| AR & 3D (nav bar) | `ARScan { organId: activeOrgan }` |
| AR card in view / table placed | AR View phase with the first part selected; write `ar_placement` once per organ per session, then `evaluateAndPersistBadges()` |
| "Place on a table" / "Scan an AR card instead" | `mode` → `table` / `card` (only before anything is placed) |
| Camera denied / blocked / unsupported, "Skip — use without AR" | `Viewer { organId }` replaces `ARScan` |
| Label / part chip tap | `selectedPart`, info sheet content follows |
| Reset in AR | tool → `rotate`, transform → default, part → first |
| Tutor saved-question chip / Send | write the question and the answer to `tutor_message`, then `evaluateAndPersistBadges()` |

## Progress writes

Write on completion, not on mount: a lesson section when the user advances past it, a quiz attempt
when results render, an AR placement when the model anchors. All writes are local and synchronous
enough to be fire-and-forget; never block the UI on them.
