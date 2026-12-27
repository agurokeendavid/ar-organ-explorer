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
- AR (M7) was built on 2026-12-10 (see "M7 AR Scanner and AR View"). Before that, `ARScanScreen`
  showed the "unsupported" state on every device and asked for no camera.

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
- **AR entry:** scan a printed picture of the bundled model. Table placement stays as a fallback
  (owner, 2026-12-10; see M7 below) until the client answers follow-up question 1.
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
- **AR & 3D in the nav bar opened the 3D Viewer** until AR existed; since M7 it opens the AR Scanner.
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
  is nothing to deny yet; the AR Scanner fallback already opens the 3D viewer. (Done in M7.)
- **Badge pop-up at the bottom of the content area**, not over the header, where it hid the title.
  It now has its own TalkBack label (it read ", New badge: …").
- **Lesson two-pane in any landscape window** (`sideBySide`), with the picture pane fixed and the
  section scrolling on its own. Before, the picture scrolled away and left an empty column, and
  phones on their side and large-text tablets had no two-pane lesson at all.
- **`short` layout** for landscape windows under 480 dp tall: compact bottom bar (icon beside label,
  48 dp items) and header padding, about 45 dp more content height on a phone on its side.
- Progress stat labels use the singular for one ("1 lesson finished").

## M7 AR Scanner and AR View (2026-12-10)

- **Library:** `@reactvision/react-viro` **3.2.3** (pinned `~3.2.3`; 3.2.x is the line for RN 0.88)
  with ARCore 1.43 from its `arcore_client` AAR. Viro ships prebuilt AARs, so it is linked by hand
  (`android/settings.gradle`, `android/app/build.gradle`, `MainApplication.kt`), not by autolinking
  or the Expo plugin. `play-services-location` is left out: no Geospatial API, no location.
- **AR entry (owner, 2026-12-10): card first, table as a fallback.** The scanner looks for the
  printed AR card (ARCore Augmented Images through `ViroARImageMarker`); "Place on a table" switches
  to the earlier plane-placement flow in the same session. If the client drops table placement
  (README follow-up 1), remove that button and the `table` mode in `scanState.ts`.
- **Card for an unpublished topic:** shows "<system> is coming soon" and places nothing. Only the
  heart card exists, so this is unit-tested but can't be seen on a device yet.
- **AR View is a phase of the `ARScan` route, not its own route.** A route change would tear down the
  AR session and lose the anchor; the spec requires the anchor to survive tool and label changes.
- **One anchor per session.** Card mode: the model is a child of the image marker. Table mode: a
  node at the centre-ray hit point (`performARHitTestWithRay` along the camera's forward vector),
  turned to face the pupil. Not an ARCore plane anchor: Viro 3.2's `createAnchoredNode` can't hold
  children, and `ViroARPlaneSelector` can't be selected from a button. A small drift is possible.
- **Card out of view:** after 0.9 s without full tracking (ARCore's last-known pose doesn't count)
  the model hides and a "Move slowly and point at your AR card again" toast shows. The owner didn't
  choose "keep the model when the card is lost".
- **Labels in AR:** ViroReact can't read sub-node positions, so `scripts/build-model-meta.mjs`
  writes each GLB's box and node origins to `src/features/ar/modelMeta.json` (re-run when a model
  changes; a test checks every content node is in it). Each visible label is an empty Viro node at
  its part; ~8×/s its world position (`getTransformAsync`) goes through `project()` into the
  viewer's `LabelOverlay`. Viro's `project()` is taken to answer in physical pixels (divided by
  `PixelRatio`); confirm on a device (checklist item in docs/content-delivery/01-circulatory.md).
- **Usage ping off.** Viro 3.x sends ReactVision a request on every navigator mount (random install
  id, package name, device model, versions). AGENTS.md allows no telemetry, so it is off natively
  (`com.reactvision.ViroTelemetryEnabled=false` in the manifest) and in JS
  (`ViroTelemetry.setEnabled(false)` in `src/features/ar/viro/index.ts`, the only Viro entry point).
  A test checks both. Re-check after any Viro upgrade.
