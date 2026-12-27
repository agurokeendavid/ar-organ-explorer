# 02 — Screens (Bright Classroom)

The approved flow follows the client outline (`design/outline_parts_and_features_ar_learning_application.jpg`).
The canvas linked in README shows every screen. Values come from `docs/01-design-tokens.md`.
Phone, tablet and **two-pane tablet layouts are in scope**; the layout follows the window size.
Anatomical copy is verbatim from `data/content.json`. App copy marked † is new and pending teacher review.

Sections marked **Earlier spec** describe screens that are not built yet; restyle them with the new
tokens when they are.

## Shell

- **Navigation:** Home, Lessons, AR & 3D (opens the AR Scanner, which offers the 3D Viewer), Quiz, Progress. Bottom bar on phones
  and portrait tablets; left rail with the robot on wide windows. Visible on every screen once a
  pupil is chosen. Each entry opens above Home, so Back returns to Home. AI Tutor is on the rail
  only (the bottom bar keeps five entries). Games is added when it is built. Achievements opens from Progress and Home.
  On a short landscape window (a phone on its side) the bar is compact, with each icon beside its
  label, and the header band has less padding.
- **Header band:** the group's colour (chalkboard for Home and the pupil screens), 48 dp back button,
  title, optional subtitle, and the sun/moon **light/dark switch**. The choice belongs to the tablet.
  On wide windows a chalkboard strip sits behind the status bar.
- Short content is centred; nothing stretches past 1080 dp.

## 1. Get started

Chalkboard with the heart picture and the robot beside the headline "See inside the body, right on
your desk.", "Six organ systems, in 3D. Lessons, quizzes and progress all work with no internet."
and **Get started**†. Shown only when the tablet has no pupils.

## 1b. Name

"What should we call you?"† — a "My name is"† tag, up to 20 characters, **Start exploring**†,
**Skip for now**† (makes "Explorer 1", "Explorer 2", …). Errors: "Type your name or nickname first."†,
"That name is already used. Add a letter or a number."†. Note: "Your name stays on this device. Other
pupils who use it can see your name. You can change it any time."†
**Change your name**† (pencil on Home) is the same form with **Save name** and **Remove this pupil**,
which needs a second tap: "Tap again to remove this pupil and all progress".

## 1c. Who is learning?

Shown at every launch once the tablet has pupils: a card per pupil (initial + name) and **New pupil**†.
The arrows on Home return here.

## 2. Home

"Tuesday" / "Hi, {name}", pencil and switch-pupil buttons. A chalkboard **CONTINUE** card (organ
picture, lesson title, progress; opens the first unfinished section). It shows the active topic
while it is unfinished, otherwise the first published topic with sections left (since C2), then the outline's groups as
colour cards: Lessons, AR and 3D (AR Scanner, 3D Viewer), Assessment (Quiz, plus Follow the blood when the Continue topic is Circulatory),
Learning Progress (Progress Report, Achievements), AI Support (AI Tutor). Two columns where they
fit. The videos are a lesson step, not a Home card (client, 2026-12-27). No camera request here.

Menu refresh after the client's mockup (2026-12-27, `design/client-feedback/2026-12-27-menu/`):

- **Lessons card** has a row of its own and shows a tile per published system, in module order:
  3 per row on phones and portrait tablets, 6 on wide windows. Each tile: `surface` with a raised
  edge, the system's model picture in a round medallion (system colour `tint` fill, 4 dp `solid`
  ring; 84 dp phone, 72 dp narrow phone, 96 dp tablet) and the name in capitals on two lines
  ("CIRCULATORY" / "SYSTEM") in a `solid` pill, shrunk to fit so no word breaks. Colours: Circulatory
  and Respiratory `model` blue, Digestive and Skeletal `assess` green, Muscular `organ` red,
  Reproductive `videos` pink. Tapping a tile makes it the active topic and opens its lesson at the
  first unfinished section. The Lessons tab still opens the full outline.
- **Card headers:** a 2 dp divider (group `on` colour at 35%) between the icon well and the title.
- **Buttons have icons:** AR Scanner `crop-free`, 3D Viewer `view-in-ar`, Quiz `quiz`, Follow the blood `water-drop`, Progress Report `insert-chart`,
  Achievements `emoji-events`, AI Tutor `smart-toy`.
- **Continue card:** a divider (`board.track`) between the picture and the text; progress fill
  `board.progress` (green).

## 3. Lessons (1.1)

Per published system: a card with its picture, blurb and progress (opens the first unfinished
section), then the **learning path**: each section, its activity, the video (pink `videos`
node, `play-circle`), the quiz. Finished steps are green
checks and can be reopened; the next one is outlined; later sections are locked until the ones
before them are done, the video until every section is, and the quiz until the video is watched
(see 9. Quiz, locked). Zigzag on tall windows, a row on wide ones.

