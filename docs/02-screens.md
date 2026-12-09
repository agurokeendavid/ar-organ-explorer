# 02 — Screens (Bright Classroom)

The approved flow follows the client outline (`design/outline_parts_and_features_ar_learning_application.jpg`).
The canvas linked in README shows every screen. Values come from `docs/01-design-tokens.md`.
Phone, tablet and **two-pane tablet layouts are in scope**; the layout follows the window size.
Anatomical copy is verbatim from `data/content.json`. App copy marked † is new and pending teacher review.

Sections marked **Earlier spec** describe screens that are not built yet; restyle them with the new
tokens when they are.

## Shell

- **Navigation:** Home, Lessons, AR & 3D (opens the 3D Viewer), Quiz, Progress. Bottom bar on phones
  and portrait tablets; left rail with the robot on wide windows. Visible on every screen once a
  pupil is chosen. Each entry opens above Home, so Back returns to Home. AI Tutor is on the rail
  only (the bottom bar keeps five entries). Videos and Games are added when they are built. Achievements opens from Progress and Home.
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

"Tuesday" / "Hi, {name}", pencil and switch-pupil buttons. A chalkboard **CONTINUE** card (heart
picture, lesson title, progress; opens the first unfinished section), then the outline's groups as
colour cards: Lessons (Organized Lessons, Lesson Discussions and Activities), AR and 3D (AR Scanner,
3D Viewer), Assessment (Quiz, Follow the blood), Learning Progress (Progress Report). Two columns
where they fit. No camera request here.

## 3. Lessons (1.1)

Per published system: a card with its picture, blurb and progress (opens the first unfinished
section), then the **learning path**: each section, its activity, the quiz. Finished steps are green
checks and can be reopened; the next one is outlined; later sections are locked until the ones
before them are done; the quiz is always open. Zigzag on tall windows, a row on wide ones.

## 4. Lesson (1.2)

Landscape (any window ≥ 600 dp wide, so phones on their side too): left pane with step bars, the
organ picture, its credit and **Open 3D viewer**, which stays in place; right pane with the section
(number, title, body, keyword note with the robot), which scrolls on its own. Otherwise one column. **Activity:
Follow the blood** opens the activity; **Next section** stays disabled with the content's hint until
it is done. Last section: **Take the quiz** and **Back to lessons**. Each section opens at its top.

## 5. Activity: Follow the blood (1.2, 4.3)

The map (Lungs, Right and Left side of the heart, Body, joined by vessels) beside the steps on wide
windows, above them otherwise. The blood drop travels; travelled vessels turn blue (oxygen-poor) or
red (oxygen-rich). A wrong stop shakes and shows `tryAgain`. Finished routes are listed; completion
shows `allDone`, confetti and **Done**. All words come from `content.activities`.

## 6. AR scan / placement (Earlier spec, M7)

**Today:** a card with the robot, "AR isn't ready on this device yet.", "You can turn and explore the
model in 3D instead." and **Open 3D viewer**. The client wants a printed card scanned instead of, or as
well as, table placement (README).

**Purpose:** find a surface and place the organ.

Full-bleed camera preview; all chrome overlays it, `light-content` status bar.

- **Top bar** — 18 dp padding: circular 38 dp close button (`rgba(0,0,0,0.35)`, white `close`)
  → previous screen; center pill (`rgba(0,0,0,0.45)`, radius 999, padding `7 14`) reading the
  organ name; right 38 dp button with `help` icon.
- **Reticle** — centered, ~140 dp, white 2 dp ring at 70% opacity, pulsing (see Motion).
- **Coach text** — centered under the reticle, white 15 dp 600 with a 60% black 8 dp shadow:
  "Point at a flat surface, then tap to place."
- **Bottom bar** — `dark.surface` at 92% opacity, radius 20, margin 16, padding `14 16`:
  a large `accent.ar` **Place** button (height 54, radius 15, label "Place organ") plus an organ
  switcher row of small thumbnails.
- Tap on a detected plane, or the Place button → **AR view** with the organ's first part selected.