- **AR Optional install:** `com.google.ar.core` is `optional`, and the camera, motion sensors and
  GLES 3 (which Viro's AAR marks required) are `required="false"`, so tablets without them still
  install the app. Viro's recording, storage, NFC, vibration and Quest permissions are removed with
  `tools:node="remove"`; CAMERA is the only dangerous permission. WorkManager (a Viro dependency)
  still adds WAKE_LOCK, RECEIVE_BOOT_COMPLETED and FOREGROUND_SERVICE (normal permissions).
- **ARM only.** Viro ships arm64-v8a/armeabi-v7a libraries only. `MainApplication` registers the Viro
  package only if `libviro_renderer.so` loads, so x86/x86_64 devices (and emulators) start normally
  and get the 3D viewer. The packaged `libc++_shared.so` is Viro's copy (same NDK 27 toolchain,
  clang r522817b, identical exported symbols); re-check on a Viro or NDK upgrade.
- **ARCore check at AR entry**, retried while ARCore answers "transient". ARCore reports
  "supported" for a capable device without Google Play Services for AR; Viro then asks the Play
  Store to install it. If tracking never starts within 20 s of foreground time (the clock pauses
  while the Play Store is open), the scanner shows the fallback with "This tablet may need Google
  Play Services for AR." Limited tracking (a dim room) counts as started.
- **Camera permission:** asked only when AR starts on a capable device, after the prototype's
  "Camera access" explainer. Denied → "The camera is off" with Allow camera / Open 3D viewer;
  "don't ask again" → Open Settings, re-read on return. react-native-permissions can't tell
  "blocked" from "denied" on Android before a request, so re-entering after a block shows the
  denied card first and one tap on Allow camera shows the Settings card.
- **Placements and badges:** one `ar_placement` row per organ per AR session (card or table), then
  `evaluateAndPersistBadges()`. `ar` is in `BUILT_FEATURES`, so AR beginner and AR Adventurer show.
  AR beginner reads "Scans the first AR card", but a table placement earns it too (the table has
  no source column); restrict it if the client drops or keeps table placement separately.
- **Navigation:** the nav bar's AR & 3D opens the AR Scanner (AR is the entry point); every
  fallback offers the 3D viewer. The nav bar hides while the camera is open (`useImmersive`).
- **The 3D viewer stays on Filament**; only the pure label/transform code is shared.
- **Pre-existing crash fixed:** `MainActivity` now calls `super.onCreate(null)`, as
  react-native-screens requires. Before, recreating the activity (e.g. changing the font size with
  the app open) crashed it ("Screen fragments should never be restored"). The app now restarts at
  "Who is learning?" instead.

## C2 Respiratory (2026-12-12)