## 4. Lesson (1.2)

Landscape (any window ≥ 600 dp wide, so phones on their side too): left pane with step bars, the
organ picture, its credit and **Open 3D viewer**, which stays in place; right pane with the section
(number, title, body, keyword note with the robot), which scrolls on its own. Otherwise one column. **Activity:
Follow the blood** opens the activity; **Next section** stays disabled with the content's hint until
it is done. Each section opens at its top. Last section: **Watch the video**† (`play-circle`) opens
the video step; a topic without a video shows **Take the quiz** and **Back to lessons** instead.

**Video step** (client, 2026-12-27): one more step bar, subtitle "Video"†, one reading-width
column. Title row: a pink `videos` square with `play-circle`, "Watch the video"†, and a **Watched**†
chip (`success` colours) once watched. Then the player: 16:9, radius `lg`, `camera.bg`, the
platform's controls; paused until the pupil presses play and whenever the screen loses focus;
spinner while loading; on error "This video can't play right now."† with **Try again**†. The
first time, skipping ahead is undone (the player returns to the furthest point reached by
playing) and only a real finish counts. Below: "Watch the video to the end to unlock the quiz."†
and **Take the quiz** disabled until the video is watched, then **Back to lessons**. Once
watched, the player is free and the quiz button is on. Finishing records `video_watch` and
evaluates badges (Video Fan pops up as a toast). The player is at most 55% of the window height
(36% on a phone on its side, where the title and buttons sit beside it) so the quiz button stays in
reach.
A topic whose model shows only some of its structures sets `lessonModel: "flagged"` in
`content.json` (Reproductive): its picture, credit and **Open 3D viewer** appear only on sections
with `showModel` (male model in section 1, female in section 2, from `modelView`); its other sections are one centred reading column with the step bars above it.

## 5. Activity: Follow the blood (1.2, 4.3)

The map (Lungs, Right and Left side of the heart, Body, joined by vessels) beside the steps on wide
windows, above them otherwise. The blood drop travels; travelled vessels turn blue (oxygen-poor) or
red (oxygen-rich). A wrong stop shakes and shows `tryAgain`. Finished routes are listed; completion
shows `allDone`, confetti and **Done**. All words come from `content.activities`.

## 6. AR Scanner (2.1, M7)

**Purpose:** find the pupil's printed AR card (or, with no card, a table) and anchor the organ.
One AR session covers scanning and the AR view (§7), so the anchor survives everything after it.

**Before the camera** (a normal screen with the model header band, "AR Scanner" and the organ name):
- *Checking:* spinner, "Getting AR ready…"†. ARCore is checked here, never at app start.
- *Camera access* (first time, prototype copy): camera icon well, **Camera access**, "Used only for
  AR mode. Everything else works without it.", **Allow camera** (model button) and **Skip — use
  without AR** (plain, opens the 3D Viewer).
- *Denied*†: no-photography icon, **The camera is off.**, "AR needs the camera to see your AR card.
  Everything else works without it.", **Allow camera**, **Open 3D viewer**.
- *Blocked ("don't ask again")*†: same title, "To use AR, turn on the camera for this app in Settings.
  Everything else works without it.", **Open Settings** (re-checked on return), **Open 3D viewer**.
- *Unsupported* (no ARCore, x86 device, or AR never started): the robot, "AR isn't ready on this
  device yet.", "You can turn and explore the model in 3D instead.", and **Open 3D viewer**. When AR
  started but never tracked, also "This tablet may need Google Play Services for AR."†

**Camera** (full-bleed, nav bar hidden, `light-content` status bar; chrome uses `camera.*` tokens):
- **Top bar** — safe-area top + 18 dp: 38 dp round close button (`camera.control`, `close`, 48 dp hit
  area, "Close AR") → previous screen; centre pill (`camera.pill`, radius 999, padding `7 14`) with
  the organ name; 38 dp `help-outline` button ("How AR works") → help card.
- **Reticle** — centred 140 dp ring, 2 dp `camera.reticle`, pulsing to 1.08 over 1.6 s while
  searching; solid 3 dp `camera.on` once a card or surface is found. No pulse with reduced motion.
- **Coach text** — under the reticle, `bodyStrong`, `camera.on` with an 8 dp `camera.shadow`,
  TalkBack live region.