**Tracking states** (all required): searching (reticle pulsing + coach text), surface found
(reticle solid, label "Tap to place"), lost tracking (`dark.surface` toast: "Move the phone
slowly to find the surface again"), too dark ("Too dark to track — try more light"),
ARCore unsupported (fall back to the 3D viewer with a one-line explainer).

---

## 7. AR view (labels + info sheet) (Earlier spec, M7)

**Purpose:** inspect the placed organ, read part labels, manipulate it.

- Placed model anchored in world space; the app must keep the anchor across tool changes.
- **Labels** — up to 3 visible leader-line labels, white pill (`rgba(255,255,255,0.92)`,
  radius 999, padding `5 10`, 12.5/600, `text.primary`) with a 1 dp line to the anchor point.
  Toggled by the labels button. Anchor points come from named nodes in the GLB
  (see `docs/04-ar-and-3d.md`), not hardcoded screen coordinates.
- **Control bar** — three layouts, selectable in the prototype's Tweaks panel; **ship
  `buttons`** and keep the others behind a dev flag:
  - `buttons` (default): a `dark.surface` bar, radius 20, margin 16, holding tool pills
    "Rotate / Scale / Move" (padding `9 16`, radius 11; selected `primary`, unselected
    `dark.control`), plus icon buttons `label` (labels on/off), `restart_alt` (reset).
  - `gesture`: no tool pills — one-finger drag rotates, pinch scales, two-finger drag moves;
    only the labels and reset icons remain, with a first-run hint toast.
  - `radial`: a 56 dp `accent.ar` FAB bottom-right that fans four 44 dp circular buttons.
- **Info sheet** — bottom sheet, `surface`, top radius 16, padding 16, shadow per tokens:
  selected part name (700/16.5), its sentence (`bodySm`, `text.body`), and a ghost
  "Back to parts" row. Tapping a label or a labelled mesh selects that part and updates the sheet.
- Reset returns rotation/scale to defaults and re-selects the first part.

---

## 8. 3D Viewer (2.3), with Organ detail

Stage with the model, labels, credit and Rotate / Scale / Move / labels / reset; beside it (landscape)
or below it: the selected part with the robot, the part buttons, the blurb and the two stats. Tapping a
label or the model selects that part. The former Organ detail screen is merged here.

## 9. Quiz (4.1)

Wide: question card with the robot on the left, answers on the right. Answers have coloured letters,
which become a check or a cross after **Check answer**; a wrong pick shakes, a correct one pops with
confetti. CORRECT / NOT QUITE, the picked option's feedback when wrong, and the explanation. Each
question opens at its top; rotating keeps the answer.

## 10. Results (4.2)

New badge pill, stars, score, note, then one card per question: "You said", **Correct answer** when
wrong, and the explanation. **Try again**, **Back to lessons**.

## 11. Progress Report (5.1)

Lessons finished (whole topics), quizzes taken, activities finished; per system: a star per section
and the best quiz score; **See achievements**† (accent button). For the current pupil only.

## 12. Achievements (5.2)

Header band in the Progress colour: "Achievements", subtitle "N of M earned"†. A grid of badge cards
(2 columns on phones, 3 on tablets, 4 on wide windows, gap 16). Each card: a ribbon medal in the
badge's group colour with its icon, the name, how to earn it, and **Earned** (success) or **Not yet**
(muted). Not-yet cards have a dashed neutral border and a grey medal. Opened from Progress (**See
achievements**) and Home (Learning Progress → Achievements). The list, names and wording come from
`content.json` → `badges` (README → Achievements). A topic badge ("Circulatory Expert") is shown
for each published topic; badges for unbuilt features (AR, videos, games, and the tutor in release
builds) are hidden. Badges earned outside Results pop up as **New badge: …**† at the bottom of
the content area (above the bottom bar, or beside the rail) for 4 s, so the screen title stays
readable; tapping it opens Achievements.

---

## 13. AI Tutor (6.1, 6.2; M9, offline saved answers only)

Tutor colour band, "AI Tutor", subtitle "saved answers only" (always; the screen never checks
connectivity). See `docs/06-ai-tutor.md` for behaviour.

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
- **No match** — "I don't have that one saved yet. Try one of the questions below."

---

## Videos (3.1) and Games (4.3)

Not built. See README "Follow-up questions to send to the client".

## Every screen

Loading, empty, error and offline states; light and dark; phone, portrait and landscape tablet;
1.3× text; TalkBack labels; reduced motion.
