# 06 — AI Tutor

Client outline 6.1 (AI Tutor) and 6.2 (Question-and-Answer Assistance). Built in M9 (2026-12-10).

## Behavior

Built in M9 as **offline saved answers only**. Since 2026-12-27 the tutor can also ask ChatGPT
when the device is online (see "Online answers" below). Without a key in `.env` the app behaves
exactly as in M9. Teacher answers from `content.json → tutor` are always shown verbatim.

1. The thread opens with one bot greeting using the current pupil's name: "Hi {name}! Ask me
   anything about the human body." The greeting is drawn, not stored, so a renamed pupil sees the
   new name.
2. **Saved questions** chips list every entry in `content.json → tutor`. Tapping one appends the
   question as a user bubble and its saved answer as a bot bubble. Chips already asked show a tick
   on a pale background and can be tapped again.
3. **Typing works offline too** (owner decision, 2026-12-10). Typed text is matched against the
   saved questions: normalized (lower case, no punctuation), filler words dropped, plurals made
   singular, then scored by keyword overlap (Dice coefficient, threshold 0.5,
   `src/features/tutor/matcher.ts`). Below the threshold the reply is "I don't have that one saved
   yet. Try one of the questions below." (no key) or by the online flow below. The text box and
   Send are never disabled for connectivity; Send is disabled only while the field is empty.
4. The header status reads "saved answers only" without a key; with a key, "AI answers on" when
   NetInfo reports a connection and "offline · saved answers" when it does not.
5. The thread persists in `tutor_message` per pupil profile and restores on reopen. Every write is
   followed by `evaluateAndPersistBadges()`, so **Curious mind** (5 questions) pops up on the spot.

### Content

- The first five Q&As (heart, lungs, food, brain, bones) are the original seed content.
- Five Circulatory Q&As were added in M9 with the owner's approval. Each answer is copied
  word for word from the C1 lesson text (`content.sections.heart`). Only the question wording is
  new. Each has `organId` and a `source`; a unit test checks the answers against the lesson.
- Who writes further Q&As is still open (README follow-up question 6). All tutor answers need the
  same teacher review as the lessons (question 7).

## Online answers (ChatGPT, owner decision 2026-12-27)

The client asked for ChatGPT answers when the device is online. The owner chose to call the OpenAI
API **directly from the app** for the pilot, with no server (risk and cost cap in
`docs/decisions.md`, "Online AI Tutor"). **Before a Play Store release** the key must move behind
the owner's own server, which forwards the questions (a proxy); only `remote.ts` changes then.

Answer order for every question (`src/features/tutor/client.ts`):

1. **Teacher answer** that matches (threshold 0.5) → shown, labelled "Saved answer". Free and
   reviewed, so it wins even when online. Every chip tap ends here.
2. **Cached ChatGPT answer** that matches more closely (threshold 0.75, never reviewed) → labelled
   "AI answer". Works offline and uses no quota.
3. **ChatGPT**, only if all of these hold, else the notice in brackets:
   - a key was built in (else "I don't have that one saved yet…");
   - the question has a human-body or health word (`topic.ts`: a hand list plus organ, system,
     part and lesson key-word names) (else "I can only answer questions about the human body…");
   - NetInfo says the device is online (else "…I need the internet to look it up…");
   - fewer than **40 calls today on this device** (device time, resets at midnight) (else
     "That's all the new questions for today! Ask me again tomorrow…");
   - fewer than **5 calls in the last 10 minutes on this device** (else "Let's take a short
     break! … in about N minutes"). Both limits are shared by every profile on the device
     (`limit.ts`, stored in `app_state`). Worst case at about $0.0005 a call: 2 cents per device
     per day.
   The answer is labelled "AI answer" and saved to `tutor_cache` for offline reuse.
4. A failure or no answer within **10 s** → "I couldn't look that up just now…". The model marking
   the question `about_human_body: false` → the off-topic notice. Moderation flagging the question or the answer → "Let's keep
   our questions about how the human body works…". None of these are cached.

Notices have no label. While ChatGPT works, a "Thinking…" bubble shows (not stored).

### The request (`src/features/tutor/remote.ts`)

- `POST /v1/chat/completions`, model `OPENAI_MODEL` or **gpt-4.1-mini**, `max_completion_tokens`
  300, a fixed system prompt (`SYSTEM_PROMPT`): human body only, ages 9–12, 2–4 short sentences,
  plain text, no medical advice (suggest a parent, teacher or doctor), age-appropriate textbook
  answers on puberty and reproduction.
- **Structured output** (`response_format` JSON schema, `RESPONSE_FORMAT`): the model returns
  `{ subject, about_human_body, answer }`, filled in that order, and the app checks the boolean.
  A plain "reply OFF_TOPIC" instruction was tried first: on the emulator gpt-4.1-mini still answered
  "What colour is a banana skin?" and a spider question, and a stricter wording then refused
  "Why do we hiccup?". With the schema, both off-topic questions were refused and hiccups, sleep,
  nails and ear popping were answered (2026-12-27). A reply that is not valid JSON counts as a
  failure.
- Single turn: only the question is sent. Never the pupil's name, profile, earlier messages or any
  identifier. Transcripts stay on the device (`tutor_message`).
- `POST /v1/moderations` (`omni-moderation-latest`, free) on the question (while the answer is
  being written) and on the answer.
- Markdown the model adds anyway is stripped (`cleanAnswer`).
- Reasoning models (e.g. the gpt-5 family) may spend the 300-token budget thinking and return
  nothing; keep a non-reasoning model unless the budget is raised.

### The key

`OPENAI_API_KEY` (and optional `OPENAI_MODEL`) go in the untracked `.env` (template
`.env.example`). `scripts/write-tutor-config.cjs` turns it into the gitignored
`src/features/tutor/config.generated.ts` on every Metro start, release bundle and `npm install`.
**Restart Metro after editing `.env`.** Jest maps that module to `__mocks__/tutorConfig.js`
(empty key), so tests can never call OpenAI. Use a key from an OpenAI project made only for this
app, on prepaid credits with auto-recharge off.

## The API boundary

The screen only talks to `TutorClient` (`src/features/tutor/client.ts`): `ask(question)` returns
`{ text, source }` with source `saved`, `ai` or `notice` (stored in `tutor_message.source`), and
`online` says whether a key is built in. `Tutor` takes its parts as dependencies (entries, cache,
remote, connectivity, limiter, timeout), which is how the unit tests drive every branch.

## Guardrails

Elementary audience, so: a system prompt fixed to child-appropriate anatomy Science, an in-app
topic check plus the model's checked `about_human_body` decision, moderation both ways, no personal data in requests
(never the pupil's name), transcripts kept on the device only, and a per-device call limit.
