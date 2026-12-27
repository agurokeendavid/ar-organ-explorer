# 01 — Design tokens (Bright Classroom)

The approved design (2026-12-01): a classroom look with a chalkboard Home, a robot guide, one strong
colour per feature group and chunky raised shapes, in a light and a dark theme. `src/theme/tokens.ts`
and `src/theme/typography.ts` hold these values; screens read them through `useUi()` /
`themed()` (`src/theme/ui.tsx`) and never hold literals. The earlier calm-blue tokens are in Git
history (`e47e720`).

Text/background pairs are checked at 4.5:1 or better, in both themes, by
`src/theme/__tests__/theme.test.ts`.

## Colour

| Token | Light | Dark | Use |
|---|---|---|---|
| `bg` | `#f3f7ff` | `#141924` | screen background |
| `surface` | `#ffffff` | `#1f232c` | cards, inputs, nav bar, plain buttons |
| `border` | `#dde1ea` | `#363c49` | card borders, plain-button edge |
| `track` | `#e1e5ee` | `#363c49` | progress tracks, locked and disabled shapes |
| `selected` | `#e7edfd` | `#2a3550` | picked quiz option, active Home tab |
| `text.primary` | `#23262e` | `#f1f3f7` |  |
| `text.body` | `#3d424e` | `#cdd2dd` |  |
| `text.muted` | `#5c6270` | `#a3aaba` |  |
| `link` | `#2f5fd0` | `#9db8ff` | link and plain-button labels |
| `primary.solid` | `#2f5fd0` | `#8fb0ff` |  |
| `primary.on` | `#ffffff` | `#0e1422` |  |
| `primary.edge` | `#1d4199` | `#4f6fbf` |  |
| `accent.solid` | `#e8963f` | `#f0a75c` |  |
| `accent.on` | `#23262e` | `#14161c` |  |
| `accent.edge` | `#b4691c` | `#a86a28` |  |
| `organ.solid` | `#cf3355` | `#ff7f98` |  |
| `organ.on` | `#ffffff` | `#2b0d14` |  |
| `organ.edge` | `#a8243f` | `#b34f63` |  |
| `organ.tint` | `#fde8ec` | `#3a1e26` |  |
| `success.solid` | `#1f7547` | `#62d195` |  |
| `success.on` | `#ffffff` | `#0e2a14` |  |
| `success.bg` | `#e8f5ed` | `#15301f` |  |
| `error.solid` | `#b23a26` | `#ff9a85` |  |
| `error.on` | `#ffffff` | `#33100a` |  |
| `error.bg` | `#fbece8` | `#3a1f1a` |  |
| `note` | `#fff4e0` | `#38301f` | robot note cards, activity steps |
| `board.bg` | `#1e5748` | `#143b31` |  |
| `board.on` | `#ffffff` | `#ffffff` |  |
| `board.track` | `rgba(255,255,255,0.25)` | `rgba(255,255,255,0.25)` |  |
| `board.progress` | `#5bdc6c` | `#4fc960` | Continue progress fill (client menu mockup, 2026-12-27) |
| `board.wood` | `#c98b4a` | `#8a5e33` |  |
| `board.woodEdge` | `#94602b` | `#5c3d1f` |  |
| `stage.inner` | `#ffffff` | `#33242b` |  |
| `stage.outer` | `#fdeef1` | `#2c1d23` |  |
| `label.bg` | `rgba(255,255,255,0.94)` | `rgba(31,35,44,0.94)` |  |
| `label.line` | `rgba(35,38,46,0.6)` | `rgba(241,243,247,0.6)` |  |
| `label.text` | `#23262e` | `#f1f3f7` |  |
| `camera.control` | `rgba(0,0,0,0.35)` | same | AR close/help buttons on the camera image (M7) |
| `camera.pill` | `rgba(0,0,0,0.45)` | same | AR organ-name pill |
| `camera.on` | `#ffffff` | same | icons and coach text on the camera image |
| `camera.shadow` | `rgba(0,0,0,0.6)` | same | coach-text shadow |
| `camera.reticle` | `rgba(255,255,255,0.7)` | same | AR reticle ring |
| `camera.bg` | `#000000` | same | behind the camera before the first frame |
| `star.fill` | `#ffc83d` | `#ffc83d` |  |
| `star.line` | `#8a5c00` | `#8a5c00` |  |
| `blood.rich` | `#cf3355` | `#ff7f98` |  |
| `blood.poor` | `#2f6be0` | `#8db8ff` |  |

### Feature groups (light / dark)

From the client's outline picture. `solid` is the header band, card or button; `on` is text on it;
`edge` is its raised edge; `tint`/`ink` are for icon wells.

