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

## Generating with Antigravity CLI (Veo)

The owner generates the videos with the Antigravity CLI (`agy`). Copy-paste prompts, including a
one-time setup prompt that installs the Veo MCP server and ffmpeg, are in
`docs/09-videos-prompts.md`.

Things to plan for:

- **The chat model doesn't make the video; Veo does.** Antigravity reaches Veo through Google's
  GenMedia MCP server (`mcp-veo-go`), which runs on a Google Cloud project with billing and a
  Cloud Storage bucket. That usage is billed by Google Cloud, separately from an Antigravity or
  Google AI subscription.
- **Clips are short** (about 8 s each). A 1–2 minute video is 8–15 clips joined with ffmpeg.
- **Narration is separate.** Read the lesson text from `data/content.json` verbatim (AGENTS.md),
  as a voice-over or text-to-speech, and mux it over the joined clips.
- **Anatomy can be wrong.** Expect to regenerate clips that show extra or missing organs. Every
  video needs the teacher's check above.
- **Reproductive** must stay organ-level and school-appropriate (diagram style, no people). The
  generator may refuse some prompts; a slow zoom over the app's own model renders is the fallback.

## In the app

See `docs/02-screens.md` → Videos. A video counts as watched when it plays to the end
(`video_watch`, migration 004); the first one earns **Video Fan**.
