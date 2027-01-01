# Body Explorer AR — Design Handoff

Repository template and design guide for implementing the **Body Explorer AR** mobile
application (elementary AR organ-system learning app, ages 9–12) in **React Native + TypeScript**.

This folder is meant to be committed as the root (or as `/design`) of a new repository.
Coding agents (Claude Code / Codex CLI / Copilot CLI) should read `AGENTS.md` first.

---

## About

**Body Explorer AR** is an Android app that helps elementary Science pupils (ages 9–12) learn about
the human body. It covers six systems: Circulatory, Respiratory, Digestive, Skeletal, Muscular and
Reproductive.

- **Learn:** short illustrated lessons, each ending with a video and a 20-question quiz.
- **Explore:** 3D models to rotate and enlarge, or to view in AR by scanning a printed card.
- **Ask:** an AI Tutor that uses ChatGPT when online and saved answers when offline.
- **Track:** a profile, progress report and achievements for each pupil on a shared tablet.

Lessons, videos, quizzes, 3D models and progress all work without internet. AR needs a device that
supports Google ARCore; other devices use the 3D viewer. Built with React Native, TypeScript,
ViroReact and SQLite.

---

## Current status (C1 Circulatory pilot, C2 Respiratory, C3 Digestive, C4 Skeletal, C5 Muscular, C6 Reproductive)

