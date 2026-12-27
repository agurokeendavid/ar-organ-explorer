# Video prompts for Antigravity CLI

Copy-paste prompts for making the six Supplementary Videos with the Antigravity CLI (`agy`).
File spec and how a video is added to the app: `docs/09-videos.md`.

How to use:

1. Open a terminal in the project folder (`C:\Users\Aguro\Desktop\projects\ar-organ-explorer`).
2. Run **Prompt 0 (setup) once** in one agent and wait until it reports the Veo tool works.
   Don't run it in several agents at once; they would install the same things over each other.
3. Then start one agent per system (`agy`, or `agy -i "<prompt>"`) and paste that system's prompt.
   They can run at the same time, because each one writes a different file.
4. Watch every finished video yourself, then tell Claude which files are ready. Claude switches
   them on in `src/features/videos/videoAssets.ts`.

---

## Prompt 0 — setup (run once)

```text
Set up video generation for this project. Install whatever is missing, ask me before anything
that costs money or needs a login, and tell me exactly what you installed.

1. Check what is already available: `agy mcp list`, `agy plugin list`, and whether ffmpeg is on PATH.
2. Install a Veo video-generation tool. Prefer Google's official GenMedia MCP servers
   (https://googlecloudplatform.github.io/vertex-ai-creative-studio/experiments/mcp-genmedia/agents/antigravity/):
   install the `mcp-veo-go` binary (and `mcp-chirp3-go` for text-to-speech narration), then
   register them for the Antigravity CLI with `agy mcp add` (or its mcp_config.json).
   They need a Google Cloud project ID, a Cloud Storage bucket and `gcloud auth application-default login`.
   Ask me for the project ID and bucket; do not invent them, and do not create a project or
   enable billing without asking me first.
3. Install ffmpeg if it is missing (winget install Gyan.FFmpeg, or the pip package imageio-ffmpeg).
4. Do not save any API key, token or project ID inside this repository. Keep them in the MCP
   config in my user folder or in environment variables.
5. Test it: generate one 4–8 second Veo clip of "a red ball bouncing on a plain white background",
   save it OUTSIDE this repository (e.g. C:\Users\Aguro\Videos\organ-video-work\test.mp4), and
   confirm ffmpeg can read it.
6. Report: which tools are installed, where the config lives, and roughly what one Veo clip costs.
Do not edit any file in this repository.
```

---

## Prompt 1 — Circulatory

```text
Make the Supplementary Video for the Circulatory system, for a Grade 5–6 Science app.
If the Veo or ffmpeg tool is missing, install it the way docs/09-videos-prompts.md → Prompt 0 says (ask me before anything paid), then continue.
1. Read data/content.json → sections["heart"] for the lesson text. Use only that text; add no facts.
2. Plan 8–12 clips of about 8 seconds that follow the lesson sections in order:
   Introduction · Major Parts of Circulatory System · The Amazing Journey of Blood Around Our Body · How to Keep the Circulatory System Healthy?
   Show me the clip plan before generating.
3. Generate each clip with Veo: 16:9, 720p, bright friendly 3D educational animation, plain background, no words or labels in the picture.
4. Make a narration track that reads the lesson text word for word (child-friendly voice, slow pace).
5. Join the clips with ffmpeg, add the narration, and encode to the file spec in docs/09-videos.md (H.264 + AAC MP4, 1280x720, about 20 MB or less).
6. Save the result as assets/videos/heart.mp4. Keep the separate clips and audio in C:\Users\Aguro\Videos\organ-video-work\heart\, outside the repository.
Do not edit any other file in this repository.
```

## Prompt 2 — Respiratory

```text
Make the Supplementary Video for the Respiratory system, for a Grade 5–6 Science app.
If the Veo or ffmpeg tool is missing, install it the way docs/09-videos-prompts.md → Prompt 0 says (ask me before anything paid), then continue.
1. Read data/content.json → sections["lungs"] for the lesson text. Use only that text; add no facts.
2. Plan 8–12 clips of about 8 seconds that follow the lesson sections in order:
   Introduction · Major Parts of the Respiratory System · How the Respiratory System Works? · How Gas Exchange Happens in the Lungs
   Show me the clip plan before generating.
3. Generate each clip with Veo: 16:9, 720p, bright friendly 3D educational animation, plain background, no words or labels in the picture.
4. Make a narration track that reads the lesson text word for word (child-friendly voice, slow pace).
5. Join the clips with ffmpeg, add the narration, and encode to the file spec in docs/09-videos.md (H.264 + AAC MP4, 1280x720, about 20 MB or less).
6. Save the result as assets/videos/lungs.mp4. Keep the separate clips and audio in C:\Users\Aguro\Videos\organ-video-work\lungs\, outside the repository.
Do not edit any other file in this repository.
```

## Prompt 3 — Digestive