- **Started before C1 sign-off.** The owner chose to build the remaining systems first (C2 → C6, one
  at a time, pausing after each for the owner's OK), then videos, then games. C1's device and
  reviewer checks stay open.
- **Lung model from two BodyParts3D releases.** Release 4.0 has only the lungs' airway and vessel
  trees, not the outer lung surface, so the lobes and diaphragm come from release 3.0 (same
  licence, same coordinate frame) and the nose, windpipe and bronchi from 4.0.
- **Shared model builder.** `scripts/build-bp3d-model.mjs <organ>` with a part list per organ in
  `scripts/models/`, for C2–C6. `build-heart-model.mjs` stays as it is, so heart.glb doesn't change.
- **Home Continue moves on.** The card shows the active topic while it is unfinished, otherwise the
  first unfinished published topic, and makes that the active topic (so the Quiz tab matches).
- **Tutor answers follow publishing.** Saved answers tied to an unpublished topic are hidden
  (`getTutorEntries()`), so a topic can be built and kept hidden (Reproductive) without leaking
  its answers. The unsourced placeholder "Why do we need lungs?" was replaced by sourced answers.
- **No C2 lesson activity.** The brief's optional breathing tap-through is left for the interactive
  games task.

## C3 Digestive (2026-12-12)

- **Started on the owner's OK** with the C1 and C2 device and reviewer checks still open. No pilot
  APK for C3 (owner: build one only on request); emulator checks used a temporary x86_64 build.
- **Digestive model: trunk from BodyParts3D 3.0, mouth from 4.0.** 4.0's stomach, gullet and
  gallbladder sit 10–25 mm lower than 3.0's, and 4.0 splits the liver and intestines into many
  segment, wall and vessel files, so every trunk organ comes from 3.0 (one frame). The mouth is
  4.0's gums, tongue and submandibular glands; 3.0's teeth would sit about 10 mm off, so the model
  has no teeth. The missing throat hides the head/trunk offset.
- **Label anchor at a chosen surface point.** The shared builder gained `anchor: { near: [x,y,z] }`
  because the large intestine's box centre lies among the small-intestine coils. heart.glb and
  lungs.glb are unchanged.
- **Word tables as lists.** The lesson reader has no table block, so Table 1 and Table 2 are shown
  as bullet lists ("Organ – Main Function"; "… Food Sources: …"). Formatting only; recorded in the
  delivery doc.
- **Ordered food route without a new activity.** Section 3 is the source's Steps 1–6 with the route
  sentence as its keyword card; the supporting organs follow the steps. A tap-through activity is
  left for the games task, as for C2.
- **Unsourced tutor answer replaced.** The general "What happens to food after we eat?" answer was
  not from any source; the same question now has a sourced Digestive answer.

## C4 Skeletal (2026-12-12)

- **Started on the owner's OK** with the C1–C3 device and reviewer checks still open. No pilot
  APK for C4 (owner: build one only on request); emulator checks used a temporary x86_64 build.
- **Skeleton model from BodyParts3D 4.0 only.** Every bone is in 4.0's part_of set, so nothing is
  mixed with 3.0 (offset 10–25 mm in the trunk). Eight pickable parts follow the source's axial and
  appendicular lists (skull, vertebral column, rib cage, sternum, shoulder girdle, arms and hands,
  pelvic girdle, legs and feet). About 580k source triangles are simplified to 39.7k with per-part
  budgets (skull 9k most); no textures, so the 2048² skeleton texture allowance is unused. 4.0 has
  no coccyx; the vessels and muscles it files under the arm and the eyes and hyoid it files under
  the skull are left out. Paired and ring-shaped parts anchor their labels on one side with
  `anchor: { near }`; the shared builder is unchanged.
- **Placeholder replaced.** The unsourced skeleton entry (parts skull, ribs, spine, pelvis, femur;
  stat "~30% of body weight") was replaced like C3's; it had no sections, so no progress keys move.
- **Part descriptions are the source's list lines** ("Skull – protects the brain."), the only
  source text written per part; each repeats its label. Pending teacher review.
- **Word table as a list**, as in C3: Table 1 (joint comparison) becomes a header lead line plus
  "Type – Example – Movement" bullets.
- **Unsourced tutor answer replaced.** The general "Why do we have bones?" answer was not from any
  source; the same question now has a sourced Skeletal answer.
- **Shared viewer left as is.** On tablets the "Arms and hands" chip draws as "Arms and" (Android
  text measurement); on phones at 1.3× the Skeletal label pills do not truncate. Both are recorded
  as open items in the C4 delivery doc rather than changed in a content milestone.

## C5 Muscular (2026-12-12)

- **Started on the owner's OK** with the C1–C4 device and reviewer checks still open. No pilot
  APK for C5 (owner: build one only on request); emulator checks used a temporary x86_64 build.
- **New topic id `muscular` in Brain's visible slot.** Muscular is a new organ entry (`OrganId`
  gains `muscular`; `muscular-system.glb` registered in `modelAssets.ts`). It takes the catalog slot
  that Brain held in the original six-topic catalog, but is listed after Skeletal so the published
  order follows the module order C1–C6. Brain and Kidneys keep their ids, organ entries, placeholder
  GLBs and `demoProgress` keys and stay hidden (no `contentVersion`), so any saved rows stay under
  `brain` / `kidneys`. Routes, active-system selection, badges (`{topic} Expert`), Home, Lessons
  and Progress already follow `getPublishedOrgans()`, so no screen code changed.
