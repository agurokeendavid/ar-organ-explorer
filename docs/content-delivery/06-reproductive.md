# C6 — Reproductive System delivery

| | |
| --- | --- |
| **Status** | **Published 2026-12-21**, with male and female 3D models and two AR cards. Pending: science/clinical review and physical-device checks (see [Open items](#open-items-and-blockers)) |
| Phase / runtime ID | C6 · `reproductive` (new topic) · content version `reproductive:c6` |
| Source | `docs/AR CONTENTS/Reproductive System.docx` (local, git-ignored) |
| Topic brief | [content-topics/06-reproductive.md](../content-topics/06-reproductive.md) |
| Pilot build | **None built for C6** (the owner asked for no installable APK unless requested). Testing used temporary x86_64 release builds on emulators only. Latest pilot remains `1.3-c2-respiratory` (versionCode 5) |
| Started | 2026-12-12, on the owner's go-ahead to start C6 (C1–C5 device and reviewer checks stay open) |
| Teacher approval to show pupils | Relayed by the owner on 2026-12-21 ("the teacher wants a reproductive for both male and female"). No written approval on file |
| Science / clinical reviewer | _Not yet assigned; approval and date pending_ |
| Owner approval to start the next task (videos) | _Pending_ |

## Update 2026-12-21: published, with male and female models

This section replaces anything below that says the topic is hidden, male-only or without a card;
those parts record the 2026-12-12 build.

| What | Now |
| --- | --- |
| Visibility | In `contentVersion`: Lessons, Home, Progress, AI Tutor, badges ("Reproductive Expert", and "Full Explorer" now that six topics are out) |
| Lesson pictures | Section 1 male, section 2 female, each with its credit and **Open 3D viewer**; sections 3–4 have none |
| 3D viewer | **Male / Female** switch above the stage |
| AR cards | Male and Female, seven cards in the PDF. Each opens its own model |

**Female model** — `assets/models/reproductive-system-female.glb`

| | |
| --- | --- |
| Source | HuBMAP Human Reference Atlas 3D reference organs, Visible Human Female: uterus v1.2, ovaries v1.3, fallopian tubes v1.2 (https://humanatlas.io/3d-reference-library) |
| Licence and credit | **CC BY 4.0**; shown as "3D model: adapted from HuBMAP Human Reference Atlas (Visible Human Female), CC BY 4.0" |
| Build | `node scripts/build-hra-female-model.mjs <folder>` (download list in the script), then `node scripts/build-model-meta.mjs` |
| Size | 32,582 triangles, 597 KB |
| Labelled nodes | `ovaries`, `fallopian_tubes`, `uterus`, `cervix` |
| Known gap | No vagina mesh in the atlas, only its upper end at the cervix (`cervicovaginal_junction`, unlabelled). "Vagina" has a chip and description but no label |

The part descriptions are the lesson's Remember lines. **Anatomy sign-off: pending.**

## Competency and objectives (from the source)

> **Competency:** Identify the major parts of the male and female reproductive systems and describe
> their basic functions in human reproduction

Learning objectives (module, verbatim) and where they are covered:

1. Identify the major parts of the male reproductive system. → section 1, the 3D model, Q1
2. Describe the basic functions of the major male reproductive organs. → section 1, Q1
3. Identify the major parts of the female reproductive system. → section 2, the female 3D model, Q2
4. Describe the basic functions of the major female reproductive organs. → section 2, Q2
5. Explain how the male and female reproductive systems work together in human reproduction. → section 3, Q3, Q4
6. Recognize the importance of personal hygiene and proper care of the reproductive system. → section 4, Q5

Curriculum or grade alignment has **not** been confirmed with a teacher reviewer, so the app
makes no curriculum claim. The brief asks the teacher to review the wording and visuals of this
topic for the intended grade before release.

## Hidden until a teacher approves

**How it is hidden.** A topic is shown to pupils only when it has a `contentVersion` entry in
`data/content.json`. Every pupil path reads that: `getPublishedOrgans()` (Lessons, Home Continue,
Progress, the AR scanner's published set and the per-topic badges), `getTutorEntries()` (AI Tutor
chips and matcher) and the AR card logic. Reproductive has **no `contentVersion` entry**. Its
version waits in a separate marker, `pendingApproval: { "reproductive": "c6" }`, which nothing
reads for visibility. `getQuestionSetVersion()` falls back to it, so the content is already
versioned (`reproductive:c6`) and keeps that version after publishing. No screen code changed.
The decision is recorded in [decisions.md](../decisions.md).

**To publish after the teacher approves (one line):** in `scripts/content/c6_reproductive.py` set
`TEACHER_APPROVED = True` and run `python -I scripts/content/c6_reproductive.py data/content.json`.
That moves `"reproductive": "c6"` from `pendingApproval` to `contentVersion` (moving that line in
`data/content.json` by hand does the same). Then update the tests that pin five visible topics
(`c5Content.test.ts`; the "hidden from pupils" block of `c6Content.test.ts`), settle open items
5 and 7 first, and if a printed card is wanted, add `card_reproductive` to `AR_CARDS` and
`viro/cardImages.ts` and run `node scripts/build-ar-cards.mjs` (the render is ready).

**Checked that nothing leaks** (unit tests in `c6Content.test.ts`, and on emulators, below):

| Place | While hidden | How |
| --- | --- | --- |
| Lessons, Home Continue, Progress | Not listed; Continue never picks it, even with a saved row | `getPublishedOrgans()` / `getOrganProgressList()`; test with a mocked progress row |
| Quiz tab | Not reachable | It opens the active topic, which only Home/Lessons set (published topics only); the active topic isn't saved between launches and there are no deep links |
| AR scanner | Not in the published set; **no card exists** (not in `AR_CARDS`, `cardImages.ts` or the PDF) | Decision: no card yet, because even a "coming soon" card would show the topic to pupils. The five existing cards and the PDF are unchanged |
| 3D viewer, Lesson, Quiz, Activity routes | Only reached from the lists above | Routes take an `OrganId`; nothing navigates to `reproductive` while it is hidden |
| Badges | No "Reproductive Expert"; `minTopics` counts stay at five | `getVisibleBadges()` uses published topics |
| AI Tutor | Its 7 saved answers are neither chips nor matched; typing a saved question gets the "not saved yet" reply | `getTutorEntries()` filters by `contentVersion`; no unsourced general answer covers this topic |
| `demoProgress` | `reproductive: 0` added | Dev seed only; the app never reads it |

## Catalog change (Reproductive in Kidneys' slot)

Reproductive is a **new** topic: there was no `reproductive` organ, sections, quiz or GLB before C6.

| What | Before C6 | After C6 |
| --- | --- | --- |
| `OrganId` (`src/data/content.ts`) | heart, lungs, digestive, brain, kidneys, skeleton, muscular | + `reproductive` |
| `Content` type | — | + `pendingApproval?: Record<string, string>` |
| `content.json` → `organs` order | heart, lungs, digestive, brain, kidneys, skeleton, muscular | + **reproductive** after muscular (module order) |
| `contentVersion` (published) | heart `c1`, lungs `c2`, digestive `c3`, skeleton `c4`, muscular `c5` | **unchanged** |
| `pendingApproval` | — | reproductive `c6` |
| Shown to pupils | Circulatory, Respiratory, Digestive, Skeletal, Muscular | **unchanged (five)** |
| Brain / Kidneys | hidden placeholders | **unchanged**: same ids, organ entries, placeholder GLBs and `demoProgress` keys, no `contentVersion`; saved rows stay under `brain` / `kidneys` |
| `demoProgress` | … muscular 0 | + reproductive 0 |
| `modelAssets.ts` | 7 GLBs | + `reproductive-system.glb` |
| `organImages.ts` | 5 topics | + reproductive |
| `AR_CARDS`, `cardImages.ts`, card PDF | 5 cards | **unchanged** (no Reproductive card while hidden) |
| `getQuestionSetVersion()` | `contentVersion` or `legacy` | `contentVersion`, else `pendingApproval`, else `legacy` |
| `Organ.lessonModel` (follow-up) | — | new, default `'all'`; Reproductive `'flagged'`: picture pane only beside `showModel` sections (`LessonScreen.tsx`, `features/lessons/lessonModel.ts`) |

Reproductive takes the visible slot Kidneys held in the original six-topic catalog
(docs/08-content-update.md), listed sixth after Muscular once published.

**Pre-existing, not changed in C6 (fixed 2026-12-20, open item 11):** the "Full Explorer" badge ("Finish all six organ systems") counts
every organ id, including the hidden Brain and Kidneys, which have no sections, so no pupil can
earn it. C6 doesn't change that. See open item 11.

## Pupil flow as built (seen in a preview build only)

Reproductive uses the same screens as the earlier topics. Once published:

1. **Lessons** lists Reproductive system sixth, with its picture (side view of the model), blurb
   and learning path (4 sections, then Quiz).
2. **Lesson (4 sections).** Only section 1 shows the picture, credit and **Open 3D viewer**: the
   topic sets `lessonModel: "flagged"` and only section 1 has `showModel`, because the model shows
   the male structures only. Sections 2–4 are one centred reading column with the step bars above
   it (tablet landscape and portrait, phone).
3. **Female parts without a model.** Section 2 describes the ovaries, fallopian tubes, uterus,
   cervix and vagina in text only.
4. **Fertilization and development.** Section 3 has the sperm and egg cell list (a Word table),
   the eight fertilization steps, the six stages of development and the six-step flow (a picture
   in the DOCX, transcribed).
5. **Section 4** (puberty, menstruation, care, summary) ends with **Take the quiz** and **Back to
   lessons**.
6. **Quiz** (5 items) → **Results** with review and retry.
7. **3D Viewer:** six labelled, pickable organs on a pale bladder; no AR card yet.
8. **Achievements:** "Reproductive Expert" once published. **AI Tutor:** seven saved answers.

## Learner-facing content

The block below is generated from `data/content.json` by
`python -I scripts/content/render_delivery.py data/content.json reproductive docs/content-delivery/06-reproductive.md`.
The JSON itself is produced by `scripts/content/c6_reproductive.py`, which also documents the
formatting-only edits. Do not hand-edit this block.

**Verbatim check** (scratch script reading `word/document.xml` directly, whitespace collapsed):
of 253 learner-facing strings (blurb, part descriptions, section titles, body lines, keyword
boxes, quiz stems/options/feedback, tutor answers), **245 are in the DOCX text exactly** (192 as
whole paragraphs, 53 inside a longer paragraph, such as headings that Word repeats inside a drawing
group). **2** are the sperm and egg cell rows of the Word table, each joining a cell's two
paragraphs (name and description, both verbatim) with " – ". The other **6** are the flow steps,
transcribed from a picture (below). No wording was changed.

**Formatting-only edits:**
- Word's auto-numbered lists are shown as bullets without their numbers: the five functions, every
  part's "main functions", the eight fertilization steps, the six stages of development, the
  puberty changes, the menstrual cycle steps and the ten care tips. Typed letters and numbers in
  headings are kept (A.–E., 1.–2.).
- **A. Sperm Cell and Egg Cell** is a real Word table (one row, two columns, **no header row**; each
  cell has a name paragraph and a description paragraph). It is shown as two bullets, "Sperm Cell –
  The male reproductive cell produced in the testes. It has a tail that helps it move." and
  "Egg Cell (Ovum) – …". No lead line, because the table has no header row.
- **Flow of Human Reproduction** (Figure 9) is a picture in the DOCX (`word/media/image20.jpeg`),
  not text. Its six numbered steps are **transcribed by eye** and shown as six bullets in order,
  with the step titles changed from capitals to title case (e.g. "SPERM PRODUCTION" → "Sperm
  Production. The testes produce sperm cells."). **The reviewer must check these 6 lines against
  the picture**. The picture isn't shipped: rights are unverified, and it shows cartoon children
  next to the steps.
- **Summary of the Lesson:** Word nests the male and female part lists under the first summary
  bullet; the reader has no nested lists, so each lead line ("The major parts of the … include:")
  starts its own paragraph with its parts as bullets, and the last three summary bullets follow.
- **"Important:" box placement:** the text "Important: Fertilization and pregnancy do not happen
  every time an egg is released. …" sits in the XML inside the drawing group of the puberty
  heading. It is shown at the end of Flow of Human Reproduction (section 3), the process it
  qualifies. Reviewer to confirm.
- Option letters and the "Correct." / "Incorrect." prefixes of the feedback are dropped, as in C1–C5.
- Word layout artifacts dropped: headings that appear twice in the XML (once per drawing fallback,
  e.g. "Functions of the Reproductive SystemFunctions of the Reproductive System"); the "Figure 5.
  Major Organs in Female Reproductive System" caption that Word runs into the next heading; leading
  tabs; an empty tab-only paragraph in Menstruation.

**Selections (for the reviewer):**
- Section-level Remember lines are keyword cards (Functions → section 1; Fertilization → section 3;
  Puberty → section 4) and are not repeated in the body. Each part's own Remember line stays in the
  text. Section 2 has no section-level Remember line, so it has no keyword card.
- "Other Important Male Reproductive Glands" (seminal vesicles, prostate gland) is included in
  section 1, as the brief allows ("optional detail where they fit").
- The Competency, Learning Objectives, "Welcome learners!" and References are not shown (as in
  C1–C5).
- Sections follow the brief and the DOCX order; nothing was moved except the "Important:" box.

**Suspected source errors and gaps (shipped verbatim, for the reviewer):**
- **Male part lettering:** "A. Testes (Testicles)", then **"2. Scrotum"**, then "C. Sperm Duct",
  "D. Urethra", "E. Penis". "2." should probably be "B.". Shipped as written; it shows in the app
  as a heading.
- "Other Important Male Reproductive Glands" is the heading, but its intro says "other **organs**
  help sperm cells function properly".
- The seminal vesicles and prostate are introduced as glands that help sperm; "semen" is defined
  under D. Urethra, before the glands that make it.
- The flow picture's step 3 says fertilization happens "usually in the fallopian tube"; the text
  agrees ("usual location"). Noted only.
- The source mentions the epididymis (under C. Sperm Duct) but does not list it as a major part; it
  is labelled in the model because BodyParts3D has it and the source describes it.
- Assessment items not used: **item 2**'s feedback (b) and **item 8**'s feedback (b) have no final
  period; **item 17**'s correct feedback (b) is not bold like the other correct lines (formatting
  only); **item 19**'s feedback (d) corrects "the uterus" although option D is about the penis;
  **item 20**'s feedback (b) talks about the uterus rather than the male system in option B.

**Not from the source (app UI copy, pending teacher review):** the stat values and labels "5
functions of the reproductive system" (counted from the five numbered functions) and "≈9 months of
pregnancy" ("approximately nine months"); the part labels "Seminal vesicles" and "Prostate gland"
(the headings' terms in lower case); the tutor question wording; and the shared buttons and results
notes listed in the C1 document.

<!-- BEGIN GENERATED CONTENT -->

### Topic card (Lessons row and Organ detail)

| Field | Text shown | Source |
| --- | --- | --- |
| Name | Reproductive system | Module title |
| Lesson title | Reproductive System | Module title |
| Blurb | The reproductive system is a group of organs that allows human beings to reproduce. It includes different organs in males and females, and each organ has a specific function. | Introduction, paragraph 3 |
| Stat | **5** functions of the reproductive system | Reproductive System.docx › Functions of the Reproductive System, items 1–5 (counted: Producing Reproductive Cells; Producing Reproductive Hormones; Supporting Fertilization; Supporting the Development of a Baby; Supporting Body Development During Puberty) |
| Stat | **≈9** months of pregnancy | Reproductive System.docx › C. Development of a Baby, stage 6: “Birth. After approximately nine months of pregnancy, the baby is usually ready to be born.” (“≈9” is the stat tile's short form of “approximately nine”) |

### Lesson sections (screen order)

#### Section 1 of 4 — Introduction

*Source:* Reproductive System.docx › Introduction (paragraphs 1–6); Functions of the Reproductive System (intro and items 1–5) and its Remember line (keyword card); Major Parts of the Male Reproductive System (intro; A. Testes (Testicles); 2. Scrotum; C. Sperm Duct (Vas Deferens); D. Urethra; E. Penis, each with its main functions and Remember line); Other Important Male Reproductive Glands (intro; 1. Seminal Vesicles; 2. Prostate Gland; Remember line). Figures 1–4 (overview, functions, male parts, other male parts) not shipped: rights unverified. The Competency, Learning Objectives and “Welcome learners!” are not shown (as in C1–C5).

> Have you ever wondered how human beings reproduce and how a baby begins to develop inside the mother's body?
>
> These processes are made possible by the reproductive system.
>
> The reproductive system is a group of organs that allows human beings to reproduce. It includes different organs in males and females, and each organ has a specific function.
>
> The male reproductive system produces and delivers sperm cells, while the female reproductive system produces egg cells and provides a place where a baby can develop during pregnancy.
>
> The reproductive systems of males and females have different structures, but they work together in human reproduction.
>
> The reproductive system also undergoes changes as a person grows older. During a stage of development called puberty, the body begins to mature and becomes capable of reproduction.
>
> **Functions of the Reproductive System**
>
> The reproductive system performs several important functions in the human body.
> • Producing Reproductive Cells. The male reproductive system produces sperm cells, while the female reproductive system produces egg cells. These cells are needed for human reproduction.
> • Producing Reproductive Hormones. The reproductive organs produce hormones that help control body development and reproductive functions. Examples include testosterone in males and estrogen and progesterone in females.
> • Supporting Fertilization. During human reproduction, a sperm cell may join with an egg cell. This process is called fertilization.
> • Supporting the Development of a Baby. The female reproductive system provides a suitable place for a developing baby. The uterus is the organ where the baby develops during pregnancy.
> • Supporting Body Development During Puberty. The reproductive system produces hormones that help bring about physical changes during puberty, such as changes in body shape and the development of reproductive organs.
>
> **Major Parts of the Male Reproductive System**
>
> The male reproductive system is made up of organs that produce, store, and transport sperm cells. These organs work together to make reproduction possible.
>
> **A. Testes (Testicles)**
>
> The testes, also called testicles, are two small oval-shaped organs found inside a skin pouch called the scrotum.
>
> Their main functions are:
> • To produce sperm cells, which are the male reproductive cells.
> • To produce testosterone, a hormone that helps control male body development during puberty.
>
> Example: During puberty, the testes begin producing more testosterone, which contributes to changes such as a deeper voice and the growth of facial hair.
>
> Remember: The testes produce sperm cells and the hormone testosterone.
>
> **2. Scrotum**
>
> The scrotum is a loose pouch of skin located below the penis. It holds and protects the testes.
>
> It also helps maintain a temperature slightly cooler than the normal body temperature, which is important for proper sperm production.
>
> Main Functions:
> • Holds and protects the testes.
> • Helps regulate the temperature needed for sperm production.
>
> Remember: The scrotum is the pouch of skin that holds the testes.
>
> **C. Sperm Duct (Vas Deferens)**
>
> The sperm duct, also called the vas deferens, is a tube that carries sperm cells from the epididymis toward the urethra.
>
> The epididymis is a small, coiled tube attached to each testis where sperm cells mature and are stored.
>
> Main Functions:
> • Transports sperm cells from the epididymis.
> • Carries sperm toward the urethra during ejaculation.
>
> Remember: The sperm duct is the passageway that transports sperm cells.
>
> **D. Urethra**
>
> The urethra is a tube that carries urine from the urinary bladder out of the body. In males, it also serves as a passageway for semen during ejaculation.
>
> Semen is a fluid containing sperm cells and other fluids produced by reproductive glands.
>
> Main Functions:
> • Carries urine out of the body.
> • Serves as a passageway for semen during ejaculation.
>
> Remember: The urethra is the tube through which urine leaves the body and through which semen passes during ejaculation.
>
> **E. Penis**
>
> The penis is an external reproductive organ of the male body. It contains the urethra, which serves as a passageway for urine and semen.
>
> Main Functions:
> • Allows urine to leave the body.
> • Delivers semen into the female reproductive tract during reproduction.
>
> Remember: The penis is an external male reproductive organ that contains the urethra.
>
> **Other Important Male Reproductive Glands**
>
> Aside from the major parts discussed above, other organs help sperm cells function properly.
>
> **1. Seminal Vesicles**
>
> These are glands that produce fluid containing nutrients that help provide energy for sperm cells.
>
> **2. Prostate Gland**
>
> This gland produces fluid that becomes part of semen and helps support sperm movement and survival.
>
> Remember: The seminal vesicles and prostate gland produce fluids that combine with sperm cells to form semen.

Keyword card — **Remember**:

> The reproductive system produces reproductive cells, supports human reproduction, and helps the body develop during puberty.

Shows an **Open 3D viewer** button.

Figure: none shipped (see Illustrations).

#### Section 2 of 4 — Major Parts of the Female Reproductive System

*Source:* Reproductive System.docx › Major Parts of the Female Reproductive System (intro; A. Ovaries; B. Fallopian Tubes (Oviducts); C. Uterus; D. Cervix; E. Vagina, each with its main functions and Remember line). The source has no section-level Remember line, so there is no keyword card; each part's Remember line stays in the text. Figure 5 (Major Organs in Female Reproductive System) not shipped: rights unverified.

> The female reproductive system is made up of organs that produce egg cells, support fertilization, and provide a place for a baby to develop during pregnancy.
>
> **A. Ovaries**
>
> The ovaries are two small, oval-shaped organs located on each side of the uterus.
>
> Their main functions are:
> • To produce and release egg cells, also called ova.
> • To produce female reproductive hormones, such as estrogen and progesterone.
>
> During the reproductive years, an ovary usually releases an egg cell during a process called ovulation.
>
> Remember: The ovaries produce egg cells and female reproductive hormones.
>
> **B. Fallopian Tubes (Oviducts)**
>
> The fallopian tubes, also called oviducts, are two narrow tubes that connect the areas near the ovaries to the uterus.
>
> Their main functions are:
> • To receive and transport an egg cell from the ovary toward the uterus.
> • To serve as the usual location where fertilization takes place.
>
> When an egg cell is released from an ovary, it enters the fallopian tube. If sperm cells are present, one sperm cell may join with the egg cell in the tube.
>
> Remember: The fallopian tubes transport egg cells toward the uterus and are the usual site of fertilization.
>
> **C. Uterus**
>
> The uterus, also called the womb, is a hollow, muscular organ located in the lower part of the abdomen.
>
> Its main functions are:
> • To provide a place for a fertilized egg to attach to its lining.
> • To support the growth and development of a baby during pregnancy.
> • To contract during childbirth to help deliver the baby.
>
> The inner lining of the uterus becomes thicker during the menstrual cycle to prepare for a possible pregnancy.
>
> Remember: The uterus is where a baby develops during pregnancy.
>
> **D. Cervix**
>
> The cervix is the narrow, lower part of the uterus that connects the uterus to the vagina.
>
> Its main functions are:
> • To connect the uterus and vagina.
> • To allow menstrual blood to pass from the uterus into the vagina.
> • To widen or open during childbirth to allow the baby to pass through.
>
> Remember: The cervix is the lower opening of the uterus that connects it to the vagina.
>
> **E. Vagina**
>
> The vagina is an elastic muscular canal that connects the cervix to the outside of the body.
>
> Its main functions are:
> • To receive sperm during sexual reproduction.
> • To serve as the passageway for menstrual blood to leave the body.
> • To serve as the birth canal during childbirth.
>
> Remember: The vagina connects the cervix to the outside of the body and serves as the birth canal.

Keyword card: none (no matching source box).

Shows an **Open 3D viewer** button.

Figure: none shipped (see Illustrations).

#### Section 3 of 4 — How the Male and Female Reproductive Systems Work Together?

*Source:* Reproductive System.docx › How the Male and Female Reproductive Systems Work Together? (paragraphs 1–3; A. Sperm Cell and Egg Cell, a Word table shown as a list, and the paragraph after it; B. Fertilization, steps 1–8, and its Remember line (keyword card); C. Development of a Baby, stages 1–6, and its Remember line); Flow of Human Reproduction (intro; Figure 9, a picture in the DOCX, word/media/image20.jpeg, transcribed as a list); the “Important:” box (placed here; in the XML it sits with the puberty heading drawing). Figures 6–9 not shipped: rights unverified.

> The male and female reproductive systems have different functions, but they work together in human reproduction.
>
> The male reproductive system produces sperm cells, while the female reproductive system produces egg cells and provides a place for a baby to develop.
>
> When a sperm cell joins with an egg cell, fertilization may occur. This is the beginning of the development of a new human being.
>
> **A. Sperm Cell and Egg Cell**
>
> • Sperm Cell – The male reproductive cell produced in the testes. It has a tail that helps it move.
> • Egg Cell (Ovum) – The female reproductive cell produced by the ovaries. It is larger than a sperm cell.
>
> Both sperm and egg cells contain genetic information. When they join during fertilization, they form the first cell of a new human organism.
>
> **B. Fertilization**
>
> Fertilization is the process in which a sperm cell joins with an egg cell.
>
> Here is how fertilization happens:
> • The testes produce sperm cells.
> • The ovaries release an egg cell during ovulation.
> • During sexual reproduction, sperm cells enter the female reproductive tract through the vagina.
> • Sperm cells travel through the cervix and uterus toward a fallopian tube.
> • If an egg cell is present, one sperm cell may join with it.
> • This joining is called fertilization.
> • The fertilized egg begins dividing into more cells as it travels toward the uterus.
> • It may attach to the lining of the uterus, where it continues to develop.
>
> **C. Development of a Baby**
>
> After fertilization, the fertilized egg begins to divide into more cells. It travels toward the uterus and may attach to the uterine lining. This attachment is called implantation.
>
> The following are the basic stages of development:
> • Fertilization. A sperm cell joins with an egg cell, forming a fertilized egg.
> • Cell Division. The fertilized egg divides into more cells as it travels toward the uterus.
> • Implantation. The developing group of cells attaches to the lining of the uterus.
> • Embryo Development. The developing human is called an embryo during the early stages. Important body structures and organs begin to form.
> • Fetal Development. As development continues, the developing human is called a fetus. The organs and body parts continue to grow and mature.
> • Birth. After approximately nine months of pregnancy, the baby is usually ready to be born.
>
> Remember: The uterus provides a safe and suitable environment for the developing baby during pregnancy.
>
> **Flow of Human Reproduction**
>
> The reproductive systems work together through a series of processes. Each organ performs a specific function that helps make human reproduction possible.
>
> • Sperm Production. The testes produce sperm cells.
> • Egg Release. An ovary releases an egg cell during ovulation.
> • Fertilization. A sperm cell joins with an egg cell, usually in the fallopian tube.
> • Cell Division. The fertilized egg divides into more cells.
> • Implantation. The developing cells attach to the lining of the uterus.
> • Baby Development. The embryo develops into a fetus and continues to grow inside the uterus.
>
> Important: Fertilization and pregnancy do not happen every time an egg is released. Fertilization must occur, and the developing cells must successfully implant in the uterus.

Keyword card — **Remember**:

> Fertilization usually takes place in the fallopian tube, while the developing baby grows in the uterus.

Figure: none shipped (see Illustrations).

#### Section 4 of 4 — Changes in the Reproductive System During Puberty

*Source:* Reproductive System.docx › Changes in the Reproductive System During Puberty (paragraphs 1–2; A. Changes in Boys; B. Changes in Girls; C. Menstruation, steps 1–4 and the paragraph after them) and its Remember line (keyword card); How to Keep the Reproductive System Healthy? (intro; items 1–10; Remember line); Summary of the Lesson (four bullets, with the two part lists Word nests under the first shown as their own paragraphs). Figures 10–12 (changes in boys and girls, the menstrual cycle) not shipped: rights unverified and teacher review of visuals required.

> Puberty is the stage when a child's body begins to change and develop into an adult body. These changes happen because of hormones produced by the body.
>
> Puberty does not happen at exactly the same age for everyone. Some children experience changes earlier or later than others.
>
> **A. Changes in Boys**
>
> During puberty, boys may experience the following changes:
> • The testes and penis grow and mature.
> • The testes begin producing sperm cells.
> • The voice becomes deeper.
> • Hair grows on the face, underarms, and around the reproductive organs.
> • The shoulders may become broader.
> • The body may become taller and develop more muscles.
>
> **B. Changes in Girls**
>
> During puberty, girls may experience the following changes:
> • The breasts begin to develop.
> • The hips may become wider.
> • Hair grows under the arms and around the reproductive organs.
> • The ovaries begin releasing egg cells.
> • Menstruation begins.
> • The body may become taller and change in shape.
>
> **C. Menstruation**
>
> Menstruation, commonly called a period, is a natural process that happens as part of the female reproductive cycle.
>
> During the menstrual cycle:
> • The lining of the uterus becomes thicker in preparation for a possible pregnancy.
> • An ovary usually releases an egg cell during ovulation.
> • If fertilization and implantation do not occur, the thickened uterine lining is shed.
> • Blood and tissue leave the body through the vagina. This is called menstruation.
>
> Menstruation is a normal part of growing up. It is not an illness or something to be ashamed of.
>
> **How to Keep the Reproductive System Healthy?**
>
> Taking care of the reproductive system is important for maintaining good health and preventing infections. Both boys and girls should practice proper personal hygiene and respect their bodies.
>
> Here are some simple ways to care for the reproductive system:
> • Practice Proper Personal Hygiene. Bathe regularly and keep the external reproductive organs clean.
> • Wear Clean Underwear. Change underwear daily and wear clean, comfortable, and properly fitting clothes.
> • Practice Proper Menstrual Hygiene. Girls who experience menstruation should change sanitary pads regularly and wash their hands before and after changing them.
> • Drink Enough Water. Drinking sufficient water helps maintain the body's normal functions.
> • Eat Nutritious Foods. Eat fruits, vegetables, fish, eggs, and other healthy foods to support growth and development.
> • Exercise Regularly. Walking, running, dancing, and playing sports help maintain overall health.
> • Get Enough Sleep and Rest. Proper sleep supports healthy growth and body development.
> • Avoid Sharing Personal Items. Do not share underwear, towels, or other personal hygiene items.
> • Respect Your Body and Personal Boundaries. Understand that private parts should be respected. No one should touch your private parts in an inappropriate way. If someone makes you uncomfortable, tell a trusted adult.
> • Ask for Help When Needed. Talk to a parent, guardian, teacher, or health professional if you have questions or notice unusual pain, itching, or other health concerns.
>
> Remember: Proper hygiene, healthy eating, exercise, rest, and respect for personal boundaries help support reproductive health.
>
> **Summary of the Lesson**
>
> • The reproductive system is a group of organs responsible for human reproduction. The male reproductive system produces sperm cells, while the female reproductive system produces egg cells and provides a place for a baby to develop during pregnancy.
>
> The major parts of the male reproductive system include:
> • Testes – produce sperm cells and testosterone.
> • Scrotum – holds and protects the testes and helps regulate their temperature.
> • Sperm Duct (Vas Deferens) – transports sperm cells.
> • Urethra – carries urine out of the body and serves as a passageway for semen.
> • Penis – an external reproductive organ that delivers semen during reproduction.
>
> The major parts of the female reproductive system include:
> • Ovaries – produce egg cells and female reproductive hormones.
> • Fallopian Tubes – transport egg cells and are the usual location of fertilization.
> • Uterus – provides a place for a developing baby during pregnancy.
> • Cervix – connects the uterus to the vagina.
> • Vagina – connects the cervix to the outside of the body and serves as the birth canal.
>
> • The male and female reproductive systems work together in human reproduction. The testes produce sperm cells, while the ovaries release egg cells. When a sperm cell joins with an egg cell, fertilization occurs. The fertilized egg may attach to the lining of the uterus and continue developing into a baby.
> • During puberty, the reproductive system matures and the body experiences physical changes. These changes are natural and happen at different times for different individuals.
> • By practicing proper personal hygiene, eating nutritious foods, exercising regularly, getting enough sleep, and respecting personal boundaries, we can help maintain a healthy reproductive system.

Keyword card — **Remember**:

> Puberty brings physical and reproductive changes. These changes are natural and happen at different times for different people.

Figure: none shipped (see Illustrations).

### Part labels (Organ detail chips, 3D viewer labels and info sheet)

| Label | Description shown | GLB node | Source |
| --- | --- | --- | --- |
| Testes | The testes produce sperm cells and the hormone testosterone. | `testes` | Reproductive System.docx › Major Parts of the Male Reproductive System › A. Testes (Testicles), Remember line |
| Epididymis | The epididymis is a small, coiled tube attached to each testis where sperm cells mature and are stored. | `epididymis` | Reproductive System.docx › Major Parts of the Male Reproductive System › C. Sperm Duct (Vas Deferens), paragraph 2 |
| Urethra | The urethra is a tube that carries urine from the urinary bladder out of the body. In males, it also serves as a passageway for semen during ejaculation. | `urethra` | Reproductive System.docx › Major Parts of the Male Reproductive System › D. Urethra, paragraph 1 |
| Penis | The penis is an external male reproductive organ that contains the urethra. | `penis` | Reproductive System.docx › Major Parts of the Male Reproductive System › E. Penis, Remember line |
| Seminal vesicles | These are glands that produce fluid containing nutrients that help provide energy for sperm cells. | `seminal_vesicles` | Reproductive System.docx › Other Important Male Reproductive Glands › 1. Seminal Vesicles, its sentence. Label: the heading's term in lower case |
| Prostate gland | This gland produces fluid that becomes part of semen and helps support sperm movement and survival. | `prostate_gland` | Reproductive System.docx › Other Important Male Reproductive Glands › 2. Prostate Gland, its sentence. Label: the heading's term in lower case |

### Quiz (20 of the module's 20 assessment items)

#### Q1 — Assessment item 1 (lesson section 1)

> During a science discussion, the teacher explains that the human reproductive system is responsible for producing reproductive cells. Which statement correctly identifies these cells?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Blood cells and nerve cells | Blood cells and nerve cells perform other functions in the body. |
| B ✅ | Sperm cells and egg cells | Sperm cells are the male reproductive cells, while egg cells are the female reproductive cells. |
| C | Muscle cells and bone cells | Muscle and bone cells are mainly involved in movement and body support. |
| D | Skin cells and fat cells | Skin and fat cells are not reproductive cells. |

Correct: **B** (index 1). Explanation (`why`, always shown): Sperm cells are the male reproductive cells, while egg cells are the female reproductive cells.

#### Q2 — Assessment item 2 (lesson section 1)

> Miguel's teacher asks which organ in the male reproductive system produces sperm cells. What is the correct answer?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Penis | The penis is an external reproductive organ. |
| B | Urethra | The urethra serves as a passageway for urine and semen. |
| C ✅ | Testes | The testes produce sperm cells and testosterone. |
| D | Scrotum | The scrotum holds and protects the testes. |

Correct: **C** (index 2). Explanation (`why`, always shown): The testes produce sperm cells and testosterone.

#### Q3 — Assessment item 3 (lesson section 1)

> A learner observes that the testes are located inside a pouch of skin outside the main body cavity. What is the main function of this pouch?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A ✅ | To hold and protect the testes and help regulate their temperature. | The scrotum protects the testes and helps maintain a suitable temperature for sperm production. |
| B | To produce egg cells. | Egg cells are produced by the ovaries. |
| C | To transport urine from the bladder. | Urine passes through the urethra. |
| D | To provide a place for a baby to develop. | The uterus provides a place for a baby to develop. |

Correct: **A** (index 0). Explanation (`why`, always shown): The scrotum protects the testes and helps maintain a suitable temperature for sperm production.

#### Q4 — Assessment item 4 (lesson section 1)

> During a classroom activity, the teacher explains that sperm cells travel through a tube from the epididymis toward the urethra. What is this tube called?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Fallopian tube | The fallopian tube transports egg cells. |
| B | Cervix | The cervix connects the uterus to the vagina. |
| C | Uterus | The uterus supports the development of a baby. |
| D ✅ | Sperm duct (vas deferens) | The sperm duct transports sperm cells from the epididymis toward the urethra. |

Correct: **D** (index 3). Explanation (`why`, always shown): The sperm duct transports sperm cells from the epididymis toward the urethra.

#### Q5 — Assessment item 5 (lesson section 1)

> Which male reproductive structure serves as a passageway for both urine and semen, although they pass at different times?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Scrotum | The scrotum holds and protects the testes. |
| B ✅ | Urethra | In males, the urethra carries urine out of the body and also serves as a passageway for semen. |
| C | Testes | The testes produce sperm cells. |
| D | Epididymis | The epididymis is where sperm mature and are stored. |

Correct: **B** (index 1). Explanation (`why`, always shown): In males, the urethra carries urine out of the body and also serves as a passageway for semen.

#### Q6 — Assessment item 6 (lesson section 1)

> A learner asks why the testes are important during puberty. Which answer BEST explains their function?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A ✅ | They produce sperm cells and testosterone. | The testes produce sperm cells and testosterone, which contributes to male development during puberty. |
| B | They produce egg cells and estrogen. | Egg cells and female reproductive hormones are produced by the ovaries. |
| C | They store urine before it leaves the body. | Urine is stored in the urinary bladder. |
| D | They provide a place for a baby to grow. | The uterus provides a place for a baby to develop. |

Correct: **A** (index 0). Explanation (`why`, always shown): The testes produce sperm cells and testosterone, which contributes to male development during puberty.

#### Q7 — Assessment item 7 (lesson section 2)

> During a science lesson, the teacher explains that the ovaries are responsible for producing female reproductive cells. What are these cells called?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Sperm cells | Sperm cells are produced by the testes. |
| B | Blood cells | Blood cells are produced mainly in the bone marrow. |
| C ✅ | Egg cells | The ovaries produce and release egg cells. |
| D | Nerve cells | Nerve cells help carry messages throughout the body. |

Correct: **C** (index 2). Explanation (`why`, always shown): The ovaries produce and release egg cells.

#### Q8 — Assessment item 8 (lesson section 2)

> Ana learns that an egg cell travels from an ovary toward the uterus through a narrow tube. What is this tube called?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Urethra | The urethra carries urine out of the body. |
| B | Sperm duct | The sperm duct transports sperm cells in males. |
| C | Cervix | The cervix connects the uterus and vagina. |
| D ✅ | Fallopian tube | The fallopian tubes transport egg cells toward the uterus. |

Correct: **D** (index 3). Explanation (`why`, always shown): The fallopian tubes transport egg cells toward the uterus.

#### Q9 — Assessment item 9 (lesson section 2)

> A learner asks where fertilization usually takes place in the female reproductive system. Which organ is the correct answer?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Uterus | The uterus is where a developing baby grows. |
| B ✅ | Fallopian tube | Fertilization usually takes place in the fallopian tube when a sperm cell joins with an egg cell. |
| C | Vagina | The vagina receives sperm during sexual reproduction and serves as the birth canal. |
| D | Cervix | The cervix connects the uterus to the vagina. |

Correct: **B** (index 1). Explanation (`why`, always shown): Fertilization usually takes place in the fallopian tube when a sperm cell joins with an egg cell.

#### Q10 — Assessment item 10 (lesson section 2)

> During a lesson, the teacher explains that a developing baby needs a safe place to grow during pregnancy. Which organ provides this place?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Ovary | The ovaries produce egg cells and hormones. |
| B | Fallopian tube | The fallopian tubes transport egg cells and are the usual site of fertilization. |
| C ✅ | Uterus | The uterus provides a place for a developing baby during pregnancy. |
| D | Cervix | The cervix connects the uterus to the vagina. |

Correct: **C** (index 2). Explanation (`why`, always shown): The uterus provides a place for a developing baby during pregnancy.

#### Q11 — Assessment item 11 (lesson section 2)

> A learner describes an organ as the narrow lower part of the uterus that connects it to the vagina. What organ is being described?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A ✅ | Cervix | The cervix is the narrow lower part of the uterus that connects it to the vagina. |
| B | Ovary | The ovary produces egg cells. |
| C | Fallopian tube | The fallopian tube transports egg cells. |
| D | Urethra | The urethra carries urine out of the body. |

Correct: **A** (index 0). Explanation (`why`, always shown): The cervix is the narrow lower part of the uterus that connects it to the vagina.

#### Q12 — Assessment item 12 (lesson section 2)

> Which statement BEST describes the function of the vagina?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | It produces egg cells. | Egg cells are produced by the ovaries. |
| B | It produces sperm cells. | Sperm cells are produced by the testes. |
| C | It holds and protects the testes. | The scrotum holds and protects the testes. |
| D ✅ | It connects the cervix to the outside of the body and serves as the birth canal. | The vagina connects the cervix to the outside of the body and serves as the birth canal. |

Correct: **D** (index 3). Explanation (`why`, always shown): The vagina connects the cervix to the outside of the body and serves as the birth canal.

#### Q13 — Assessment item 13 (lesson section 3)

> During a science activity, learners compare the male and female reproductive systems. Which statement is CORRECT?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Both systems produce sperm cells. | The female reproductive system produces egg cells, not sperm cells. |
| B ✅ | The male system produces sperm cells, while the female system produces egg cells. | The male reproductive system produces sperm, while the female reproductive system produces eggs. |
| C | The female system produces sperm cells, while the male system produces egg cells. | This statement reverses the functions of the two systems. |
| D | Neither system produces reproductive cells. | Both reproductive systems produce reproductive cells. |

Correct: **B** (index 1). Explanation (`why`, always shown): The male reproductive system produces sperm, while the female reproductive system produces eggs.

#### Q14 — Assessment item 14 (lesson section 3)

> A sperm cell joins with an egg cell during human reproduction. What is this process called?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Menstruation | Menstruation is the shedding of the uterine lining. |
| B | Ovulation | Ovulation is the release of an egg cell from an ovary. |
| C ✅ | Fertilization | Fertilization happens when a sperm cell joins with an egg cell. |
| D | Digestion | Digestion is the process of breaking down food. |

Correct: **C** (index 2). Explanation (`why`, always shown): Fertilization happens when a sperm cell joins with an egg cell.

#### Q15 — Assessment item 15 (lesson section 3)

> After fertilization, the fertilized egg begins to divide into more cells. Where does it usually travel before attaching to the uterine lining?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A ✅ | Toward the uterus | After fertilization, the developing cells travel toward the uterus, where implantation may occur. |
| B | Toward the ovaries | The fertilized egg does not travel back toward the ovaries. |
| C | Toward the urinary bladder | The urinary bladder stores urine and is not part of the reproductive pathway. |
| D | Toward the testes | The testes produce sperm cells and are part of the male reproductive system. |

Correct: **A** (index 0). Explanation (`why`, always shown): After fertilization, the developing cells travel toward the uterus, where implantation may occur.

#### Q16 — Assessment item 16 (lesson section 4)

> During puberty, boys and girls experience changes in their bodies. Which statement BEST explains why these changes happen?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | The digestive system stops working. | The digestive system continues to function during puberty. |
| B | The bones produce reproductive cells. | Bones do not produce reproductive cells. |
| C | The lungs control all reproductive activities. | The lungs are responsible for breathing, not controlling all reproductive activities. |
| D ✅ | Reproductive hormones help the body grow and mature. | Hormones help the reproductive organs mature and bring about physical changes during puberty. |

Correct: **D** (index 3). Explanation (`why`, always shown): Hormones help the reproductive organs mature and bring about physical changes during puberty.

#### Q17 — Assessment item 17 (lesson section 4)

> Lea notices that she has started experiencing menstruation. Her classmate tells her that it is a sign of illness. Which response is CORRECT?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Menstruation means the reproductive organs have stopped working. | Menstruation does not mean that reproductive organs have stopped working. |
| B ✅ | Menstruation is a natural process in which the uterine lining is shed. | Menstruation is a normal part of the reproductive cycle in which the uterine lining is shed. |
| C | Menstruation happens because the ovaries produce sperm cells. | Ovaries do not produce sperm cells. |
| D | Menstruation means that a woman is already pregnant. | Menstruation is not a sign that a person is pregnant. |

Correct: **B** (index 1). Explanation (`why`, always shown): Menstruation is a normal part of the reproductive cycle in which the uterine lining is shed.

#### Q18 — Assessment item 18 (lesson section 4)

> Which of the following practices BEST helps maintain reproductive health?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Sharing personal underwear with friends. | Sharing personal underwear may spread germs and infections. |
| B | Ignoring unusual pain or discomfort. | Unusual pain or discomfort should be discussed with a trusted adult or health professional. |
| C ✅ | Practicing proper hygiene and wearing clean underwear. | Proper hygiene and clean underwear help maintain reproductive health. |
| D | Avoiding nutritious foods and physical activities. | Nutritious food and physical activity support overall health. |

Correct: **C** (index 2). Explanation (`why`, always shown): Proper hygiene and clean underwear help maintain reproductive health.

#### Q19 — Assessment item 19 (lesson section 2)

> During a science discussion, four learners explain the functions of the reproductive organs. Which learner gives the CORRECT explanation?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A ✅ | "The testes produce sperm cells, the ovaries produce egg cells, and the uterus supports the development of a baby." | This statement accurately describes the basic functions of the major reproductive organs. |
| B | "The testes produce egg cells, the ovaries produce sperm cells, and the uterus stores urine." | The testes produce sperm, the ovaries produce eggs, and the uterus does not store urine. |
| C | "The fallopian tubes produce sperm cells, while the scrotum supports the development of a baby." | Fallopian tubes transport egg cells, while the scrotum holds the testes. |
| D | "The cervix produces egg cells, while the penis provides a place for a baby to grow." | The cervix does not produce egg cells, and the uterus provides a place for a baby to develop. |

Correct: **A** (index 0). Explanation (`why`, always shown): This statement accurately describes the basic functions of the major reproductive organs.

#### Q20 — Assessment item 20 (lesson section 3)

> Which statement BEST explains how the male and female reproductive systems work together in human reproduction?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Both systems produce the same reproductive cells and perform exactly the same functions. | The two systems have different structures and functions. |
| B | The male reproductive system provides a place for the baby to develop, while the female system produces sperm cells. | The uterus in the female reproductive system provides a place for a developing baby. |
| C | The female reproductive system produces sperm cells, while the male system produces egg cells. | The testes produce sperm cells, while the ovaries produce egg cells. |
| D ✅ | The male reproductive system produces sperm cells, while the female reproductive system produces egg cells and provides a place for a baby to develop. | The male and female reproductive systems have different but complementary roles in human reproduction. |

Correct: **D** (index 3). Explanation (`why`, always shown): The male and female reproductive systems have different but complementary roles in human reproduction.

<!-- END GENERATED CONTENT -->

### AI Tutor answers (saved, offline)

| Question (app copy) | Answer (verbatim) | Source |
| --- | --- | --- |
| What is the reproductive system? | The reproductive system is a group of organs that allows human beings to reproduce. It includes different organs in males and females, and each organ has a specific function. | Introduction, paragraph 3 |
| What do the testes do? | The testes produce sperm cells and the hormone testosterone. | A. Testes (Testicles), Remember line |
| What do the ovaries do? | The ovaries produce egg cells and female reproductive hormones. | A. Ovaries, Remember line |
| What is fertilization? | Fertilization is the process in which a sperm cell joins with an egg cell. | B. Fertilization, paragraph 1 |
| What is puberty? | Puberty is the stage when a child's body begins to change and develop into an adult body. These changes happen because of hormones produced by the body. | Changes in the Reproductive System During Puberty, paragraph 1 |
| What is menstruation? | Menstruation, commonly called a period, is a natural process that happens as part of the female reproductive cycle. | C. Menstruation, paragraph 1 |
| How can I keep my reproductive system healthy? | By practicing proper personal hygiene, eating nutritious foods, exercising regularly, getting enough sleep, and respecting personal boundaries, we can help maintain a healthy reproductive system. | Summary of the Lesson, bullet 4 |

The matcher scores typed text against the saved question wording only. Checked in the tests
(against all saved answers, i.e. as it will behave once published): "what is the reproductive
system", "testes", "ovaries", "fertilization", "what is puberty", "period menstruation" and
"healthy reproductive system" find these answers, and "what does the heart do" and "healthy
muscles" still find their own topics. Typing the singular "testis" does **not** match "What do the
testes do?" (the matcher's plural rule; open item 10). While hidden, the pupil-visible matcher
returns none of these answers (tested, and seen on the tablet: "what do the testes do" and "what is
puberty" got "I don't have that one saved yet.").

No general (topic-less) answer is about this topic ("What does the heart do?" and "What does our
brain do?" are the only two), so none was replaced.

### Quiz source and corrections (2026-12-27)

All 20 questions come from the client's `Reproductive quiz.docx`
(`design/client-feedback/2026-12-27-questions/`, with a readable `.md` copy) in the same order.
They replace the earlier 5-question quiz. `scripts/content/client_quiz.py` imports them and checks
every answer key against its option and its "Correct." explanation. Missing final full stops were
added. Notes elsewhere in this document about a 5-item quiz, and their Q1–Q5 numbers, describe the
earlier version.

No content corrections were needed.

## Illustrations

| Asset | Source |
| --- | --- |
| `assets/images/reproductive.png` (lesson, Lessons row, Home, Progress, once published) | Rendered from the app's own `reproductive-system.glb` with `scripts/artwork/render-organ.html?m=reproductive-system.glb&a=90&crop=0&fit=0.62`: a **side (sagittal) view** (front of the body to the right), transparent, 800 × 800, chosen because it reads like a clinical diagram. Same licence and credit as the model |
| `assets/ar-cards/renders/reproductive.png` | The same render, kept as the input for a future card. **No card is built** while the topic is hidden; `assets/ar-cards/card_*.png` and `docs/ar-cards/body-explorer-ar-cards.pdf` are unchanged |

The DOCX figures (overview, functions, male and female parts, sperm and egg cells, fertilization,
stages of development, flow, puberty changes in boys and girls, menstrual cycle) are not shipped:
rights unverified, and the brief asks for teacher-reviewed clinical diagrams. Several are cartoon
or AI-style illustrations of children, which need the teacher's judgement before any use.

## 3D model — `assets/models/reproductive-system.glb`

| | |
| --- | --- |
| Source | **BodyParts3D 4.0**, `isa_BP3D_4.0_obj_99.zip` (the "is_a" OBJ set, same release and frame as part_of; https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/), file ids from `isa_element_parts.txt`. Downloaded on 2026-12-12, kept outside the repo. No 3.0 files (3.0 has none of these organs) |
| Licence | **CC BY-SA 2.1 Japan**: https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en |
| Required credit | "BodyParts3D, © The Database Center for Life Science licensed under CC Attribution-Share Alike 2.1 Japan". Shown under the model as "3D model: BodyParts3D © DBCLS, CC BY-SA 2.1 JP" (`modelCredit`) and stored in the GLB `asset.copyright` |
| Redistribution | Allowed, including commercially, with attribution. The GLB is an adaptation and stays CC BY-SA 2.1 JP |
| Why this route | As for C1–C5: no free tool in the session can generate 3-D meshes, so a freely licensed anatomical mesh was used |
| Build | `node scripts/build-bp3d-model.mjs reproductive <isa_BP3D_4.0_obj_99> <isa_element_parts.txt>`, then `node scripts/build-model-meta.mjs`. Part list: `scripts/models/reproductive.mjs` |
| Scope | **Isolated male organs only**: testes, epididymis, urethra, penis (corpus cavernosum, corpus spongiosum, glans), seminal vesicles, prostate, plus a pale, unlabelled urinary bladder (where the urethra starts). **No body, skin, bones, vessels or hair** (the dorsal penile and testicular vessels and the pubic-hair file are left out on purpose) |
| What BodyParts3D lacks | **No female reproductive organs at all** (it is built from one adult male), **no sperm duct (vas deferens)** and **no scrotum** mesh. So the brief's second, female view can't be built from this source, and "Sperm Duct" and "Scrotum" have no node or label |
| Geometry | Y-up, metres, origin at the bounding-box centre, anterior faces +Z. 8 nodes (6 labelled + bladder + root), **5,796 triangles, 109 KB**, no textures (flat PBR colours), no compression. About 7 × 15 × 14 cm |
| Triangle budget | All source triangles are kept (no simplification): bladder 226, testes 422, epididymis 314, urethra 440, penis 3,222, seminal vesicles 730, prostate 442. The source meshes are coarse, so the testes and bladder look slightly faceted |
| Known gaps | The urethra lies inside the prostate and penis, so only its label shows. From the front the prostate and seminal vesicles are hidden behind the penis; they show from the side and back. The default viewer pose is the front view, which puts the penis in front of the other organs (open item 5) |

### Part-to-node mapping

| Visible label | GLB node | BodyParts3D 4.0 files (FMA concept) | Files |
| --- | --- | --- | --- |
| Testes | `testes` | FJ3142 / FJ3138 right / left testis (FMA7211 / 7212) | 2 |
| Epididymis | `epididymis` | FJ3141 / FJ3136 right / left epididymis (FMA18256 / 18257) | 2 |
| Urethra | `urethra` | FJ3148 urethra (FMA19667) | 1 |
| Penis | `penis` | FJ3132 corpus cavernosum of penis (FMA19618); FJ3133 corpus spongiosum of penis (FMA19617); FJ3134 glans penis (FMA18247) | 3 |
| Seminal vesicles | `seminal_vesicles` | FJ3143 / FJ3137 right / left seminal vesicle (FMA19387 / 19388) | 2 |
| Prostate gland | `prostate_gland` | FJ3139 prostate (FMA9600) | 1 |
| _(no label)_ | `urinary_bladder` | FJ3149 urinary bladder (FMA15900) | 1 |

`nodeAliases.ts` stays empty: node names equal the `content.json` names. Paired organs are anchored
with `anchor: { near }` (BodyParts3D mm): testes on the right testis (−21, −160, 704), epididymis on
the left (18, −150, 714), seminal vesicles on the right (−20, −66, 805); the prostate at (0, −90,
782); the urethra lower down its course (0, −140, 740), so its label doesn't sit on the prostate's;
the penis at its front-most surface (`front`).

### Model validation

Automated checks (pass, `c6Content.test.ts`): every labelled part's node exists in the GLB and in
`modelMeta.json`; the bladder node is present but not a labelled part; **the GLB holds no other
nodes** (isolated organs only); within budget (≤ 40k triangles, ≤ 3 MB); orientation holds (bladder
above prostate above testes; seminal vesicles behind the bladder; penis in front of the prostate;
testes and seminal vesicle labels on the body's right, epididymis on the left).
`build-model-meta.mjs --check` passes.

Headless render check (Edge, SwiftShader, `render-organ.html`): front, 15° and side (90°) views show
the bladder above the prostate, the seminal vesicles behind the bladder, the penis running forward
and down from below the prostate, and the two testes with the epididymis on top of each.

**Anatomy sign-off: pending.** The reviewer should confirm part identity, orientation, relative
positions and label accuracy, and the teacher should decide whether the model is suitable at all
(open item 5).

## Build

No installable or pilot APK was built for C6 and the version was not changed
(`android/app/build.gradle` still `1.3-c2-respiratory`, versionCode 5), as the owner asked.
Two temporary x86_64 release builds (JS bundled, no Metro) were installed with `adb install -r` on
emulators only and not kept: the **pupil build** (the commit's content: Reproductive hidden), and a
**preview build** with `TEACHER_APPROVED = True` applied to a scratch copy for the build only (the
committed `content.json` was restored and checked: `pendingApproval` still holds `reproductive`,
`contentVersion` doesn't). The emulators were left on the pupil build. Note: Gradle reused the
cached JS bundle for the first preview attempt; deleting
`android/app/build/generated/assets/react/release` forced a fresh bundle.

| | |
| --- | --- |
| Migration | None needed. `reproductive` is a new id; no pupil can have progress or quiz attempts for it. Brain and Kidneys records are untouched |
| Developer preview | There is no in-app switch to preview a hidden topic (none was added, to keep the hidden path simple). To preview it, build locally with `TEACHER_APPROVED = True` and don't commit the result |

## Test results

Run on 2026-12-12 from the working tree that becomes the C6 commit.

### Project checks

| | |
| --- | --- |
| `npx tsc --noEmit` | ✅ 0 errors |
| `npm run lint` | ✅ 0 problems |
| `npm test -- --runInBand` | ✅ 23 suites, 283 tests (281 at the C6 commit; +2 in the lesson-pane follow-up). New: C6 content integrity (hidden from Lessons, Continue, Progress, AR cards, badges and the tutor; Kidneys slot and saved records; version; sections, table and flow lists; isolated-organ GLB nodes, metadata, budget, orientation; picture; quiz answer mapping and lesson coverage); tutor matcher cases for Reproductive. Existing "five published topics" expectations unchanged |
| Verbatim check vs DOCX | ✅ 245/253 exact; 2 table rows verbatim per cell; 6 flow lines transcribed from a picture (reviewer to check) |

### Device: Android emulators (not a physical device)

**Pupil build** (Reproductive hidden), **airplane mode on**, installed over the existing build with
its pupils.

| # | Check | Result |
| --- | --- | --- |
| 1 | Tablet `AR_Tablet_10` landscape: Home Continue shows Circulatory System (the pupil's unfinished topic); no Reproductive anywhere on Home | ✅ |
| 2 | Lessons lists five topics (Circulatory, Respiratory, Digestive, Skeletal, Muscular) and ends at Muscular; no Reproductive, Brain or Kidneys | ✅ |
| 3 | Progress lists the same five topics | ✅ |
| 4 | Achievements: five "Expert" badges (Circulatory → Muscular), no "Reproductive Expert"; AR Adventurer shown | ✅ |
| 5 | Quiz tab opens "Circulatory system quiz" (the active topic) | ✅ |
| 6 | AI Tutor: no Reproductive chips; typing "what do the testes do" and "what is puberty" → "I don't have that one saved yet." | ✅ |
| 7 | AR & 3D on x86_64: "AR isn't ready on this device yet." → Open 3D viewer (Circulatory) | ✅ |
| 8 | C4/C5 smoke: Skeletal and Muscular section 1 open; their 3D viewers load with labels (Skull, Rib cage, Vertebral column; Biceps, Triceps, Diaphragm) and the credit | ✅ |
| 9 | Phone `Medium_Phone_API_37.0` (412 dp) at **1.3× font**: Lessons lists the same five topics and ends at Muscular, reflowing without clipping | ✅ |

**Preview build** (topic flipped to published for the build only):

| # | Check | Result |
| --- | --- | --- |
| 10 | Tablet: Lessons lists Reproductive system sixth with its picture, blurb, 0/4 sections and the four section titles | ✅ |
| 11 | Sections 1 → 4 readable via **Next section**; section 4 ends with the Remember keyword box, **Take the quiz** and **Back to lessons**; Lessons showed 3/4 before section 4 | ✅ |
| 12 | First run: the tablet side pane showed the (male) model picture and Open 3D viewer beside every section, including section 2 (female parts). **Fixed in the follow-up** (`lessonModel: "flagged"`); rechecked in a new preview build: tablet landscape section 1 keeps the picture pane, sections 2 and 3 are one centred column with the step bars and no picture, **Next section** works from it; tablet portrait section 3 the same; phone section 1 keeps the picture, section 2 has none; Muscular section 2 (no `showModel`) still shows its picture, credit and viewer button | ✅ |
| 13 | 3D viewer: model loads; six chips (Testes, Epididymis, Urethra, Penis, Seminal vesicles, Prostate gland), all complete on the tablet; info card; three label pills; both stats (5 functions of the reproductive system; ≈9 months of pregnancy); credit | ✅ |
| 14 | Quiz: "Reproductive system quiz", 5 items; Q1 wrong on purpose → NOT QUITE; Q2–Q5 CORRECT with their feedback; Results 4/5, "Strong work on the reproductive system." | ✅ |
| 15 | Phone at 1.3×: viewer chips all complete (two per row); the "Prostate gland" label pill fits on one line (no truncation, unlike C5's "Intercostal mus…"); stats reflow | ✅ |
| 16 | Front view: the prostate label dot sits on the penis (the prostate is behind it), and the urethra label points inside the organs | ⚠️ open item 5 |
| 17 | Lesson picture accessibility label would read "3D model of the reproductive" (C5 item 11, shared) | ⚠️ open item 9 |

Font scale set back to 1.0, both emulators reinstalled with the pupil build, then stopped. Not
checked: TalkBack, dark mode for this topic, a physical device, AR (no card).

## Owner test walkthrough

Lessons → Reproductive system: open sections 1 and 2, **Open 3D viewer** on each, and switch
Male / Female. With an ARCore phone, scan both cards. Please send the teacher's decision on open
items 3 and 5.

## Open items and blockers

| # | Item | Type | Owner / next step |
| --- | --- | --- | --- |
| 1 | ~~Teacher approval to show the topic to pupils~~ **Relayed by the owner 2026-12-21** | Done | Keep a written approval if the school needs one |
| 2 | **Science/clinical review** of the lesson excerpts, part descriptions, quiz selection and model | **Blocked: reviewer not designated** | Client to name the reviewer |
| 3 | **Flow of Human Reproduction transcribed from a picture**: check the 6 lines against `word/media/image20.jpeg`; confirm the "Important:" box placement | Pending | Reviewer / content author |
| 4 | ~~Female 3D view missing~~ **Done 2026-12-21** (Human Reference Atlas). No vagina, sperm duct or scrotum mesh, so those have no label | Done | Reviewer to check the model |
| 5 | **Model suitability (teacher judgement):** isolated male organs including the penis; skin-like colours; default front view puts the penis in front (a side default view would read more like a clinical diagram, but needs a shared viewer option) | Teacher decision | Teacher; then adjust colours, pose or scope |
| 6 | ~~Tablet lesson side pane showed the male model beside every section~~ **Done** (follow-up): Reproductive shows the picture pane only beside section 1; other topics unchanged | Done | — |
| 7 | DOCX figures not shipped: rights unknown, and several show cartoon children; the brief asks for teacher-reviewed clinical diagrams for both sets of structures | Pending rights / teacher decision | Client to supply cleared clinical diagrams |
| 8 | Source issues: "2. Scrotum" lettering; "glands" vs "organs"; items 2, 8, 19, 20 feedback problems (see above) | For the content author | Fix in the DOCX |
| 9 | ~~Shared UI (C5 items 10–11)~~ **Fixed 2026-12-20**, see C5 | Done | — |
| 10 | Tutor matcher: the singular "testis" does not match "What do the testes do?" | Tutor, shared | Matcher plural rule, if wanted |
| 11 | ~~"Full Explorer" counts the hidden Brain and Kidneys, so it can't be earned~~ **Fixed 2026-12-20**: it counts published topics only, and stays hidden until six are published, so it appears when Reproductive is approved | Done | — |
| 12 | ~~AR card for Reproductive~~ **Done 2026-12-21**: male and female cards; print page 2 of the PDF | Done | School prints them |
| 13 | Physical device run, TalkBack, physical tablet | Blocked: no device | As for C1–C5 |
| 14 | No pilot APK for C6 | By owner request | Build on request |
| 15 | Owner OK before the next task (videos, then interactive games) | **Waiting** | Owner |