- **Bottom panel** — `surface` at 96%, radius 20, margin 16, padding `14 16`, max 760 dp (tablet)
  or 560 dp (phone). Margin and padding are 10 on `compact` phones. It never reaches the top bar:
  taller content scrolls. On a phone on its side (`short`) it is a 260 dp column on the right, the
  ring is 100 dp, the coach text moves into the panel, and labels stay left of it:
  - *Card mode (default):* "No AR card? Place the model on a table instead."† and **Place on a
    table** (plain).
  - *Table mode:* **Place organ** (model button, disabled until a surface is under the reticle) and
    **Scan an AR card instead** (link).
- **Help card**† — scrim, "How AR works", three numbered steps, **Got it**, **Open 3D viewer**.

**Tracking states** (all five; copy marked † is new):

| State | Card mode | Table mode |
|---|---|---|
| searching | pulsing reticle, "Point the camera at your AR card."† | "Point at a flat surface, then tap to place." |
| found | the organ appears on the card → AR view | solid reticle, "Tap to place"; tap anywhere or **Place organ** → AR view |
| lost (motion, or the card left the view for 0.9 s) | "Move slowly and point at your AR card again."†; the model hides | "Move the phone slowly to find the surface again" |
| dark (too few features or too little light) | "Too dark to track — try more light" | same |
| unsupported | the fallback card above | same |

A card for a topic that isn't published says "<system> is coming soon. Try another AR card."† and
places nothing. An anchored organ writes one `ar_placement` row per session and checks badges.

**Printed cards:** `docs/ar-cards/body-explorer-ar-cards.pdf` (80 mm cards, print at 100%), made by
`scripts/build-ar-cards.mjs` from the 3D viewer render. Seven cards: one per system, and two for
Reproductive (male and female), each opening its own model.

**Male / Female switch:** topics with `views` (Reproductive) show two radio buttons above the stage
in the 3D viewer and in the AR panel in table mode. Switching changes the model, parts, labels and
credit, and resets the pose. In card mode the card decides.

---

## 7. AR View (2.2, M7)

**Purpose:** inspect the anchored organ, read part labels, manipulate it. Same session as §6.

- On a card the model is 0.13 m and leans back so its front faces the pupil; on a table it is 0.18 m
  and upright. Both clear the surface and have a soft shadow. Tool, label and part changes never re-anchor it.
- **Labels** — up to 3, the selected part first: the viewer's `LabelOverlay` pills (`label.*`
  tokens, selected = `primary`) with a leader line to the projected node. Anchors come from named
  GLB nodes (`modelMeta.json`), never screen coordinates. Labels behind the camera or off screen
  hide. Tapping a label selects that part and opens the info sheet.
- **Gestures** — one-finger drag applies the tool (rotate: Y only; scale: 0.5×–3×; move: across the
  surface, ±0.18 m), pinch always scales. Same rules as the 3D Viewer.
- **Bottom panel** (same panel as §6): the shared `buttons` **ControlBar** (Rotate / Scale / Move,
  labels on/off, Reset), then the part chips (horizontal scroll, 48 dp) or the **info sheet** (part
  name `h3`, its sentence `body`, **Back to parts** link, scrolls within 30% of the window), then the
  model credit.
- Reset: tool → rotate, transform → default, part → first, sheet closed. Labels keep their toggle.
- A "lost"/"dark"/coming-soon message shows as a `surface` toast under the top bar.
- The `gesture` and `radial` control layouts were not built (the spec ships `buttons`).

---

## 8. 3D Viewer (2.3), with Organ detail

Stage with the model, labels, credit and Rotate / Scale / Move / labels / reset; beside it (landscape)
or below it: the selected part with the robot, the part buttons, the blurb and the two stats. Tapping a
label or the model selects that part. Long label names wrap inside their pill (at most half the stage
wide, shrunk to the longest line) and are never cut off. When one side of a low stage can't hold its
labels, the one nearest the middle moves across.

On phones the stage takes about two thirds of the height, the camera comes closer when the stage is
under 360 dp high, and the credit sits under the stats so it can't cover labels. On a phone on its
side the nav bar hides (Back leads out) and the controls sit above the text, beside the stage. The former Organ detail screen is merged here.

## 9. Quiz (4.1)

Wide: question card with the robot on the left, answers on the right. Answers have coloured letters,
which become a check or a cross after **Check answer**; a wrong pick shakes, a correct one pops with
confetti. CORRECT / NOT QUITE, the picked option's feedback when wrong, and the explanation. Each
question opens at its top; rotating keeps the answer. Each quiz has the client's 20 questions, in order.
A pupil who leaves halfway continues at the first question they haven't checked.