```text
Make the Supplementary Video for the Digestive system, for a Grade 5–6 Science app.
If the Veo or ffmpeg tool is missing, install it the way docs/09-videos-prompts.md → Prompt 0 says (ask me before anything paid), then continue.
1. Read data/content.json → sections["digestive"] for the lesson text. Use only that text; add no facts.
2. Plan 8–12 clips of about 8 seconds that follow the lesson sections in order:
   Introduction · Major Organs of the Digestive System · How the Digestive System Works? · How Nutrients Help the Body?
   Show me the clip plan before generating.
3. Generate each clip with Veo: 16:9, 720p, bright friendly 3D educational animation, plain background, no words or labels in the picture.
4. Make a narration track that reads the lesson text word for word (child-friendly voice, slow pace).
5. Join the clips with ffmpeg, add the narration, and encode to the file spec in docs/09-videos.md (H.264 + AAC MP4, 1280x720, about 20 MB or less).
6. Save the result as assets/videos/digestive.mp4. Keep the separate clips and audio in C:\Users\Aguro\Videos\organ-video-work\digestive\, outside the repository.
Do not edit any other file in this repository.
```

## Prompt 4 — Skeletal

```text
Make the Supplementary Video for the Skeletal system, for a Grade 5–6 Science app.
If the Veo or ffmpeg tool is missing, install it the way docs/09-videos-prompts.md → Prompt 0 says (ask me before anything paid), then continue.
1. Read data/content.json → sections["skeleton"] for the lesson text. Use only that text; add no facts.
2. Plan 8–12 clips of about 8 seconds that follow the lesson sections in order:
   Introduction · Major Parts of the Skeletal System · Joints · How Bones and Joints Work Together to Produce Movement?
   Show me the clip plan before generating.
3. Generate each clip with Veo: 16:9, 720p, bright friendly 3D educational animation, plain background, no words or labels in the picture.
4. Make a narration track that reads the lesson text word for word (child-friendly voice, slow pace).
5. Join the clips with ffmpeg, add the narration, and encode to the file spec in docs/09-videos.md (H.264 + AAC MP4, 1280x720, about 20 MB or less).
6. Save the result as assets/videos/skeleton.mp4. Keep the separate clips and audio in C:\Users\Aguro\Videos\organ-video-work\skeleton\, outside the repository.
Do not edit any other file in this repository.
```

## Prompt 5 — Muscular

```text
Make the Supplementary Video for the Muscular system, for a Grade 5–6 Science app.
If the Veo or ffmpeg tool is missing, install it the way docs/09-videos-prompts.md → Prompt 0 says (ask me before anything paid), then continue.
1. Read data/content.json → sections["muscular"] for the lesson text. Use only that text; add no facts.
2. Plan 8–12 clips of about 8 seconds that follow the lesson sections in order:
   Introduction · Types of Muscles · How Muscles Work: Contraction and Relaxation · Process of Body Movement
   Show me the clip plan before generating.
3. Generate each clip with Veo: 16:9, 720p, bright friendly 3D educational animation, plain background, no words or labels in the picture.
4. Make a narration track that reads the lesson text word for word (child-friendly voice, slow pace).
5. Join the clips with ffmpeg, add the narration, and encode to the file spec in docs/09-videos.md (H.264 + AAC MP4, 1280x720, about 20 MB or less).
6. Save the result as assets/videos/muscular.mp4. Keep the separate clips and audio in C:\Users\Aguro\Videos\organ-video-work\muscular\, outside the repository.
Do not edit any other file in this repository.
```

## Prompt 6 — Reproductive

```text
Make the Supplementary Video for the Reproductive system, for a Grade 5–6 Science app.
If the Veo or ffmpeg tool is missing, install it the way docs/09-videos-prompts.md → Prompt 0 says (ask me before anything paid), then continue.
1. Read data/content.json → sections["reproductive"] for the lesson text. Use only that text; add no facts.
2. Plan 8–12 clips of about 8 seconds that follow the lesson sections in order:
   Introduction · Major Parts of the Female Reproductive System · How the Male and Female Reproductive Systems Work Together? · Changes in the Reproductive System During Puberty
   Show me the clip plan before generating.
3. Generate each clip with Veo: 16:9, 720p, school-textbook style 3D diagram of the internal organs only, plain background, no people or bodies, no words or labels in the picture. Keep it age-appropriate for 10–12 year olds.
   If a clip is refused, use a still render from assets/images/reproductive.png or assets/images/reproductive-female.png with a slow zoom instead.
4. Make a narration track that reads the lesson text word for word (child-friendly voice, slow pace).
5. Join the clips with ffmpeg, add the narration, and encode to the file spec in docs/09-videos.md (H.264 + AAC MP4, 1280x720, about 20 MB or less).
6. Save the result as assets/videos/reproductive.mp4. Keep the separate clips and audio in C:\Users\Aguro\Videos\organ-video-work\reproductive\, outside the repository.
Do not edit any other file in this repository.
```
