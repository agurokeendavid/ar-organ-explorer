# C2 — Respiratory System delivery

| | |
| --- | --- |
| **Status** | **Pending review** — content, model and device checks are waiting on reviewer, owner and physical-device sign-off (see [Open items](#open-items-and-blockers)) |
| Phase / runtime ID | C2 · `lungs` · content version `lungs:c2` |
| Source | `docs/AR CONTENTS/Respiratory System.docx` (local, git-ignored) |
| Topic brief | [content-topics/02-respiratory.md](../content-topics/02-respiratory.md) |
| Pilot build | `ar-organ-explorer-1.3-c2-respiratory.apk` — versionName `1.3-c2-respiratory`, versionCode 5, arm64 only; previous: `1.2-m7-ar` (versionCode 4) |
| Started | 2026-12-12, on the owner's go-ahead to start C2 before the C1 device and reviewer checks (C1 open items stay open) |
| Science / clinical reviewer | _Not yet assigned — approval and date pending_ |
| Owner approval to start C3 | **Given 2026-12-12** (owner: “I approve starting C3 now. C1/C2 device and reviewer checks stay open as recorded.”) — see [03-digestive.md](03-digestive.md) |

## Competency and objectives (from the source)

> **Competency:** Identify the major parts of the respiratory system, namely the nose, windpipe,
> and lungs, and explain how they work together in the process of breathing.

At the end of this lesson, you should be able to:

1. Identify the major parts of the human respiratory system. → Sections 1–2; quiz Q1
2. Describe the basic functions of the nose, windpipe, and lungs. → Section 2; Q1
3. Explain how air travels through the respiratory system. → Sections 2–3; Q2
4. Describe the processes of inhalation and exhalation. → Section 3; Q3
5. Explain how the respiratory system supplies oxygen to the body and removes carbon dioxide.
   → Section 4; Q4
6. Demonstrate simple ways to keep the respiratory system healthy. → Section 4; Q5

Curriculum or grade alignment has **not** been confirmed with a teacher reviewer, so the app
makes no curriculum claim.

## Pupil flow as built

Respiratory uses the same screens as Circulatory (`docs/02-screens.md`); nothing in the flow is
topic-specific.

1. **Lessons** lists Respiratory system under Circulatory system, with its picture, blurb and
   learning path (4 sections, then Quiz).
2. **Lesson (4 sections).** Step bars and "Section n of 4". Every section shows the lung picture
   and **Open 3D viewer** in the side pane on tablets.
3. **No lesson activity.** The brief offered an optional tap-through of the breathing views; it
   was not built in C2, because the interactive games are planned as a later task. The path goes
   straight from section 4 to the quiz.
4. **Section 4** ends with **Take the quiz** and **Back to lessons**; either records completion
   once, as for C1.
5. **Quiz** (5 items) → **Results** with review and retry. The results note reads "Strong work on
   the respiratory system." or "Worth another look at sections …".
6. **3D Viewer / AR.** The 3D viewer shows `lungs.glb` with six labelled parts. The AR Scanner
   recognises the new Respiratory card (`card_lungs`); on devices without ARCore it shows the 3D
   viewer instead.
7. **Home → Continue** now moves on to the next unfinished topic once the active one is finished
   (it used to keep showing a finished Circulatory at 4/4).
8. **Achievements:** "Respiratory Expert" is earned by finishing the four sections (made from the
   existing `{topic} Expert` badge; no new badge rules). "AR Adventurer" (3 different cards) still
   waits for a third published topic.
9. **AI Tutor:** six saved Respiratory answers (below), shown only because the topic is published.

## Learner-facing content

The block below is generated from `data/content.json` by
`python -I scripts/content/render_delivery.py data/content.json lungs docs/content-delivery/02-respiratory.md`.
The JSON itself is produced by `scripts/content/c2_respiratory.py`, which also documents the
formatting-only edits. Do not hand-edit this block.

**Verbatim check:** 262 of 268 learner-facing strings (blurb, part descriptions, section body
lines, keyword boxes, quiz stems/options/feedback, tutor answers) match the DOCX text exactly.
The six that don't are the formatting edits listed next.

**Formatting-only edits:** list items shown as bullets and sub-headings shown as headings. In
section 1 the five numbered functions ("1. Taking in Oxygen" + its bullet) are shown as one
bullet each, "Taking in Oxygen. The respiratory system allows…" (5 strings). Option letters and
the "Correct." / "Incorrect." prefixes are dropped, as in C1. In section 3 the source heading
"3. Diaphragm" is shown as "Diaphragm", because the diaphragm text moved next to inhalation and
exhalation (the brief's section 3) and the "3." numbering would be out of context.

**Suspected source errors (fixed or worked around, for the reviewer):**
- Heading "Why Do We Breathe Faster During Physical? Activities?" is shown as "Why Do We Breathe
  Faster During Physical Activities?" (1 string).
- The DOCX repeats "Air enters through the nose." just before the inhalation list (a Word layout
  artifact). It is shown once.
- Two figures are both captioned "Figure 1" (overview, and "Processes involve in Respiratory
  System"). Neither is shipped.
- Assessment item 7 (not used): options read "A. Alveoli B. Bronchi C. Capillaries **B.** Nasal
  cavities", and the feedback for the third option talks about "Cartilage", which is not an
  option.
- Assessment items 17, 19 and 20 (not used) have no option letters in Word, although the answer
  key refers to letters.
- "Remember:" lines in the source end without a full stop in two places (section 1 and section 3);
  kept as written.

**Not from the source (app UI copy, pending teacher review):** the stat labels "major parts" /
"right lung lobes"; the part label "Windpipe (trachea)" (the source writes "Windpipe (Trachea)");
the tutor question wording; and the shared buttons and results notes listed in the C1 document.

<!-- BEGIN GENERATED CONTENT -->

### Topic card (Lessons row and Organ detail)

| Field | Text shown | Source |
| --- | --- | --- |
| Name | Respiratory system | Module title |
| Lesson title | Respiratory System | Module title |
| Blurb | The respiratory system is a group of organs that helps the body take in oxygen from the air and remove carbon dioxide, a waste gas produced by the body. | Introduction, paragraph 3 |
| Stat | **3** major parts | Respiratory System.docx › Introduction: “The three major parts emphasized in this lesson are the nose, windpipe (trachea), and lungs.” |
| Stat | **3** right lung lobes | Respiratory System.docx › C. Lungs: “The right lung has three lobes” |

### Lesson sections (screen order)

#### Section 1 of 4 — Introduction

*Source:* Respiratory System.docx › Introduction and its Remember box; Functions of the Respiratory System (items 1–5) and its Remember line. Figure 1 (Overview of Respiratory System) and the second Figure 1 (Processes involve in Respiratory System) not shipped: rights unverified.

> Have you ever wondered why you breathe faster after running, playing basketball, or dancing? Why do you need to breathe even when you are sleeping? What happens to the air when you breathe in through your nose?
>
> These activities are made possible by the respiratory system.
>
> The respiratory system is a group of organs that helps the body take in oxygen from the air and remove carbon dioxide, a waste gas produced by the body. Oxygen is important because our body cells need it to release energy from the food we eat.
>
> Every time you breathe, air enters your body through your nose and travels through different passageways until it reaches your lungs. Inside the lungs, oxygen passes into the blood and is carried to different parts of the body. At the same time, carbon dioxide moves from the blood into the lungs and is removed when you breathe out.
>
> The three major parts emphasized in this lesson are the nose, windpipe (trachea), and lungs. These organs work together to make breathing possible.
>
> **Functions of the Respiratory System**
>
> The respiratory system performs several important functions that help the body stay alive and healthy.
> • Taking in Oxygen. The respiratory system allows oxygen from the air to enter the body. Oxygen is needed by body cells to release energy from food.
> • Removing Carbon Dioxide. The body produces carbon dioxide as a waste gas. The respiratory system removes this gas when we breathe out.
> • Filtering the Air. The nose has tiny hairs and mucus that help trap dust, dirt, and some germs before they enter the lungs.
> • Warming and Moistening the Air. The inside of the nose helps warm and moisten the air we breathe, making it more suitable for the lungs.
> • Supporting Speech and Smell. The respiratory system helps us produce sounds when air passes through the voice box. The nose also contains structures that allow us to recognize different smells.
>
> Remember: Breathing is important because it supplies oxygen to the body and removes carbon dioxide

Keyword card — **Remember**:

> The respiratory system helps the body get the oxygen it needs and remove carbon dioxide through breathing.

Figure: none shipped (see Illustrations).

#### Section 2 of 4 — Major Parts of the Respiratory System

*Source:* Respiratory System.docx › Major Parts of the Respiratory System (A. Nose; B. Windpipe (Trachea); C. Lungs) with their Remember lines; Other Important Structures That Help in Breathing (1. Bronchi and Bronchioles; 2. Alveoli). Figures 2–6 not shipped: rights unverified.

> The respiratory system is made up of different organs and structures that work together to allow air to enter and leave the body.
>
> The three major parts emphasized in this lesson are the nose, windpipe, and lungs.
>
> **A. Nose**
>
> The nose is the main entrance of air into the respiratory system. It allows air to enter and leave the body during breathing.
>
> Inside the nose is the nasal cavity, which contains tiny hairs and a moist lining called the mucous membrane. These structures help prepare the air before it travels deeper into the respiratory system.
>
> Important Structures and Their Functions:
> • Nasal hairs – help trap dust and other large particles.
> • Mucus – catches dust, dirt, and some germs in the air.
> • Nasal cavity – helps warm and moisten the air before it reaches the lungs.
>
> Main Functions of the Nose:
> • Allows air to enter and leave the body.
> • Filters dust and other particles from the air.
> • Helps warm the air we breathe.
> • Moistens the air before it travels to the lungs.
> • Allows us to recognize different smells.
>
> Example: When you breathe in through your nose, tiny hairs and mucus help trap some dust particles before the air travels toward your lungs.
>
> Remember: The nose is the main entrance of air. It filters, warms, and moistens the air we breathe.
>
> **B. Windpipe (Trachea)**
>
> The windpipe, also called the trachea, is a tube that connects the throat to the lungs. It serves as the passageway through which air travels after entering through the nose.
> • The windpipe has strong C-shaped rings of cartilage that help keep it open so that air can pass through easily. Its inner lining contains mucus and tiny hair-like structures called cilia.
> • The mucus traps dust and other particles, while the cilia help move these trapped particles upward toward the throat, where they can be coughed out or swallowed.
> • At its lower end, the windpipe divides into two branches called the bronchi. Each bronchus carries air toward one lung.
>
> Main Functions of the Windpipe:
> • Provides a passageway for air traveling toward and away from the lungs.
> • Helps keep the airway open through its cartilage rings.
> • Traps and helps remove dust and other particles through mucus and cilia.
> • Divides into two bronchi that carry air into the lungs.
>
> Remember: The windpipe is the air passageway that connects the throat to the lungs.
>
> **C. Lungs**
>
> The lungs are two soft, spongy organs located inside the chest. They are protected by the rib cage and are the main organs responsible for exchanging gases during breathing.
>
> The right lung has three lobes, while the left lung has two lobes to make room for the heart.
>
> Inside the lungs, the bronchi divide into smaller tubes called bronchioles. These tiny tubes lead to small air sacs called alveoli.
>
> The alveoli are surrounded by tiny blood vessels called capillaries. This is where gas exchange takes place.
> • Oxygen from the air inside the alveoli passes into the blood.
> • Carbon dioxide from the blood passes into the alveoli.
> • Carbon dioxide is then removed when we breathe out.
>
> Main Functions of the Lungs:
> • Receive air from the windpipe through the bronchi.
> • Allow oxygen to pass into the blood.
> • Remove carbon dioxide from the blood.
> • Help maintain the proper exchange of gases needed by the body.
>
> **Other Important Structures That Help in Breathing**
>
> Aside from the nose, windpipe, and lungs, other structures help the respiratory system function properly.
>
> **1. Bronchi and Bronchioles**
>
> The bronchi are two branches formed when the windpipe divides. One bronchus enters each lung.
>
> Inside the lungs, the bronchi divide into smaller tubes called bronchioles. These carry air toward the alveoli.
>
> **2. Alveoli**
>
> The alveoli are tiny air sacs found inside the lungs. They have very thin walls and are surrounded by blood vessels.
>
> Their main function is gas exchange. Oxygen moves from the alveoli into the blood, while carbon dioxide moves from the blood into the alveoli.

Keyword card — **Remember**:

> The lungs are the main organs where oxygen enters the blood and carbon dioxide leaves the blood.

Shows an **Open 3D viewer** button.

Figure: none shipped (see Illustrations).

#### Section 3 of 4 — How the Respiratory System Works?

*Source:* Respiratory System.docx › Other Important Structures That Help in Breathing › How the Respiratory System Works? (intro; A. Inhalation; B. Exhalation) and its Remember line; Other Important Structures That Help in Breathing › 3. Diaphragm (shown as “Diaphragm”) and its Remember line. Figures 7–9 not shipped: rights unverified.

> The respiratory system works through a series of connected processes. The nose, windpipe, and lungs work together to bring oxygen into the body and remove carbon dioxide.
>
> Let us discover what happens when you breathe.
>
> **Diaphragm**
>
> The diaphragm is a dome-shaped muscle located below the lungs. It plays an important role in breathing by moving up and down.
> • During inhalation, the diaphragm contracts and moves downward, allowing the lungs to expand.
> • During exhalation, the diaphragm relaxes and moves upward, helping the lungs become smaller.
>
> Remember: The diaphragm is the main muscle that helps the lungs expand and contract during breathing
>
> **A. Inhalation (Breathing In)**
>
> Inhalation is the process of taking air into the lungs.
>
> When you breathe in:
> • Air enters through the nose.
> • The nose filters, warms, and moistens the air.
> • Air passes through the throat and enters the windpipe.
> • The windpipe carries air toward the lungs through the bronchi.
> • The diaphragm contracts and moves downward.
> • The chest cavity becomes larger, allowing the lungs to expand.
> • Air enters the lungs and reaches the alveoli.
>
> What happens? Oxygen-rich air enters the lungs.
>
> **B. Exhalation (Breathing Out)**
>
> Exhalation is the process of releasing air from the lungs.
>
> When you breathe out:
> • The diaphragm relaxes and moves upward.
> • The chest cavity becomes smaller.
> • The lungs become smaller as air moves out.
> • Carbon dioxide travels from the blood into the alveoli.
> • Air containing carbon dioxide moves through the bronchi and windpipe.
> • Air leaves the body through the nose or mouth.
>
> What happens? Carbon dioxide is removed from the body.

Keyword card — **Remember**:

> Inhalation brings air into the lungs, while exhalation removes air containing carbon dioxide.

Shows an **Open 3D viewer** button.

Figure: none shipped (see Illustrations).

#### Section 4 of 4 — How Gas Exchange Happens in the Lungs

*Source:* Respiratory System.docx › How Gas Exchange Happens in the Lungs and its Remember box; Why Do We Breathe Faster During Physical Activities? (heading typo “Physical? Activities?” fixed) and its Remember line; How to Keep the Respiratory System Healthy?; Summary of the Lesson. Flow of Air Through the Respiratory System is a figure only (Figure 11) and is not shipped. Figures 10–12 not shipped: rights unverified.

> Breathing does not end when air reaches the lungs. An important process called gas exchange takes place inside the alveoli.
>
> Gas exchange is the process in which oxygen enters the blood and carbon dioxide leaves the blood.
>
> Here is how gas exchange happens:
> • When you inhale, oxygen-rich air enters the lungs and reaches the alveoli.
> • Oxygen passes through the thin walls of the alveoli into the tiny blood vessels surrounding them.
> • The blood carries oxygen to different parts of the body.
> • Body cells use oxygen to release energy from food.
> • Carbon dioxide, a waste gas produced by body cells, enters the blood.
> • The blood carries carbon dioxide back to the lungs.
> • Carbon dioxide moves from the blood into the alveoli.
> • When you exhale, carbon dioxide leaves the body.
>
> Example: When you run or play, your muscles need more oxygen to release energy. Your breathing becomes faster to help bring more oxygen into your body and remove carbon dioxide.
>
> **Why Do We Breathe Faster During Physical Activities?**
>
> Have you noticed that your breathing becomes faster after running, dancing, playing basketball, or climbing stairs?
>
> This happens because your body needs more oxygen when you are physically active.
>
> During exercise:
> • Your muscles use more oxygen to release energy.
> • Your body produces more carbon dioxide.
> • Your breathing becomes faster and sometimes deeper.
> • Your lungs bring in more oxygen and remove more carbon dioxide.
>
> Example: When you are sitting quietly, your body needs less oxygen. However, when you run, your muscles work harder and need more oxygen. This causes your breathing rate to increase.
>
> Remember: Breathing becomes faster during physical activities because the body needs more oxygen and must remove more carbon dioxide.
>
> **How to Keep the Respiratory System Healthy?**
>
> The respiratory system needs proper care to function well. Developing healthy habits can help protect the lungs and other breathing organs.
>
> Here are some simple ways to keep the respiratory system healthy:
> • Avoid Smoking and Secondhand Smoke. Cigarette smoke can damage the lungs and make breathing difficult. Stay away from places where people are smoking.
> • Keep the Surroundings Clean. Regularly clean your home and classroom to reduce dust and other particles that may enter the respiratory system.
> • Avoid Breathing Polluted Air. Stay away from smoke, burning garbage, and harmful fumes whenever possible.
> • Exercise Regularly. Walking, running, swimming, cycling, and playing outdoor games help improve overall fitness and support healthy breathing.
> • Wash Your Hands Regularly. Washing your hands with soap and water helps prevent the spread of germs that can cause respiratory infections.
> • Cover Your Mouth and Nose When Coughing or Sneezing. Use a tissue or your elbow to help prevent the spread of germs.
> • Drink Enough Water. Water helps keep mucus moist and supports the normal functioning of the body.
> • Eat Nutritious Foods. Eat fruits, vegetables, and other nutritious foods to support your immune system and overall health.
> • Get Enough Sleep and Rest. Proper rest helps the body recover and maintain good health.
> • Practice Proper Hygiene. Keep your surroundings clean and avoid sharing personal items that may spread germs.
>
> **Summary of the Lesson**
>
> The respiratory system is one of the major systems of the human body. It helps the body take in oxygen and remove carbon dioxide through breathing.
>
> The three major parts emphasized in this lesson are:
> • Nose – serves as the main entrance of air. It filters, warms, and moistens the air before it travels into the respiratory system.
> • Windpipe (Trachea) – serves as the passageway that carries air from the throat toward the lungs. It divides into two branches called bronchi.
> • Lungs – are the main organs where gas exchange takes place. Oxygen enters the blood, while carbon dioxide leaves the blood.
>
> Other structures also help the respiratory system function properly. The bronchi and bronchioles carry air into the lungs, the alveoli allow gas exchange, and the diaphragm helps the lungs expand and become smaller during breathing.
>
> Breathing involves two important processes:
> • Inhalation – the process of breathing in. The diaphragm contracts and moves downward, the chest cavity becomes larger, and air enters the lungs.
> • Exhalation – the process of breathing out. The diaphragm relaxes and moves upward, the chest cavity becomes smaller, and air leaves the lungs.
>
> During gas exchange, oxygen passes from the alveoli into the blood, while carbon dioxide moves from the blood into the alveoli and is released when we breathe out.
>
> The respiratory system plays an important role in keeping the body alive and healthy. By avoiding smoke and polluted air, exercising regularly, eating nutritious foods, drinking enough water, and practicing proper hygiene, we can help keep our respiratory system healthy.

Keyword card — **Remember**:

> The lungs exchange gases with the blood. Oxygen enters the blood, while carbon dioxide leaves the blood and is breathed out.

Figure: none shipped (see Illustrations).

### Part labels (Organ detail chips, 3D viewer labels and info sheet)

| Label | Description shown | GLB node | Source |
| --- | --- | --- | --- |
| Nose | The nose is the main entrance of air into the respiratory system. It allows air to enter and leave the body during breathing. | `nose` | Respiratory System.docx › A. Nose, paragraph 1 |
| Windpipe (trachea) | The windpipe, also called the trachea, is a tube that connects the throat to the lungs. It serves as the passageway through which air travels after entering through the nose. | `trachea` | Respiratory System.docx › B. Windpipe (Trachea), paragraph 1 |
| Bronchi | The bronchi are two branches formed when the windpipe divides. One bronchus enters each lung. | `bronchi` | Respiratory System.docx › Other Important Structures That Help in Breathing › 1. Bronchi and Bronchioles |
| Right lung | The right lung has three lobes, while the left lung has two lobes to make room for the heart. | `right_lung` | Respiratory System.docx › C. Lungs, paragraph 2 |
| Left lung | The right lung has three lobes, while the left lung has two lobes to make room for the heart. | `left_lung` | Respiratory System.docx › C. Lungs, paragraph 2 |
| Diaphragm | The diaphragm is a dome-shaped muscle located below the lungs. It plays an important role in breathing by moving up and down. | `diaphragm` | Respiratory System.docx › Other Important Structures That Help in Breathing › 3. Diaphragm |

### Quiz (20 of the module's 20 assessment items)

#### Q1 — Assessment item 1 (lesson section 2)

> During a science lesson, the teacher asks why people breathe through their noses. Which statement BEST describes the function of the nose in the respiratory system?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | It pumps oxygen into the blood. | Oxygen enters the blood through gas exchange in the lungs, not because the nose pumps it. |
| B ✅ | It filters, warms, and moistens the air we breathe. | The nose filters dust and particles and helps warm and moisten incoming air. |
| C | It removes carbon dioxide directly from the blood. | Carbon dioxide is exchanged in the lungs and released during exhalation. |
| D | It controls the movement of the diaphragm. | The diaphragm helps breathing by contracting and relaxing, but it is not controlled by the nose. |

Correct: **B** (index 1). Explanation (`why`, always shown): The nose filters dust and particles and helps warm and moisten incoming air.

#### Q2 — Assessment item 2 (lesson section 2)

> Carlo accidentally breathes in air containing dust while walking along a busy road. Which structures inside his nose help trap dust particles before they travel farther into the respiratory system?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Alveoli and bronchi | Alveoli and bronchi are found inside the lungs and carry or exchange air. |
| B | Diaphragm and lungs | The diaphragm helps breathing, while the lungs are responsible for gas exchange. |
| C ✅ | Nasal hairs and mucus | Nasal hairs and mucus help trap dust and other particles before they travel deeper into the respiratory system. |
| D | Blood vessels and capillaries | Blood vessels and capillaries transport blood and are involved in gas exchange, not filtering air inside the nose. |

Correct: **C** (index 2). Explanation (`why`, always shown): Nasal hairs and mucus help trap dust and other particles before they travel deeper into the respiratory system.

#### Q3 — Assessment item 3 (lesson section 2)

> After entering the nose, air travels through a tube that connects the throat to the lungs. What is this structure called?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A ✅ | Windpipe | The windpipe, or trachea, connects the throat to the lungs and carries air. |
| B | Diaphragm | The diaphragm is a muscle below the lungs that helps in breathing. |
| C | Alveoli | Alveoli are tiny air sacs where gas exchange occurs. |
| D | Rib cage | The rib cage protects the lungs and other organs inside the chest. |

Correct: **A** (index 0). Explanation (`why`, always shown): The windpipe, or trachea, connects the throat to the lungs and carries air.

#### Q4 — Assessment item 4 (lesson section 2)

> During a classroom demonstration, the teacher shows a model of the windpipe with C-shaped cartilage rings. Why are these rings important?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | They produce oxygen for the body. | The windpipe does not produce oxygen. |
| B | They absorb nutrients from food. | Nutrient absorption mainly happens in the small intestine. |
| C | They help the lungs pump blood. | The heart pumps blood, while the lungs exchange gases. |
| D ✅ | They help keep the windpipe open so air can pass through. | The cartilage rings support the windpipe and prevent it from collapsing during breathing. |

Correct: **D** (index 3). Explanation (`why`, always shown): The cartilage rings support the windpipe and prevent it from collapsing during breathing.

#### Q5 — Assessment item 5 (lesson section 2)

> The windpipe divides into two branches, with one entering each lung. What are these branches called?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Alveoli | Alveoli are tiny air sacs where gas exchange takes place. |
| B ✅ | Bronchi | The windpipe divides into two bronchi, with one branch entering each lung. |
| C | Capillaries | Capillaries are tiny blood vessels surrounding the alveoli. |
| D | Bronchioles | Bronchioles are smaller branches that develop from the bronchi inside the lungs. |

Correct: **B** (index 1). Explanation (`why`, always shown): The windpipe divides into two bronchi, with one branch entering each lung.

#### Q6 — Assessment item 6 (lesson section 2)

> A learner observes a picture of two soft, spongy organs inside the chest. The teacher explains that these organs allow oxygen to enter the blood and carbon dioxide to leave it. Which organs are being described?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Kidneys | Kidneys filter waste from the blood and produce urine. |
| B | Heart | The heart pumps blood throughout the body. |
| C ✅ | Lungs | The lungs are responsible for gas exchange, allowing oxygen to enter the blood and carbon dioxide to leave it. |
| D | Stomach | The stomach helps digest food. |

Correct: **C** (index 2). Explanation (`why`, always shown): The lungs are responsible for gas exchange, allowing oxygen to enter the blood and carbon dioxide to leave it.

#### Q7 — Assessment item 7 (lesson section 2)

> Inside the lungs are millions of tiny air sacs surrounded by small blood vessels. What are these air sacs called?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A ✅ | Alveoli | Alveoli are tiny air sacs surrounded by capillaries where oxygen and carbon dioxide are exchanged. |
| B | Bronchi | Bronchi carry air from the windpipe into the lungs. |
| C | Capillaries | Capillaries are tiny blood vessels surrounding the alveoli. |
| D | Nasal cavities | Nasal cavities are located inside the nose and help filter and prepare incoming air. |

Correct: **A** (index 0). Explanation (`why`, always shown): Alveoli are tiny air sacs surrounded by capillaries where oxygen and carbon dioxide are exchanged.

#### Q8 — Assessment item 8 (lesson section 4)

> During gas exchange, oxygen moves from the alveoli into the blood. Why is this process important?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | It helps the stomach digest food. | Food digestion is performed by the digestive system. |
| B | It allows the lungs to produce blood. | The lungs do not produce blood; blood cells are produced mainly in bone marrow. |
| C | It removes all water from the body. | Removing water is not the main function of gas exchange. |
| D ✅ | It supplies oxygen that body cells need to release energy from food. | Body cells need oxygen to release energy from food through cellular processes. |

Correct: **D** (index 3). Explanation (`why`, always shown): Body cells need oxygen to release energy from food through cellular processes.

#### Q9 — Assessment item 9 (lesson section 4)

> When you breathe out, carbon dioxide leaves your body. Where does this carbon dioxide come from?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | The food stored inside the stomach. | The stomach is part of the digestive system and does not produce the carbon dioxide that is carried to the lungs. |
| B ✅ | The waste gas produced by body cells during their activities. | Body cells produce carbon dioxide as a waste product. The blood transports it to the lungs for removal. |
| C | The dust trapped inside the nose. | Dust trapped inside the nose is not the source of carbon dioxide. |
| D | The oxygen stored inside the windpipe. | Oxygen is used by cells, and carbon dioxide is produced as a waste product. |

Correct: **B** (index 1). Explanation (`why`, always shown): Body cells produce carbon dioxide as a waste product. The blood transports it to the lungs for removal.

#### Q10 — Assessment item 10 (lesson section 3)

> During inhalation, the diaphragm contracts and moves downward. What happens to the chest cavity?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | It becomes smaller. | The chest cavity becomes smaller during exhalation. |
| B | It completely closes. | The chest cavity does not completely close during normal breathing. |
| C ✅ | It becomes larger, allowing the lungs to expand. | When the diaphragm contracts and moves downward, the chest cavity becomes larger and the lungs expand. |
| D | It stops moving. | The chest cavity changes size during normal breathing. |

Correct: **C** (index 2). Explanation (`why`, always shown): When the diaphragm contracts and moves downward, the chest cavity becomes larger and the lungs expand.

#### Q11 — Assessment item 11 (lesson section 3)

> A learner takes a deep breath before swimming. Which statement BEST describes what happens during inhalation?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A ✅ | The diaphragm contracts, moves downward, and allows air to enter the lungs. | During inhalation, the diaphragm contracts and moves downward, increasing the space inside the chest cavity. |
| B | The diaphragm relaxes and pushes air out of the lungs. | The diaphragm relaxes during exhalation, not inhalation. |
| C | The lungs become smaller as air enters. | The lungs expand during inhalation rather than become smaller. |
| D | Carbon dioxide immediately leaves the body. | Carbon dioxide is mainly released during exhalation. |

Correct: **A** (index 0). Explanation (`why`, always shown): During inhalation, the diaphragm contracts and moves downward, increasing the space inside the chest cavity.

#### Q12 — Assessment item 12 (lesson section 3)

> After taking a deep breath, Ana slowly breathes out. What happens to her diaphragm during exhalation?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | It contracts and moves downward. | The diaphragm contracts and moves downward during inhalation. |
| B | It becomes larger and fills with air. | The diaphragm is a muscle, not an organ that fills with air. |
| C | It stops functioning. | The diaphragm continues to function during normal breathing. |
| D ✅ | It relaxes and moves upward. | During exhalation, the diaphragm relaxes and moves upward, helping reduce the space inside the chest cavity. |

Correct: **D** (index 3). Explanation (`why`, always shown): During exhalation, the diaphragm relaxes and moves upward, helping reduce the space inside the chest cavity.

#### Q13 — Assessment item 13 (lesson section 4)

> A child notices that breathing becomes faster after running around the playground. What is the BEST explanation for this change?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | The lungs stop receiving oxygen during exercise. | The lungs continue receiving oxygen during exercise. |
| B ✅ | The muscles need more oxygen, and the body must remove more carbon dioxide. | Active muscles use more oxygen and produce more carbon dioxide, so breathing becomes faster to meet the body's needs. |
| C | The stomach needs more air to digest food. | The stomach does not require extra air to digest food. |
| D | The nose produces more oxygen when the body moves. | The nose does not produce oxygen. Oxygen comes from the air we breathe. |

Correct: **B** (index 1). Explanation (`why`, always shown): Active muscles use more oxygen and produce more carbon dioxide, so breathing becomes faster to meet the body's needs.

#### Q14 — Assessment item 14 (lesson section 2)

> A learner has a blocked nose because of a cold. Which statement BEST explains why breathing may become difficult through the nose?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | The lungs stop working completely. | A blocked nose does not mean the lungs have completely stopped working. |
| B | The diaphragm becomes unable to move. | The diaphragm can still move even when the nose is blocked. |
| C ✅ | The nasal passage becomes blocked, making it harder for air to pass through. | Swelling and mucus during a cold can narrow the nasal passages and make breathing through the nose difficult. |
| D | The windpipe changes into a blood vessel. | The windpipe does not change into a blood vessel. |

Correct: **C** (index 2). Explanation (`why`, always shown): Swelling and mucus during a cold can narrow the nasal passages and make breathing through the nose difficult.

#### Q15 — Assessment item 15 (lesson section 2)

> Which sequence correctly shows the pathway of air during inhalation?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A ✅ | Nose → Windpipe → Bronchi → Bronchioles → Alveoli | Air passes through the nose, throat, windpipe, bronchi, and bronchioles before reaching the alveoli. |
| B | Lungs → Nose → Windpipe → Bronchi → Alveoli | Air enters through the nose before reaching the windpipe and lungs. |
| C | Windpipe → Nose → Lungs → Bronchioles → Alveoli | The nose comes before the windpipe, not after it. |
| D | Nose → Lungs → Stomach → Windpipe → Alveoli | The stomach is part of the digestive system and is not part of the pathway of air. |

Correct: **A** (index 0). Explanation (`why`, always shown): Air passes through the nose, throat, windpipe, bronchi, and bronchioles before reaching the alveoli.

#### Q16 — Assessment item 16 (lesson section 4)

> Imagine that the alveoli are damaged and cannot exchange gases properly. Which process would be MOST affected?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Chewing food inside the mouth. | Chewing takes place in the mouth and is part of digestion. |
| B | Filtering dust inside the nose. | Filtering dust is mainly performed by the nose and other airway structures. |
| C | Transporting air through the windpipe. | The windpipe transports air, but gas exchange takes place in the alveoli. |
| D ✅ | Moving oxygen into the blood and carbon dioxide out of the blood. | The alveoli are the main sites of gas exchange. Damage to them can make it difficult for oxygen to enter the blood and carbon dioxide to leave it. |

Correct: **D** (index 3). Explanation (`why`, always shown): The alveoli are the main sites of gas exchange. Damage to them can make it difficult for oxygen to enter the blood and carbon dioxide to leave it.

#### Q17 — Assessment item 17 (lesson section 2)

> During a science activity, learners are asked to explain how the nose, windpipe, and lungs work together. Which statement provides the MOST accurate explanation?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | The nose pumps blood, the windpipe produces oxygen, and the lungs digest food. | The nose does not pump blood, the windpipe does not produce oxygen, and the lungs do not digest food. |
| B ✅ | The nose filters incoming air, the windpipe carries air, and the lungs exchange oxygen and carbon dioxide. | Each major organ has a specific function, and they work together to make breathing and gas exchange possible. |
| C | The lungs filter all dust, the nose exchanges gases, and the windpipe pumps blood. | The lungs exchange gases, while the nose filters air. The windpipe does not pump blood. |
| D | The windpipe absorbs oxygen directly from food, while the lungs remove solid waste. | The windpipe does not absorb oxygen from food, and the lungs do not remove solid waste. |

Correct: **B** (index 1). Explanation (`why`, always shown): Each major organ has a specific function, and they work together to make breathing and gas exchange possible.

#### Q18 — Assessment item 18 (lesson section 4)

> Which of the following activities BEST helps maintain a healthy respiratory system?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Staying near people who are smoking. | Secondhand smoke can damage the lungs and increase the risk of respiratory problems. |
| B | Burning plastic and garbage near the house. | Burning plastic and garbage releases harmful smoke and pollutants. |
| C ✅ | Exercising regularly, avoiding smoke, and keeping surroundings clean. | Exercise supports overall respiratory health, while avoiding smoke and maintaining cleanliness help protect the lungs. |
| D | Staying in dusty and poorly ventilated places. | Dusty and poorly ventilated places may expose people to harmful particles and pollutants. |

Correct: **C** (index 2). Explanation (`why`, always shown): Exercise supports overall respiratory health, while avoiding smoke and maintaining cleanliness help protect the lungs.

#### Q19 — Assessment item 19 (lesson section 3)

> Four learners explain what happens when a person breathes in and breathes out. Which learner gives the CORRECT explanation?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A ✅ | "During inhalation, the diaphragm contracts and moves downward. During exhalation, it relaxes and moves upward." | This statement accurately describes the movement of the diaphragm during inhalation and exhalation. |
| B | "During inhalation, the diaphragm relaxes and moves upward. During exhalation, it contracts and moves downward." | The diaphragm does not relax during inhalation; it contracts and moves downward. |
| C | "During inhalation, the lungs become smaller. During exhalation, they expand." | The lungs expand during inhalation and become smaller during exhalation. |
| D | "During inhalation and exhalation, the diaphragm does not move." | The diaphragm moves during normal breathing to help air enter and leave the lungs. |

Correct: **A** (index 0). Explanation (`why`, always shown): This statement accurately describes the movement of the diaphragm during inhalation and exhalation.

#### Q20 — Assessment item 20 (lesson section 1)

> During a school science exhibit, four learners explain the importance of the respiratory system. Which learner provides the MOST complete explanation?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | "The respiratory system is only responsible for allowing air to enter the nose." | The respiratory system does more than allow air to enter the nose. It also performs gas exchange. |
| B | "The respiratory system works only when a person is running or exercising." | Breathing happens continuously, even when a person is resting or sleeping. |
| C | "The respiratory system helps digest food and distribute nutrients throughout the body." | Digestion and nutrient distribution are functions mainly associated with the digestive and circulatory systems. |
| D ✅ | "The respiratory system brings oxygen into the body, allows gas exchange in the lungs, and removes carbon dioxide through breathing." | This statement explains the major role of the respiratory system in taking in oxygen and removing carbon dioxide. |

Correct: **D** (index 3). Explanation (`why`, always shown): This statement explains the major role of the respiratory system in taking in oxygen and removing carbon dioxide.

<!-- END GENERATED CONTENT -->

### AI Tutor answers (saved, offline)

| Question (app copy) | Answer (verbatim) | Source |
| --- | --- | --- |
| What are the three major parts of the respiratory system? | The three major parts emphasized in this lesson are the nose, windpipe (trachea), and lungs. These organs work together to make breathing possible. | Introduction |
| What does the nose do? | The nose is the main entrance of air. It filters, warms, and moistens the air we breathe. | A. Nose, Remember line |
| What do the lungs do? | The lungs are the main organs where oxygen enters the blood and carbon dioxide leaves the blood. | C. Lungs, Remember line |
| What are alveoli? | The alveoli are tiny air sacs found inside the lungs. They have very thin walls and are surrounded by blood vessels. | 2. Alveoli |
| What does the diaphragm do? | The diaphragm is a dome-shaped muscle located below the lungs. It plays an important role in breathing by moving up and down. | 3. Diaphragm |
| Why do I breathe faster when I run? | Breathing becomes faster during physical activities because the body needs more oxygen and must remove more carbon dioxide. | Why Do We Breathe Faster…, Remember line |

The earlier placeholder answer "Why do we need lungs?" (not from any source) was removed; typing
"lungs" now matches "What do the lungs do?". Tutor answers for topics that are not published are
hidden (`getTutorEntries()`), which C6 Reproductive will rely on.

### Quiz source and corrections (2026-12-27)

All 20 questions come from the client's `Respiratory quiz.docx`
(`design/client-feedback/2026-12-27-questions/`, with a readable `.md` copy) in the same order.
They replace the earlier 5-question quiz. `scripts/content/client_quiz.py` imports them and checks
every answer key against its option and its "Correct." explanation. Missing final full stops were
added. Notes elsewhere in this document about a 5-item quiz, and their Q1–Q5 numbers, describe the
earlier version.

Corrected with the owner's approval; **the client still has to confirm:**

| Item | In the Word file | In the app |
| --- | --- | --- |
| 7 | The fourth option was lettered "B." again | D |
| 7 | The explanation for C (Capillaries) was about cartilage | "Capillaries are tiny blood vessels surrounding the alveoli." (the client's wording in item 5) |

## Illustrations

| Asset | Status |
| --- | --- |
| DOCX figures 1–12 ("Figure 1" twice), the "Journey of Air" figure (Figure 11) and decorative images | **Not shipped.** No rights or provenance information is recorded in the DOCX. Figure stages are hidden when `figure` is empty |
| `assets/images/lungs.png` (lesson, Lessons row, Home, Progress) | Rendered from the app's own `lungs.glb` with `scripts/artwork/render-organ.html?a=15&crop=0.09&hide=nose&fit=0.55` (front view turned 15°, the nose left out so the lungs fill the picture). Same licence and credit as the model |
| `assets/ar-cards/card_lungs.png` and page 2 of `docs/ar-cards/body-explorer-ar-cards.pdf` | Built by `scripts/build-ar-cards.mjs` from the same render. The Circulatory card is unchanged (byte-identical) |
| Alveoli | Not in the model (too small for BodyParts3D). The brief allows a diagram or reviewed inset; none is shipped yet, and alveoli are not labelled |

## 3D model — `assets/models/lungs.glb`

| | |
| --- | --- |
| Source | **BodyParts3D**: 4.0 `partof_BP3D_4.0_obj_99.zip` (https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/) for the nose, windpipe and bronchi; 3.0 `BodyParts3D_3.0_obj_99.zip` (https://dbarchive.biosciencedbc.jp/data/bodyparts3d/20110915/) for the lung lobes and diaphragm. Release 4.0 has only the lungs' inner airway and vessel trees, not their outer surface. Both releases share one coordinate frame (the diaphragm differs by under 16 mm between them) |
| Licence | **CC BY-SA 2.1 Japan** — https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en (both releases) |
| Required credit | "BodyParts3D, © The Database Center for Life Science licensed under CC Attribution-Share Alike 2.1 Japan". Shown under the model as "3D model: BodyParts3D © DBCLS, CC BY-SA 2.1 JP" (`modelCredit`) and stored in the GLB `asset.copyright` |
| Redistribution | Allowed, including commercially, with attribution. The GLB is an adaptation and stays CC BY-SA 2.1 JP |
| Why this route | As for C1: no free tool in the session can generate 3-D meshes, so a freely licensed anatomical mesh was used |
| Build | `node scripts/build-bp3d-model.mjs lungs <4.0 objDir> <partof_element_parts.txt> <3.0 objDir>` with the part list in `scripts/models/lungs.mjs`, then `node scripts/build-model-meta.mjs`. The shared builder (`scripts/models/bp3d.mjs`) follows `build-heart-model.mjs` and will be reused for C3–C6. Raw OBJs are not committed |
| Geometry | Y-up, metres, origin at the bounding-box centre, anterior faces +Z. 6 part nodes, **34,027 triangles, 608 KB**, no textures (flat PBR colours), no compression. About 25 × 45 × 19 cm including the nose |
| Representation | The two lungs are the whole lobe surfaces (right: upper, middle, lower; left: upper, lower), so the fissures between lobes and the left lung's notch for the heart are visible. The bronchi are hidden inside the lungs except near where the windpipe divides. The diaphragm's crura (the tails down the spine) are cut off just below the lungs, which leaves a jagged lower edge |
| Known gap | The larynx and throat are in neither BodyParts3D set, so the nose floats above the windpipe with an empty gap. The model is therefore tall and the lungs appear smaller in the viewer than the heart did |

### Part-to-node mapping

| Visible label | GLB node | BodyParts3D element(s) |
| --- | --- | --- |
| Nose | `nose` | 4.0: FJ2554, FJ2555, FJ2556, FJ2558, FJ3272, FJ3378 — external nose (FMA59515): nasal bones and nasal cartilages |
| Windpipe (trachea) | `trachea` | 4.0: FJ2541 — trachea (FMA7394) |
| Bronchi | `bronchi` | 4.0: FJ2539 right main bronchus (FMA7395) + FJ2450 left main bronchus (FMA7396) |
| Right lung | `right_lung` | 3.0: FMA7333 upper lobe, FMA7383 middle lobe, FMA7337 lower lobe of right lung |
| Left lung | `left_lung` | 3.0: FMA7370 upper lobe, FMA7371 lower lobe of left lung |
| Diaphragm | `diaphragm` | 3.0: FMA13295 diaphragm, triangles below 1085 mm (BodyParts3D height) removed |

`nodeAliases.ts` stays empty: node names equal the `content.json` names. Each node's origin is
its bounding-box centre, where its label anchors, except the diaphragm, whose box centre lies
inside the dome. Its anchor is the front-most surface point near the middle of the dome.

### Model validation

Automated checks (pass, `c2Content.test.ts`): every labelled part's node exists in the GLB and
in `modelMeta.json`; orientation holds (right lung on the viewer's left in the front view; nose
above windpipe above bronchi above diaphragm); within budget (≤ 40k triangles, ≤ 3 MB).
`build-model-meta.mjs --check` passes.

**Anatomy sign-off: pending.** The reviewer should confirm part identity, orientation, relative
positions and label accuracy, especially the following:
- "Nose" is the nasal skeleton (bones and cartilages), not the skin of the nose, and there is no
  throat between the nose and the windpipe.
- "Bronchi" is labelled on the two main bronchi only. The smaller branches and bronchioles are
  not shown.
- Right lung and Left lung share one description (the source's lobe sentence).
- The cut lower edge of the diaphragm.

## Build

| | |
| --- | --- |
| APK | `dist/ar-organ-explorer-1.3-c2-respiratory.apk` (64 MB), arm64-v8a only, versionName `1.3-c2-respiratory`, versionCode 5 |
| SHA-256 | `334799b6259662c865ff55062bcd3c6b69ae2c3ddb962d814d3fbc771fec55b8` |
| Signing | **Debug keystore** (pilot sideload only) |
| Install | As for C1: [Installing the AR pilot APK](01-circulatory.md#installing-the-ar-pilot-apk-on-an-arcore-device). Print the updated card PDF (now 2 cards). It upgrades 1.0–1.2 in place and keeps progress |
| Migration | None needed. Respiratory never had lesson sections or quiz items before C2, so no pupil can have saved progress for it (checked in every committed `content.json`) |

## Test results

Run on 2026-12-12 from the working tree that becomes the C2 commit.

### Project checks

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | ✅ 0 errors |
| `npm run lint` | ✅ 0 problems |
| `npm test -- --runInBand` | ✅ 19 suites, 220 tests. New: C2 content integrity (GLB nodes, model metadata, orientation, AR card, quiz answer mapping, tutor visibility), continue-topic choice; tutor matcher cases for Respiratory |
| Verbatim check vs DOCX | ✅ 262/268, the other 6 are the documented formatting edits |

### Device: Android emulators (not a physical device)

Release build (JS bundled, x86_64, no Metro), **airplane mode on**, installed as an upgrade over
the 1.2 build with existing pupils.

| # | Check | Result |
| --- | --- | --- |
| 1 | Tablet `AR_Tablet_10` landscape: upgrade keeps both pupils; Home **Continue** moves from the finished Circulatory (4/4) to Respiratory System 0/4 with the lung picture | ✅ |
| 2 | Lessons lists both topics; Respiratory path shows 4 sections and Quiz | ✅ |
| 3 | Sections 1 → 4 readable; headings, bullets, Remember lines and keyword boxes render; credit under the picture | ✅ |
| 4 | 3D viewer: model loads; labels Nose, Windpipe (trachea), Bronchi attach to their parts; tapping the left lung selects "Left lung" and opens its info; Diaphragm chip anchors on the dome's front | ✅ |
| 5 | Section 4 → **Take the quiz**; 5 items; one wrong on purpose → NOT QUITE with feedback and explanation; Results 4/5, "Strong work on the respiratory system.", review shows the correct answer | ✅ |
| 6 | Progress shows both systems (sections 4/4, best score 4 / 5); Achievements shows **Respiratory Expert** earned | ✅ |
| 7 | AI Tutor offline: typing "lungs" answers with the saved lungs answer | ✅ |
| 8 | AR & 3D on x86_64: "AR isn't ready on this device yet." → Open 3D viewer, titled Respiratory system | ✅ |
| 9 | Dark mode + tablet portrait: 3D viewer, labels, chips and stats | ✅ |
| 10 | Phone `Medium_Phone_API_37.0` (412 dp) at **1.3× font**: Lessons, section 1 and section 2 (long) reflow without clipping | ✅ |

Not checked this round: the AR card on a real ARCore device (card tracking quality of the pale
lung render is unmeasured), TalkBack, a physical tablet or phone.

## Owner test walkthrough (≈ 10 minutes)

1. Install `dist/ar-organ-explorer-1.3-c2-respiratory.apk` over the earlier pilot (progress is
   kept). Turn on **airplane mode**.
2. **Lessons** → Respiratory system. Read sections 1–4. In any section, tap **Open 3D viewer**:
   rotate, tap a lung, tap the Diaphragm chip, toggle labels, **Reset**.
3. On section 4 choose **Take the quiz**; get one wrong on purpose, finish, then **Try again**.
4. **Progress** and **Achievements**: Respiratory rows and "Respiratory Expert".
5. **AI Tutor**: tap "What does the diaphragm do?" or type "alveoli".
6. On an ARCore device, print the new card PDF and point **AR & 3D** at the Respiratory card.

Please send feedback per step number, plus your device model and Android version.

## Open items and blockers

| # | Item | Type | Owner / next step |
| --- | --- | --- | --- |
| 1 | **Science/clinical review** of the lesson excerpts, part descriptions, quiz selection and model (see the sign-off list above) | **Blocked: reviewer not designated** | Client to name the reviewer |
| 2 | **Teacher review** of the app copy listed above, the four-section grouping (sections 2 and 4 are long), the 5-item quiz choice and grade fit | Pending | Teacher reviewer |
| 3 | AR card tracking on an ARCore device (the lung render is pale and low-contrast; the border shapes carry most of the features) | Blocked: no physical device | Owner, with the C1 AR checklist |
| 4 | Physical device run, TalkBack, physical tablet | Blocked: no device | As for C1 |
| 5 | DOCX figures not shipped: rights unknown. No alveoli diagram | Pending rights decision | Client to confirm licence or supply cleared art |
| 6 | Optional breathing tap-through activity (brief, section 3) not built | Deferred | Consider with the interactive games task |
| 7 | Model: gap between nose and windpipe (no throat in BodyParts3D); jagged diaphragm edge | Cosmetic, model | After reviewer feedback; a team-supplied model may replace it |
| 8 | Source errors in assessment items 7, 17, 19, 20 (not used) | For the content author | Fix in the DOCX if those items are needed later |
| 9 | Owner approval of C2 before starting C3 (Digestive) | **Done 2026-12-12** (C3 started; items 1–8 stay open) | Owner |
