# 06 — AI Tutor

Client outline 6.1 (AI Tutor) and 6.2 (Question-and-Answer Assistance). Built in M9 (2026-12-10).

## v1 behavior (offline saved answers only)

Many pupils have no internet, so the client chose **offline saved answers only**. The tutor looks
like a chat assistant but every answer comes from `content.json → tutor`, shown verbatim. The
screen needs no connectivity and never checks it.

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
   yet. Try one of the questions below." The text box and Send are never disabled for connectivity;
   Send is disabled only while the field is empty.
4. The header status always reads "saved answers only".
5. The thread persists in `tutor_message` per pupil profile and restores on reopen. Every write is
   followed by `evaluateAndPersistBadges()`, so **Curious mind** (5 questions) pops up on the spot.

### Content

- The first five Q&As (heart, lungs, food, brain, bones) are the original seed content.
- Five Circulatory Q&As were added in M9 with the owner's approval. Each answer is copied
  word for word from the C1 lesson text (`content.sections.heart`). Only the question wording is
  new. Each has `organId` and a `source`; a unit test checks the answers against the lesson.
- Who writes further Q&As is still open (README follow-up question 6). All tutor answers need the
  same teacher review as the lessons (question 7).

## The API boundary

The UI only talks to one interface (`src/features/tutor/client.ts`), so an online model can be
added later without touching the screen:

```ts
export interface TutorClient {
  ask(question: string, ctx: { organId?: string }): Promise<{ text: string; source: 'offline' | 'remote' }>;
}
```

- `OfflineTutorClient` — the matcher above. Always available.
- `createTutorClient(remote?)` — returns the offline client when no remote is given (v1). With a
  remote, any failure or a timeout of 3 s falls back to the offline client silently.
- `RemoteTutorClient` — **not built, not wired, no keys.** If an online tutor is ever approved:
  app → the project's own secure service → model provider. Never call a provider from the device
  and never ship a provider key.

## Guardrails for an eventual remote client

Elementary audience, so: a system prompt fixed to child-appropriate anatomy Science, a topic
check that redirects off-topic questions, no personal data in requests (never the pupil's name),
and transcripts kept on the device only. These are repeated in the code comment where the remote
client would plug in.
