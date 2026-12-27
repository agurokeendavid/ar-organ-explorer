# C3 — Digestive System delivery

| | |
| --- | --- |
| **Status** | **Pending review** — content, model and device checks are waiting on reviewer, owner and physical-device sign-off (see [Open items](#open-items-and-blockers)) |
| Phase / runtime ID | C3 · `digestive` · content version `digestive:c3` |
| Source | `docs/AR CONTENTS/Digestive System.docx` (local, git-ignored) |
| Topic brief | [content-topics/03-digestive.md](../content-topics/03-digestive.md) |
| Pilot build | **None built for C3** (the owner asked for no installable APK unless requested). Testing used a temporary x86_64 release build on emulators only. Latest pilot remains `1.3-c2-respiratory` (versionCode 5) |
| Started | 2026-12-12, on the owner's go-ahead to start C3 (C1 and C2 device and reviewer checks stay open) |
| Science / clinical reviewer | _Not yet assigned — approval and date pending_ |
| Owner approval to start C4 | **Given 2026-12-12** (owner: “I approve starting C4 now. The C1–C3 device and reviewer checks stay open as recorded.”) — see [04-skeletal.md](04-skeletal.md) |

## Competency and objectives (from the source)

> **Competency:** Identify the major organs of the digestive system, namely the mouth, gullet,
> stomach, small intestine, and large intestine, and describe how they work together to digest
> food and absorb nutrients.

At the end of this lesson, you should be able to:

1. Identify the major organs of the human digestive system. → Sections 1–2; quiz Q1, Q3, Q4
2. Describe the functions of the mouth, gullet, stomach, small intestine, and large intestine.
   → Section 2; Q1, Q3, Q4
3. Explain how food travels through the digestive system. → Section 3; Q2
4. Describe how food is broken down into simpler substances and how nutrients are absorbed by the
   body. → Sections 1–3; Q3
5. Explain the importance of the digestive system in maintaining good health. → Sections 1 and 4
6. Identify healthy habits that help keep the digestive system functioning properly. → Section 4;
   Q5

Curriculum or grade alignment has **not** been confirmed with a teacher reviewer, so the app
makes no curriculum claim.

## Pupil flow as built

Digestive uses the same screens as Circulatory and Respiratory (`docs/02-screens.md`); nothing in
the flow is topic-specific.

1. **Lessons** lists Digestive system third, with its picture, blurb and learning path
   (4 sections, then Quiz).
2. **Lesson (4 sections).** Step bars and "Section n of 4". Sections 2 and 3 show **Open 3D
   viewer**; every section shows the digestive-system picture in the side pane on tablets.
3. **Ordered food route without AR.** Section 3 walks the food's journey as six numbered steps
   (Step 1 mouth → Step 6 waste removal), each with its "What happens?" line, and its keyword card
   is the source's route sentence. This is the brief's "ordered trace of the food route" and
   works with no camera or model. No separate tap-through activity was built (left for the
   interactive games task, as for C2).
4. **Section 4** ends with **Take the quiz** and **Back to lessons**; either records completion
   once.
5. **Quiz** (5 items) → **Results** with review and retry.
6. **3D Viewer / AR.** The 3D viewer shows `digestive-system.glb` with eight labelled parts. The
   AR Scanner recognises the new Digestive card (`card_digestive`); devices without ARCore get
   the 3D viewer instead.
7. **Achievements:** "Digestive Expert" is earned by finishing the four sections (existing
   `{topic} Expert` rule). With three published topics, **AR Adventurer** ("Scan 3 different AR
   cards") now appears too (existing `minTopics: 3` rule; no rule changes).
8. **AI Tutor:** six saved Digestive answers (below). The earlier unsourced general answer to
   "What happens to food after we eat?" was replaced by a sourced answer to the same question.

## Learner-facing content

The block below is generated from `data/content.json` by
`python -I scripts/content/render_delivery.py data/content.json digestive docs/content-delivery/03-digestive.md`.
The JSON itself is produced by `scripts/content/c3_digestive.py`, which also documents the
formatting-only edits. Do not hand-edit this block.

**Verbatim check** (script reads `word/document.xml` directly): 234 of 256 learner-facing strings
(blurb, part descriptions, section titles, body lines, keyword boxes, quiz stems/options/feedback,
tutor answers) match the DOCX text exactly; 2 of those are quiz stems that Word splits over two
lines. Of the other 22, 21 are the formatting edits below, and every piece of each one is
verbatim in the DOCX; 1 is the typo fix.

**Formatting-only edits:**
- Section 1: the five numbered functions ("1. Breaking Down Food" + its sentence) are shown as one
  bullet each, "Breaking Down Food. The digestive system breaks…" (5 strings). The two digestion
  processes nested under "2. Digesting Food" are shown as bullets at the same level.
- Section 2: **Table 1** (Major Organs and Their Functions) is shown as a list under the heading
  "Major Organs and Their Functions", one bullet per row: "Mouth – Chews food and mixes it with
  saliva." (5 strings). The brief puts Table 1 in this section; in the DOCX it sits under "Flow of
  Food Through the Digestive System".
- Section 3: each "What happens?" label is joined to its sentence on one line (5 strings). The
  pancreas list's three nested items (carbohydrates, proteins, fats) are shown at one level.
- Section 4: **Table 2** (Nutrients in the Body) is shown as a list under "Nutrients in the Body",
  one bullet per row with the third column after its header: "Carbohydrates – Provide energy for
  daily activities. Food Sources: Rice, bread, corn, potatoes" (6 strings).
- Option letters and the "Correct." / "Incorrect." prefixes are dropped, as in C1 and C2.
- Word layout artifacts dropped: the mouth's Remember line appears three times in the DOCX (once
  as text, twice beside Figure 3), shown once; the Figure 9 caption that Word runs into the last
  gallbladder step; leading tabs; a double space after "Trivia:".

**Selections and order (for the reviewer):**
- Section 3 follows the brief: the food's journey first (How the Digestive System Works? Steps
  1–6, then Flow of Food), then the liver, gallbladder and pancreas, which explain Step 4's bile
  and digestive juices. In the DOCX the supporting organs come before the steps.
- **Liver:** only the first paragraph is used. The second paragraph ("…Here is the process
  showing how the liver participates in digestion:") and its six-step list are left out, because
  the list skips a step (see source errors) and the gallbladder's list, which is shipped, covers
  the same steps.
- **Gallbladder:** "It shows six steps:" is left out; it describes Figure 9, which is not shipped.
  The six steps follow the gallbladder paragraph directly.
- Remember lines used as keyword cards are not repeated in the body: Introduction (section 1),
  D. Small Intestine (section 2), Flow of Food (section 3) and How Nutrients Help the Body?
  (section 4).

**Suspected source errors (fixed or worked around, for the reviewer):**
- "The digestive system needs proper care to function⇥n well." (a stray tab and "n", shown here as ⇥) is shown as
  "…to function well." (1 string).
- Liver step list: step 4 reads "This process is called emulsification." but no earlier step says
  what the process is (the gallbladder list has the missing step: "Bile breaks large fat droplets
  into smaller droplets (emulsification)."). Not shipped.
- C. Stomach has no "Remember:" line, unlike the other four major organs. None is added.
- Figure numbering: "Figure 11" is used twice (mouth; esophagus) and "Figure 14" twice (water
  absorption; waste removal); the second Figure 14 reads "Wasted is Removed from the Body". No
  figures are shipped.
- Assessment items 19 and 20 (not used) have no option letters in Word, although the answer key
  refers to letters A and D.
- Item 7 (not used): the feedback for D ("Cartilage") is a definition, not a reason the option is
  wrong. Fine as is; noted only.

**Not from the source (app UI copy, pending teacher review):** the stat labels "major organs" /
"accessory organs"; the part labels "Gullet (esophagus)", "Small intestine" and "Large intestine"
(the source capitalises "Gullet (Esophagus)", "Small Intestine", "Large Intestine" in headings);
the tutor question wording; and the shared buttons and results notes listed in the C1 document.

<!-- BEGIN GENERATED CONTENT -->

### Topic card (Lessons row and Organ detail)

| Field | Text shown | Source |
| --- | --- | --- |
| Name | Digestive system | Module title |
| Lesson title | Digestive System | Module title |
| Blurb | The digestive system is a group of organs that work together to break down food into smaller substances called nutrients. These nutrients are absorbed by the body and used for energy, growth, and repair. | Introduction, paragraph 3 |
| Stat | **5** major organs | Digestive System.docx › Major Organs of the Digestive System: “The five major organs emphasized in this lesson are the mouth, gullet, stomach, small intestine, and large intestine.” |
| Stat | **3** accessory organs | Digestive System.docx › Other Important Organs That Help in Digestion: “These are called accessory organs because food does not pass through them.” and Trivia: “The liver, gallbladder, and pancreas help digestion, but food does not pass through these organs.” |

### Lesson sections (screen order)

#### Section 1 of 4 — Introduction

*Source:* Digestive System.docx › Introduction and its Remember line (keyword card); Functions of the Digestive System (items 1–5, with the two digestion processes under item 2) and its Remember line. Figure 1 (Overview of the Digestive System) and Figure 2 (Animated GIF showing the Process of Digestion) not shipped: rights unverified.

> Have you ever wondered what happens to the food you eat after swallowing it? How does a piece of bread become nutrients that your body can use for energy? Why do you feel hungry again after several hours?
>
> These activities and processes are made possible by the digestive system.
>
> The digestive system is a group of organs that work together to break down food into smaller substances called nutrients. These nutrients are absorbed by the body and used for energy, growth, and repair.
>
> Every time you eat rice, vegetables, fruits, fish, or meat, your digestive system begins working. It changes the food into simpler substances that the body can use. The parts of the food that cannot be digested are prepared for removal as waste.
>
> The digestive system includes the mouth, gullet or esophagus, stomach, small intestine, and large intestine. Each organ has a special function, but they work together to complete the process of digestion.
>
> **Functions of the Digestive System**
>
> The digestive system performs several important functions that help the body stay healthy and active.
> • Breaking Down Food. The digestive system breaks large pieces of food into smaller substances that the body can use. This process begins in the mouth and continues through the digestive organs.
> • Digesting Food. Food is broken down through two processes:
> • Mechanical digestion – the physical breaking down of food into smaller pieces, such as chewing food with the teeth and mixing food in the stomach.
> • Chemical digestion – the breaking down of food using digestive juices and substances called enzymes.
> • Absorbing Nutrients. After food is broken down into simpler substances, nutrients are absorbed mainly through the walls of the small intestine. These nutrients enter the blood and are carried to different parts of the body.
> • Absorbing Water. The large intestine absorbs much of the remaining water and some salts from undigested food materials. This helps form solid waste.
> • Removing Waste. The digestive system prepares undigested materials for removal from the body through the anus during bowel movements.
>
> Remember: Digestion does not only break down food. It also helps the body absorb nutrients and remove waste.

Keyword card — **Remember**:

> The digestive system breaks down food, absorbs nutrients, and removes undigested waste from the body.

Figure: none shipped (see Illustrations).

#### Section 2 of 4 — Major Organs of the Digestive System

*Source:* Digestive System.docx › Major Organs of the Digestive System (intro; A. Mouth; B. Gullet (Esophagus); C. Stomach; D. Small Intestine, whose Remember line is the keyword card; E. Large Intestine) with their Remember lines; Table 1 (Major Organs and Their Functions, from Flow of Food Through the Digestive System) shown as a list. C. Stomach has no Remember line in the source. Figures 3–7 not shipped: rights unverified.

> The digestive system is made up of different organs that work together to process the food we eat.
>
> The five major organs emphasized in this lesson are the mouth, gullet, stomach, small intestine, and large intestine.
>
> **Major Organs and Their Functions**
>
> • Mouth – Chews food and mixes it with saliva.
> • Gullet (Esophagus) – Pushes swallowed food toward the stomach.
> • Stomach – Churns food and mixes it with digestive juices.
> • Small Intestine – Completes most digestion and absorbs nutrients.
> • Large Intestine – Absorbs remaining water and forms feces.
>
> **A. Mouth**
>
> The mouth is the first part of the digestive system. It is where food enters the body and where digestion begins.
>
> Inside the mouth are the teeth, tongue, and salivary glands. These structures work together to prepare food for swallowing.
>
> Important Structures and Their Functions:
> • Teeth – cut, tear, and grind food into smaller pieces.
> • Tongue – moves food around the mouth and helps push it toward the throat for swallowing.
> • Salivary glands – produce saliva, a liquid that moistens food and contains an enzyme that begins breaking down starch.
>
> When you eat rice, for example, your teeth chew the rice into smaller pieces. Saliva mixes with the rice, making it soft and easier to swallow. An enzyme in saliva called amylase begins breaking down starch into simpler sugars.
>
> Main Functions of the Mouth:
> • Receives food.
> • Breaks food into smaller pieces through chewing.
> • Mixes food with saliva.
> • Begins the digestion of starch.
> • Forms food into a soft mass called a bolus for swallowing.
>
> Remember: Digestion begins in the mouth through chewing and the action of saliva.
>
> **B. Gullet (Esophagus)**
>
> The gullet, also called the esophagus, is a muscular tube that connects the throat to the stomach.
> • After food is chewed and swallowed, it passes through the esophagus and travels toward the stomach.
> • The esophagus does not digest food significantly. Its main function is to transport swallowed food to the stomach.
> • The walls of the esophagus contain muscles that contract and relax in a wave-like movement called peristalsis.
> • Peristalsis pushes food downward toward the stomach, even when a person is not standing upright.
>
> Main Functions of the Gullet:
> • Serves as a passageway for swallowed food.
> • Transports food from the throat to the stomach.
> • Uses wave-like muscle movements called peristalsis to push food downward.
>
> Remember: The gullet is like a food passageway that pushes swallowed food toward the stomach.
>
> **C. Stomach**
>
> The stomach is a J-shaped, muscular organ located in the upper part of the abdomen, below the diaphragm.
> • When food reaches the stomach, the stomach muscles contract and relax to mix the food with digestive juices. These juices contain substances that help break down food, especially proteins.
> • The stomach also contains an acid that helps kill many harmful microorganisms that may enter the body with food.
> • As the food is mixed and broken down, it becomes a thick, soupy mixture called chyme.
> • The stomach does not complete all digestion. It gradually releases the partially digested food into the small intestine.
>
> Main Functions of the Stomach:
> • Temporarily stores food.
> • Mixes and churns food using muscular movements.
> • Produces digestive juices that help break down food, especially proteins.
> • Helps destroy many harmful microorganisms through stomach acid.
> • Releases partially digested food into the small intestine.
>
> **D. Small Intestine**
>
> The small intestine is a long, narrow, and coiled tube located in the abdomen. Although it is called the small intestine because it is narrower than the large intestine, it is actually several meters long.
>
> It is one of the most important organs of digestion because most chemical digestion and nutrient absorption take place here.
> • When partially digested food from the stomach enters the small intestine, it mixes with digestive juices from the pancreas and bile from the liver and gallbladder. These substances help break down food further.
> • The inner walls of the small intestine contain millions of tiny finger-like structures called villi. The villi increase the surface area, allowing nutrients to be absorbed efficiently.
> • The absorbed nutrients pass into the blood and are transported to different parts of the body.
>
> For example:
> • Carbohydrates are broken down into simple sugars, such as glucose.
> • Proteins are broken down into amino acids.
> • Fats are broken down into fatty acids and other smaller substances.
>
> Main Functions of the Small Intestine:
> • Completes most chemical digestion.
> • Breaks food down into simpler nutrients.
> • Absorbs most nutrients from digested food.
> • Transfers absorbed nutrients into the blood for distribution throughout the body.
>
> **E. Large Intestine**
>
> The large intestine is a wider and shorter tube that comes after the small intestine. It surrounds part of the small intestine in the abdomen.
> • After most nutrients have been absorbed in the small intestine, the remaining undigested materials move into the large intestine.
> • The large intestine absorbs much of the remaining water and some salts from these materials. This helps turn the remaining waste into a more solid form called feces.
> • The feces are stored in the rectum until they are removed from the body through the anus during a bowel movement.
>
> Main Functions of the Large Intestine:
> • Absorbs much of the remaining water and some salts.
> • Helps form solid waste or feces.
> • Temporarily stores feces in the rectum.
> • Helps remove undigested waste from the body.
>
> Remember: The large intestine absorbs remaining water and helps prepare undigested materials for removal from the body.

Keyword card — **Remember**:

> The small intestine is the main site where nutrients from digested food are absorbed into the blood.

Shows an **Open 3D viewer** button.

Figure: none shipped (see Illustrations).

#### Section 3 of 4 — How the Digestive System Works?

*Source:* Digestive System.docx › How the Digestive System Works? (intro; Steps 1–6); Flow of Food Through the Digestive System (paragraph; its Remember line is the keyword card; Table 1 is in section 2); Other Important Organs That Help in Digestion (A. Liver, paragraph 1; B. Gallbladder with its six steps; C. Pancreas with its process, Another important function and Remember line; Trivia), moved after the steps. Figures 8–15 not shipped: rights unverified.

> The digestive system works through a series of connected processes. Each organ performs a specific task to make sure that the food we eat is properly broken down, nutrients are absorbed, and waste is removed.
>
> Let us follow the journey of a piece of bread as it travels through the digestive system.
>
> **Step 1. Food Enters the Mouth**
>
> Digestion begins when food enters the mouth.
> • The teeth chew food into smaller pieces.
> • The tongue moves food around the mouth.
> • Saliva moistens food and begins breaking down starch.
> • The chewed food forms a soft mass called a bolus.
>
> What happens? The food is mechanically and chemically broken down.
>
> **Step 2. Food Travels Through the Gullet (Esophagus)**
>
> After swallowing, food passes through the gullet or esophagus.
> • The esophagus receives the swallowed food.
> • Its muscles contract and relax in wave-like movements.
> • This movement, called peristalsis, pushes food toward the stomach.
>
> What happens? The food is transported from the mouth and throat to the stomach.
>
> **Step 3. Food Is Mixed in the Stomach**
>
> When food reaches the stomach:
> • Stomach muscles contract and relax to churn food.
> • Digestive juices mix with the food.
> • Stomach acid helps break down food and kill many harmful microorganisms.
> • Food becomes a thick, soupy mixture called chyme.
>
> What happens? The food is further broken down and prepared for the small intestine.
>
> **Step 4. Nutrients Are Digested and Absorbed in the Small Intestine**
>
> The chyme moves into the small intestine.
> • Digestive juices from the pancreas and bile from the liver help break down food further.
> • Food is broken down into simpler nutrients.
> • Tiny structures called villi absorb nutrients through the intestinal walls.
> • Nutrients enter the blood and travel to different parts of the body.
>
> What happens? Most digestion is completed, and most nutrients are absorbed into the bloodstream.
>
> **Step 5. Water Is Absorbed in the Large Intestine**
>
> The remaining undigested materials move into the large intestine.
> • Much of the remaining water and some salts are absorbed.
> • The remaining waste becomes more solid.
> • Feces are formed and moved toward the rectum.
>
> What happens? The water is absorbed, and solid waste is formed.
>
> **Step 6. Waste Is Removed from the Body**
>
> The feces are stored in the rectum until they are ready to leave the body.
> • The rectum temporarily stores feces.
> • During a bowel movement, feces pass through the anus.
> • Undigested waste is removed from the body.
>
> What happens? The digestive system removes waste that the body cannot use.
>
> **Flow of Food Through the Digestive System**
>
> The food we eat follows a specific pathway as it travels through the digestive system. Each organ performs a particular function before passing the food to the next organ.
>
> **Other Important Organs That Help in Digestion**
>
> Aside from the five major organs discussed, some other organs help the digestive system break down food. These are called accessory organs because food does not pass through them.
>
> **A. Liver**
>
> The liver is a large organ located in the upper right part of the abdomen. It produces a digestive liquid called bile, which helps break large drops of fat into smaller droplets so they can be digested more easily.
>
> **B. Gallbladder**
>
> The gallbladder is a small, pear-shaped organ located beneath the liver. It stores and releases bile into the small intestine when needed.
> • The gallbladder is located beneath the liver.
> • Bile produced by the liver flows into the gallbladder.
> • The gallbladder stores and concentrates bile.
> • When food enters the small intestine, the gallbladder releases bile.
> • Bile breaks large fat droplets into smaller droplets (emulsification).
> • This helps digestive enzymes break down fats more easily.
>
> **C. Pancreas**
>
> The pancreas is located behind the stomach. It produces digestive juices containing enzymes that help break down carbohydrates, proteins, and fats in the small intestine.
>
> The process happens as follows:
> • Produces pancreatic juice. The pancreas makes digestive juice containing enzymes.
> • Releases pancreatic juice. The juice travels through the pancreatic duct into the small intestine.
> • Mixes with food. It combines with partially digested food coming from the stomach.
> • Breaks down nutrients. Pancreatic enzymes help digest:
> • Carbohydrates into simple sugars.
> • Proteins into amino acids.
> • Fats into smaller substances, including fatty acids.
> • Nutrients are absorbed. The small intestine absorbs the digested nutrients into the blood.
>
> Another important function: The pancreas also produces insulin, a hormone that helps control the amount of sugar (glucose) in the blood.
>
> Remember: The pancreas produces digestive juices that help break down carbohydrates, proteins, and fats in the small intestine.
>
> Trivia: The liver, gallbladder, and pancreas help digestion, but food does not pass through these organs.

Keyword card — **Remember**:

> Food travels from the mouth to the gullet, stomach, small intestine, and large intestine before the remaining waste is removed from the body.

Shows an **Open 3D viewer** button.

Figure: none shipped (see Illustrations).

#### Section 4 of 4 — How Nutrients Help the Body?

*Source:* Digestive System.docx › How Nutrients Help the Body? with Table 2 (Nutrients in the Body) shown as a list and its Remember line (keyword card); How to Keep the Digestive System Healthy? (typo “function\tn well” fixed); Summary of the Lesson.

> After food is digested and broken down into simpler substances, the nutrients are absorbed into the blood and transported to different parts of the body.
>
> Different nutrients have different functions.
>
> **Nutrients in the Body**
>
> • Carbohydrates – Provide energy for daily activities. Food Sources: Rice, bread, corn, potatoes
> • Proteins – Help build and repair body tissues. Food Sources: Fish, eggs, chicken, beans
> • Fats – Provide stored energy and help protect organs. Food Sources: Nuts, oils, avocado
> • Vitamins – Help the body function properly and stay healthy. Food Sources: Fruits and vegetables
> • Minerals – Support strong bones, teeth, and other body functions. Food Sources: Milk, fish, leafy vegetables
> • Water – Helps transport nutrients and regulate body temperature. Food Sources: Drinking water, fruits, vegetables
>
> **How to Keep the Digestive System Healthy?**
>
> The digestive system needs proper care to function well. Developing healthy eating habits and practicing good hygiene can help prevent digestive problems.
>
> Here are some ways to maintain a healthy digestive system:
> • Eat a Balanced Diet. Include fruits, vegetables, whole grains, fish, and other nutritious foods in your meals.
> • Eat Fiber-Rich Foods. Foods such as bananas, papayas, vegetables, oats, and whole grains help support proper bowel movement.
> • Drink Enough Water. Water helps digestion and prevents hard stools that may cause constipation.
> • Chew Food Properly. Chewing food well makes swallowing easier and helps begin digestion.
> • Wash Your Hands Before Eating. Proper handwashing helps prevent harmful microorganisms from entering the digestive system.
> • Eat Clean and Safe Food. Wash fruits and vegetables, cook food properly, and avoid spoiled or contaminated food.
> • Exercise Regularly. Walking, playing, dancing, and other physical activities help support normal digestion.
> • Avoid Eating Too Much Junk Food. Limit foods that are high in sugar, salt, and unhealthy fats.
> • Maintain Regular Bowel Habits. Do not ignore the natural urge to have a bowel movement.
>
> **Summary of the Lesson**
>
> The digestive system is a group of organs that work together to break down food into simpler substances called nutrients. These nutrients are absorbed by the body and used for energy, growth, and repair.
>
> The five major organs emphasized in this lesson are:
> • Mouth – receives food, chews it, and mixes it with saliva. Digestion begins here.
> • Gullet or Esophagus – transports swallowed food from the throat to the stomach through wave-like movements called peristalsis.
> • Stomach – churns food and mixes it with digestive juices to form a thick mixture called chyme.
> • Small Intestine – completes most digestion and absorbs most nutrients into the blood.
> • Large Intestine – absorbs much of the remaining water and helps form solid waste.
>
> Other organs, such as the liver, gallbladder, and pancreas, help the digestive process by producing, storing, or releasing substances that break down food.
>
> Food travels through the digestive system in a specific order: mouth, gullet, stomach, small intestine, and large intestine. The remaining waste is stored in the rectum and removed through the anus.
>
> The digestive system plays an important role in maintaining good health. By eating nutritious and fiber-rich foods, drinking enough water, practicing proper hygiene, exercising regularly, and maintaining healthy eating habits, we can help our digestive system function properly.

Keyword card — **Remember**:

> The digestive system makes nutrients available to the body. These nutrients help us grow, repair damaged tissues, and perform daily activities.

Figure: none shipped (see Illustrations).

### Part labels (Organ detail chips, 3D viewer labels and info sheet)

| Label | Description shown | GLB node | Source |
| --- | --- | --- | --- |
| Mouth | The mouth is the first part of the digestive system. It is where food enters the body and where digestion begins. | `mouth` | Digestive System.docx › A. Mouth, paragraph 1 |
| Gullet (esophagus) | The gullet, also called the esophagus, is a muscular tube that connects the throat to the stomach. | `esophagus` | Digestive System.docx › B. Gullet (Esophagus), paragraph 1 |
| Stomach | The stomach is a J-shaped, muscular organ located in the upper part of the abdomen, below the diaphragm. | `stomach` | Digestive System.docx › C. Stomach, paragraph 1 |
| Small intestine | The small intestine is a long, narrow, and coiled tube located in the abdomen. Although it is called the small intestine because it is narrower than the large intestine, it is actually several meters long. | `small_intestine` | Digestive System.docx › D. Small Intestine, paragraph 1 |
| Large intestine | The large intestine is a wider and shorter tube that comes after the small intestine. It surrounds part of the small intestine in the abdomen. | `large_intestine` | Digestive System.docx › E. Large Intestine, paragraph 1 |
| Liver | The liver is a large organ located in the upper right part of the abdomen. It produces a digestive liquid called bile, which helps break large drops of fat into smaller droplets so they can be digested more easily. | `liver` | Digestive System.docx › Other Important Organs That Help in Digestion › A. Liver, paragraph 1 |
| Gallbladder | The gallbladder is a small, pear-shaped organ located beneath the liver. It stores and releases bile into the small intestine when needed. | `gallbladder` | Digestive System.docx › Other Important Organs That Help in Digestion › B. Gallbladder, paragraph 1 |
| Pancreas | The pancreas is located behind the stomach. It produces digestive juices containing enzymes that help break down carbohydrates, proteins, and fats in the small intestine. | `pancreas` | Digestive System.docx › Other Important Organs That Help in Digestion › C. Pancreas, paragraph 1 |

### Quiz (20 of the module's 20 assessment items)

#### Q1 — Assessment item 1 (lesson section 2)

> During lunchtime, Miguel eats a piece of bread. Before swallowing, he chews it several times and notices that it becomes softer. Which organ begins the process of digestion?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Stomach | The stomach further breaks down food after it is swallowed. |
| B ✅ | Mouth | The mouth is where digestion begins. Teeth chew food, and saliva starts breaking down starch. |
| C | Small intestine | The small intestine is where most nutrient absorption occurs. |
| D | Large intestine | The large intestine mainly absorbs remaining water and helps form waste. |

Correct: **B** (index 1). Explanation (`why`, always shown): The mouth is where digestion begins. Teeth chew food, and saliva starts breaking down starch.

#### Q2 — Assessment item 2 (lesson section 2)

> Ana accidentally swallows a small piece of bread. The bread moves downward toward her stomach even when she is standing. What makes this movement possible?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | The stomach pulls the bread downward. | The stomach receives food but does not pull it through the esophagus. |
| B | The teeth push the bread into the stomach. | Teeth chew food but do not push it toward the stomach. |
| C ✅ | The esophagus uses wave-like muscle movements called peristalsis. | Peristalsis is the wave-like contraction and relaxation of muscles that pushes food through the esophagus. |
| D | The small intestine pulls the bread toward itself. | The small intestine receives food after it leaves the stomach. |

Correct: **C** (index 2). Explanation (`why`, always shown): Peristalsis is the wave-like contraction and relaxation of muscles that pushes food through the esophagus.

#### Q3 — Assessment item 3 (lesson section 2)

> A learner eats rice during breakfast. While chewing, saliva mixes with the rice and begins breaking down starch. Which substance in saliva helps perform this process?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A ✅ | Amylase | Amylase is an enzyme in saliva that begins breaking down starch into simpler sugars. |
| B | Bile | Bile helps break large fat droplets into smaller droplets in the small intestine. |
| C | Stomach acid | Stomach acid is found in the stomach, not saliva. |
| D | Water only | Water moistens food but does not perform the starch-digesting action of amylase. |

Correct: **A** (index 0). Explanation (`why`, always shown): Amylase is an enzyme in saliva that begins breaking down starch into simpler sugars.

#### Q4 — Assessment item 4 (lesson section 2)

> After eating lunch, food reaches the stomach. The stomach muscles squeeze and mix the food with digestive juices. What is the main result of this process?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Food immediately becomes solid waste. | Solid waste is formed later in the large intestine. |
| B | All nutrients enter the blood. | Most nutrient absorption happens in the small intestine. |
| C | Water is completely removed from the food. | The large intestine absorbs much of the remaining water. |
| D ✅ | Food becomes a thick, soupy mixture called chyme. | The stomach churns food and mixes it with digestive juices, forming chyme. |

Correct: **D** (index 3). Explanation (`why`, always shown): The stomach churns food and mixes it with digestive juices, forming chyme.

#### Q5 — Assessment item 5 (lesson section 2)

> A learner asks why the stomach produces acid. Which answer BEST explains its importance?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | It absorbs all nutrients from food. | Most nutrient absorption happens in the small intestine. |
| B ✅ | It helps break down food and kills many harmful microorganisms. | Stomach acid helps digestion, particularly protein digestion, and kills many harmful microorganisms. |
| C | It transports food to the mouth. | The esophagus transports food toward the stomach. |
| D | It forms solid waste from undigested food. | The large intestine helps form solid waste. |

Correct: **B** (index 1). Explanation (`why`, always shown): Stomach acid helps digestion, particularly protein digestion, and kills many harmful microorganisms.

#### Q6 — Assessment item 6 (lesson section 2)

> During a science lesson, the teacher explains that most nutrients from digested food enter the bloodstream through the walls of a particular organ. Which organ is being described?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Stomach | The stomach mixes food with digestive juices but does not absorb most nutrients. |
| B | Gullet | The gullet transports swallowed food to the stomach. |
| C ✅ | Small intestine | Most nutrients are absorbed through the walls of the small intestine into the blood. |
| D | Large intestine | The large intestine mainly absorbs remaining water and some salts. |

Correct: **C** (index 2). Explanation (`why`, always shown): Most nutrients are absorbed through the walls of the small intestine into the blood.

#### Q7 — Assessment item 7 (lesson section 2)

> Inside the small intestine are millions of tiny finger-like structures that help absorb nutrients. What are these structures called?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A ✅ | Villi | Villi are tiny finger-like structures that increase the surface area of the small intestine and help absorb nutrients. |
| B | Teeth | Teeth are found in the mouth and help chew food. |
| C | Muscles | Muscles help move food, but they are not the tiny finger-like structures responsible for nutrient absorption. |
| D | Cartilage | Cartilage is a flexible tissue found in parts of the body, including certain joints, the nose, and ears. |

Correct: **A** (index 0). Explanation (`why`, always shown): Villi are tiny finger-like structures that increase the surface area of the small intestine and help absorb nutrients.

#### Q8 — Assessment item 8 (lesson section 4)

> After digestion, nutrients enter the blood and are carried to different parts of the body. Why is this process important?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | It changes nutrients into undigested waste. | Nutrients are useful substances, not undigested waste. |
| B | It prevents the body from using food. | The purpose of digestion is to make nutrients available for the body to use. |
| C | It sends all food directly back to the stomach. | Nutrients are transported through the blood to body cells, not sent back to the stomach. |
| D ✅ | It provides the body with materials needed for energy, growth, and repair. | Nutrients provide energy and materials needed for growth and repair. |

Correct: **D** (index 3). Explanation (`why`, always shown): Nutrients provide energy and materials needed for growth and repair.

#### Q9 — Assessment item 9 (lesson section 2)

> A learner eats a meal containing rice, fish, and vegetables. Which organ completes most chemical digestion and absorbs most of the nutrients?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Mouth | The mouth begins digestion through chewing and saliva. |
| B ✅ | Small intestine | Most chemical digestion and nutrient absorption occur in the small intestine. |
| C | Gullet | The gullet transports food to the stomach. |
| D | Large intestine | The large intestine mainly absorbs remaining water and forms feces. |

Correct: **B** (index 1). Explanation (`why`, always shown): Most chemical digestion and nutrient absorption occur in the small intestine.

#### Q10 — Assessment item 10 (lesson section 2)

> After most nutrients have been absorbed, the remaining undigested materials move into another organ. What happens next?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | The remaining materials return to the mouth. | Food does not normally return to the mouth after reaching the intestines. |
| B | The stomach produces more teeth. | The stomach does not produce teeth. |
| C ✅ | The large intestine absorbs much of the remaining water. | The large intestine absorbs much of the remaining water from undigested materials. |
| D | The gullet changes the waste into nutrients. | The gullet transports food but does not convert waste into nutrients. |

Correct: **C** (index 2). Explanation (`why`, always shown): The large intestine absorbs much of the remaining water from undigested materials.

#### Q11 — Assessment item 11 (lesson section 2)

> Carlo does not drink enough water and often has difficulty passing stool. Which digestive organ is directly involved in absorbing water from undigested materials?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A ✅ | Large intestine | The large intestine absorbs much of the remaining water. If too much water is removed, stools may become hard and difficult to pass. |
| B | Mouth | The mouth begins digestion and mixes food with saliva. |
| C | Gullet | The gullet transports swallowed food. |
| D | Stomach | The stomach churns food and mixes it with digestive juices. |

Correct: **A** (index 0). Explanation (`why`, always shown): The large intestine absorbs much of the remaining water. If too much water is removed, stools may become hard and difficult to pass.

#### Q12 — Assessment item 12 (lesson section 1)

> A learner eats food containing carbohydrates, proteins, and fats. Which statement BEST describes the role of digestive enzymes?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | They prevent food from being broken down. | Enzymes help break down food rather than prevent digestion. |
| B | They transport food through the esophagus. | Peristalsis moves food through the esophagus. |
| C | They turn all nutrients into water. | Enzymes do not turn all nutrients into water. |
| D ✅ | They help break down food into simpler substances. | Digestive enzymes help break down carbohydrates, proteins, and fats into simpler substances that the body can absorb. |

Correct: **D** (index 3). Explanation (`why`, always shown): Digestive enzymes help break down carbohydrates, proteins, and fats into simpler substances that the body can absorb.

#### Q13 — Assessment item 13 (lesson section 3)

> During digestion, bile is released into the small intestine. Which organ produces bile?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Stomach | The stomach produces gastric juices. |
| B ✅ | Liver | The liver produces bile, which helps break large fat droplets into smaller droplets. |
| C | Large intestine | The large intestine absorbs remaining water. |
| D | Gullet | The gullet transports food. |

Correct: **B** (index 1). Explanation (`why`, always shown): The liver produces bile, which helps break large fat droplets into smaller droplets.

#### Q14 — Assessment item 14 (lesson section 3)

> A learner says that the liver and pancreas are not important because food does not pass through them. Which statement BEST explains why the learner is incorrect?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | These organs store all the food eaten by a person. | These organs do not store all the food eaten. |
| B | These organs are responsible for chewing food. | Chewing is performed by the teeth in the mouth. |
| C ✅ | These organs produce substances that help break down food. | The liver produces bile, while the pancreas produces digestive juices containing enzymes that help break down food. |
| D | These organs push food from the mouth to the stomach. | Food travels through the mouth and esophagus to the stomach. |

Correct: **C** (index 2). Explanation (`why`, always shown): The liver produces bile, while the pancreas produces digestive juices containing enzymes that help break down food.

#### Q15 — Assessment item 15 (lesson section 3)

> Which of the following shows the CORRECT pathway of food through the digestive system?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A ✅ | Mouth → Gullet → Stomach → Small Intestine → Large Intestine | This is the correct pathway followed by food through the major digestive organs. |
| B | Mouth → Stomach → Gullet → Large Intestine → Small Intestine | Food passes through the gullet before reaching the stomach, and the small intestine comes before the large intestine. |
| C | Stomach → Mouth → Small Intestine → Gullet → Large Intestine | Food enters through the mouth, not the stomach. |
| D | Mouth → Small Intestine → Stomach → Gullet → Large Intestine | Food must pass through the stomach before entering the small intestine. |

Correct: **A** (index 0). Explanation (`why`, always shown): This is the correct pathway followed by food through the major digestive organs.

#### Q16 — Assessment item 16 (lesson section 2)

> Imagine that the small intestine is not working properly. Which process would most likely be affected?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Chewing food into smaller pieces. | Chewing takes place in the mouth. |
| B | Transporting swallowed food to the stomach. | Transporting swallowed food is the function of the gullet. |
| C | Mixing food with saliva. | Mixing food with saliva occurs in the mouth. |
| D ✅ | Absorbing most nutrients from digested food. | The small intestine is the main organ responsible for absorbing most nutrients from digested food. |

Correct: **D** (index 3). Explanation (`why`, always shown): The small intestine is the main organ responsible for absorbing most nutrients from digested food.

#### Q17 — Assessment item 17 (lesson section 3)

> A learner eats a banana. After digestion, some nutrients are absorbed and used by the body, while the undigested materials continue through the digestive tract. Which statement BEST describes this process?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | All the food becomes waste immediately after swallowing. | Food is not immediately converted into waste after swallowing. |
| B ✅ | Useful nutrients are absorbed, while undigested materials move toward the large intestine. | The small intestine absorbs useful nutrients, while remaining undigested materials continue to the large intestine. |
| C | All nutrients are absorbed in the mouth. | The mouth begins digestion but does not absorb most nutrients. |
| D | Undigested food returns to the stomach after reaching the large intestine. | Undigested materials do not normally return to the stomach after reaching the large intestine. |

Correct: **B** (index 1). Explanation (`why`, always shown): The small intestine absorbs useful nutrients, while remaining undigested materials continue to the large intestine.

#### Q18 — Assessment item 18 (lesson section 4)

> Which combination of habits BEST helps maintain a healthy digestive system?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Eating only meat and avoiding water. | A healthy diet requires different nutrients, and water is important for normal digestion. |
| B | Eating quickly and skipping fruits and vegetables. | Eating too quickly and avoiding fruits and vegetables may negatively affect digestion. |
| C ✅ | Eating balanced meals, drinking enough water, and exercising regularly. | A balanced diet, sufficient water, and regular exercise support healthy digestion. |
| D | Avoiding physical activities and eating too much junk food. | Too much junk food and lack of physical activity are unhealthy habits. |

Correct: **C** (index 2). Explanation (`why`, always shown): A balanced diet, sufficient water, and regular exercise support healthy digestion.

#### Q19 — Assessment item 19 (lesson section 2)

> During a classroom discussion, four learners explain the function of the digestive organs. Which statement is CORRECT?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A ✅ | The mouth begins digestion, the gullet transports food, the stomach mixes food, the small intestine absorbs most nutrients, and the large intestine absorbs remaining water. | Each organ has a specific function, and all work together to complete digestion. |
| B | The mouth absorbs most nutrients, the gullet produces bile, and the stomach removes solid waste. | The mouth does not absorb most nutrients, the gullet does not produce bile, and the stomach does not remove solid waste. |
| C | The stomach absorbs all nutrients, while the small intestine stores feces. | Most nutrients are absorbed in the small intestine, not the stomach. The rectum stores feces. |
| D | The large intestine begins digestion, while the mouth removes waste. | Digestion begins in the mouth, and waste removal occurs through the anus. |

Correct: **A** (index 0). Explanation (`why`, always shown): Each organ has a specific function, and all work together to complete digestion.

#### Q20 — Assessment item 20 (lesson section 3)

> Imagine that you eat a complete meal containing rice, fish, vegetables, and fruit. Which statement BEST explains how the digestive system works as a whole?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | The mouth and stomach perform all digestive activities, while the intestines have no important function. | The intestines play very important roles in digestion and nutrient absorption. |
| B | Food moves directly from the mouth to the large intestine without passing through other organs. | Food passes through the gullet and stomach before reaching the intestines. |
| C | The digestive system only stores food until the body needs it. | The digestive system does more than store food. It breaks down food, absorbs nutrients, and removes waste. |
| D ✅ | Different digestive organs work together to break down food, absorb nutrients and water, and remove undigested waste. | The digestive organs work together in an organized process to digest food, absorb useful substances, and remove undigested waste. |

Correct: **D** (index 3). Explanation (`why`, always shown): The digestive organs work together in an organized process to digest food, absorb useful substances, and remove undigested waste.

<!-- END GENERATED CONTENT -->

### AI Tutor answers (saved, offline)

| Question (app copy) | Answer (verbatim) | Source |
| --- | --- | --- |
| What happens to food after we eat? | Food travels from the mouth to the gullet, stomach, small intestine, and large intestine before the remaining waste is removed from the body. | Flow of Food Through the Digestive System, Remember line |
| What are the five major organs of the digestive system? | The five major organs emphasized in this lesson are the mouth, gullet, stomach, small intestine, and large intestine. | Major Organs of the Digestive System |
| Where does digestion begin? | Digestion begins in the mouth through chewing and the action of saliva. | A. Mouth, Remember line |
| What does the stomach do? | When food reaches the stomach, the stomach muscles contract and relax to mix the food with digestive juices. These juices contain substances that help break down food, especially proteins. | C. Stomach |
| What does the small intestine do? | The small intestine is the main site where nutrients from digested food are absorbed into the blood. | D. Small Intestine, Remember line |
| What does the large intestine do? | The large intestine absorbs remaining water and helps prepare undigested materials for removal from the body. | E. Large Intestine, Remember line |

The earlier general answer to "What happens to food after we eat?" ("It goes down the oesophagus to
the stomach…", not from any source) was removed; the question now has the sourced answer above and
is shown only while Digestive is published.

### Quiz source and corrections (2026-12-27)

All 20 questions come from the client's `Digestive quiz.docx`
(`design/client-feedback/2026-12-27-questions/`, with a readable `.md` copy) in the same order.
They replace the earlier 5-question quiz. `scripts/content/client_quiz.py` imports them and checks
every answer key against its option and its "Correct." explanation. Missing final full stops were
added. Notes elsewhere in this document about a 5-item quiz, and their Q1–Q5 numbers, describe the
earlier version.

No content corrections were needed.

## Illustrations

| Asset | Status |
| --- | --- |
| DOCX figures 1–15 (incl. animated GIFs 2 and 3) and decorative images | **Not shipped.** No rights or provenance information is recorded in the DOCX. Figure stages are hidden when `figure` is empty |
| `assets/images/digestive.png` (lesson, Lessons row, Home, Progress) | Rendered from the app's own `digestive-system.glb` with `scripts/artwork/render-organ.html?m=digestive-system.glb&a=15&crop=0.03&hide=mouth&fit=0.56` (front view turned 15°, the mouth left out so the abdomen fills the picture). Same licence and credit as the model |
| `assets/ar-cards/card_digestive.png` and page 3 of `docs/ar-cards/body-explorer-ar-cards.pdf` | Built by `scripts/build-ar-cards.mjs` from the same render (`assets/ar-cards/renders/digestive.png`). The Circulatory and Respiratory cards are unchanged (byte-identical) |

## 3D model — `assets/models/digestive-system.glb`

| | |
| --- | --- |
| Source | **BodyParts3D**: 3.0 `BodyParts3D_3.0_obj_99.zip` (https://dbarchive.biosciencedbc.jp/data/bodyparts3d/20110915/) for every trunk organ; 4.0 `partof_BP3D_4.0_obj_99.zip` + `partof_element_parts.txt` (https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/) for the mouth. The raw archives are the official downloads used for C2, kept outside the repo |
| Licence | **CC BY-SA 2.1 Japan** — https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en (both releases) |
| Required credit | "BodyParts3D, © The Database Center for Life Science licensed under CC Attribution-Share Alike 2.1 Japan". Shown under the model as "3D model: BodyParts3D © DBCLS, CC BY-SA 2.1 JP" (`modelCredit`) and stored in the GLB `asset.copyright` |
| Redistribution | Allowed, including commercially, with attribution. The GLB is an adaptation and stays CC BY-SA 2.1 JP |
| Why this route | As for C1 and C2: no free tool in the session can generate 3-D meshes, so a freely licensed anatomical mesh was used |
| Build | `node scripts/build-bp3d-model.mjs digestive <4.0 objDir> <partof_element_parts.txt> <3.0 objDir>` with the part list in `scripts/models/digestive.mjs`, then `node scripts/build-model-meta.mjs`. The shared builder gained one option, `anchor: { near: [x, y, z] }` (see below); heart.glb and lungs.glb are unchanged |
| Geometry | Y-up, metres, origin at the bounding-box centre, anterior faces +Z. 8 part nodes, **33,986 triangles, 608 KB**, no textures (flat PBR colours), no compression. About 23 × 72 × 17 cm, mouth to rectum |
| Why two releases | The trunk organs all come from 3.0 so they share one frame: 4.0's stomach, gullet and gallbladder sit 10–25 mm lower than 3.0's (mixing them would push the gallbladder out of the liver), and 4.0 splits the liver, small and large intestine into many segment, wall-layer and vessel files. 3.0 has no tongue or gums, and its teeth would sit about 10 mm off 4.0's jaw, so the mouth is 4.0 only and has **no teeth** |
| Known gaps | The throat (pharynx) is in neither release, so the mouth floats above the gullet with an empty gap (as the nose does in `lungs.glb`). The cecum is not a separate mesh in 3.0's colon; the appendix is included. The salivary glands are only the two submandibular glands (4.0 has no parotid or sublingual glands as separate parts) |

### Part-to-node mapping

| Visible label | GLB node | BodyParts3D element(s) |
| --- | --- | --- |
| Mouth | `mouth` | 4.0: FJ1252 gingiva of upper jaw, FJ1253 gingiva of lower jaw, FJ2761 tongue, FJ2766 left and FJ2768 right submandibular gland (all parts of "mouth", FMA49184) |
| Gullet (esophagus) | `esophagus` | 3.0: FMA7131 esophagus |
| Stomach | `stomach` | 3.0: FMA7148 stomach |
| Small intestine | `small_intestine` | 3.0: FMA7206 duodenum, FMA7207 jejunum, FMA7208 ileum |
| Large intestine | `large_intestine` | 3.0: FMA14543nsn colon, FMA14542 appendix, FMA14544 rectum |
| Liver | `liver` | 3.0: FMA7197 liver |
| Gallbladder | `gallbladder` | 3.0: FMA7202 gallbladder |
| Pancreas | `pancreas` | 3.0: FMA7198nsn pancreas |

`nodeAliases.ts` stays empty: node names equal the `content.json` names. Each node's origin is
its bounding-box centre, where its label anchors, except the large intestine: the colon is a frame
around the small intestine, so its box centre lies among the small-intestine coils. Its anchor is
the colon's surface point nearest the front of the ascending colon (body's right, BodyParts3D
point −95, −200, 960 mm).

### Model validation

Automated checks (pass, `c3Content.test.ts`): every labelled part's node exists in the GLB and in
`modelMeta.json`; orientation holds (liver, gallbladder and the large-intestine label on the
viewer's left in the front view, stomach on the right; mouth above gullet above stomach above
small intestine; liver above gallbladder; pancreas behind the stomach); within budget (≤ 40k
triangles, ≤ 3 MB). `build-model-meta.mjs --check` passes.

Headless render check (Edge, SwiftShader, `render-organ.html`): front, 35° and back views show
the liver over the upper right of the abdomen with the gallbladder beneath it, the J-shaped
stomach on the left, the coiled small intestine framed by the colon, the appendix, the rectum at
the bottom, and the pancreas behind the stomach (visible from the back).

**Anatomy sign-off: pending.** The reviewer should confirm part identity, orientation, relative
positions and label accuracy, especially the following:
- "Mouth" is the gums, tongue and submandibular glands only, with **no teeth** and no lips, and
  there is no throat between the mouth and the gullet.
- The pancreas and most of the gallbladder are hidden behind the stomach and liver in the front
  view (anatomically correct); pupils find them by turning the model or with the label chips.
- "Large intestine" includes the rectum and appendix; the label sits on the ascending colon.

## Build

No installable or pilot APK was built for C3 and the version was not changed
(`android/app/build.gradle` still `1.3-c2-respiratory`, versionCode 5), as the owner asked. The
emulator checks below used a temporary x86_64 release build (JS bundled, no Metro), installed with
`adb install -r` and not kept.

| | |
| --- | --- |
| Migration | None needed. Digestive never had lesson sections or quiz items before C3 (its old placeholder had `totalLessons: 7` but no sections), so no pupil can have saved progress or quiz attempts for it |

## Test results

Run on 2026-12-12 from the working tree that becomes the C3 commit.

### Project checks

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | ✅ 0 errors |
| `npm run lint` | ✅ 0 problems |
| `npm test -- --runInBand` | ✅ 20 suites, 233 tests. New: C3 content integrity (GLB nodes, model metadata, budget, orientation, picture and AR card, ordered food-route steps, quiz answer mapping, tutor visibility); tutor matcher cases for Digestive |
| Verbatim check vs DOCX | ✅ 234/256 exact; the other 22 are the documented formatting edits (pieces verbatim) and the typo fix |

### Device: Android emulators (not a physical device)

Temporary x86_64 release build (JS bundled, no Metro), **airplane mode on**, installed as an
upgrade over the existing C2 build with its pupils. Not kept, not copied to `dist/`.

| # | Check | Result |
| --- | --- | --- |
| 1 | Tablet `AR_Tablet_10` landscape: upgrade keeps both pupils; Home **Continue** moves from the finished Respiratory topic to Digestive System 0/4 with the new picture | ✅ |
| 2 | Lessons lists three topics; Digestive path shows 4 sections and Quiz | ✅ |
| 3 | Sections 1 → 4 readable: function bullets, Table 1 and Table 2 lists, Steps 1–6 headings with "What happens?" lines, Remember lines and keyword boxes; credit under the picture | ✅ |
| 4 | 3D viewer: model loads; eight chips; labels attach to Mouth, Gullet (esophagus), Stomach; Large intestine label sits on the ascending colon; tapping the liver mesh selects "Liver"; Pancreas chip anchors behind the stomach; both stat tiles | ✅ |
| 5 | Section 4 → **Take the quiz** ("Digestive system quiz", 5 items, "New badge: Digestive Expert" toast); one wrong on purpose → NOT QUITE with feedback and explanation; Results 4/5, "Strong work on the digestive system.", review shows the correct answer; **Try again** starts a fresh attempt at 1 of 5 | ✅ |
| 6 | Progress shows Digestive system (sections 4/4, best score 4 / 5); Achievements: **Digestive Expert** earned, **AR Adventurer** now listed (not yet earned) | ✅ |
| 7 | AI Tutor offline: typing "large intestine" answers with the saved large-intestine answer | ✅ |
| 8 | AR & 3D on x86_64: "AR isn't ready on this device yet." → Open 3D viewer, titled Digestive system | ✅ |
| 9 | Dark mode + tablet portrait: 3D viewer, labels, eight chips, info card | ✅ |
| 10 | Phone `Medium_Phone_API_37.0` (412 dp) at **1.3× font**, upgrade keeps pupils: Lessons, section 1 and section 2 (long) reflow without clipping; 3D viewer chips and stats fit | ✅ |
| 11 | Phone at 1.3×: the in-model label pill "Gullet (esophagus)" is cut to "Gullet (esophag…" (the overlay keeps pills on one line, at most half the stage wide). The chip below and the info card show the full name | ⚠️ open item 11 |

Not checked this round: the AR card on a real ARCore device, TalkBack, a physical tablet or phone.

## Owner test walkthrough (≈ 10 minutes)

There is no new APK for C3. To try it, ask for a pilot build, or run it from the repository.

1. Turn on **airplane mode**. **Lessons** → Digestive system. Read sections 1–4; in section 3
   follow Steps 1–6.
2. In section 2 or 3, tap **Open 3D viewer**: rotate, tap the stomach, tap the Pancreas chip
   (it is behind the stomach), toggle labels, **Reset**.
3. On section 4 choose **Take the quiz**; get one wrong on purpose, finish, then **Try again**.
4. **Progress** and **Achievements**: Digestive rows, "Digestive Expert", and AR Adventurer now
   listed.
5. **AI Tutor**: tap "Where does digestion begin?" or type "large intestine".
6. On an ARCore device, print the updated card PDF (now 3 cards) and point **AR & 3D** at the
   Digestive card.

Please send feedback per step number, plus your device model and Android version.

## Open items and blockers

| # | Item | Type | Owner / next step |
| --- | --- | --- | --- |
| 1 | **Science/clinical review** of the lesson excerpts, part descriptions, quiz selection and model (see the sign-off list above) | **Blocked: reviewer not designated** | Client to name the reviewer |
| 2 | **Teacher review** of the app copy listed above, the four-section grouping (sections 2 and 3 are long), the table-as-list layout, the 5-item quiz choice and grade fit | Pending | Teacher reviewer |
| 3 | AR card tracking on an ARCore device | Blocked: no physical device | Owner, with the C1 AR checklist |
| 4 | Physical device run, TalkBack, physical tablet | Blocked: no device | As for C1 and C2 |
| 5 | DOCX figures not shipped: rights unknown | Pending rights decision | Client to confirm licence or supply cleared art |
| 6 | Model: no teeth or throat in the mouth part; the cecum is not separate | Model | After reviewer feedback; a team-supplied model may replace it |
| 7 | Source issues: liver step list gap, "function n well", duplicate figure numbers, no stomach Remember line, items 19–20 without letters | For the content author | Fix in the DOCX |
| 8 | Optional food-route tap-through activity | Deferred | Consider with the interactive games task |
| 9 | No pilot APK for C3 | By owner request | Build on request |
| 10 | Owner approval of C3 before starting C4 (Skeletal) | **Done 2026-12-12** (C4 started; items 1–9 and 11 stay open) | Owner |
| 11 | ~~Phone at 1.3× font: the 3D-viewer label pill truncates "Gullet (esophagus)"~~ **Fixed 2026-12-20**: long names wrap in the pill. Checked on the phone emulator at 1.3× | Done | — |
