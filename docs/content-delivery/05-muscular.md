# C5 — Muscular System delivery

| | |
| --- | --- |
| **Status** | **Pending review**: content, model and device checks are waiting on reviewer, owner and physical-device sign-off (see [Open items](#open-items-and-blockers)) |
| Phase / runtime ID | C5 · `muscular` (new topic) · content version `muscular:c5` |
| Source | `docs/AR CONTENTS/Muscular System.docx` (local, git-ignored) |
| Topic brief | [content-topics/05-muscular.md](../content-topics/05-muscular.md) |
| Pilot build | **None built for C5** (the owner asked for no installable APK unless requested). Testing used a temporary x86_64 release build on emulators only. Latest pilot remains `1.3-c2-respiratory` (versionCode 5) |
| Started | 2026-12-12, on the owner's go-ahead to start C5 (C1–C4 device and reviewer checks stay open) |
| Science / clinical reviewer | _Not yet assigned; approval and date pending_ |
| Owner approval to start C6 | **Given 2026-12-12** (C1–C5 device and reviewer checks stay open). C6 Reproductive is built but hidden: [06-reproductive.md](06-reproductive.md) |

## Competency (from the source)

> **Competency:** Describe the major parts and functions of the muscular system and explain how
> muscles work through contraction and relaxation to produce body movements.

The module lists no numbered learning objectives, only this competency. Coverage: major parts →
section 2 (three types), the 3D model and quiz Q2; functions → section 1 and Q1; contraction and
relaxation → section 3, Q3 and Q4; producing body movement → sections 3–4; healthy habits →
section 4 and Q5.

Curriculum or grade alignment has **not** been confirmed with a teacher reviewer, so the app
makes no curriculum claim.

## Catalog change (Muscular in Brain's slot)

Muscular is a **new** topic: there was no `muscular` organ, sections, quiz or GLB before C5.

| What | Before C5 | After C5 |
| --- | --- | --- |
| `OrganId` (`src/data/content.ts`) | heart, lungs, digestive, brain, kidneys, skeleton | + `muscular` |
| `content.json` → `organs` order | heart, lungs, digestive, brain, kidneys, skeleton | heart, lungs, digestive, brain, kidneys, skeleton, **muscular** |
| Published (`contentVersion`), so shown to pupils | heart `c1`, lungs `c2`, digestive `c3`, skeleton `c4` | + muscular `c5` |
| Lessons, Home Continue, Progress, AR scanner list (all use `getPublishedOrgans()`) | Circulatory, Respiratory, Digestive, Skeletal | Circulatory, Respiratory, Digestive, Skeletal, **Muscular** |
| Brain / Kidneys | hidden placeholders | **unchanged**: same ids, organ entries, placeholder GLBs and `demoProgress` keys, still no `contentVersion`; any saved rows stay under `brain` / `kidneys` |
| `demoProgress` | heart 3, lungs 1, digestive 0, brain 0, kidneys 0, skeleton 0 | + muscular 0 (dev seed only; not read by the app) |
| `modelAssets.ts` | 6 GLBs | + `muscular-system.glb` |
| `organImages.ts`, `AR_CARDS`, `cardImages.ts` | 4 topics | + muscular / `card_muscular` |

Muscular takes the visible slot Brain held in the original six-topic catalog
(docs/08-content-update.md). It is listed **fifth, after Skeletal**, so the published order follows
the module order C1–C6 and Skeletal keeps its fourth place. Nothing else moved.

Checked, and needing no code change because they already follow the published catalog:
routes (`Lesson`, `Viewer`, `Quiz`, `ARScan`, `Activity` take an `OrganId`, which now includes
`muscular`); the active system (`ActiveOrganProvider` still starts at `heart`; Home switches it to
the first unfinished published topic); badges (the per-topic "{topic} Expert" rule adds
**Muscular Expert**; "AR Adventurer" needs 3 topics, unchanged); progress totals (`totalLessons` 4 =
section count; `getOrganProgressList` covers published organs only). The AI Tutor shows Muscular
answers because the topic is published.

**Unsourced tutor answers:** none of the general (topic-less) answers is about muscles ("What
does the heart do?" and "What does our brain do?" are the only two), so none was replaced; six
sourced Muscular answers were added (below). The "What does our brain do?" answer stays: it is not
tied to the hidden Brain topic.

## Pupil flow as built

Muscular uses the same screens as the earlier topics (`docs/02-screens.md`); nothing in the flow
is topic-specific.

1. **Lessons** lists Muscular system fifth, with its picture, blurb and learning path
   (4 sections, then Quiz).
2. **Lesson (4 sections).** Step bars and "Section n of 4". Sections 1 and 3 set **Open 3D
   viewer** (`showModel`): section 1 names the diaphragm, the muscles between the ribs and the
   abdominal muscles, and section 3 the biceps and triceps. On tablets every section shows the
   picture and the viewer button in the side pane, as for the other topics.
3. **Three muscle types without the model.** Section 2 describes skeletal, smooth and cardiac
   muscle with their Notes, then shows the source's comparison picture as a list, so quiz Q2 can
   be answered from the reader alone. The model shows skeletal muscles only.
4. **Bend and straighten without a diagram.** Section 3 gives the source's bending (flexion) and
   straightening (extension) steps; the biceps and triceps can be picked in the 3D viewer. No
   two-state diagram or pose change is shipped (the brief makes it optional; DOCX Figure 4 is not
   cleared, and the model has one pose).
5. **Section 4** ends with **Take the quiz** and **Back to lessons**; either records completion
   once.
6. **Quiz** (5 items) → **Results** with review and retry.
7. **3D Viewer / AR.** The 3D viewer shows `muscular-system.glb` with five labelled, pickable
   muscles on a pale skeleton. The AR Scanner recognises the new Muscular card
   (`card_muscular`); devices without ARCore get the 3D viewer instead.
8. **Achievements:** "Muscular Expert" is earned by finishing the four sections.
9. **AI Tutor:** six saved Muscular answers (below).

## Learner-facing content

The block below is generated from `data/content.json` by
`python -I scripts/content/render_delivery.py data/content.json muscular docs/content-delivery/05-muscular.md`.
The JSON itself is produced by `scripts/content/c5_muscular.py`, which also documents the
formatting-only edits. Do not hand-edit this block.

**Verbatim check** (scratch script reading `word/document.xml` directly, whitespace collapsed):
of 135 learner-facing strings (blurb, part descriptions, section titles, body lines, keyword
boxes, quiz stems/options/feedback, tutor answers), **129 are in the DOCX text exactly** (78 as
whole paragraphs, 51 inside a longer paragraph, such as a function sentence after its bold label
or feedback after "Option – Correct."). **2** are quiz stems that Word splits over two lines
(items 7 and 9); each half is verbatim. The other **4** are the comparison list, transcribed from a
picture (below). No wording was changed.

**Formatting-only edits:**
- Word's auto-numbered lists are shown as bullets without their numbers: the seven functions
  ("Body Movement. Muscles help us…"), the bending and straightening steps and the seven healthy
  habits. The three numbered muscle-type paragraphs are shown as plain paragraphs, each followed by
  its Note.
- **Comparison of the Three Types of Muscles** is a picture in the DOCX (`word/media/image9.jpeg`,
  titled "The Three Types of Muscles"), not a Word table. Its text is **transcribed by eye** and
  shown as a list under the Word heading: the header row "Type of Muscle – Location – Main Function
  – Control" as the lead line, then one bullet per row, e.g. "Skeletal Muscle – Attached to bones –
  Helps the body move, walk, run, and jump. – Voluntary". **The reviewer must check these 4 lines
  against the picture**; the picture itself is not shipped (rights unverified).
- Option letters, question numbers and the "Option text – Correct." / "Incorrect." prefixes of the
  feedback are dropped, as in C1–C4.
- Word layout artifacts dropped: figure captions that Word runs into the next paragraph ("Figure 1.
  Sample Photo of Skeletal Muscle" into item 1, "Figure 5. Flow of Muscle Movement" into "For
  example, when you bend your arm…"); headings that appear twice in the XML (once per drawing
  fallback); leading tabs and spaces; a trailing space after "How Body Movement Happens?" and a
  leading space before "Eat Healthy Foods.".
- Missing final periods are **kept as written** (the "Note:" lines).

**Selections (for the reviewer):**
- Section 3: the sentence "The figure shows how the brain and muscles work together to produce
  body movement." is left out, because Figure 5 is not shipped; the rest of that paragraph and its
  three bullets are kept.
- The two Remember lines (Types of Muscles; How Muscles Work) are the keyword cards of sections 2
  and 3 and are not repeated in the body. Sections 1 and 4 have no Remember line in the source, so
  they have no keyword card.
- The Competency, the "Welcome learners!" module introduction and the References are not shown
  (as in C1–C4).
- Sections follow the brief and the DOCX order; nothing was moved.

**Suspected source errors and gaps (shipped verbatim, for the reviewer):**
- Grammatical number varies between "the biceps pull" / "the biceps relax" and "the biceps
  contracts" / "the triceps pulls" (steps A and B, the Figure 5 paragraph). Shipped as written.
- "Striated" and "Nonstriated" in the three Notes are not explained anywhere in the module, and
  the capital "N" in "Involuntary and Nonstriated" differs from the other two Notes.
- Function item 3 says the abdominal muscles "support and protect internal organs such as the
  stomach and intestines"; the Summary says muscles "protect internal organs". Consistent; noted
  only.
- The comparison picture's title ("The Three Types of Muscles") differs from the Word heading
  ("Comparison of the Three Types of Muscles"); the Word heading is used.
- Assessment items not used: **item 4**'s feedback (d) is about "Biceps muscle" but option D is
  "Stomach muscle"; **item 5**'s feedback is in the order A, C, B, D (Skeletal, Cardiac, Biceps,
  Smooth) while the options read A Skeletal, B Biceps, C Cardiac, D Smooth in the two-column
  layout; item 5's correct feedback, item 13's (c) and (d), item 16's (d) end without a period, and
  item 13's (d) stops mid-sentence ("…produced by contracting"); item 11 relies on "tendons"
  transferring force, which the lesson states only as "Muscles are connected to bones through
  strong bands of connective tissue called tendons."; item 15 (stomach muscles mixing food with
  digestive juices) and item 10's "Peristalsis" go beyond the lesson text.
- Item 7 option C reads "…while the biceps relaxes." but its feedback line repeats it as "…while
  the biceps relax"; the displayed option keeps the option text.

**Not from the source (app UI copy, pending teacher review):** the stat labels "muscles" (with the
value "600+" for "more than 600") and "major types of muscles"; the part labels "Biceps",
"Triceps", "Diaphragm", "Intercostal muscles" (the Summary's term; Function item 5 says "muscles
between the ribs") and "Abdominal muscles", which are the source's terms; the tutor question
wording; and the shared buttons and results notes listed in the C1 document.

<!-- BEGIN GENERATED CONTENT -->

### Topic card (Lessons row and Organ detail)

| Field | Text shown | Source |
| --- | --- | --- |
| Name | Muscular system | Module title |
| Lesson title | Muscular System | Module title |
| Blurb | The muscular system is one of the major systems of the human body. It is made up of more than 600 muscles that work together with the skeletal system and other body systems. | Introduction, paragraph 1 |
| Stat | **600+** muscles | Muscular System.docx › Introduction, paragraph 1: “It is made up of more than 600 muscles that work together with the skeletal system and other body systems.” (“600+” is the stat tile's short form of “more than 600”) |
| Stat | **3** major types of muscles | Muscular System.docx › Types of Muscles: “There are three major types of muscles in the human body: skeletal muscles, smooth muscles, and cardiac muscles.” |

### Lesson sections (screen order)

#### Section 1 of 4 — Introduction

*Source:* Muscular System.docx › Introduction (paragraphs 1–2); Function (intro and items 1–7). The source has no Remember line here, so there is no keyword card. The Competency is not shown (as in C1–C4).

> The muscular system is one of the major systems of the human body. It is made up of more than 600 muscles that work together with the skeletal system and other body systems. Muscles allow the body to move, maintain posture, support body parts, and perform important activities such as walking, running, jumping, lifting, and breathing. They also help protect some internal organs and produce heat that keeps the body warm. Without muscles, the body would not be able to perform its daily movements and activities.
>
> Muscles are made up of special tissues that can contract and relax. Contraction happens when a muscle becomes shorter and produces force, while relaxation happens when it returns to a resting state. These actions allow different body parts to move in a controlled manner. Muscles are connected to bones through strong bands of connective tissue called tendons. When muscles contract, they pull on the bones and help produce movement.
>
> **Function**
>
> The muscular system performs several important functions that help the body work properly.
> • Body Movement. Muscles help us perform different movements, such as walking, running, jumping, swimming, writing, and playing. They work with bones and joints to make these movements possible.
> • Maintaining Body Posture. Muscles help keep our bodies upright when standing, sitting, and walking. They also help us maintain balance.
> • Supporting and Protecting Internal Organs. Some muscles, especially the abdominal muscles, help support and protect internal organs such as the stomach and intestines.
> • Producing Body Heat. When muscles contract during movement or exercise, they produce heat. This helps maintain the normal temperature of the body.
> • Helping in Breathing. The diaphragm and muscles between the ribs help the lungs expand and contract, allowing air to enter and leave the body.
> • Helping in Digestion. Smooth muscles in the stomach and intestines contract and relax to move food through the digestive system.
> • Pumping Blood. The cardiac muscle found in the heart contracts and relaxes continuously to pump blood throughout the body.

Keyword card: none (no matching source box).

Shows an **Open 3D viewer** button.

Figure: none shipped (see Illustrations).

#### Section 2 of 4 — Types of Muscles

*Source:* Muscular System.docx › Types of Muscles (intro; items 1–3 with their Notes; Figures 1–3, Sample Photos of Skeletal, Smooth and Cardiac Muscle, not shipped: rights unverified); Comparison of the Three Types of Muscles (a picture in the DOCX, word/media/image9.jpeg, transcribed as a list) and its Remember line (keyword card).

> There are three major types of muscles in the human body: skeletal muscles, smooth muscles, and cardiac muscles. Each type has a different structure, location, and function.
>
> Skeletal muscles are attached to bones and are mainly responsible for voluntary movements. Voluntary movements are actions that a person can consciously control, such as raising an arm, bending a knee, walking, and writing. Skeletal muscles often work in pairs because they can pull but cannot push bones. For example, the biceps and triceps work together to bend and straighten the elbow.
>
> Note: Voluntary and striated
>
> Smooth muscles are found in the walls of internal organs, such as the stomach, intestines, and blood vessels. These muscles work automatically and involuntarily. They help move food through the digestive tract and regulate the movement of substances within different organs. For example, smooth muscles in the intestines contract and relax to move digested food along the digestive system.
>
> Note: Involuntary and Nonstriated
>
> Cardiac muscle is found only in the heart. It contracts and relaxes continuously to pump blood throughout the body. Unlike skeletal muscles, cardiac muscles work involuntarily, meaning they function without conscious control. Their continuous activity helps deliver oxygen and nutrients to different parts of the body.
>
> Note: Involuntary and striated
>
> **Comparison of the Three Types of Muscles**
>
> Type of Muscle – Location – Main Function – Control
> • Skeletal Muscle – Attached to bones – Helps the body move, walk, run, and jump. – Voluntary
> • Smooth Muscle – Walls of internal organs, such as the stomach and intestines – Moves food and other substances inside the organs. – Involuntary
> • Cardiac Muscle – Heart – Pumps blood throughout the body. – Involuntary

Keyword card — **Remember**:

> Skeletal muscles help us move, smooth muscles help internal organs work, and cardiac muscles keep the blood flowing.

Figure: none shipped (see Illustrations).

#### Section 3 of 4 — How Muscles Work: Contraction and Relaxation

*Source:* Muscular System.docx › How Muscles Work: Contraction and Relaxation (intro and two bullets; Example: How the Biceps and Triceps Work; A. Bending the Arm (Flexion) steps 1–5; B. Straightening the Arm (Extension) steps 1–5; the Figure 5 paragraph without its first sentence, “The figure shows how the brain and muscles work together to produce body movement.”, and its three bullets; the paragraph after them, without the Figure 5 caption Word runs into it) and its Remember line (keyword card). Figures 4–5 (arm movement; flow of muscle movement) not shipped: rights unverified; the 3D model shows the biceps and triceps.

> Muscles work through two important actions: contraction and relaxation.
> • Contraction happens when a muscle tightens and produces force.
> • Relaxation happens when a muscle releases tension and returns toward its resting position.
>
> Muscles work with bones, joints, and tendons to produce movement. Most skeletal muscles work in pairs because muscles can pull bones but cannot push them.
>
> **Example: How the Biceps and Triceps Work**
>
> The biceps and triceps are two muscles found in the upper arm. They work together to bend and straighten the elbow.
>
> **A. Bending the Arm (Flexion)**
>
> When you bend your arm to bring your hand closer to your shoulder:
> • The brain sends a message through the nerves to the arm muscles.
> • The biceps contracts or tightens.
> • The triceps relaxes.
> • The biceps pull the forearm through the elbow joint.
> • The arm bends.
>
> **B. Straightening the Arm (Extension)**
>
> When you straighten your bent arm:
> • The brain sends another message through the nerves.
> • The triceps contracts.
> • The biceps relax.
> • The triceps pulls the forearm in the opposite direction.
> • The arm straightens.
>
> Every time we move our arms, legs, or other body parts, the brain sends messages through the nerves to tell the muscles what to do.
> • The process begins when the brain sends a message to the muscles through the nerves.
> • Once the muscles receive the message, one muscle contracts or tightens while the other relaxes.
> • The contracting muscle pulls the bones through the tendons, allowing the bones to move at the joints. As a result, body movement occurs.
>
> For example, when you bend your arm, the biceps contracts while the triceps relaxes. When you straighten your arm, the triceps contracts while the biceps relax.

Keyword card — **Remember**:

> The brain sends the message, the nerves carry it, and the muscles work together to move the bones. This process allows us to perform everyday activities such as walking, running, writing, and lifting objects.

Shows an **Open 3D viewer** button.

Figure: none shipped (see Illustrations).

#### Section 4 of 4 — Process of Body Movement

*Source:* Muscular System.docx › Process of Body Movement (intro; How Body Movement Happens? list; walking example); How to Keep the Muscular System Healthy (intro and items 1–7); Summary of the Lesson (four bullets). The source has no Remember line here, so there is no keyword card.

> When we perform activities such as walking, running, or jumping, the muscular system works with the skeletal and nervous systems.
>
> **How Body Movement Happens?**
>
> • The brain decides what movement to perform.
> • The brain sends messages through the nerves.
> • The muscles receive the messages.
> • Some muscles contract while others relax.
> • Contracting muscles pull on the bones through tendons.
> • The bones move at the joints.
> • The body performs the desired movement.
>
> For example, when you walk, the muscles in your legs contract and relax in an organized manner. This allows your legs and feet to move forward and backward.
>
> **How to Keep the Muscular System Healthy**
>
> Our muscles need proper care to remain strong and healthy. Here are some simple ways to take care of them:
> • Exercise Regularly. Walking, running, cycling, swimming, dancing, and playing sports help strengthen muscles.
> • Eat Healthy Foods. Eat nutritious foods such as fish, eggs, chicken, beans, milk, fruits, and vegetables. Protein-rich foods help build and repair muscles.
> • Drink Enough Water. Water helps muscles function properly and prevents dehydration, especially during physical activities.
> • Get Enough Sleep and Rest. Rest allows the muscles to recover after exercise and other activities.
> • Practice Proper Posture. Sit, stand, and walk properly to avoid unnecessary strain on your muscles.
> • Warm Up and Stretch. Perform simple warm-up activities before exercising to prepare your muscles for movement.
> • Avoid Carrying Heavy Objects Improperly. Use correct body movements when lifting or carrying objects to prevent muscle injuries.
>
> **Summary of the Lesson**
>
> • The muscular system is made up of more than 600 muscles that help the body move, maintain posture, protect internal organs, and perform important body processes. The three major types of muscles are skeletal, smooth, and cardiac muscles.
> • Muscles work through contraction and relaxation. Skeletal muscles work with bones, joints, tendons, and the nervous system to produce body movements. Smooth muscles help move food through the digestive system, while cardiac muscles continuously pump blood throughout the body.
> • The muscular system also plays an important role in breathing. The diaphragm and intercostal muscles help the lungs expand and contract so that air can enter and leave the body.
> • By exercising regularly, eating nutritious foods, drinking enough water, maintaining proper posture, and getting sufficient rest, we can keep our muscles strong and healthy.

Keyword card: none (no matching source box).

Figure: none shipped (see Illustrations).

### Part labels (Organ detail chips, 3D viewer labels and info sheet)

| Label | Description shown | GLB node | Source |
| --- | --- | --- | --- |
| Biceps | The biceps pull the forearm through the elbow joint. | `biceps` | Muscular System.docx › How Muscles Work: Contraction and Relaxation › A. Bending the Arm (Flexion), step 4 |
| Triceps | When you straighten your arm, the triceps contracts while the biceps relax. | `triceps` | Muscular System.docx › How Muscles Work: Contraction and Relaxation, paragraph after the Figure 5 list (second sentence; the Figure 5 caption Word runs into it dropped) |
| Diaphragm | The diaphragm and muscles between the ribs help the lungs expand and contract, allowing air to enter and leave the body. | `diaphragm` | Muscular System.docx › Function, item 5 (Helping in Breathing), its sentence |
| Intercostal muscles | The diaphragm and intercostal muscles help the lungs expand and contract so that air can enter and leave the body. | `intercostal_muscles` | Muscular System.docx › Summary of the Lesson, bullet 3 (second sentence). The label is the summary's term; Function item 5 calls them “muscles between the ribs” |
| Abdominal muscles | Some muscles, especially the abdominal muscles, help support and protect internal organs such as the stomach and intestines. | `abdominal_muscles` | Muscular System.docx › Function, item 3 (Supporting and Protecting Internal Organs), its sentence |

### Quiz (20 of the module's 20 assessment items)

#### Q1 — Assessment item 1 (lesson section 1)

> While playing basketball, Miguel jumps to catch the ball. Which body system helps produce the movement by allowing his muscles to pull on his bones?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Digestive system | It breaks down food and absorbs nutrients. |
| B ✅ | Muscular system | Muscles pull on bones to produce movements such as jumping, running, and walking. |
| C | Circulatory system | It transports blood throughout the body. |
| D | Respiratory system | It is responsible for breathing and gas exchange. |

Correct: **B** (index 1). Explanation (`why`, always shown): Muscles pull on bones to produce movements such as jumping, running, and walking.

#### Q2 — Assessment item 2 (lesson section 1)

> Ana is sitting quietly while reading a book. Although she is not moving much, her muscles help keep her body upright. What function of the muscular system is being demonstrated?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Producing body heat | This happens when muscles contract, especially during physical activities. |
| B | Pumping blood | This is the function of cardiac muscle. |
| C ✅ | Maintaining body posture | Muscles help keep the body upright and balanced when sitting or standing. |
| D | Moving food through the stomach | This is performed by smooth muscles. |

Correct: **C** (index 2). Explanation (`why`, always shown): Muscles help keep the body upright and balanced when sitting or standing.

#### Q3 — Assessment item 3 (lesson section 2)

> During a science activity, a learner observes that the muscles in the arm are attached to bones and help the arm move when it is raised. What type of muscle is being described?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Cardiac muscle | It is found only in the heart. |
| B | Smooth muscle | It is found in the walls of internal organs. |
| C ✅ | Skeletal muscle | It is attached to bones and allows the body to perform voluntary movements. |
| D | Internal muscle | This is not one of the three major muscle types discussed in the lesson. |

Correct: **C** (index 2). Explanation (`why`, always shown): It is attached to bones and allows the body to perform voluntary movements.

#### Q4 — Assessment item 4 (lesson section 2)

> Carlo accidentally touches a hot object and quickly pulls his hand away. Which type of muscle is mainly responsible for moving his arm and hand?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Smooth muscle | It controls movements inside internal organs. |
| B | Cardiac muscle | It pumps blood through the heart. |
| C ✅ | Skeletal muscle | It controls the movement of the arms and hands, including pulling the hand away from an object. |
| D | Biceps muscle | Although the biceps are involved in arm movement, it is only one specific skeletal muscle, not a separate major type. |

Correct: **C** (index 2). Explanation (`why`, always shown): It controls the movement of the arms and hands, including pulling the hand away from an object.

#### Q5 — Assessment item 5 (lesson section 2)

> After eating lunch, food moves through the intestines even though the learner is not consciously controlling the movement. Which type of muscle makes this possible?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Skeletal muscle | It mainly controls voluntary body movements. |
| B | Biceps muscle | It helps bend the elbow and is not responsible for moving food. |
| C | Cardiac muscle | It is responsible for pumping blood. |
| D ✅ | Smooth muscle | It contracts and relaxes automatically to move food through the intestines. |

Correct: **D** (index 3). Explanation (`why`, always shown): It contracts and relaxes automatically to move food through the intestines.

#### Q6 — Assessment item 6 (lesson section 2)

> While sleeping, a person's heart continues to beat and pump blood throughout the body. What does this tell us about cardiac muscles?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | They work only when a person exercises. | The heart continues pumping blood even during rest and sleep. |
| B | They can be controlled whenever a person wants. | Cardiac muscles work involuntarily. |
| C ✅ | They work automatically without conscious control. | The heart continuously contracts and relaxes without requiring us to think about it. |
| D | They stop working when a person is asleep. | The heart must continue pumping blood while a person sleeps. |

Correct: **C** (index 2). Explanation (`why`, always shown): The heart continuously contracts and relaxes without requiring us to think about it.

#### Q7 — Assessment item 7 (lesson section 3)

> During a physical activity, a learner bends his arm to bring his hand closer to his shoulder. What happens to the biceps and triceps?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Both muscles relax. | The arm would not produce the required bending movement through this action. |
| B ✅ | The biceps contracts while the triceps relaxes. | The biceps tighten and pull the forearm toward the upper arm. |
| C | The triceps contracts while the biceps relaxes. | This action helps straighten the arm. |
| D | Both muscles contract equally. | The two muscles work in opposite ways during this movement. |

Correct: **B** (index 1). Explanation (`why`, always shown): The biceps tighten and pull the forearm toward the upper arm.

#### Q8 — Assessment item 8 (lesson section 3)

> A learner straightens his arm after bending it. Which action allows this movement to happen?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | The biceps contracts while the triceps relaxes. | This action bends the arm. |
| B | Both muscles stop working. | Muscle activity is needed to produce the movement. |
| C ✅ | The triceps contracts while the biceps relaxes. | The triceps pulls the forearm in the opposite direction, straightening the arm. |
| D | The biceps and triceps both become permanently shortened. | Muscles contract and relax; they do not remain permanently shortened during normal movement. |

Correct: **C** (index 2). Explanation (`why`, always shown): The triceps pulls the forearm in the opposite direction, straightening the arm.

#### Q9 — Assessment item 9 (lesson section 3)

> During a classroom demonstration, the teacher explains that a muscle becomes shorter and tighter to produce force. What is this process called?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A ✅ | Contraction | It occurs when a muscle tightens, becomes shorter, and produces force. |
| B | Relaxation | This happens when a muscle releases tension. |
| C | Digestion | It is the process of breaking down food. |
| D | Circulation | It refers to the movement of blood throughout the body. |

Correct: **A** (index 0). Explanation (`why`, always shown): It occurs when a muscle tightens, becomes shorter, and produces force.

#### Q10 — Assessment item 10 (lesson section 3)

> After bending her arm, Lea slowly returns it to its original position. Her muscle releases tension and returns toward its resting state. What process is taking place?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Contraction | This means the muscle tightens and produces force. |
| B | Inhalation | This means breathing air into the lungs. |
| C ✅ | Relaxation | The muscle releases tension and returns toward its resting position. |
| D | Peristalsis | This is the wave-like movement of smooth muscles that pushes food through the digestive tract. |

Correct: **C** (index 2). Explanation (`why`, always shown): The muscle releases tension and returns toward its resting position.

#### Q11 — Assessment item 11 (lesson section 1)

> A learner asks why muscles are connected to bones by strong bands of tissue. What is the main function of these structures?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | To carry messages from the brain | Nerves carry messages between the brain and muscles. |
| B | To produce blood cells | Tendons do not produce blood cells. |
| C ✅ | To connect muscles to bones and transfer pulling force | Tendons attach muscles to bones so that muscle contraction can produce movement. |
| D | To digest food inside the stomach | Smooth muscles in the stomach help with digestion. |

Correct: **C** (index 2). Explanation (`why`, always shown): Tendons attach muscles to bones so that muscle contraction can produce movement.

#### Q12 — Assessment item 12 (lesson section 4)

> During a movement activity, the brain sends a message to the muscles through the nerves. What should happen next?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | The bones immediately disappear. | Bones remain in place and provide support for movement. |
| B ✅ | The muscles receive the message. | After the nerves carry the message from the brain, the muscles receive instructions to perform an action. |
| C | The tendons produce food. | Tendons connect muscles to bones; they do not produce food. |
| D | The heart stops beating. | The heart continues working independently of this arm movement. |

Correct: **B** (index 1). Explanation (`why`, always shown): After the nerves carry the message from the brain, the muscles receive instructions to perform an action.

#### Q13 — Assessment item 13 (lesson section 4)

> Which sequence correctly describes how body movement happens?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Muscles move → brain sends a message → nerves carry the message → bones move. | Muscle movement cannot correctly begin with the muscles moving before the brain sends a message. |
| B | Nerves carry the message → bones move → brain sends a message → muscles relax. | The bones do not move before the brain sends the message and the muscles receive it. |
| C ✅ | Brain sends a message → nerves carry the message → muscles receive the message → muscles contract and relax → tendons pull bones → movement occurs. | This follows the proper sequence of muscle movement. |
| D | Tendons move first → muscles receive a message → brain sends a message → movement occurs. | Tendons do not initiate movement. They transfer the pulling force produced by contracting muscles. |

Correct: **C** (index 2). Explanation (`why`, always shown): This follows the proper sequence of muscle movement.

#### Q14 — Assessment item 14 (lesson section 1)

> During breathing, the diaphragm and muscles between the ribs help the lungs expand and contract. What is the main purpose of these muscle actions?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | To move food into the stomach | Moving food into the stomach is part of digestion. |
| B ✅ | To help air enter and leave the lungs | The diaphragm and intercostal muscles help the lungs expand and contract during breathing. |
| C | To pump blood through the heart | Pumping blood is the function of cardiac muscle. |
| D | To straighten the arms and legs | Straightening the arms and legs involves skeletal muscles. |

Correct: **B** (index 1). Explanation (`why`, always shown): The diaphragm and intercostal muscles help the lungs expand and contract during breathing.

#### Q15 — Assessment item 15 (lesson section 1)

> After eating, the muscles in the stomach contract and relax to mix food with digestive juices. Which statement best explains the importance of this action?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A ✅ | It helps break down and move food during digestion. | Stomach muscles contract and relax to mix food with digestive juices and help move it through the digestive system. |
| B | It helps the heart pump blood faster. | Pumping blood is performed by the cardiac muscle. |
| C | It allows the bones to become longer. | Muscle contraction does not make bones become longer. |
| D | It helps the lungs receive more air. | The movement of air into and out of the lungs is supported by the diaphragm and intercostal muscles. |

Correct: **A** (index 0). Explanation (`why`, always shown): Stomach muscles contract and relax to mix food with digestive juices and help move it through the digestive system.

#### Q16 — Assessment item 16 (lesson section 1)

> During a race, a learner's body becomes warm after running for several minutes. Which function of the muscular system explains this?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A ✅ | Muscles produce heat when they contract. | Muscle contractions during exercise produce heat, helping maintain normal body temperature. |
| B | Muscles stop working during exercise. | Muscles become active during exercise rather than stopping their work. |
| C | Muscles absorb all the water in the body. | Muscles do not absorb all the water in the body. |
| D | Muscles prevent the heart from beating. | Muscles do not prevent the heart from beating. The heart continues pumping blood during exercise. |

Correct: **A** (index 0). Explanation (`why`, always shown): Muscle contractions during exercise produce heat, helping maintain normal body temperature.

#### Q17 — Assessment item 17 (lesson section 4)

> A learner wants to develop stronger muscles. Which activity is the BEST choice?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Sitting for several hours without moving | Sitting for long periods without movement does not provide enough physical activity to strengthen muscles. |
| B | Avoiding all physical activities | Avoiding physical activity does not help develop strong muscles. |
| C ✅ | Walking, swimming, and playing sports regularly | Regular physical activities help strengthen muscles and improve their ability to work. |
| D | Sleeping throughout the day without exercise | Rest is important, but it should be balanced with regular exercise. |

Correct: **C** (index 2). Explanation (`why`, always shown): Regular physical activities help strengthen muscles and improve their ability to work.

#### Q18 — Assessment item 18 (lesson section 4)

> After playing volleyball, Mark feels tired. His teacher reminds him to eat nutritious food and get enough rest. Why are these important?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | They prevent the muscles from moving again. | Rest does not permanently stop muscles from moving. |
| B ✅ | They help the muscles recover and support their growth and repair. | Nutritious food provides nutrients needed for muscle growth and repair, while rest allows muscles to recover after physical activities. |
| C | They make the bones stop working with the muscles. | Bones and muscles continue working together to produce movement. |
| D | They remove the need for physical activity. | Eating healthy food and resting do not replace the need for regular physical activity. |

Correct: **B** (index 1). Explanation (`why`, always shown): Nutritious food provides nutrients needed for muscle growth and repair, while rest allows muscles to recover after physical activities.

#### Q19 — Assessment item 19 (lesson section 4)

> During a health lesson, the teacher asks the class how to prevent unnecessary muscle strain when carrying school bags or other objects. Which practice is the BEST answer?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Carrying objects using only one hand all the time | Carrying objects using only one hand all the time may cause unnecessary strain. |
| B | Lifting objects quickly without checking their weight | Lifting objects without checking their weight may lead to muscle injuries. |
| C ✅ | Maintaining proper posture and using correct body movements | Proper posture and correct body movements help prevent unnecessary muscle strain. |
| D | Carrying objects that are too heavy for the body | Carrying objects that are too heavy may cause muscle injuries. |

Correct: **C** (index 2). Explanation (`why`, always shown): Proper posture and correct body movements help prevent unnecessary muscle strain.

#### Q20 — Assessment item 20 (lesson section 2)

> Two learners are discussing the three types of muscles. One says that all muscles are controlled consciously. The other disagrees. Which statement correctly explains why the second learner is right?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | All muscles stop working when a person sleeps. | Muscles do not all stop working during sleep. The heart and smooth muscles continue performing their functions. |
| B ✅ | Skeletal muscles are voluntary, while smooth and cardiac muscles work involuntarily. | Skeletal muscles are generally controlled consciously, while smooth and cardiac muscles work automatically without conscious control. |
| C | Smooth muscles are attached to bones, while cardiac muscles are found in the arms. | Smooth muscles are found in internal organs, and cardiac muscles are found only in the heart. |
| D | Cardiac muscles can be controlled by simply deciding to stop the heartbeat. | Cardiac muscles work involuntarily and cannot be stopped simply by deciding to stop the heartbeat. |

Correct: **B** (index 1). Explanation (`why`, always shown): Skeletal muscles are generally controlled consciously, while smooth and cardiac muscles work automatically without conscious control.

<!-- END GENERATED CONTENT -->

### AI Tutor answers (saved, offline)

| Question (app copy) | Answer (verbatim) | Source |
| --- | --- | --- |
| What do muscles do? | The muscular system is made up of more than 600 muscles that help the body move, maintain posture, protect internal organs, and perform important body processes. The three major types of muscles are skeletal, smooth, and cardiac muscles. | Summary of the Lesson, bullet 1 |
| What are the three types of muscles? | There are three major types of muscles in the human body: skeletal muscles, smooth muscles, and cardiac muscles. Each type has a different structure, location, and function. | Types of Muscles, intro paragraph |
| What are contraction and relaxation? | Muscles are made up of special tissues that can contract and relax. Contraction happens when a muscle becomes shorter and produces force, while relaxation happens when it returns to a resting state. | Introduction, paragraph 2, first two sentences |
| What do the biceps and triceps do? | The biceps and triceps are two muscles found in the upper arm. They work together to bend and straighten the elbow. | How Muscles Work › Example: How the Biceps and Triceps Work |
| What are tendons? | Muscles are connected to bones through strong bands of connective tissue called tendons. When muscles contract, they pull on the bones and help produce movement. | Introduction, paragraph 2, last two sentences |
| How can I keep my muscles healthy? | By exercising regularly, eating nutritious foods, drinking enough water, maintaining proper posture, and getting sufficient rest, we can keep our muscles strong and healthy. | Summary of the Lesson, bullet 4 |

The matcher scores typed text against the saved question wording only. Checked in the tests:
"what do muscles do", "types of muscles", "what is contraction", "biceps", "triceps", "what is a
tendon" and "healthy muscles" find these answers, while "how do muscles move bones" still finds
the Skeletal answer "How do bones and muscles make us move?".

### Quiz source and corrections (2026-12-27)

All 20 questions come from the client's `Muscular quiz.docx`
(`design/client-feedback/2026-12-27-questions/`, with a readable `.md` copy) in the same order.
They replace the earlier 5-question quiz. `scripts/content/client_quiz.py` imports them and checks
every answer key against its option and its "Correct." explanation. Missing final full stops were
added. Notes elsewhere in this document about a 5-item quiz, and their Q1–Q5 numbers, describe the
earlier version.

Corrected with the owner's approval; **the client still has to confirm:**

| Item | In the Word file | In the app |
| --- | --- | --- |
| 4 | Option D was "Stomach muscle", but its explanation is about the biceps | Option D is "Biceps muscle" |
| 5 | The explanations for B (Biceps) and C (Cardiac) were swapped | Each sits under its own option |
| 13 | The explanation for D stopped at "…produced by contracting" | "…produced by contracting muscles." |

## Illustrations

| Asset | Source |
| --- | --- |
| `assets/images/muscular.png` (lesson, Lessons row, Home, Progress) | Rendered from the app's own `muscular-system.glb` with `scripts/artwork/render-organ.html?m=muscular-system.glb&a=15&crop=0&fit=0.66` (front view turned 15°, transparent, 800 × 800). The extra margin keeps the neck and hands inside the AR card's picture area (a first try at fit 0.6 cut off the top of the neck on the card). Same licence and credit as the model |
| `assets/ar-cards/card_muscular.png` and page 5 of `docs/ar-cards/body-explorer-ar-cards.pdf` | Built by `scripts/build-ar-cards.mjs` from the same render (`assets/ar-cards/renders/muscular.png`). The Circulatory, Respiratory, Digestive and Skeletal cards are unchanged (byte-identical, checked with `cmp`) |

The DOCX figures (sample photos of the three muscle types, the comparison picture, the arm-movement
and flow diagrams) are not shipped: rights unverified.

## 3D model — `assets/models/muscular-system.glb`

| | |
| --- | --- |
| Source | **BodyParts3D 4.0**: `isa_BP3D_4.0_obj_99.zip` (the "is_a" OBJ set) for the muscles and `partof_element_parts.txt` for the bone groups (https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/). Downloaded on 2026-12-12 and kept outside the repo. No 3.0 files are used |
| Why the is_a set | 4.0's part_of set (used for C2–C4) has no biceps, triceps or other arm muscles. The is_a set is the same release: all 1,258 files the two sets share have **identical geometry** (only the header comments differ), so bones and muscles share one frame. It holds every part_of file, so it is passed to the builder as the 4.0 OBJ folder; the shared builder is unchanged |
| Licence | **CC BY-SA 2.1 Japan**: https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en |
| Required credit | "BodyParts3D, © The Database Center for Life Science licensed under CC Attribution-Share Alike 2.1 Japan". Shown under the model as "3D model: BodyParts3D © DBCLS, CC BY-SA 2.1 JP" (`modelCredit`) and stored in the GLB `asset.copyright` |
| Redistribution | Allowed, including commercially, with attribution. The GLB is an adaptation and stays CC BY-SA 2.1 JP |
| Why this route | As for C1–C4: no free tool in the session can generate 3-D meshes, so a freely licensed anatomical mesh was used |
| Build | `node scripts/build-bp3d-model.mjs muscular <isa_BP3D_4.0_obj_99> <partof_element_parts.txt>`, then `node scripts/build-model-meta.mjs`. Part list: `scripts/models/muscular.mjs` |
| Scope | An **upper-body study**: trunk and both arms, no head or legs. It follows the brief's "upper-arm and forearm study with distinct pickable biceps and triceps" and adds the other muscles the lesson names (diaphragm, muscles between the ribs, abdominal muscles), so the triangle budget goes to labelled muscles |
| Skeleton base | **Yes**: a pale, unlabelled `bones` node (rib cage with sternum and costal cartilages, vertebral column, clavicles and scapulae, arm and hand bones, hip bones). It shows where the muscles attach and that the biceps and triceps move the forearm at the elbow. It is not a `content.json` part, so it has no label or chip, and tapping it selects nothing |
| Geometry | Y-up, metres, origin at the bounding-box centre, anterior faces +Z. 6 nodes (5 labelled), **37,466 triangles, 670 KB**, no textures (flat PBR colours), no compression. About 65 × 83 × 23 cm, arms slightly out from the body |
| Triangle budget | About 910k source triangles. Per-part budgets: bones 17,000; biceps 3,200; triceps 3,800; diaphragm 3,000; intercostal muscles 5,500; abdominal muscles 5,000 |
| Known gaps | 4.0 has intercostal muscles for the **body's left side only**, so the right ribs are open (the diaphragm shows through them from the back). 4.0 has **no rectus abdominis, internal oblique or transversus abdominis**, so "Abdominal muscles" is the two external obliques (whose files cover the front of the abdomen) and the linea alba. The diaphragm sits behind the ribs and abdominal wall, so from the front only its label is visible; it shows from the back and side. No other muscles (chest, shoulder, back, forearm) are included, and there is no coccyx (as in C4) |

### Part-to-node mapping

| Visible label | GLB node | BodyParts3D 4.0 files (FMA concept) | Files |
| --- | --- | --- | --- |
| Biceps | `biceps` | FJ1478 / FJ1478M long head of right / left biceps brachii (FMA37686 / 37687); FJ1512 / FJ1512M short head (FMA37684 / 37685) | 4 |
| Triceps | `triceps` | FJ1479 / FJ1479M long head of right / left triceps brachii (FMA37699 / 37700); FJ1477 / FJ1477M lateral head (FMA37697 / 37698); FJ1480 / FJ1480M medial head (FMA37695 / 37696) | 6 |
| Diaphragm | `diaphragm` | FJ3131 diaphragm (FMA13295) | 1 |
| Intercostal muscles | `intercostal_muscles` | FJ1451M external intercostal muscle (FMA9756) and FJ1455M internal intercostal muscle (FMA9757), left side; the innermost intercostals (FJ1454M) lie under them and are left out | 2 |
| Abdominal muscles | `abdominal_muscles` | FJ1452 / FJ1452M right / left external oblique (FMA13336 / 13337); FJ1448 linea alba (FMA11336) | 3 |
| _(no label)_ | `bones` | part_of concepts as in C4: FMA7480 rib cage (with the sternum), FMA13478 vertebral column, FMA24163 + FMA24164 pectoral girdles, FMA24880 + FMA24881 free upper limbs minus the vessels, muscles and flexor retinacula 4.0 files under them (the same exclusion list as `skeleton.mjs`), FMA16582 + FMA16583 hip bones | 155 |

`nodeAliases.ts` stays empty: node names equal the `content.json` names. Every muscle is paired or
spans the midline, so all five labels are anchored with `anchor: { near }` (BodyParts3D mm): biceps
on the right upper arm (−185, −105, 1180); triceps on the back of the right upper arm (−215, −30,
1150); diaphragm on its right dome (−80, −170, 1130); intercostal muscles on the left front ribs
(125, −150, 1180); abdominal muscles on the right external oblique (−70, −215, 920).

The bone groups were listed leaf by leaf in C4; the only additions here are the muscle files above,
each chosen by name from `isa_element_parts.txt`, so no unexpected structure is included.

### Model validation

Automated checks (pass, `c5Content.test.ts`): every labelled part's node exists in the GLB and in
`modelMeta.json`, and the `bones` node is present but not a labelled part; orientation holds
(intercostals and biceps above the diaphragm above the abdominal muscles; biceps in front of
triceps; arm labels outside the trunk; intercostals on the body's left; abdominal muscles in front
of the diaphragm); within budget (≤ 40k triangles, ≤ 3 MB, and more than 20k).
`build-model-meta.mjs --check` passes.

Headless render check (Edge, SwiftShader, `render-organ.html`): front, 15°, side (90°) and back
(180°) views show the trunk skeleton and both arms with hands; the biceps on the front and the
triceps on the back of each upper arm, running from the shoulder to below the elbow; the left
intercostal muscles filling the spaces between the left ribs; the external obliques and linea alba
covering the abdomen; the diaphragm visible through the open right ribs from the back.

**Anatomy sign-off: pending.** The reviewer should confirm part identity, orientation, relative
positions and label accuracy, especially:
- "Abdominal muscles" is the external obliques and linea alba only (no rectus abdominis in 4.0).
- The intercostal muscles are on the left side only.
- The diaphragm is hidden from the front by the ribs and abdominal wall; only its label shows.
- Labels for paired muscles point at one side only (right arm, right abdomen, left ribs).

## Build

No installable or pilot APK was built for C5 and the version was not changed
(`android/app/build.gradle` still `1.3-c2-respiratory`, versionCode 5), as the owner asked. The
emulator checks below used a temporary x86_64 release build (JS bundled, no Metro), installed with
`adb install -r` and not kept.

| | |
| --- | --- |
| Migration | None needed. `muscular` is a new id with no earlier sections or quiz items, so no pupil can have saved progress or quiz attempts for it. Brain and Kidneys records are untouched |

## Test results

Run on 2026-12-12 from the working tree that becomes the C5 commit.

### Project checks

| | |
| --- | --- |
| `npx tsc --noEmit` | ✅ 0 errors |
| `npm run lint` | ✅ 0 problems |
| `npm test -- --runInBand` | ✅ 22 suites, 261 tests. New: C5 content integrity (catalog and Brain slot, GLB nodes, model metadata, budget, orientation, picture and AR card, three-types comparison, arm steps, quiz answer mapping, tutor visibility); tutor matcher cases for Muscular; published-topic expectation in the C4 test |
| Verbatim check vs DOCX | ✅ 129/135 exact; 2 split stems verbatim when joined; 4 comparison lines transcribed from a picture (reviewer to check) |

### Device: Android emulators (not a physical device)

Temporary x86_64 release build (JS bundled, no Metro), **airplane mode on**, installed with
`adb install -r` as an upgrade over the existing C4 build with its pupils. Not kept, not copied to
`dist/`, version unchanged.

| # | Check | Result |
| --- | --- | --- |
| 1 | Tablet `AR_Tablet_10` landscape: upgrade keeps both pupils; Home **Continue** moves from the finished Skeletal topic to Muscular System 0/4 with the new picture | ✅ |
| 2 | Lessons lists five topics in module order (Circulatory, Respiratory, Digestive, Skeletal, Muscular); the Muscular path shows 4 sections (Introduction; Types of Muscles; How Muscles Work: Contraction and Relaxation; Process of Body Movement) and Quiz. Brain and Kidneys are not listed | ✅ |
| 3 | Sections 1 → 4 readable: function bullets, the three types with their Notes, the comparison list, the bending and straightening steps, How Body Movement Happens?, healthy habits, Summary bullets, the two Remember keyword boxes; sections 1 and 4 show no keyword box; credit under the picture | ✅ |
| 4 | **Continue** after leaving section 3 through the 3D viewer reports 2 of 4 done and reopens section 3 (first unfinished) | ✅ |
| 5 | 3D viewer: model loads; five chips; both stat tiles (600+ muscles, 3 major types of muscles); info card shows the selected part's description; three label pills at a time (the shared limit: the selected part first), with Intercostal muscles and Abdominal muscles shown when selected; tapping the abdomen mesh selects "Abdominal muscles"; tapping the unlabelled bones leaves the selection unchanged; drag rotates | ✅ |
| 6 | Section 4 → **Take the quiz** ("Muscular system quiz", 5 items); Q1 wrong on purpose → NOT QUITE with the option's feedback ("This is the function of cardiac muscle.") and the explanation; Q2–Q5 CORRECT; Results 4/5, "Strong work on the muscular system.", review shows "Correct answer: Maintaining body posture"; **Try again** starts a fresh attempt at 1 of 5 | ✅ |
| 7 | Progress shows Muscular system (sections 4/4, best score 4 / 5) after Skeletal; Achievements: **Muscular Expert** earned | ✅ |
| 8 | AI Tutor offline: typing "types of muscles" answers with the saved three-types answer | ✅ |
| 9 | AR & 3D on x86_64: "AR isn't ready on this device yet." → Open 3D viewer, titled Muscular system | ✅ |
| 10 | Dark mode + tablet portrait: 3D viewer, labels, five chips, info card, stats | ✅ |
| 11 | Tablet (landscape and portrait): **C4 item 9 affects Muscular**: the "Abdominal muscles" chip is drawn as "Abdominal" (also when selected). The info card and the label pill show the full name; "Intercostal muscles" fits | ⚠️ open item 10 |
| 12 | Phone `Medium_Phone_API_37.0` (412 dp) at **1.3× font**, upgrade keeps pupils: Lessons row and path, sections 1–3 (section 2's comparison list) reflow without clipping; all five chips complete ("Intercostal muscles" wraps to two lines); stats fit. Font scale set back to 1.0 afterwards | ✅ |
| 13 | Phone at 1.3×, **C3 item 11 affects Muscular**: the one-line label pills truncate the two longest names, "Intercostal mus…" and "Abdominal mus…"; the intercostal pill (right side) covers its own anchor dot and part of the left arm. Biceps, Triceps and Diaphragm fit | ⚠️ open item 10 |
| 14 | Lesson picture's accessibility label reads "3D model of the muscular" (shared `LessonScreen` builds it from the organ id, so Digestive reads "the digestive" too). Not changed in C5 | ⚠️ open item 11 |

Not checked this round: the AR card on a real ARCore device, TalkBack, a physical tablet or phone.

## Owner test walkthrough (≈ 10 minutes)

There is no new APK for C5. To try it, ask for a pilot build, or run it from the repository.

1. Turn on **airplane mode**. **Lessons** → Muscular system (fifth). Read sections 1–4; in
   section 2 compare the three muscle types and the comparison list.
2. In section 3, tap **Open 3D viewer**: rotate to the back, tap a triceps, tap the Biceps chip,
   toggle labels, **Reset**.
3. On section 4 choose **Take the quiz**; get one wrong on purpose, finish, then **Try again**.
4. **Progress** and **Achievements**: Muscular rows and "Muscular Expert".
5. **AI Tutor**: tap "What do the biceps and triceps do?" or type "types of muscles".
6. On an ARCore device, print the updated card PDF (now 5 cards) and point **AR & 3D** at the
   Muscular card.

Please send feedback per step number, plus your device model and Android version.

## Open items and blockers

| # | Item | Type | Owner / next step |
| --- | --- | --- | --- |
| 1 | **Science/clinical review** of the lesson excerpts, part descriptions, quiz selection and model (see the sign-off list above) | **Blocked: reviewer not designated** | Client to name the reviewer |
| 2 | **Comparison list transcribed from a picture**: check the 4 lines against `word/media/image9.jpeg` in the DOCX | Pending | Reviewer / content author |
| 3 | **Teacher review** of the app copy listed above, the four-section grouping, the list layout, the 5-item quiz choice, the catalog order (Muscular after Skeletal) and grade fit | Pending | Teacher reviewer |
| 4 | AR card tracking on an ARCore device | Blocked: no physical device | Owner, with the C1 AR checklist |
| 5 | Physical device run, TalkBack, physical tablet | Blocked: no device | As for C1–C4 |
| 6 | DOCX figures not shipped: rights unknown (the comparison picture and the arm-movement diagram would help sections 2 and 3); no two-state flexion/extension diagram | Pending rights decision | Client to confirm licence or supply cleared art |
| 7 | Model: intercostals on one side; no rectus abdominis; diaphragm hidden from the front; upper body only; one pose | Model | After reviewer feedback; a team-supplied model may replace it |
| 8 | Source issues: "striated"/"Nonstriated" unexplained; biceps/triceps singular/plural; items 4, 5, 13 and 16 feedback problems (see above) | For the content author | Fix in the DOCX |
| 9 | No pilot APK for C5 | By owner request | Build on request |
| 10 | ~~Tablet chip "Abdominal muscles" drawn as "Abdominal"; phone 1.3× pills "Intercostal mus…" and "Abdominal mus…" truncated~~ **Fixed 2026-12-20** in the shared chip and pill. Checked on emulators ("Abdominal muscles" chip on the tablet, "Intercostal muscles" pill on the phone at 1.3×) | Done | — |
| 11 | ~~Lesson picture accessibility label uses the organ id~~ **Fixed 2026-12-20**: it uses the topic name, e.g. "3D model of the muscular system" (Circulatory stays "the heart", which is what its picture shows) | Done | — |
| 12 | Owner approval of C5 before starting C6 (Reproductive, to be built but hidden until a teacher approves it) | **Done 2026-12-12**: the owner approved starting C6 | — |
