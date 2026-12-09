# Decisions

One line of reasoning per deviation or open choice (see AGENTS.md).

## 3D viewer renderer — `react-native-filament` (M6)

- **Choice:** the non-AR 3D viewer uses `react-native-filament` 1.11 (+ its peer
  `react-native-worklets-core`), not ViroReact's `ViroSceneNavigator`.
- **Why:** M6 was built on React Native 0.87, and no `@reactvision/react-viro` release supported
  it (3.1.x pins RN 0.86, 3.2.x pins RN 0.88). `docs/04-ar-and-3d.md` allows Filament for the
  viewer.
- **RN 0.88 upgrade:** the project then moved to RN 0.88.1 so that M7 can use ViroReact
  3.2.x. The viewer stays on Filament because it works and is verified. Moving it onto Viro's
  non-AR scene in M7 is optional, not required.
- **What is shared with AR:** everything that isn't rendering lives in `src/features/ar/`
  as plain TypeScript, including transform rules (`transform.ts`), label resolution
  (`labels.ts`), node aliases (`nodeAliases.ts`), `ControlBar`, `LabelOverlay` and
  `PartInfoSheet`. M7 reuses these and only swaps the renderer.
- **Babel (known risk):** Filament documents `react-native-worklets-core/plugin`, but this app
  already uses Reanimated 4's `react-native-worklets/plugin`, and both act on `'worklet'`
  functions. Scoping the worklets-core plugin to Filament's sources made the scene crash
  ("FilamentBuffer has already been manually released"), so `babel.config.js` keeps **only**
  Reanimated's plugin. In that setup Filament's render callbacks run correctly. This was
  verified on the emulator: all six models load, and rotate, scale, reset, picking, and
  leaving and reopening the viewer all work. Re-verify after upgrading Filament, worklets-core
  or Reanimated. App code must not write its own worklets-core worklets.

- **NDK pin:** `android/build.gradle` forces every Android library module onto the
  project's `ndkVersion`. Filament and worklets-core don't pin one, so they built with the
  newest installed NDK (28) and crashed at load with `UnsatisfiedLinkError:
  __cxa_init_primary_exception`, because the app ships NDK 27's `libc++_shared.so`.
- **RN 0.87+ patch:** Filament 1.11 calls `InteractionManager`, which RN 0.87 removed (still
  removed in 0.88).
  `scripts/patch-filament.mjs` runs on `postinstall` and swaps in `requestIdleCallback`.
  Drop the script once Filament ships a fix. (`patch-package` couldn't diff the ~340 MB
  package.)

## Placeholder models (M6)

- **Update (C1):** `heart.glb` is now a real anatomical model (see "C1 heart model" below).
  The other five remain placeholders and are not shown in the pilot catalog.
- `assets/models/*.glb` are **generated placeholders** (`scripts/make-placeholder-models.mjs`).
  Each one is a translucent body plus one sphere per part, and each sphere's node is named by
  its `content.json` `node`. They are not anatomy and must be replaced before release.
- Their overall sizes deliberately range from mm-scale to m-scale, to prove that bounding-box
  normalization keeps the UI independent of geometry.
- To swap one in, drop a real GLB in with the same filename. If its node names differ, add a
  rename map in `src/features/ar/nodeAliases.ts`.

## Transform caps not stated in the docs (M6)

- **Move:** the offset is capped at ±0.18 m (one normalized model length) on each screen axis,
  so the model can't be dragged off the stage. Rotation (Y axis only) and scale (0.5×–3×) follow
  `docs/04-ar-and-3d.md`.
- **Pinch:** pinch always scales, whichever tool is selected. One-finger drag applies the
  selected tool.
- **Tapping a mesh:** a tap selects a part only when the tapped entity's own node name is a
  part node (after aliases). Real models should name the mesh node itself, not just a parent
  empty.

## Viewer layout (M6)

- **Part chips and info sheet:** the chips show by default. Tapping a chip, label or part mesh
  opens the info sheet in the same slot, and "Back to parts" returns to the chips. The sheet is
  inline rather than modal, so the model stays interactive while it is open.
- **Labels:** the selected part's label shows first, then the others in content order, at most
  three. Labels whose node projects outside the stage are hidden.

## Build environment (Windows)

- Native builds need Windows long paths plus CMake ≥ 3.31 (ninja ≥ 1.12). See RUNNING.md.

## C1 heart model (Circulatory pilot)

- **Source:** BodyParts3D 4.0 (`partof_BP3D_4.0_obj_99.zip`), © The Database Center for Life
  Science (DBCLS), **CC BY-SA 2.1 JP**. No free MCP/connector in the session could generate
  meshes (only 2-D image tools were available), so a freely licensed mesh was used.
- **Build:** `scripts/build-heart-model.mjs` (glTF-Transform + meshoptimizer, dev-only deps)
  turns the chamber-cavity and great-vessel OBJs into a Y-up, metre-scale, centred GLB with
  one mesh node per part, named with the `content.json` `node` (so `nodeAliases.ts` stays
  empty). Each part node sits at its own bbox centre because labels anchor at node origins.
- **Chambers are cavity casts** (BodyParts3D "Cavity of right atrium" etc.), not walls: this
  shows all four chambers without a cut plane. 19,413 triangles, 351 KB, no texture.
- **No mesh compression:** the uncompressed file is 351 KB (budget 3 MB), so Draco/meshopt
  was skipped to avoid an extra decoder dependency in Filament and ViroReact.