| Area | State |
|---|---|
| Milestones | M0–M10 built, in the approved **Bright Classroom** design with dark mode, tablet layouts, pupil profiles and a Progress Report, plus AR Scanner and AR View (M7), Achievements (M8), the AI Tutor (M9, with online ChatGPT answers since 2026-12-27) and the onboarding and polish pass (M10). Each lesson ends with its video before the quiz (all six videos, pending a teacher's check); games are not built yet |
| Content | **C1 Circulatory** is published from `docs/AR CONTENTS/Circulatory System.docx`: 4 lesson sections, an offline "Follow the blood" route activity, and a 20-question quiz. **C2 Respiratory** is published from `Respiratory System.docx`: 4 sections and a 20-question quiz ([delivery doc](docs/content-delivery/02-respiratory.md)). **C3 Digestive** is published from `Digestive System.docx`: 4 sections (with the food's journey as six ordered steps) and a 20-question quiz ([delivery doc](docs/content-delivery/03-digestive.md)). **C4 Skeletal** is published from `Skeletal System.docx`: 4 sections (with the four joint types and their comparison list) and a 20-question quiz ([delivery doc](docs/content-delivery/04-skeletal.md)). **C5 Muscular** is published from `Muscular System.docx`: 4 sections (with the three muscle types and the biceps and triceps steps) and a 20-question quiz ([delivery doc](docs/content-delivery/05-muscular.md)); it takes the visible catalog slot Brain held (Brain and Kidneys stay hidden with their ids and saved records). The owner let C2–C6 start with earlier device and reviewer checks still open (2026-12-12). **C6 Reproductive** is published (2026-12-21) from `Reproductive System.docx`: 4 sections, a 20-question quiz, and male and female models ([delivery doc](docs/content-delivery/06-reproductive.md)); it takes the slot Kidneys held |
| 3D model | `assets/models/heart.glb`, `lungs.glb`, `digestive-system.glb`, `skeleton.glb`, `muscular-system.glb` and `reproductive-system.glb` (male) are real models from BodyParts3D (CC BY-SA 2.1 JP); `reproductive-system-female.glb` is from the HuBMAP Human Reference Atlas (CC BY 4.0). The viewer shows each credit. The other two GLBs (brain, kidneys) are still placeholders and are hidden from pupils |
| Pilot build | `1.7-videos-quizzes` (versionCode 9, 2026-12-27, arm64 only): all six topics, a video in each lesson, the client's 20-question quizzes and the new Home menu. The AI Tutor asks ChatGPT when online and uses saved answers offline. AR scans the printed cards (all six topics) (`docs/ar-cards/body-explorer-ar-cards.pdf`), or places the model on a table; tablets without ARCore, a camera or ARM libraries get the 3D viewer |
| Verified | Typecheck, lint and 291 tests pass. The pupil flow was run on tablet (landscape and portrait) and phone emulators in airplane mode, including profiles, dark mode, upgrade and 1.3× text |
| Not yet verified | A physical Android phone, AR on an ARCore device (card scanning, table placement, labels, placement writes; emulators can't), a TalkBack listen-through, a physical tablet, and science/teacher review |

Full details, including the lesson and quiz text, model licence, test evidence and open items,
are in [`docs/content-delivery/01-circulatory.md`](docs/content-delivery/01-circulatory.md).
To run the app or build the installable pilot APK, see [`RUNNING.md`](RUNNING.md) → "Release /
pilot APK".

## Approved direction (2026-12-01)

The client chose the **Bright Classroom** design with a **light/dark mode switch**, and supplied
the feature outline in
[`design/outline_parts_and_features_ar_learning_application.jpg`](design/outline_parts_and_features_ar_learning_application.jpg).
The outline decides what the app contains and how it is grouped.

- **Prototype:** [design canvas](https://claude.ai/artifact/NRRe6QbsXi6FQBbGGJYVyY), page *Chosen:
  Bright Classroom*. Clickable on tablet landscape, tablet portrait and phone, with every screen
  side by side. *Earlier plain
  version* is the same flow before the livelier look, kept in case the client prefers it. The other
  pages are earlier proposals.
- **Built** (2026-12-01), except AR, videos, games, achievements and the tutor. Achievements
  followed on 2026-12-10 (M8), then the tutor (M9). `AGENTS.md` and
  `docs/01`, `02`, `03` and `05` describe it; `docs/04`, `06` and `07` still describe the earlier plan
  for the parts that are not built.

### App flow

First launch on a tablet: **Get started → enter a name (or skip) → Home.** Later launches open
**Who is learning?**, where each pupil taps their own name or **New pupil**. On Home, the pencil
changes the name (progress is kept) and the arrows switch pupil. The camera is requested only when
AR Scanner is first opened.

Home is a hub with the six groups of the outline. In a lesson, a pupil reads, does the activity,
takes the quiz and sees the results. AR, 3D, videos, games, progress and the tutor can be opened
at any time.

| # | Group | Feature | What the pupil does | State in the app |
|---|---|---|---|---|
| 1.1 | Lessons | Lesson Outline | Chooses one of the six body systems | Built; Circulatory, Respiratory, Digestive, Skeletal and Muscular are listed |
| 1.2 | Lessons | Discussions and Activities | Reads simple explanations, sees illustrations, does an activity | Built for Circulatory, Respiratory, Digestive, Skeletal and Muscular, with pictures from the 3D models (the activity is Circulatory's) |
| 2.1 | AR and 3D | AR Scanner | Scans an image or marker to open AR content | Built (M7): scans the printed AR card; "Place on a table" as a fallback. Needs an ARCore device |
| 2.2 | AR and 3D | AR View | Sees the body system in 3D through the camera | Built (M7): labels, info sheet, Rotate / Scale / Move, Reset |
| 2.3 | AR and 3D | 3D Viewer | Rotates, enlarges and explores the organ | Built, with Organ detail merged in |
| 3.1 | Supplementary Videos | Instructional Videos | Watches a video about the body system | Built (2026-12-27): one bundled video per system (3:40–4:50 each), plays offline; since 2026-12-27 a required lesson step before the quiz instead of a menu entry (client); captions to come; pending a science teacher's check (docs/09-videos.md) |
| 4.1 | Assessment | Quiz | Answers questions based on the lesson | Built |
| 4.2 | Assessment | Results | Sees the score, correct answers and explanations | Built |
| 4.3 | Assessment | Interactive Games | Plays a game on the topic | **New** area; *Follow the blood* exists as a lesson activity |
| 5.1 | Learning Progress | Progress Report | Sees completed lessons and quiz scores | Built |
| 5.2 | Learning Progress | Achievements | Earns badges for completed lessons and activities | Built (M8). Curious mind (tutor) shows since M9, AR beginner and AR Adventurer since M7; Video Fan since the videos; badges for games appear when those are built |
| 6.1 | AI-Assisted Learning Support | AI Tutor | Gets simple explanations of Science concepts | Built (M9). Asks ChatGPT when online (2026-12-27); uses saved answers with no internet |
| 6.2 | AI-Assisted Learning Support | Question-and-Answer Assistance | Asks questions and gets answers about the lessons | Built (M9): 10 saved questions (5 Circulatory, from the lesson) and typed questions matched to them; when online, ChatGPT answers other questions about the human body |

**Navigation.** Phone and portrait tablet: bottom bar for Home, Lessons, AR & 3D (opens the AR
Scanner), Quiz and Progress. Landscape tablet (840 dp or wider): a left rail with the same entries plus AI Tutor, and two-pane Lesson, Quiz, Game and model screens. The light/dark switch
is in the header of every screen.

### Decisions from the owner and client

| Topic | Decision |
|---|---|
| AR Scanner | Pupils scan a **printed picture of the app's own 3D model**, and the app shows that model in AR. One AR card per system, two for Reproductive (male and female), in a **ready-made PDF of seven cards** that the school prints once. Table placement stays as a fallback for now (owner, 2026-12-10); the client may still drop it (follow-up 1) |
| Videos | Supplied by the project team. AI-generated videos are accepted if they match the topic. One per system, bundled so it plays offline; the owner generates them with the Antigravity CLI (owner, 2026-12-27) |
| Games | Planned later and built as the **final task** |
| AI Tutor | **ChatGPT when online, saved answers when offline** (client and owner, 2026-12-27; replaces the earlier offline-only decision). Saved teacher answers always come first. Many public school pupils have no internet, so typed questions are still matched to saved answers on the tablet, and earlier ChatGPT answers are kept for offline use |
| Six systems | Circulatory, Respiratory, Digestive, Skeletal, Muscular, Reproductive. Built one at a time, each committed and then paused for the owner's OK (owner, 2026-12-12). All six are published (Reproductive on 2026-12-21) |
| Illustrations | The Word module images are **not used** (some are blurred) |
| Achievements | Earned for finishing each topic and each game, plus the suggestions below |
| Name | Pupils enter a name at the start and can change it from Home |
| Shared tablets | Tablets belong to the school and may be shared, so each pupil has a **profile** with separate progress |
| Design | The client approved the **livelier Bright Classroom** design |
| Organ detail | Merged into the 3D Viewer (overview, stats and parts) |
| 3D models | The project team supplies the other five. Models generated from references are used during development |
| Tablets | The owner will ask the school for tablets that support Google ARCore |

**Profiles and privacy (built as proposed).** First name or nickname, at most 20 characters, optional
(skipping gives "Explorer 1"). Two pupils on one tablet cannot have the same name. Names and
progress are stored only on that tablet and never sent anywhere, so progress does not follow a pupil
to another tablet. When the tablet
is online, a question typed to the AI Tutor may be sent to OpenAI to be answered, without the pupil's
name or profile. There is no password: other users of the tablet can see the names and could open
another profile. A profile can be removed, with a second tap to confirm. Lessons, activities, quiz
scores, badges, streak and tutor chat are kept per profile. Light/dark mode and the camera
permission belong to the tablet.

**Technical note.** Migration 003 adds the profiles and keeps existing data in the first one.

**Illustrations (proposed).** Use pictures rendered from the app's own 3D models, so lessons, AR
cards and the 3D Viewer show the same organ. Avoid AI-generated anatomy diagrams: they often contain
wrong parts or labels. Any AI-generated anatomy, including the videos, needs a science teacher's check.

**Achievements (built with these proposed names; pending client approval).** The names and wording are in `data/content.json` → `badges`, so renaming one is a content change.

| Badge | Earned when the pupil |
|---|---|
| First lesson | Finishes the first lesson section |
| Topic Expert (one per system, e.g. Circulatory Expert) | Finishes every section of the topic |
| Blood Traveler | Completes both *Follow the blood* routes |
| Quiz starter | Finishes the first quiz |
| Quiz Ace | Gets every answer right in a quiz (20 / 20) |
| AR beginner | Scans the first AR card (a table placement also counts for now) |
| AR Adventurer | Scans 3 different AR cards (shown once 3 systems are published) |
| Video Fan | Watches the first video |
| Curious mind | Asks the AI Tutor 5 questions |
| 3-day streak | Learns on 3 days in a row |
| Game Player / Game Champion | Finishes the first game / every game (with the games task) |
| Full Explorer | Finishes all six systems (shown once all six are published) |

"Lung learner" would be replaced by the Respiratory topic badge.

### Visual style (approved)

Bright Classroom, made livelier: a chalkboard Home, an original robot guide, one strong colour per
feature group, chunky buttons, a learning path for lessons, a blood drop that travels the route,
stars, medals and confetti. Organ pictures are rendered from `heart.glb`, with the BodyParts3D
credit. Light and dark themes both follow this. Animations stop when the device asks for reduced
motion. Look and layout are agreed in the prototype first; animation timing, sounds and fine tuning
are done on a real tablet during development.

### Follow-up questions to send to the client

Copy the text below and send it. Update the decisions table when the answers arrive.

```text
Follow-up questions for the Body Explorer AR app

1. AR CARDS
   Each body system will have a printed card with a picture of its 3D model.
   When a pupil points the tablet camera at the card, the 3D model appears.
   We will give you a PDF file with all seven cards, and the school prints it.
   The app can also place the 3D model on a table when a pupil has no card.
   Should we keep this as a backup, or use only the printed cards?

2. TABLETS
   AR scanning works only on tablets that support Google ARCore.
   Other tablets will show the 3D Viewer instead.
   a. What tablet brand and model will the school use?
   b. About how many pupils will share one tablet?

3. PUPIL PROFILES
   Each pupil will tap their own name on the tablet, with no password.
   Progress stays on that tablet only.
   a. Is this okay?
   b. May pupils remove a profile, or should only the teacher do it?

4. 3D MODELS
   a. When will the Respiratory, Digestive, Skeletal, Muscular and
      Reproductive models be ready?
   b. Where do they come from, and are we allowed to use them in the app?

5. VIDEOS
   a. How many videos will each body system have, and how long is each one?
   b. Should all videos be stored in the app so they play without internet?
      (This makes the app bigger.)

6. AI TUTOR
   The tutor uses ChatGPT when the tablet is online, and saved answers
   when there is no internet.
   Who will write the saved questions and answers for each body system?

7. REVIEWER
   Which Science teacher will check the lessons, videos, pictures, 3D models
   and tutor answers before pupils use them?

8. PICTURES
   Is it okay to use pictures made from our own 3D models instead of the
   pictures in the Word files?

9. ACHIEVEMENTS
   Are these badge names okay? First lesson, Topic Expert (for example
   Circulatory Expert), Blood Traveler, Quiz starter, Quiz Ace, AR beginner,
   AR Adventurer, Video Fan, Curious mind, 3-day streak, Game Player,
   Game Champion, Full Explorer.

10. GAMES (for the final task)
    Which games do you want for each body system?

11. ROBOT
    What name should the robot guide have?
```

For the developer: only `heart.glb`, `lungs.glb`, `digestive-system.glb`, `skeleton.glb`, `muscular-system.glb` and `reproductive-system.glb` (male) and `reproductive-system-female.glb` are real models. The other catalog models (brain, kidneys) are placeholders for hidden topics. Development models stay hidden from pupils until their
licence is recorded and a reviewer approves them. AR cards must be rendered from the final models,
so a card is remade if its model changes.

## Overview

Body Explorer AR teaches six human body systems to elementary Science students (listed
above), using the six feature groups in the app flow. The current code still carries
the original catalog (heart, lungs, digestive, brain, kidneys, skeleton), with only Circulatory
published.

The app is **offline-first**: lessons, quizzes, the 3D viewer, AR, progress and saved tutor
answers all work with no internet connection. No custom backend is required for v1. When
online, the tutor can also ask ChatGPT. The videos are bundled in the app.

**Target platform:** Android phones and tablets. React Native + TypeScript, ViroReact + ARCore
for AR, SQLite for local data, local GLB/GLTF models.

## About the design files

The client outline (JPG) and the design canvas above take precedence where they differ from the
HTML prototypes.

The HTML files in `design/` are **design references**. They are prototypes that show
the intended look, copy, and behavior — **not production code to copy**. The task is to *recreate*
these designs as React Native components using the target codebase's own patterns and libraries.
No HTML, CSS or three.js from these files should ship in the app.

- `design/outline_parts_and_features_ar_learning_application.jpg` — the client's feature outline.
- `design/AR Organ App Prototype.dc.html` — the earlier hi-fi interactive prototype (13 screens,
  real navigation and state), which the current app code follows.
- `design/Body Explorer AR Prototype.html` — the same prototype as one standalone offline file.
  Open this in a browser to click through the flow; no server or dependencies needed.
- `design/AR Organ App Wireframes.dc.html` — the earlier lo-fi wireframes (structure only).
- `design/organ-model.js` — the three.js stand-in organ models used by the prototype.
  **Prototype-only.** In the app these are replaced by GLB assets.

## Fidelity

**High fidelity.** Colors, typography, spacing, radii, copy and interaction states in the
prototype are final and documented exactly in `docs/01-design-tokens.md` and
`docs/02-screens.md`. Recreate the UI to match those values. Two known non-final items:

1. **3D organ models** — the prototype uses simplified shapes built from primitives. Replace with
   Tripo-generated or licensed GLB files before academic validation. The UI must not depend on any
   one model's exact geometry.
2. **Lesson figures and photography** — the prototype marks these as supplied assets; real
   artwork/renders are still to be provided.

## Documentation

| File | What it covers |
|---|---|
| `docs/00-technical-requirements.md` | The original technical brief this design was built against |
| `AGENTS.md` | How coding agents should work in this repo: stack, conventions, guardrails |
| `docs/01-design-tokens.md` | Every color, font, size, radius, shadow, spacing value |
| `docs/02-screens.md` | All 13 screens: layout, components, exact measurements and copy |
| `docs/03-navigation-and-state.md` | Route map, navigators, state shape, transitions |
| `docs/04-ar-and-3d.md` | ViroReact/ARCore scene, control layouts, model pipeline |
| `docs/05-data-model.md` | SQLite schema, bundled content JSON, progress writes |
| `docs/06-ai-tutor.md` | AI Tutor behavior: saved answers, online ChatGPT answers, limits and safety checks |
| `docs/07-build-plan.md` | Milestones as agent-sized tasks, in dependency order |
| `docs/08-content-update.md` | The six-module content update plan (C1–C6) and pilot checklist |
| `docs/09-videos.md` | Supplementary Videos: file spec, how to add a video, Antigravity workflow; prompts in `docs/09-videos-prompts.md` |
| `docs/content-delivery/` | One review document per published topic (C1: Circulatory, C2: Respiratory, C3: Digestive, C4: Skeletal, C5: Muscular, C6: Reproductive) |
| `docs/decisions.md` | Recorded choices and deviations (renderer, models, pilot catalog, …) |
| `data/content.json` | Seed content: organs, parts, lesson sections, quiz, tutor answers, badges |

## Screens

New flow: Get Started · Enter/Change Name · Who is learning? · Camera access · Home · Lessons · Lesson · Activity · AR Scanner · AR View · 3D Viewer · Quiz ·
Results · Games · Progress Report · Achievements · AI Tutor

`docs/02-screens.md` details each screen. Get Started and
Camera access replace Onboarding/Permissions, and Organ detail moves into the 3D Viewer.

## Assets used in the design

- **Fonts:** Bricolage Grotesque (headings, 700/800), Source Sans 3 (body/UI, 400–700),
  system monospace for small meta labels. Both Google Fonts — bundle the TTFs in the app
  (`assets/fonts/`) rather than fetching at runtime, since the app is offline-first.
- **Icons:** Material Symbols Rounded. In React Native use
  `react-native-vector-icons/MaterialIcons` or a bundled Material Symbols font. Icon names used
  per screen are listed in `docs/02-screens.md`.
- **3D models:** `assets/models/{heart,lungs,digestive-system,brain,kidneys,skeleton,muscular-system,reproductive-system,reproductive-system-female}.glb`.
  `heart.glb` (C1, `scripts/build-heart-model.mjs`), `lungs.glb` (C2,
  `scripts/build-bp3d-model.mjs lungs`), `digestive-system.glb` (C3, `… digestive`), `skeleton.glb`
  (C4, `… skeleton`), `muscular-system.glb` (C5, `… muscular`) and `reproductive-system.glb` (C6 male, `… reproductive`) are real models from BodyParts3D (CC BY-SA 2.1 JP); `reproductive-system-female.glb` (`scripts/build-hra-female-model.mjs`) is from the Human Reference Atlas (CC BY 4.0). The other two (brain, kidneys) are placeholders for hidden topics. See
  `docs/04-ar-and-3d.md` and `docs/decisions.md`.
- **Photography/illustration:** none in the prototype; lesson figures are placeholders.

## Getting started

```bash
# 1. open the prototype and click through every screen
open "design/Body Explorer AR Prototype.html"

# 2. read the agent guide, then the docs in order
cat AGENTS.md

# 3. scaffold, then follow docs/07-build-plan.md milestone by milestone
```