- **Muscle model from BodyParts3D 4.0 "is_a" files.** The 4.0 part_of set has no arm muscles, so
  the muscles come from `isa_BP3D_4.0_obj_99.zip` (same release; the 1,258 files both sets share
  have identical geometry, so it is one frame and the shared builder is unchanged). Upper-body
  study: biceps, triceps, diaphragm, intercostal muscles and abdominal muscles (the muscles the
  lesson names) on a pale, unlabelled `bones` node, 37.5k triangles. 4.0 has intercostals for the
  left side only and no rectus abdominis, so "Abdominal muscles" is the external obliques and linea
  alba. No head or legs, to spend the triangle budget on the labelled muscles.
- **Comparison picture as a list.** The source's muscle comparison is a picture, not a Word table;
  its cell text is transcribed into a list (as for the C3/C4 tables) and flagged for the reviewer
  because it cannot be checked against the DOCX text.
- **No unsourced muscle tutor answer existed**, so none was replaced; six sourced Muscular answers
  were added. The general "What does our brain do?" answer stays (it is not tied to a topic).
- **Shared viewer left as is**, as in C4 (label pills and chip measurement noted in the delivery doc).

## C6 Reproductive (2026-12-12) — built hidden, published 2026-12-21

> Published, with a female model and two cards: see "Reproductive published" below. The notes on
> hiding it, the male-only model and "no AR card" describe the state before that.

- **Started on the owner's OK** with the C1–C5 device and reviewer checks still open. No pilot
  APK (owner: build one only on request); emulator checks used a temporary x86_64 build.
- **Hidden with a separate `pendingApproval` marker.** A topic is shown to pupils only when it has
  a `contentVersion` entry (`getPublishedOrgans()`, `getTutorEntries()`, the AR "coming soon"
  logic, badges, Home, Lessons, Progress, the AR scanner list). Reproductive has **no
  `contentVersion` entry**; its version waits in `content.json → pendingApproval`
  (`"reproductive": "c6"`), which nothing reads for visibility. `getQuestionSetVersion()` falls
  back to it, so the content is versioned (`reproductive:c6`) and an attempt saved while
  previewing keeps the same version after publishing. Chosen over a code flag or a filter list
  because every existing visibility path already keys off `contentVersion`: no screen code
  changed, and forgetting the marker can only hide a topic, never show one. Tests in
  `c6Content.test.ts` assert it stays hidden everywhere.
- **To publish after the teacher approves (one line):** in `scripts/content/c6_reproductive.py`
  set `TEACHER_APPROVED = True` and rerun `python -I scripts/content/c6_reproductive.py
  data/content.json`. That moves `"reproductive": "c6"` from `pendingApproval` to `contentVersion`
  (editing `data/content.json` by hand the same way is equivalent). Then update the expectations
  that pin five visible topics (`c5Content.test.ts`, `c6Content.test.ts` "hidden from pupils"),
  and, if a printed card is wanted, add `card_reproductive` to `AR_CARDS` and `cardImages.ts` and
  run `scripts/build-ar-cards.mjs` (the render is ready in `assets/ar-cards/renders/`).
- **No AR card yet.** A printed card would show the topic to pupils even with a "coming soon"
  message, so no card is in `AR_CARDS`, `cardImages.ts` or the PDF; the five existing cards are
  unchanged.
- **Kidneys' catalog slot, listed after Muscular.** New id `reproductive` (`OrganId`;
  `reproductive-system.glb` in `modelAssets.ts`; picture in `organImages.ts`), placed after
  `muscular` in `content.json` (module order). Brain and Kidneys keep their ids, entries, GLBs,
  `demoProgress` keys and saved rows. `demoProgress` gains `reproductive: 0` (dev seed only; the
  app never reads it).