**Locked** (client, 2026-12-27): until every section is read and the video watched, every way into
the quiz (Home → Assessment → Quiz, the Quiz tab, the path's quiz node) shows one centred card
instead: thinking robot, "Finish the lesson first"†, "Read every section and watch the video to
unlock the {name} quiz."† (no video: "Read every section to unlock the {name} quiz."†), a checklist
("Sections read: {n}/{total}"†, "Video: Not watched yet"† / "Video: Watched"†, check or empty
circle), then **Continue the lesson**† (`menu-book`, opens the first unfinished section) or, when
only the video is left, **Watch the video**† (`play-circle`, opens the video step). Below, if any:
"Quizzes you can take now"† and a small `assess` button per topic whose quiz is open. Coming back
from the lesson re-checks, so the quiz shows once it unlocks.

## 10. Results (4.2)

New badge pill, stars (one per question, smaller above 10 questions), score, note, then one card per question: "You said", **Correct answer** when
wrong, and the explanation. **Try again**, **Back to lessons**.

## 11. Progress Report (5.1)

Lessons finished (whole topics), quizzes taken, activities finished; per system: a star per section
the best quiz score and "Video: Watched"† or "Video: Not watched yet"†; **See achievements**† (accent button). For the current pupil only.

## 12. Achievements (5.2)

Header band in the Progress colour: "Achievements", subtitle "N of M earned"†. A grid of badge cards
(2 columns on phones, 3 on tablets, 4 on wide windows, gap 16). Each card: a ribbon medal in the
badge's group colour with its icon, the name, how to earn it, and **Earned** (success) or **Not yet**
(muted). Not-yet cards have a dashed neutral border and a grey medal. Opened from Progress (**See
achievements**) and Home (Learning Progress → Achievements). The list, names and wording come from
`content.json` → `badges` (README → Achievements). A topic badge ("Circulatory Expert") is shown
for each published topic; badges for unbuilt features (games, and the tutor in release
builds) are hidden. Badges earned outside Results pop up as **New badge: …**† at the bottom of
the content area (above the bottom bar, or beside the rail) for 4 s, so the screen title stays
readable; tapping it opens Achievements.

---

## 13. AI Tutor (6.1, 6.2; M9, online answers added 2026-12-27)

Tutor colour band, "AI Tutor", subtitle "saved answers only" when no OpenAI key is built in;
with a key, "AI answers on" when online and "offline · saved answers" when not. See
`docs/06-ai-tutor.md` for behaviour.

- **Thread** — the robot (glad, 170 dp tablet / 120 dp phone) above the bubbles; scrolls to the
  newest message. Greeting: "Hi {name}! Ask me anything about the human body." with the current
  pupil's name. Bot bubbles: `surface` with a 2.5 dp tutor-colour border; user bubbles: `primary`
  fill, right-aligned. Radius `md`, padding `12 16`, max width 84%, `body` text.
- **Saved questions panel** — `surface` card, radius `lg`, 2 dp `border`, padding 14:
  "Saved questions", one chip per entry in `content.json → tutor` (tutor `solid` with a raised
  edge; once asked: tutor `tint` with a tick), then the composer.
- **Composer** — "Type a question…" field (min height 50, radius `sm`, 2 dp border, `bg` fill,
  200 characters) and a **Send** button, disabled while the field is empty. The keyboard's send key
  also sends. The body pads itself above the on-screen keyboard.
- **Layouts** — wide windows: thread on the left, the panel as a 380 dp column on the right, chips
  wrapping and scrolling. Tablet portrait: one column, chips wrap in a 260 dp scroll area. Phone:
  one column, chips in one horizontal row.
- **Answer labels** — with a key, each answer bubble ends with a `smallStrong` line in tutor `ink`
  (margin-top 6, opacity 0.85): "Saved answer" or "AI answer". AI answers are labelled even without
  a key (cached ones). Notices have no label. A "Thinking…" bot bubble shows while waiting.
- **No match** — "I don't have that one saved yet. Try one of the questions below." (no key); the
  online notices are in docs/06.

---

## 14. About this app

A small muted "About this app" link (info icon, `text.small`) at the bottom of Home opens it; it is
not in the nav bar. One plain card, every row in the same small type (label, then value): App,
Version (`versionName`), 3D models (each published model credit once), Fonts, Developed by
George Distura. The developer line is deliberately not emphasised (owner, 2026-12-27).

## Videos (3.1)

Removed as a screen on 2026-12-27 (client): each topic's video is the lesson's step before the
quiz (see 4. Lesson, Video step). One bundled video per published system (`docs/09-videos.md`).

## Games (4.3)

Not built. See README "Follow-up questions to send to the client".

## Every screen

Loading, empty, error and offline states; light and dark; phone, portrait and landscape tablet;
1.3× text; TalkBack labels; reduced motion.