| Group | tint | ink | solid | on | edge |
|---|---|---|---|---|---|
| `lessons` | `#fff1cc` / `#3a3014` | `#7a5200` / `#ffd56b` | `#ffc83d` / `#f2c14e` | `#3b2a00` / `#2a1f00` | `#d79a12` / `#a37d22` |
| `model` | `#ddebff` / `#1c2d4a` | `#1f4fa8` / `#9cc2ff` | `#2f6be0` / `#8db8ff` | `#ffffff` / `#0e1a30` | `#1c479c` / `#4e74b3` |
| `videos` | `#fde1f1` / `#40203a` | `#9b2470` / `#ff9cd6` | `#c42a80` / `#f59ad0` | `#ffffff` / `#33102a` | `#8a1759` / `#a85788` |
| `assess` | `#dff3dd` / `#1b3820` | `#226b2c` / `#8fdd98` | `#27803c` / `#8fdd98` | `#ffffff` / `#0e2a14` | `#185728` / `#4e9558` |
| `progress` | `#e9e1fb` / `#2d2447` | `#5b35a6` / `#c4a8ff` | `#7547d1` / `#c4a8ff` | `#ffffff` / `#1f1238` | `#50299f` / `#7c62b3` |
| `tutor` | `#dbf1f7` / `#153641` | `#0f5f78` / `#86dcf2` | `#117a96` / `#86dcf2` | `#ffffff` / `#06252f` | `#0a566b` / `#4593a6` |

`lessons` = Lessons · `model` = AR and 3D · `videos` = Supplementary Videos · `assess` = Assessment ·
`progress` = Learning Progress · `tutor` = AI-Assisted Learning Support.

Blood colours follow the usual diagram convention: `rich` (oxygen-rich) red, `poor` (oxygen-poor) blue.

## Typography

Fonts are bundled: **Bricolage Grotesque** (700/800) and **Source Sans 3** (400/600/700).
Line height = size × ratio. Text reflows up to the 1.3× system scale.

| Style | Font | Phone | Tablet | Line ratio |
|---|---|---|---|---|
| `display` | Bricolage 800 | 34 | 50 | 1.12 |
| `h1` | Bricolage 800 | 25 | 33 | 1.2 |
| `h2` | Bricolage 800 | 24 | 29 | 1.2 |
| `h3` | Bricolage 700 | 18.5 | 21 | 1.25 |
| `question` | Bricolage 700 | 19.5 | 25 | 1.3 |
| `score` | Bricolage 800 | 44 | 52 | 1.1 |
| `read` | Source Sans 3 400 | 17 | 20 | 1.55 |
| `body` | Source Sans 3 400 | 16.5 | 18 | 1.45 |
| `bodyStrong` | Source Sans 3 700 | 16.5 | 18 | 1.3 |
| `small` | Source Sans 3 400 | 14.5 | 16 | 1.4 |
| `smallStrong` | Source Sans 3 700 | 14.5 | 16 | 1.3 |
| `button` | Source Sans 3 700 | 18 | 20 | 1.25 |
| `nav` | Source Sans 3 700 | 13 | 15 | 1.25 |
| `credit` | Source Sans 3 400 | 12 | 13 | 1.35 |

## Layout

| Rule | Value |
|---|---|
| Phone | anything below the tablet breakpoint: one column, bottom bar |
| `compact`: smaller type (`compactText`: h1 22, h2 21, body 16, nav 12), 14 dp gutters, one-icon theme switch | not a tablet, width < 400 dp (360 dp phones such as the Huawei P30 lite and vivo V50 Lite) |
| Tablet type and gutters (32 dp, phone 18 dp) | shorter side ≥ 600 dp |
| `wide`: left rail (116 dp) and two-pane screens | width ≥ 840 dp and height ≥ 480 dp |
| `twoColumns`: Home cards side by side | width ≥ 700 dp |
| `sideBySide`: 3D model (and the lesson picture) beside its text | any landscape window ≥ 600 dp wide |
| `short`: compact bottom bar (icon beside label) and header | landscape, not `wide`, height < 480 dp |
| Maximum widths | content 1080, reading column 640, lists 760, forms 560 |
| Touch targets | 48 dp or more; buttons 50–58 dp |

Widths are divided by the font scale first, so large text gets the roomier layout before words
break (`src/theme/layout.ts`).

## Shape and edges

- Radius: 26 large panels, 24 cards, 20 notes, 18 buttons, 16 small controls, 999 pills.
- Raised edge: a solid shadow straight down (5 dp buttons, 6 dp cards, 7 dp chalkboards) in the
  shape's `edge` colour, through `raised()`. Android 9+; older versions show the shape flat.
- Chalkboard: `board.bg` with a 10–12 dp `board.wood` frame.

## Motion

| Motion | Value |
|---|---|
| Press | shape sinks 3 dp |
| Screen content / new section | 260 ms fade + 12 dp rise |
| Correct answer, new step | 380 ms pop |
| Wrong answer or stop | shake, ±7 dp |
| Blood drop | 700 ms ease-in-out between stops |
| Robot | 1.2 s bob, 4 dp |
| Heart picture | beat to 1.05, then rest |
| Confetti | one 1.6 s burst: correct answer, full score, activity done |
| AR reticle | 1.6 s pulse to 1.08 while searching; solid once a card or surface is found |

All of these stop when the device asks for reduced motion.

## Artwork

| File | Source |
|---|---|
| `assets/images/robot-*.png` | Original robot guide drawn for this app (happy, glad, think) |
| `assets/images/drop-*.png` | Original blood drop drawn for this app |
| `assets/images/heart.png` | Rendered from `assets/models/heart.glb` with `scripts/artwork/render-organ.html`; CC BY-SA 2.1 JP, credit shown in the lesson and the 3D viewer. The clipped lower vessel edge is cropped in the picture |