- **Male-only model, isolated organs.** BodyParts3D (one adult male) has no female reproductive
  organs, sperm duct or scrotum. `reproductive-system.glb` (4.0 is_a files) shows the testes,
  epididymis, urethra, penis, seminal vesicles and prostate gland, with a pale unlabelled urinary
  bladder; no body, skin, bones, vessels or hair. Only section 1 (male parts) offers the viewer.
  The brief's second (female) view is **blocked** on a freely licensed female mesh or a
  teacher-supplied model, plus a view chooser in the shared viewer (not built in C6).
- **Teacher judgement needed before publishing** (not guessed): grade fit of the whole topic, the
  wording of the fertilization steps and puberty/menstruation sections, whether the isolated male
  model (which includes the penis) and a male-only 3D view are acceptable, and the quiz choice.
- **Shared viewer left as is**, as in C4–C5.
- **Lesson picture per section, opt-in per topic (follow-up, owner request).** The redesign shows
  the organ picture, credit and Open 3D viewer beside every section (it stopped reading
  `showModel`). For Reproductive that put the male model beside the female section. New organ field
  `lessonModel: 'flagged'` (default `'all'`): only sections with `showModel` show the picture pane;
  the others render as one centred reading column with the step bars on top (no empty side
  column). Only Reproductive sets it, so C1–C5 look exactly as before (tested). Applies on tablets
  and phones (the phone stacked the same picture above every section).

## App icon (2026-12-20)

- The launcher icon is the approved robot guide on the Lessons yellow (`#ffc83d`): an adaptive icon for Android 8+,
  a one-colour version for Android 13+ themed icons, and plain PNGs for Android 7. Regenerate with
  `node scripts/build-app-icon.mjs`.

## Reproductive published, male and female models (2026-12-21)

- **Published on the owner's word.** The owner wrote that the teacher wants Reproductive published
  with both a male and a female model. This is taken as the teacher's approval; no written approval
  or science review is on file. `TEACHER_APPROVED = True` in `scripts/content/c6_reproductive.py`;
  the version stays `c6`. The `pendingApproval` mechanism stays for future topics.
- **Organ views.** An organ can list `views` (id, label, model, credit, parts).
  `getOrganView()` resolves one and falls back to the organ's own model, so other topics are
  unchanged. Reproductive stays one topic with one quiz, one progress row and one badge.
- **Female source:** HuBMAP Human Reference Atlas 3D organs (Visible Human Female), CC BY 4.0,
  built by `scripts/build-hra-female-model.mjs`. Part texts are the lesson's own Remember lines.
  The atlas has **no vagina mesh**, only its upper end at the cervix, so "Vagina" has a chip and a
  description but no label, and that piece stays unlabelled.
- **Two AR cards**, `card_reproductive_male` and `card_reproductive_female`. New cards go last in
  `AR_CARDS`: a card's position seeds its border shapes, so the five printed cards stay valid.

## AR card view fix (2026-12-21)

- **Report:** models looked broken when a printed card was scanned (no screenshot or device model).
- **Method:** the emulator can't draw Viro's surface, so the app's GLBs were rendered with
  `@reactvision/viro-web-renderer` 1.3.0 (the same engine, as WASM) in headless Edge, from simulated
  camera positions. All files load correctly; pose and light were wrong.
- **Pose:** an 18 cm model stood upright on an 8 cm card, so from above only its top showed, far too
  large (the skeleton was a skull on tiny feet). On a card it is now 13 cm and leans back 70°, lifted
  to clear the card. Table mode keeps 18 cm upright.
- **Light:** ambient 260 plus Viro's default spot of 1000 washed the colours out. Now 100 and 60.
- **Not confirmed on a phone.** If it still looks wrong on an ARCore device, get a screenshot, the
  device model and the distance to the card.

