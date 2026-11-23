# 08 — Organ system content update

Use this handoff to implement one source module at a time for Philippine public elementary school pupils ages 9–12. Each [topic brief](#implementation-order) maps one Word document to a lesson, optional quiz and interactive model. Read [AGENTS.md](../AGENTS.md) before editing app code.

## Proposed learning flow

1. **Choose a system.** The Lessons list opens the system’s existing detail screen. Show its overview and named parts, with access to the lesson and the interactive model.
2. **Read the lesson.** Use short, scrollable sections built around the source module’s competency. Put one main idea on each screen and use source terms such as “gullet (esophagus)” where the module introduces both names. Reuse local illustrations where their rights and labels have been verified. Help pupils resume at the next unfinished section.
3. **Explore the system.** Offer the bundled 3D viewer and AR as optional ways to inspect parts. Use the regular reader and a usable diagram or part list when a model is unavailable. Camera denial or missing ARCore must leave the 3D viewer and the complete learning flow accessible.
4. **Finish and choose.** Offer **Take the quiz** and **Back to lessons** when a quiz exists. Either choice on the final section records lesson completion once. Pupils can also start the quiz later using the existing Quiz tab for the active system. Keep the existing empty state for unpublished quizzes.
5. **Check understanding.** Recommend five source questions per topic for the first release, covering the main objectives. The six modules each have 20 numbered assessment items. Use one question at a time, show feedback after **Check answer**, and offer review and retry. Keep quiz attempts distinct from lesson completion. Preserve the module’s English and classroom examples. Have a teacher review any proposed Filipino or other language version before adding it to the app.

The section groupings, five-question length, model scopes and implementation order in these briefs are proposals. Confirm the intended grade and curriculum fit with the project’s teacher reviewer before describing the content as aligned with a specific curriculum. For the reproductive system, use teacher-reviewed clinical diagrams and isolated anatomical models suitable for the lesson.

## Implementation order

The catalog proposal uses the six supplied modules. Four reuse current IDs. Muscular and Reproductive would take the visible slots currently used by Brain and Kidneys. Confirm that catalog change before removing those entries from the learner-facing list. Keep their IDs distinct and retain their saved records.

| Phase | Topic brief | Proposed runtime ID | Proposed primary GLB |
| --- | --- | --- | --- |
| C1 pilot | [Circulatory System](content-topics/01-circulatory.md) | `heart` | `heart.glb` |
| C2 | [Respiratory System](content-topics/02-respiratory.md) | `lungs` | `lungs.glb` |
| C3 | [Digestive System](content-topics/03-digestive.md) | `digestive` | `digestive-system.glb` |
| C4 | [Skeletal System](content-topics/04-skeletal.md) | `skeleton` | `skeleton.glb` |
| C5 | [Muscular System](content-topics/05-muscular.md) | `muscular` | `muscular-system.glb` |
| C6 | [Reproductive System](content-topics/06-reproductive.md) | `reproductive` | `reproductive-system.glb` |

Implement Circulatory (C1) first. Shared app work needed to complete and test C1 is in scope. Start Respiratory (C2) and later topics only after the project owner tests and explicitly approves the Circulatory pilot. Complete and review each later topic before starting the next.

## Circulatory pilot checkpoint

1. **Finish the pupil flow.** From Lessons, open Circulatory, read every section, and complete one source-based activity that follows blood through the two circulation routes. Make the activity usable with an offline diagram or part list. Confirm that **Continue** opens the first unfinished section after relaunch and that either final action saves completion once. Verify **Take the quiz**, **Back to lessons**, and later quiz access, including feedback, review and retry.
2. **Finish 3D and AR.** Bundle the real, reviewed `heart.glb`. Verify labels, part selection and model controls in the offline 3D viewer and placement on a provisioned ARCore-capable physical device. Verify that denied camera permission, unsupported hardware or missing AR services leaves the offline lesson, activity, quiz and 3D viewer accessible. Follow the M7 dependencies for camera placement.
3. **Validate on the pilot build.** Run the project checks below, then test an installable Android build without Metro in airplane mode. Use a representative school device and an ARCore-capable device. Include TalkBack and 1.3× font scaling checks on the core pupil flow. Keep unfinished topics and screens out of the pupil-facing pilot.
4. **Hand it over and wait for approval.** Give the owner the installable pilot build, a short test walkthrough, and `docs/content-delivery/01-circulatory.md` with device results, anatomy and classroom review, and open issues. Fix issues and rerun affected checks if the pilot needs changes. If a model, reviewer or device is unavailable, finish the independent C1 work and record the blocker. Wait for explicit owner approval before starting C2.

## Write a Markdown deliverable for each topic

Claude CLI must create a standalone `docs/content-delivery/<topic>.md` file in the checkout for each phase, using the topic brief’s basename. Create it when content work starts and update it with the final implemented content and evidence. Use it as the review copy for the project’s science educators and clinical reviewers.

- Include the source filename, selected competency and objectives, and the final learner-facing lesson text in screen order. Include part labels and descriptions and the source headings or figure captions that support each section.
- Include the actual quiz questions, displayed options, correct answers, feedback and source assessment item numbers. Keep the Markdown and the bundled `data/content.json` in sync. Keep the approved content in bundled JSON for runtime.
- List every shipped illustration and GLB with its asset path and source or generator. For GLBs include redistribution terms, required attribution, and a table mapping each visible part label to its actual GLB node. Record model validation and device test results.
- Record the status as **Pending review**, **Blocked**, or **Ready for release**. Include the client-designated science or clinical reviewer’s approval and date when supplied, the verified build and device details, and any open issues. Keep pending checks visible until evidence is available.

## Source and runtime content

- The topic briefs are implementation maps. Extract pupil-facing anatomical copy from the matching DOCX, preserving its wording when selecting passages. Populate `data/content.json` with the reviewed excerpts. The app renders this bundled JSON verbatim. Keep source filename, heading or figure caption, and assessment item number alongside the implementation notes so a reviewer can trace each excerpt. Record suspected source errors or missing explanations for review. Use only source-supported values for stat tiles. Support an absent figure, keyword or stat through shared components if the sources have no suitable content.
- The DOCX files are local and ignored by Git. Read them from the current checkout and bring authorized copies to any other machine used for implementation. Read Word tables and embedded figures as needed. Check option order and line breaks in the visible Word layout when text extraction concatenates runs. Repeated titles or captions can be Word layout artifacts.
- Use [the current schema](05-data-model.md) and `src/data/content.ts`. Update `organs`, `sections[organId]` and `quiz[organId]` together. Set `totalLessons` to the published section count. Use the actual array lengths for step indicators and quiz scoring. The reader and results screen were built around the heart pilot. Verify the current branch and address any heart-specific results copy, fixed thresholds or fixed section assumptions in the shared path.
- Preserve quiz question stems, options and the source’s correct answer and explanation. Convert the source option letter into the zero-based position in the displayed `options` array. Map feedback to `why` using the source's explanation for the correct option. Verify each item against the full assessment. Flag inconsistencies or gaps for teacher review before publishing an affected item.
- Before changing section order for an existing ID, inspect SQLite progress keys `(organ_id, section_index)`. Preserve the indices for equivalent sections or migrate them deliberately so a saved completion does not apply to a different lesson. Preserve historical quiz scores and totals. Historical positional answers need a matching question-set version if reviewed after a content change. Keep legacy Brain and Kidneys records under `brain` and `kidneys` if the catalog changes. Check routes, active-system selection, badges, and progress totals against the visible catalog.

## Generate and verify the models

1. Discover available free MCP servers, connectors and skills in the Claude CLI session. Use a free option that exports actual glTF 2.0 binary meshes as `.glb` and permits app redistribution under its free terms. Give it the topic brief’s structures, views and label requirements. If generation is unavailable or inadequate, obtain a suitable freely licensed anatomical mesh and export it to GLB with repository-compatible tooling. Keep the source DOCX and its media local unless sharing them with the provider is authorized. If both routes fail, record the asset blocker and continue the independent work.
2. Replace the current placeholder GLBs used by any shipped topic. Audit both the model registry and the release package for leftover placeholders. Each shipped model must have identifiable anatomy and usable part nodes. Compare it with reviewed anatomical references and obtain sign-off from the client’s designated science educator or clinical reviewer on part identity, orientation, relative positions and label accuracy. Record the review and asset provenance in the topic Markdown deliverable.
3. Follow [the AR and 3D spec](04-ar-and-3d.md) and [renderer decisions](decisions.md). Use Y-up, meters-scale, centroid origin, up to 40k triangles and up to 3 MB per model. Use the documented texture and compression limits and verify the exported asset loads in the intended renderer. Bundle locally in `assets/models/`. Register new files with static requires in `src/features/ar/modelAssets.ts`. Put stable part names in `content.json` and map differing GLB names in `src/features/ar/nodeAliases.ts`. Verify anchors and mesh picking where supported. Keep label placement independent of geometry.
4. Verify the Filament non-camera viewer before testing ViroReact and ARCore on a supported Android device. At handoff, `ARScanScreen.tsx` is a stub and the bundled GLBs are placeholders. Real GLBs can be integrated and checked in the viewer once ready. Camera placement depends on M7. Verify the current state before claiming AR works. Record missing tooling, inaccurate assets or unavailable hardware as open items.

## Done for each topic

- Read the source, topic brief and relevant screen specs. Follow [screen specs](02-screens.md), [navigation](03-navigation-and-state.md) and [milestone dependencies](07-build-plan.md). Check the standalone prototype before changing screens.
- Verify from the normal app entry points that the system opens, every published section is readable, final completion works with either choice, the quiz uses the right system, and a retry creates a fresh attempt. Verify existing progress on upgrade and a clean install. Use 412 dp, large font scaling and the phone/tablet checks from AGENTS.md.
- Run `npx tsc --noEmit`, `npm run lint` and `npm test -- --runInBand`. Exercise the lesson, quiz, 3D and device-appropriate AR fallback in airplane mode. Report what was actually tested and what still needs a teacher or device check. Use a milestone ID in the topic commit subject per AGENTS.md.

## Android deployment readiness

- All six published topics have completed Markdown deliverables, reviewed learner content and real, reviewed GLBs bundled for offline use. Validate labels, picking and placement on an ARCore-capable physical Android device. Also verify the offline 3D fallback outside the camera flow.
- Build the Android release artifact for the client’s distribution channel and install the release build for an offline smoke test without Metro. Verify lesson selection, saved progress, quiz, 3D and AR using the packaged assets. Record the build/version and evidence in the handoff. At the time of writing, the Android release build uses the debug signing configuration. Configure distribution signing locally using the project’s release credentials, with credentials and keystores kept outside Git per AGENTS.md.
- Mark deployment readiness only when the content approvals, asset rights, device checks and distribution signing are confirmed. Record missing approval, device access or signing access as a blocker.

## Start the pilot in Claude CLI

```text
Read AGENTS.md, docs/08-content-update.md, and docs/content-topics/01-circulatory.md.
Implement C1 only from the local Circulatory System.docx and write
docs/content-delivery/01-circulatory.md with the actual lesson, quiz, model
provenance and validation evidence. Use available free MCP tools, connectors
or skills to replace the placeholder GLB, or use a freely licensed mesh.
Complete the Circulatory pilot checklist, including the offline activity,
optional quiz, progress resume and physical-device AR checks. Hand over
the installable build, test walkthrough and Markdown deliverable. Address
pilot feedback and wait for my explicit approval before starting C2.
```
