# 09 — Supplementary Videos

One video per published body system (client outline 3.1). Videos are **bundled in the app**, so
they play with no internet. All six were made on 2026-12-27 and are waiting for a science
teacher's check.

| System | File | Length | Size |
|---|---|---|---|
| Circulatory | `heart.mp4` | 3:40 | 14.9 MB |
| Respiratory | `lungs.mp4` | 4:18 | 14.5 MB |
| Digestive | `digestive.mp4` | 4:50 | 13.3 MB |
| Skeletal | `skeleton.mp4` | 4:24 | 9.1 MB |
| Muscular | `muscular.mp4` | 4:32 | 12.0 MB |
| Reproductive | `reproductive.mp4` | 4:44 | 8.2 MB |

### Notes for the teacher's check

- **Narration** is 283 sentences picked from the lesson text in `data/content.json`. 270 are word
  for word. 13 join a lesson bullet list into one sentence without adding a fact: Digestive clip 9
  (liver, gallbladder, pancreas), Skeletal clips 1, 3, 5, 6, 8, 9 (blurb, axial skeleton, hinge and
  ball-and-socket examples, cartilage, ligaments, bending and straightening the arm) and Muscular
  clips 7–8 (bending and straightening the arm). The clip texts are in each working folder's
  `manifest.json`.
- **Pictures** mix the app's own 3D models with AI-generated illustrations (children, see-through
  body maps, analogies). There are no words in the picture. Check the AI illustrations for wrong
  anatomy.

## File spec

| | |
|---|---|
| Folder | `assets/videos/` |
| Name | the organ id: `heart.mp4`, `lungs.mp4`, `digestive.mp4`, `skeleton.mp4`, `muscular.mp4`, `reproductive.mp4` |
| Container / codecs | MP4, H.264 (Main profile, `yuv420p`), AAC audio |
| Size | 1280×720 (16:9), 24–30 fps, about 1–1.5 Mbit/s video, 96 kbit/s audio |
| Length | 1–3 minutes; aim for ≤ 20 MB per file (the pilot APK is already ~71 MB) |
| Text in the picture | Avoid it. AI video often garbles words; say it in the narration instead |

Re-encode any source file to this spec with ffmpeg:

```bash
ffmpeg -i source.mp4 -vf "scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2" \
  -c:v libx264 -profile:v main -pix_fmt yuv420p -crf 26 -preset slow -maxrate 1500k -bufsize 3000k \
  -c:a aac -b:a 96k -movflags +faststart assets/videos/heart.mp4
```

Keep the full-quality originals outside the repo (e.g. a shared Drive folder); commit only the
compressed files.

## Adding a video

1. Put the file in `assets/videos/<organ id>.mp4`.
2. In `src/features/videos/videoAssets.ts`, add or update that topic's entry, e.g.
   `heart: { source: require('../../../assets/videos/heart.mp4') }`.
3. A science teacher checks the video before it reaches pupils (README "Illustrations": any
   AI-generated anatomy needs this check). Record the check in the topic's
   `docs/content-delivery/<nn>-<topic>.md`.

## Generating with Antigravity CLI ($0 local pipeline)

The owner generates the videos with the Antigravity CLI (`agy`) using a **$0 local pipeline** (no
paid cloud APIs, no logins, no watermarks). Copy-paste prompts — including the one-time setup
reference and prompts for each system — are in `docs/09-videos-prompts.md`.

### Toolchain (installed outside the repo)

- **Local MCP server (`local-video-studio`)** registered in `~/.gemini/config/mcp_config.json`
  (`C:\Users\Aguro\.local\video-tools\local-video-mcp\server.mjs`), using signed local runtimes:
  - **Node.js + `playwright-core` + `three`** driving headless Chrome/Edge to render deterministic
    frame-by-frame `1280×720` (`24 fps`) animations combining the app's bundled `assets/models/*.glb`
    meshes, layered HTML5 Canvas effects, and custom 3D illustrations.
  - **Built-in `image-generator` subagent** for bright Pixar/textbook-style 3D illustrations
    (characters, translucent full-body context maps, analogies, and rich 3D habit/concept icons —
    all inspected to confirm zero text/labels, stored outside the repo in `art/`).
  - **`edge-tts`** (free Python package, voice `en-US-AriaNeural` at `--rate=-8%`) for child-friendly
    slow-paced narration.
  - **FFmpeg (`Gyan.FFmpeg`)** for audio padding (`apad`), joining clips, and final H.264/AAC
    encoding to the spec above.

*(Paid Vertex AI / Gemini API Veo is not used: it has no free tier, Google Cloud welcome credits no
longer cover it, and unsigned `mcp-veo-go.exe` binaries are blocked by Windows Application Control.)*

### Production standards (established on `heart.mp4`)

- **Length & verbatim narration (Option B):** Full lesson sections exceed 1,000 words (~9–10 min).
  Target **~2.5–3.5 minutes across 10–12 clips** (~12–25 s each) by selecting **complete verbatim
  sentences** from `data/content.json` covering every section in order — add no new facts and never
  reword anatomical copy (AGENTS.md). Generate the TTS MP3 per clip first, probe its exact duration
  with `ffprobe`, add ~0.7 s breathing pause, and render each visual clip to match frame-for-frame.
- **Rich, varied animation (not just a bare floating organ):** Mix live animated 3D `.glb` scenes
  (with real anatomical node highlighting and flowing 3D streams), Pixar-style 3D storybook /
  full-body / analogy illustrations animated with camera motion and live Canvas overlays, layered
  2.5D microscopic/process scenes, and glossy 3D spotlighted illustrations for lists or healthy
  habits (avoid plain geometric stick-figure icons).
- **Zero text in the picture:** No words, letters, numbers, or labels anywhere in any frame; say
  everything in the narration. Always inspect every generated illustration and a contact sheet of
  all rendered clips before finishing.
- **Anatomy & age-appropriateness:** Every video still needs the science teacher check above.
  **Reproductive** must stay organ-level and school-appropriate (clean textbook diagram / bundled
  GLB + `assets/images/reproductive*.png`, no people or bodies).
- **Reference template:** The completed Circulatory build scripts and intermediate files live in
  `C:\Users\Aguro\Videos\organ-video-work\heart\` (`build-audio.mjs`, `scene.html`,
  `render-clips.mjs`, `art/`, `audio/`, `clips/`). Reuse this structure for the remaining systems.

## In the app

Each video is the lesson's step before the quiz: see `docs/02-screens.md` → 4. Lesson, Video step. A video counts as watched when it plays to the end
(`video_watch`, migration 004); the first one earns **Video Fan**.