## Narrow phones (2026-12-21)

- **Report:** AR, the 3D viewer and the app in general did not fit a Huawei P30 lite and a vivo V50 Lite.
  Both are 1080 px wide, about 360 dp; the phone layout was drawn for 412 dp. Reproduced on an
  emulator set to 1080×2312 at 480 dpi with 1.3× text: the 3D stage was about 135 dp high with a label cut off.
- **Fix:** a `compact` layout tier (`src/theme/layout.ts`), chosen from the window size, never the
  device name, plus new viewer and AR panel layouts for phones (docs/02-screens.md §6, §8).
- **AR support is separate from layout.** Google's ARCore list (developers.google.com/ar/devices, read
  2026-12-21) has no P30 lite, and only the 5G V50 Lite. Phones not on it get the 3D viewer instead.
- **Checked** on the emulator; the AR layout with a stand-in for the camera. Not yet on either phone.
- **Home labels (owner):** "Organized Lessons" is now "Lesson Outline"; "Lesson Discussions and
  Activities" is now "Discussions and Activities".

## About screen and developer credit (2026-12-27)

- **Owner:** credit the developer, George Distura, without emphasis, because DOST and DepEd will
  review the app and pupils use it.
- **As built:** a small muted "About this app" link at the bottom of Home opens a plain About screen.
  App name, version, 3D model credits, fonts and "Developed by George Distura" share one small type
  style; the developer is the last row. Nothing on the Welcome screen, the nav bar or other screens.
- `APP_VERSION` in `src/app/appInfo.ts` must match `versionName`; a test fails when they differ, so
  bump both together when building a new pilot APK.

## Supplementary Videos (2026-12-27)

- **Owner:** one video per system, bundled so it plays offline; the owner generates them with
  the Antigravity CLI (prompts in `docs/09-videos-prompts.md`) and drops them into `assets/videos/`. The screen was built first with a placeholder clip.
- **Player library:** `react-native-video` 6.x (ExoPlayer/Media3 on Android), the one new native
  dependency. It builds and plays beside ViroReact (x86_64 release build, API 37 emulator).
  Platform controls are used instead of custom ones.
- **Storage:** `assets/videos/<organ id>.mp4`, bundled through Metro like the GLBs and pictures;
  file spec and workflow in `docs/09-videos.md`, wired in `src/features/videos/videoAssets.ts`.
- **Videos made locally, not with Veo.** Veo needs paid Google Cloud billing, so the owner's
  Antigravity agents built a free pipeline instead: the app's own GLB models rendered in headless
  Chrome, AI illustrations, edge-tts narration and ffmpeg. All six videos were added the same day
  (3:40–4:50 each, 72 MB together), and the placeholder clip was removed.
- **Watched = played to the end.** Migration 004 adds `video_watch`; Video Fan is earned from it and
  `videos` joins `BUILT_FEATURES`, so the badge now shows on Achievements. Videos do not count
  towards the day streak (unchanged rule).
- **Navigation:** Videos is rail-only like AI Tutor (the bottom bar keeps five entries) and has a
  Home card, "Supplementary Videos → Instructional Videos" (client outline wording).
- **Still open:** a science teacher's check of each video (notes in `docs/09-videos.md`); the
  videos add about 72 MB to the APK.

## Home menu refresh (2026-12-27)

- **Client:** a mockup of Home with the six systems as tiles in the Lessons card, dividers in the
  card headers, icons on the buttons and a green Continue bar
  (`design/client-feedback/2026-12-27-menu/`).
