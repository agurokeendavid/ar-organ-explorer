# Video prompts for Antigravity CLI

Copy-paste prompts for making the six Supplementary Videos with the Antigravity CLI (`agy`) using
our **$0 local video pipeline** (`local-video-studio` + `Three.js` + `playwright-core` +
`image-generator` + `edge-tts` + `ffmpeg`).
File spec, toolchain details, and how a video is added to the app: `docs/09-videos.md`.

How to use:

1. Open a terminal in the project folder (`C:\Users\Aguro\Desktop\projects\ar-organ-explorer`).
2. **Prompt 0 (setup)** only needs to be run once per machine (already done on this machine;
   `local-video-studio` is registered in `~/.gemini/config/mcp_config.json`, `edge-tts` and
   `ffmpeg` are installed).
3. All six videos (**Prompts 1–6**) are now generated and saved under `assets/videos/` (with
   working files in `C:\Users\Aguro\Videos\organ-video-work\<organ>\`). Re-run any prompt if you
   want to adjust or regenerate a system's video.
4. Watch every finished video yourself, then tell Claude which files are ready. Claude switches
   them on in `src/features/videos/videoAssets.ts`.

### Shared conventions used by Prompts 1–6

- **Budget:** **$0 only.** Never use paid cloud APIs (no paid Veo, no GCP billing, no logins).
- **Narration (Length Option B):** Target **~2.5–3.5 minutes across 10–12 clips** (~12–25 s each).
  Select **complete verbatim sentences** from `data/content.json → sections[<organ>]` covering all
  lesson sections in order — add zero facts and never reword anatomical copy. Voice with
  `python -m edge_tts --voice en-US-AriaNeural --rate=-8%`, probe exact clip durations with
  `ffprobe`, pad each clip by ~0.7 s (`apad`), and render visuals frame-exact to the audio.
- **Rich, varied animation (no bare static organs or flat icons):**
  - Use the app's real bundled 3D models (`assets/models/*.glb`) rendered live in Three.js with
    smooth orbits, realistic organ motion (beating/breathing/flexing), real GLB node highlighting,
    and animated 3D flow streams.
  - Pair the 3D models with custom Pixar/textbook-style 3D illustrations generated via the built-in
    `image-generator` subagent (generate in small batches of 2–4 to avoid capacity spikes; copy
    from the artifact dir to `C:\Users\Aguro\Videos\organ-video-work\<organ>\art\`; inspect every
    image to confirm zero text/labels) for characters, translucent full-body context maps, visual
    analogies, and glossy 3D spotlighted habit/concept cards (never basic geometric stick figures).
  - Layer animated HTML5 Canvas effects over illustrations (glowing pathways, particles, callout
    magnifying lenses, microscopic/process scenes, spotlight transitions) so every clip has real
    motion.
- **No words or labels in the picture:** Zero text, letters, numbers, or labels in any frame.
- **Quality check before finishing:** Run `ffmpeg -v error -i <output> -f null -` (exit 0), verify
  exact `docs/09-videos.md` encoding (`1280×720`, H.264 Main `yuv420p`, `24 fps`, AAC stereo
  `96k`, `+faststart`, ≤ 20 MB), and visually inspect a 4×3 contact sheet of all clips.
- **Working files stay outside the repo:** Put scripts, `art/`, `audio/`, and `clips/` under
  `C:\Users\Aguro\Videos\organ-video-work\<organ>\`. Only save the final compressed MP4 into
  `assets/videos/<organ>.mp4` and edit no other file in the repository.

---

## Prompt 0 — setup (run once per machine — already complete on this PC)

```text
Set up $0 local video generation for this project. Do not use any paid APIs or logins, and tell me
exactly what you installed.

1. Check what is already available: `agy mcp list`, `ffmpeg`, `ffprobe`, `python`, `node`, and
   system Chrome or Edge.
2. Install `ffmpeg` if missing (`winget install --id Gyan.FFmpeg -e`).
3. Install free neural TTS (`python -m pip install --user edge-tts`).
4. Set up the local Node.js MCP server in `C:\Users\Aguro\.local\video-tools\local-video-mcp\`
   with `@modelcontextprotocol/sdk`, `playwright-core`, `three`, and `zod` (using system
   Chrome/Edge + ffmpeg + edge-tts, all signed runtimes) and register it in Antigravity CLI with
   `agy mcp add local-video-studio ...` (stored in `~/.gemini/config/mcp_config.json`).
5. Do not save any API key, token, or project ID inside this repository.
6. Test it: render a 6-second 1280x720 H.264 yuv420p clip of "a red ball bouncing on a plain white
   background" to C:\Users\Aguro\Videos\organ-video-work\test.mp4, generate a short edge-tts test
   audio file, and confirm ffmpeg decodes it cleanly.
Do not edit any file in this repository.
```

---

## Prompt 1 — Circulatory (done — reference template in `C:\Users\Aguro\Videos\organ-video-work\heart\`)

```text
Make the Supplementary Video for the Circulatory system, for a Grade 5–6 Science app, using our
$0 local pipeline described in docs/09-videos.md and docs/09-videos-prompts.md (reference template:
C:\Users\Aguro\Videos\organ-video-work\heart\).
1. Read data/content.json → sections["heart"] for the lesson text. Use only complete verbatim
   sentences from that text (Length Option B: ~2.5–3.5 minutes across 10–12 clips); add no facts.
2. Plan 10–12 clips that follow the lesson sections in order:
   Introduction · Major Parts of Circulatory System · The Amazing Journey of Blood Around Our Body · How to Keep the Circulatory System Healthy?
   Show me the clip plan before generating.
3. Combine live animated 3D renders of assets/models/heart.glb and assets/models/lungs.glb
   (highlighting real GLB chamber/vessel nodes with flowing 3D streams), custom Pixar-style 3D
   illustrations from image-generator (running child, full translucent body circulatory map, closed
   fist vs. heart, delivery service diorama, sleeping child, and 6 glossy 3D healthy-habit cards),
   and layered 2.5D animated Canvas scenes (microscopic blood components, full-screen artery/vein/
   capillary stages, ECG wave, magnifying lenses). 16:9, 1280x720, 24 fps, bright friendly plain
   background, zero words or labels in the picture.
4. Generate verbatim TTS narration per clip with edge-tts (en-US-AriaNeural, --rate=-8%) and sync
   each clip's duration to its audio + ~0.7s pause.
5. Join the clips with ffmpeg, encode to the exact docs/09-videos.md spec (H.264 Main yuv420p,
   1280x720, 24 fps, AAC 96k, +faststart, ≤ 20 MB), verify decode, and inspect a contact sheet of
   all clips.
6. Save the result as assets/videos/heart.mp4. Keep scripts, art, clips, and audio in
   C:\Users\Aguro\Videos\organ-video-work\heart\, outside the repository.
Do not edit any other file in this repository.
```

## Prompt 2 — Respiratory (done — `assets/videos/lungs.mp4`, working files in `C:\Users\Aguro\Videos\organ-video-work\lungs\`)

```text
Make the Supplementary Video for the Respiratory system, for a Grade 5–6 Science app, using our
$0 local pipeline described in docs/09-videos.md and docs/09-videos-prompts.md (reuse the script
architecture from C:\Users\Aguro\Videos\organ-video-work\heart\).
1. Read data/content.json → sections["lungs"] for the lesson text. Use only complete verbatim
   sentences from that text (Length Option B: ~2.5–3.5 minutes across 10–12 clips); add no facts.
2. Plan 10–12 clips that follow the lesson sections in order:
   Introduction · Major Parts of the Respiratory System · How the Respiratory System Works? · How Gas Exchange Happens in the Lungs
   Show me the clip plan before generating.
3. Combine live animated 3D renders of assets/models/lungs.glb (and assets/models/heart.glb where
   gas exchange links to blood — visibly inflating/deflating lungs, diaphragm motion, highlighting
   real GLB nodes nose, trachea, bronchi, right_lung, left_lung, diaphragm), custom Pixar-style 3D
   illustrations from image-generator (child breathing fresh outdoor air, translucent upper-body
   airway map, branching bronchioles/alveoli grape-cluster closeup, healthy breathing habits), and
   layered 2.5D animated Canvas scenes (animated inhale/exhale airflow, diaphragm contraction,
   microscopic alveoli oxygen/carbon-dioxide exchange with capillaries). 16:9, 1280x720, 24 fps,
   bright friendly plain background, zero words or labels in the picture.
4. Generate verbatim TTS narration per clip with edge-tts (en-US-AriaNeural, --rate=-8%) and sync
   each clip's duration to its audio + ~0.7s pause.
5. Join the clips with ffmpeg, encode to the exact docs/09-videos.md spec (H.264 Main yuv420p,
   1280x720, 24 fps, AAC 96k, +faststart, ≤ 20 MB), verify decode, and inspect a contact sheet of
   all clips.
6. Save the result as assets/videos/lungs.mp4. Keep scripts, art, clips, and audio in
   C:\Users\Aguro\Videos\organ-video-work\lungs\, outside the repository.
Do not edit any other file in this repository.
```

## Prompt 3 — Digestive (done — `assets/videos/digestive.mp4`, working files in `C:\Users\Aguro\Videos\organ-video-work\digestive\`)

```text
Make the Supplementary Video for the Digestive system, for a Grade 5–6 Science app, using our
$0 local pipeline described in docs/09-videos.md and docs/09-videos-prompts.md (reuse the script
architecture from C:\Users\Aguro\Videos\organ-video-work\heart\).
1. Read data/content.json → sections["digestive"] for the lesson text. Use only complete verbatim
   sentences from that text (Length Option B: ~2.5–3.5 minutes across 10–12 clips); add no facts.
2. Plan 10–12 clips that follow the lesson sections in order:
   Introduction · Major Organs of the Digestive System · How the Digestive System Works? · How Nutrients Help the Body?
   Show me the clip plan before generating.
3. Combine live animated 3D renders of assets/models/digestive-system.glb (highlighting real GLB
   organ nodes in pathway order with glowing animated food/nutrient particles moving along the
   tract), custom Pixar-style 3D illustrations from image-generator (child eating a healthy meal,
   translucent torso digestive map, playful nutrient-energy scenes for growth/energy/repair, and
   glossy 3D healthy-eating cards), and layered 2.5D animated Canvas scenes (chewing/peristalsis
   wave, stomach churning, intestinal villi absorbing glowing nutrients into bloodstream). 16:9,
   1280x720, 24 fps, bright friendly plain background, zero words or labels in the picture.
4. Generate verbatim TTS narration per clip with edge-tts (en-US-AriaNeural, --rate=-8%) and sync
   each clip's duration to its audio + ~0.7s pause.
5. Join the clips with ffmpeg, encode to the exact docs/09-videos.md spec (H.264 Main yuv420p,
   1280x720, 24 fps, AAC 96k, +faststart, ≤ 20 MB), verify decode, and inspect a contact sheet of
   all clips.
6. Save the result as assets/videos/digestive.mp4. Keep scripts, art, clips, and audio in
   C:\Users\Aguro\Videos\organ-video-work\digestive\, outside the repository.
Do not edit any other file in this repository.
```

## Prompt 4 — Skeletal (done — `assets/videos/skeleton.mp4`, working files in `C:\Users\Aguro\Videos\organ-video-work\skeleton\`)

```text
Make the Supplementary Video for the Skeletal system, for a Grade 5–6 Science app, using our
$0 local pipeline described in docs/09-videos.md and docs/09-videos-prompts.md (reuse the script
architecture from C:\Users\Aguro\Videos\organ-video-work\heart\).
1. Read data/content.json → sections["skeleton"] for the lesson text. Use only complete verbatim
   sentences from that text (Length Option B: ~2.5–3.5 minutes across 10–12 clips); add no facts.
2. Plan 10–12 clips that follow the lesson sections in order:
   Introduction · Major Parts of the Skeletal System · Joints · How Bones and Joints Work Together to Produce Movement?
   Show me the clip plan before generating.
3. Combine live animated 3D renders of assets/models/skeleton.glb (highlighting real GLB bone
   groups — skull, ribcage, spine, pelvis, limbs — with smooth camera zooms and protective shield
   glows around brain/heart/lungs), custom Pixar-style 3D illustrations from image-generator (child
   standing tall/jumping with translucent skeleton silhouette, hinge/ball-and-socket/pivot joint
   visual analogies, glossy 3D bone-care cards), and layered 2.5D animated Canvas scenes (bending
   hinge joint, rotating ball-and-socket joint, spine flexibility, bone-and-joint movement arcs).
   16:9, 1280x720, 24 fps, bright friendly plain background, zero words or labels in the picture.
4. Generate verbatim TTS narration per clip with edge-tts (en-US-AriaNeural, --rate=-8%) and sync
   each clip's duration to its audio + ~0.7s pause.
5. Join the clips with ffmpeg, encode to the exact docs/09-videos.md spec (H.264 Main yuv420p,
   1280x720, 24 fps, AAC 96k, +faststart, ≤ 20 MB), verify decode, and inspect a contact sheet of
   all clips.
6. Save the result as assets/videos/skeleton.mp4. Keep scripts, art, clips, and audio in
   C:\Users\Aguro\Videos\organ-video-work\skeleton\, outside the repository.
Do not edit any other file in this repository.
```

## Prompt 5 — Muscular (done — `assets/videos/muscular.mp4`, working files in `C:\Users\Aguro\Videos\organ-video-work\muscular\`)

```text
Make the Supplementary Video for the Muscular system, for a Grade 5–6 Science app, using our
$0 local pipeline described in docs/09-videos.md and docs/09-videos-prompts.md (reuse the script
architecture from C:\Users\Aguro\Videos\organ-video-work\heart\).
1. Read data/content.json → sections["muscular"] for the lesson text. Use only complete verbatim
   sentences from that text (Length Option B: ~2.5–3.5 minutes across 10–12 clips); add no facts.
2. Plan 10–12 clips that follow the lesson sections in order:
   Introduction · Types of Muscles · How Muscles Work: Contraction and Relaxation · Process of Body Movement
   Show me the clip plan before generating.
3. Combine live animated 3D renders of assets/models/muscular-system.glb (and heart.glb/skeleton.glb
   where cardiac muscle or bone attachment is shown — highlighting real GLB muscle nodes with
   gentle flexing motion), custom Pixar-style 3D illustrations from image-generator (active child
   playing sports, friendly 3-type muscle scenes for skeletal/smooth/cardiac, glossy 3D muscle-care
   cards), and layered 2.5D animated Canvas scenes (animated arm-bending pair showing biceps
   contracting while triceps relaxes and vice versa, nerve-signal sparkles traveling from brain to
   muscle to pull bone). 16:9, 1280x720, 24 fps, bright friendly plain background, zero words or
   labels in the picture.
4. Generate verbatim TTS narration per clip with edge-tts (en-US-AriaNeural, --rate=-8%) and sync
   each clip's duration to its audio + ~0.7s pause.
5. Join the clips with ffmpeg, encode to the exact docs/09-videos.md spec (H.264 Main yuv420p,
   1280x720, 24 fps, AAC 96k, +faststart, ≤ 20 MB), verify decode, and inspect a contact sheet of
   all clips.
6. Save the result as assets/videos/muscular.mp4. Keep scripts, art, clips, and audio in
   C:\Users\Aguro\Videos\organ-video-work\muscular\, outside the repository.
Do not edit any other file in this repository.
```

## Prompt 6 — Reproductive (done — `assets/videos/reproductive.mp4`, working files in `C:\Users\Aguro\Videos\organ-video-work\reproductive\`)

```text
Make the Supplementary Video for the Reproductive system, for a Grade 5–6 Science app, using our
$0 local pipeline described in docs/09-videos.md and docs/09-videos-prompts.md (reuse the script
architecture from C:\Users\Aguro\Videos\organ-video-work\heart\).
1. Read data/content.json → sections["reproductive"] for the lesson text. Use only complete verbatim
   sentences from that text (Length Option B: ~2.5–3.5 minutes across 10–12 clips); add no facts.
2. Plan 10–12 clips that follow the lesson sections in order:
   Introduction · Major Parts of the Female Reproductive System · How the Male and Female Reproductive Systems Work Together? · Changes in the Reproductive System During Puberty
   Show me the clip plan before generating.
3. Keep every visual strictly organ-level, textbook-diagram style, and age-appropriate for 10–12
   year olds (no people or external bodies). Combine live animated 3D renders of
   assets/models/reproductive-system.glb and assets/models/reproductive-system-female.glb (with
   real GLB node highlighting and gentle camera zooms — plus smooth animated zooms over
   assets/images/reproductive.png and assets/images/reproductive-female.png as clean diagram
   references), clean 2.5D animated textbook diagrams (life-cycle continuity, microscopic egg & sperm
   cell fertilization schematic), and clean school-appropriate 3D growth/wellness icons (height
   growth chart, hygiene/rest/nutrition) for puberty changes. 16:9, 1280x720, 24 fps, bright
   friendly plain background, zero words or labels in the picture.
4. Generate verbatim TTS narration per clip with edge-tts (en-US-AriaNeural, --rate=-8%) and sync
   each clip's duration to its audio + ~0.7s pause.
5. Join the clips with ffmpeg, encode to the exact docs/09-videos.md spec (H.264 Main yuv420p,
   1280x720, 24 fps, AAC 96k, +faststart, ≤ 20 MB), verify decode, and inspect a contact sheet of
   all clips.
6. Save the result as assets/videos/reproductive.mp4. Keep scripts, art, clips, and audio in
   C:\Users\Aguro\Videos\organ-video-work\reproductive\, outside the repository.
Do not edit any other file in this repository.
```