- **Licence obligations:** the GLB is an adaptation, so it is CC BY-SA 2.1 JP too. The
  credit is shown under the model in the 3D viewer (`organ.modelCredit`) and recorded in
  `docs/content-delivery/01-circulatory.md`. App code is not affected by share-alike.

## Content-driven pilot catalog (C1)

- Only organs with an entry in `content.json` → `contentVersion` are listed to pupils
  (`getPublishedOrgans`). Unfinished milestone screens (Tutor/M9, Progress/M8) are hidden
  in release builds via `src/app/pilot.ts`, and are still reachable in debug builds.
- AR (M7) isn't built. `ARScanScreen` shows the spec's "unsupported" state with the 3D
  viewer for every device, and requests no camera permission.

## Lesson progress semantics (C1)

- `markSectionComplete` is `INSERT OR IGNORE`: a section is recorded once and keeps its
  first completion time, whichever final action (Take the quiz / Back to lessons) is used.
- Resume opens the **first unfinished** section, not `completed count`.
- Migration 002 archives the legacy heart completions (`lesson_progress_archive`), because
  the old four sections don't match the new ones. It also adds `quiz_attempt.question_set`
  (`heart:c1` for new attempts, `<organ>:legacy` for old ones), so stored positional
  answers stay interpretable. Badges already earned are kept.
- Migrations now run inside a transaction each.

## Client outline and Bright Classroom (2026-12-01)

- Source: `design/outline_parts_and_features_ar_learning_application.jpg` and the owner's answers,
  recorded in README.md under "Approved direction".
- **Pupil name:** the owner asked for a name at first launch, editable from Home. Proposed handling
  under the child-privacy guardrail in AGENTS.md: nickname allowed, optional, on-device only, no
  account, never sent anywhere.
- **AR entry:** scan a printed picture of the bundled model. Dropping table placement is unconfirmed.
- **Tutor:** offline saved answers only; no remote client is planned.
- **Profiles:** tablets are shared, so each pupil gets a local profile with separate progress and no
  password. Needs a migration of the single-pupil tables (README, "Technical note").
- **Organ detail** merges into the 3D Viewer.
- **AR cards:** a ready-made PDF of six cards, printed by the school. No printing from the app.

## Bright Classroom build (2026-12-01)

- The client approved the livelier design. Built: theme and dark mode, adaptive layouts, Get started,
  profiles, Home, Lessons path, Lesson, Activity, 3D Viewer (with Organ detail), Quiz, Results,
  Progress Report. Not built: AR (M7), videos, games, achievements, tutor (M9).
- **No new native library:** the robot and drops are bundled PNGs, the blood map is plain views and
  the raised edges are `boxShadow`.
- **Navigation:** one native stack with our own bar/rail. The unused `@react-navigation/bottom-tabs`
  was removed, as were the dev-only component gallery and data panel.
- **AR & 3D in the nav bar opens the 3D Viewer** until AR exists; AR Scanner on Home shows the fallback.
- **Progress Report was brought forward from M8** because it needs no new content. Achievements wait
  for the client's badge names.
- **`android:gwpAsanMode="never"`:** Android's GWP-ASan memory sampler, on for a random few launches,
  froze the app ("isn't responding"): it walks a Hermes fiber stack, crashes and deadlocks. Forced on
  with system properties it froze 11 of 12 observed launches at one sampling rate (0 of 3 at another) on the API 37 x86_64 emulator. Those properties
  override the manifest, so the opt-out itself was not provable there; without forcing, 8 of 8
  launches were clean. Cost: no GWP-ASan bug sampling in this app.

## M9 AI Tutor (2026-12-10)

- **Offline saved answers only, typing on.** The matcher is local, so typed questions work with no
  internet too; the composer is never disabled for connectivity and NetInfo is not used.
  `TutorClient` stays as the boundary; no remote client, service or key exists.
- **Five Circulatory Q&As added** with the owner's approval. Answers are copied verbatim from the
  C1 lesson; question wording is new app copy pending teacher review.
- **AI Tutor is rail-only** in the navigation, as in the prototype; the bottom bar keeps five
  entries. Home lists it under AI Support.
- **Keyboard:** edge-to-edge Android does not resize the window for the keyboard, so the tutor pads
  its body by the keyboard overlap (`useKeyboardOverlap`).
- **Nav labels stretch to the item width** so Android does not wrap a bold label early (it showed
  "AI" for "AI Tutor").
- `SHOW_UNFINISHED_SCREENS` was removed; no screen is debug-only now.

## M10 Onboarding and polish (2026-12-10)

- **Onboarding is the existing intro** (Get started, Name, Who is learning?). "First launch" means
  the tablet has no pupils, read from the profiles table; no MMKV flag, since a second flag could
  disagree with the profiles after a pupil is removed.
- **Camera-permission denial moves to M7.** No screen asks for the camera until AR exists, so there
  is nothing to deny yet; the AR Scanner fallback already opens the 3D viewer.
- **Badge pop-up at the bottom of the content area**, not over the header, where it hid the title.
  It now has its own TalkBack label (it read ", New badge: …").
- **Lesson two-pane in any landscape window** (`sideBySide`), with the picture pane fixed and the
  section scrolling on its own. Before, the picture scrolled away and left an empty column, and
  phones on their side and large-text tablets had no two-pane lesson at all.
- **`short` layout** for landscape windows under 480 dp tall: compact bottom bar (icon beside label,
  48 dp items) and header padding, about 45 dp more content height on a phone on its side.
- Progress stat labels use the singular for one ("1 lesson finished").