- **Owner chose:** the app's own model renders in the tiles (not the mockup's illustrations),
  module order (not the mockup's order), a tile opens that lesson where the pupil left off, and all
  the other tweaks. "Lesson Outline" and "Discussions and Activities" are gone from Home; the
  Lessons tab is the outline.
- **Lessons card renders outside the two-column grid.** Inside the wrapping row, Android ignored its
  100% basis and squeezed it into one column.
- **Icon buttons keep their label's natural width** (capped at 80%). Shrunk to the exact measured
  width, "AI Tutor" lost its last word on the tablet.
- New token `board.progress` (docs/01).

## Online AI Tutor — direct ChatGPT API for the pilot (decided and built 2026-12-27)

- **Client asked:** when online, the tutor answers with ChatGPT; offline (or if ChatGPT fails), it
  uses answers it saved from ChatGPT earlier, then the teacher-written answers in `content.json`.
- **Owner chose:** the app calls the OpenAI API **directly from the device, no server**. Teacher
  answers come first when they match closely; ChatGPT is asked only otherwise. Topic filter, child-safe
  system prompt and moderation run in the app. Limits per device: 5 ChatGPT prompts per 10 minutes
  and 40 per day (worst case about 2 cents per device per day; tune from the OpenAI Usage page
  after the first pilot days).
- **Accepted risk:** the key ships inside the APK and can be extracted. The in-app limit does not
  protect a copied key. Cost is capped on OpenAI's side instead: a dedicated project and key for this
  app, prepaid credits with auto-recharge off, one cheap model, low rate limits. If abuse shows up,
  revoke the key in the OpenAI dashboard and ship a build with a new one. The key lives in an
  untracked file, never in git.
- **Built:** answer order teacher → cache → ChatGPT → notice; behaviour, copy and the request in
  docs/06. The topic decision comes back as structured output (`about_human_body`), because a
  plain "reply OFF_TOPIC" prompt let off-topic questions through on the emulator. Remote timeout raised from the old 3 s to 10 s: three calls (moderation, answer,
  moderation) over a school or mobile network often take longer than 3 s, and a call that is cut off
  is still billed. Default model gpt-4.1-mini (non-reasoning, so the 300-token cap goes to the
  answer).
- **⚠ Reminder before a Play Store / public release:** move the key to the owner's own server
  (app → server → OpenAI) and revoke the key that was in the pilot APKs. A public listing makes key
  extraction far more likely, and a revoked key cannot be "un-leaked" from APKs already installed.
  The server must **forward the questions itself** (a proxy) and keep the key there. A server
  endpoint that only hands the key to the app does not fix the leak: anyone can call that endpoint
  or read the key off the device. A key endpoint only adds rotation without rebuilding the APK.

## Videos move into the lessons (2026-12-27)

- **Client:** the video is part of each lesson, as the step after the last section and before
  the quiz; the Videos menu (Home card, rail entry and Videos screen) is removed.
- **Prerequisite, first time only:** in the lesson, **Take the quiz** stays disabled until the
  video has played to the end once (`video_watch`, migration 004). Skipping ahead is undone on
  the first watch; afterwards the player is free, so retakes don't mean rewatching.
- **Quiz locked everywhere until the lesson is done** (owner, same day): every way into the quiz
  (Home's Assessment → Quiz, the Quiz tab, the path's quiz node) shows "Finish the lesson first"
  with what is left, until every section is read and the video watched (`quizGate.ts`). This
  replaces the earlier rule that the quiz is always open. Pupils who took a quiz before finishing
  the lesson must finish it before a retake.
- **Owner:** pupils use headphones; captions and a teacher's review of the videos come later.

## The client's 20-question quizzes (2026-12-27)

- **Client:** new quiz content for all six topics, one Word file each with 20 questions and an
  explanation for every option (`design/client-feedback/2026-12-27-questions/`). The earlier 5
  questions per topic were a subset of these.
- **Owner chose:** all 20 questions every time, in the client's order; fix six content mistakes in
  the files (listed in each `docs/content-delivery/` file, **client confirmation pending**); and let
  a pupil who leaves halfway resume (`quiz_draft`, migration 006).
- **Old scores stay** as they were taken (for example 4 / 5). New attempts are out of 20 and
  carry the question set `<organ>:q20-2026-12-27` (`quizVersion` in `content.json`). The best score
  is still picked by percentage, so an old 5 / 5 stays the best until a 20 / 20.
