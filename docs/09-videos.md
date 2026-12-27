# 09 — Supplementary Videos

One video per published body system (client outline 3.1). Videos are **bundled in the app**, so
they play with no internet. Until a system's real video is supplied, it plays
`assets/videos/placeholder.mp4` ("Video coming soon", 8 s, 28 KB).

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
2. In `src/features/videos/videoAssets.ts`, point that topic's entry at it and remove
   `placeholder: true`, e.g. `heart: { source: require('../../../assets/videos/heart.mp4') }`.
3. A science teacher checks the video before it reaches pupils (README "Illustrations": any
   AI-generated anatomy needs this check). Record the check in the topic's
   `docs/content-delivery/<nn>-<topic>.md`.
4. When every topic has its real video, delete `placeholder.mp4`.

## Generating with Gemini CLI (Veo)

Gemini CLI on its own writes text and code; it makes video only through a **Veo** tool, such as
Google's media-generation MCP server or extension, which needs a Google Cloud / Gemini API key
with billing. Once that is set up, Gemini CLI can generate the clips, join them with ffmpeg and
save the result straight into `assets/videos/` with the right name. Claude only needs to switch the
entry in `videoAssets.ts` afterwards.

Things to plan for:

- **Clips are short** (about 8 s each). A 1–2 minute video is 8–15 clips joined with ffmpeg.
- **Narration is separate.** Veo clips have no lesson narration. Record a voice-over, or use
  text-to-speech, reading the lesson text from `data/content.json` (verbatim, per AGENTS.md), and
  mux it over the joined clips.
- **Anatomy can be wrong.** Expect to regenerate clips that show extra or missing organs. Every
  video needs the teacher's check above.
- **Reproductive** must stay organ-level and school-appropriate (labelled-diagram style, no people).
  The generator may refuse some prompts; a slideshow of the app's own model renders is a safe
  fallback.

### Prompt template

Give Gemini CLI one request per system, for example:

```text
Make the Supplementary Video for the <System> for a Grade 5–6 Science app.
1. Read data/content.json → sections["<organ id>"] for the lesson text. Do not add facts.
2. Plan 8–12 clips of about 8 seconds that follow the lesson sections in order: <section titles>.
3. Generate each clip with Veo: 16:9, 720p, bright friendly 3D educational animation, plain
   background, no people, no words or labels in the picture.
4. Make a narration track from the lesson text (child-friendly voice, slow pace).
5. Join the clips with ffmpeg, add the narration, and encode to the spec in docs/09-videos.md.
6. Save it as assets/videos/<organ id>.mp4. Keep the clips and originals outside the repo.
```

| System | Organ id | Lesson sections (in order) |
|---|---|---|
| Circulatory system | `heart` | Introduction · Major Parts of Circulatory System · The Amazing Journey of Blood Around Our Body · How to Keep the Circulatory System Healthy? |
| Respiratory system | `lungs` | Introduction · Major Parts of the Respiratory System · How the Respiratory System Works? · How Gas Exchange Happens in the Lungs |
| Digestive system | `digestive` | Introduction · Major Organs of the Digestive System · How the Digestive System Works? · How Nutrients Help the Body? |
| Skeletal system | `skeleton` | Introduction · Major Parts of the Skeletal System · Joints · How Bones and Joints Work Together to Produce Movement? |
| Muscular system | `muscular` | Introduction · Types of Muscles · How Muscles Work: Contraction and Relaxation · Process of Body Movement |
| Reproductive system | `reproductive` | Introduction · Major Parts of the Female Reproductive System · How the Male and Female Reproductive Systems Work Together? · Changes in the Reproductive System During Puberty |

## In the app

See `docs/02-screens.md` → Videos. A video counts as watched when it plays to the end
(`video_watch`, migration 004); the first one earns **Video Fan**.
