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
