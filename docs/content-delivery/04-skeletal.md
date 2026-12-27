# C4 — Skeletal System delivery

| | |
| --- | --- |
| **Status** | **Pending review**: content, model and device checks are waiting on reviewer, owner and physical-device sign-off (see [Open items](#open-items-and-blockers)) |
| Phase / runtime ID | C4 · `skeleton` · content version `skeleton:c4` |
| Source | `docs/AR CONTENTS/Skeletal System.docx` (local, git-ignored) |
| Topic brief | [content-topics/04-skeletal.md](../content-topics/04-skeletal.md) |
| Pilot build | **None built for C4** (the owner asked for no installable APK unless requested). Testing used a temporary x86_64 release build on emulators only. Latest pilot remains `1.3-c2-respiratory` (versionCode 5) |
| Started | 2026-12-12, on the owner's go-ahead to start C4 (C1–C3 device and reviewer checks stay open) |
| Science / clinical reviewer | _Not yet assigned; approval and date pending_ |
| Owner approval to start C5 | Given 2026-12-12 (the owner approved starting C5 with the C1–C4 device and reviewer checks still open) |

## Competency and objectives (from the source)

> **Competency:** Identify the major parts of the skeletal system and explain how bones and joints
> support, protect, and enable movement of the human body.

At the end of this lesson, you should be able to:

1. Identify the major parts of the human skeletal system. → Section 2; 3D model; quiz Q2
2. Describe the important functions of bones and joints. → Sections 1 and 3; Q1, Q3
3. Explain how the skeletal system supports and protects internal organs. → Sections 1–2; Q1
4. Differentiate the major types of joints and describe how they allow movement. → Section 3; Q3
5. Explain how bones, joints, and muscles work together to produce body movements. → Section 4;
   Q4
6. Identify simple ways to keep the skeletal system healthy → Section 4; Q5

Curriculum or grade alignment has **not** been confirmed with a teacher reviewer, so the app
makes no curriculum claim.

## Pupil flow as built

Skeletal uses the same screens as the earlier topics (`docs/02-screens.md`); nothing in the flow
is topic-specific.

1. **Lessons** lists Skeletal system fourth, with its picture, blurb and learning path
   (4 sections, then Quiz).
2. **Lesson (4 sections).** Step bars and "Section n of 4". Section 2 sets **Open 3D viewer**
   (`showModel`); on tablets every section shows the skeleton picture and the viewer button in
   the side pane, as for the other topics.
3. **Joint comparison without the model.** Section 3 describes the four joint types (hinge,
   ball-and-socket, pivot, gliding) with their examples and functions, then shows the source's
   Table 1 as a list, so the brief's joint question (quiz Q3) can be answered from the reader
   alone. Cartilage and ligaments follow in the same section. The whole-skeleton model does not
   show joint detail; no joint diagrams are shipped (DOCX figures not cleared).
4. **Section 4** ends with **Take the quiz** and **Back to lessons**; either records completion
   once.
5. **Quiz** (5 items) → **Results** with review and retry.
6. **3D Viewer / AR.** The 3D viewer shows `skeleton.glb` with eight labelled, pickable parts.
   The AR Scanner recognises the new Skeletal card (`card_skeleton`); devices without ARCore get
   the 3D viewer instead.
7. **Achievements:** "Skeletal Expert" is earned by finishing the four sections (existing
   `{topic} Expert` rule; no rule changes).
8. **AI Tutor:** six saved Skeletal answers (below). The earlier unsourced general answer to
   "Why do we have bones?" was replaced by a sourced answer to the same question.

## Learner-facing content

The block below is generated from `data/content.json` by
`python -I scripts/content/render_delivery.py data/content.json skeleton docs/content-delivery/04-skeletal.md`.
The JSON itself is produced by `scripts/content/c4_skeletal.py`, which also documents the
formatting-only edits. Do not hand-edit this block.

**Verbatim check** (script reads `word/document.xml` directly): 244 of 254 learner-facing strings
(blurb, part descriptions, body lines, keyword boxes, quiz stems/options/feedback, tutor answers)
match the DOCX text exactly; 3 of those are quiz stems that Word splits over two lines. The other
10 are the formatting edits below, and every piece of each one is verbatim in the DOCX (each
numbered function heading and each Table 1 cell was checked on its own). No wording was changed.

**Formatting-only edits:**
- Section 1: the five numbered functions ("1. Providing Support and Shape" + its sentence) are
  shown as one bullet each, "Providing Support and Shape. Bones form the framework…" (5 strings).
  The three protecting bones nested under "2. Protecting Internal Organs" are shown as bullets at
  the same level.
- Sections 2 and 3: the letters are dropped from the headings "A. Bones", "B. Joints" and
  "C. Cartilage and Ligaments", because the three parts are split across two sections and
  "Joints" is section 3's title. "Joints" is not repeated as a heading inside section 3.
- Section 3: **Table 1** (Comparison of the Different Types of Joints) is shown as a list under
  that heading: its header row as the lead line, "Type of Joint – Example – Movement", then one
  bullet per row, "Hinge – Elbow and knee – Bends and straightens" (5 strings).
- Section 3: the bold list label "Ligaments" is dropped, because the next sentence starts with
  "Ligaments are strong bands…". The "Remember the Difference:" text box (Word runs its four lines
  together) is shown as a lead line and four bullets.
- Option letters and the "Correct." / "Incorrect." prefixes are dropped, as in C1–C3.
- Word layout artifacts dropped: figure captions that Word runs into a list item ("Figure 4.
  Appendicular Skeleton" into "Legs and feet…") or into "Function:" lines; headings and text boxes
  that appear twice in the XML (once per drawing fallback); leading tabs and spaces; a tab inside
  the A. Bones paragraph.
- Missing final periods are **kept as written**: the last healthy habit ("…or other physical
  activities"), the last "Remember the Difference" line ("Ligaments connect bones to other
  bones") and the examples lists ("Elbow joint", "Some joints in the wrist").

**Selections and order (for the reviewer):**
- Section 4: the heading "How Does Body Movement Happen?" is left out; in the DOCX it only
  introduces Figure 11 (an animated GIF, not shipped), so it would sit over nothing.
- Remember lines used as keyword cards are not repeated in the body: Introduction (section 1),
  Two Main Divisions (section 2), Joints (section 3) and How Bones and Joints Work Together
  (section 4). The other Remember lines (Functions; Process of Body Movement) stay in the body.
- Sections follow the brief and the DOCX order; nothing was moved.

**Suspected source errors (shipped verbatim, for the reviewer):**
- 2. Ball-and-Socket Joint: "One rounded bone **fit** into a cup-like opening of another bone."
  Probably "fits". Shipped as written; the content author should confirm.
- Functions of Skeletal System, Remember line: it ends "Let us discover these amazing
  functions!" although the functions have just been listed (it reads like an introduction).
  Shipped as written.
- Pivot joint: the text gives "the first and second vertebrae in the neck" while Table 1 says
  "Neck". Consistent, just less specific; noted only.
- Learning objective 6 ends without a period (not shipped).
- Assessment items not used: item 6's feedback for A ends without a period; item 15 ("longest
  bone", the femur) and item 10 ("tendons connect muscles to bones") rely on facts that are not
  in the lesson text (only in feedback or the unshipped Figure 2).

**Not from the source (app UI copy, pending teacher review):** the stat labels "bones in an
adult" / "main divisions"; the part labels, which are the source's list terms ("Skull",
"Vertebral column", "Rib cage", "Sternum", "Shoulder girdle", "Arms and hands", "Pelvic girdle",
"Legs and feet"); the tutor question wording; and the shared buttons and results notes listed in
the C1 document. The part descriptions are the source's "Term – function." list lines, so each
starts by repeating the label (for example "Skull – protects the brain.").

<!-- BEGIN GENERATED CONTENT -->

### Topic card (Lessons row and Organ detail)

| Field | Text shown | Source |
| --- | --- | --- |
| Name | Skeletal system | Module title |
| Lesson title | Skeletal System | Module title |
| Blurb | The skeletal system is one of the major systems of the human body. It is made up of bones, joints, cartilage, and ligaments that work together to provide support, protection, and movement. | Introduction, paragraph 3 |
| Stat | **206** bones in an adult | Skeletal System.docx › Introduction, paragraph 3: “An adult human body normally has 206 bones, while babies are born with more bones that gradually join together as they grow.” |
| Stat | **2** main divisions | Skeletal System.docx › Two Main Divisions of the Human Skeleton: “The human skeleton is divided into two major groups:” 1. Axial Skeleton, 2. Appendicular Skeleton |

### Lesson sections (screen order)

#### Section 1 of 4 — Introduction

*Source:* Skeletal System.docx › Introduction and its Remember line (keyword card); Functions of Skeletal System (items 1–5, with the three protecting bones under item 2) and its Remember line. Figure 1 (Overview of Skeletal System) and the functions pictures not shipped: rights unverified.

> Have you ever wondered how you are able to stand, walk, run, jump, or bend your body? What keeps your body from becoming soft and shapeless? What protects your brain, heart, and lungs from injury?
>
> These activities are made possible by the skeletal system.
>
> The skeletal system is one of the major systems of the human body. It is made up of bones, joints, cartilage, and ligaments that work together to provide support, protection, and movement. An adult human body normally has 206 bones, while babies are born with more bones that gradually join together as they grow.
>
> The skeleton serves as the framework of the body. It gives the body its shape, supports its weight, and protects important internal organs. It also works with the muscular system to allow the body to perform different movements.
>
> **Functions of Skeletal System**
>
> The skeletal system performs several important functions that help the body work properly.
> • Providing Support and Shape. Bones form the framework of the body. They help us stand upright, maintain our body shape, and support our weight. Without bones, our bodies would not have a firm structure.
> • Protecting Internal Organs. Some bones protect important organs from injury.
> • The skull protects the brain.
> • The rib cage protects the heart and lungs.
> • The vertebral column or backbone protects the spinal cord.
> • Allowing Body Movement. Bones work together with muscles and joints to produce movement. Muscles pull on bones, while joints allow bones to move in different directions. This allows us to walk, run, jump, bend, and perform everyday activities.
> • Producing Blood Cells. Some bones contain a soft tissue called bone marrow. The red bone marrow produces blood cells, including red blood cells, white blood cells, and platelets.
> • Storing Minerals. Bones store important minerals such as calcium and phosphorus. These minerals help keep bones strong and support other body functions.
>
> Remember: Our bones do more than give our body shape and help us stand. They also protect our important organs, help us move, store minerals, and produce blood cells. Let us discover these amazing functions!

Keyword card — **Remember**:

> The skeletal system provides the body's framework, protects important organs, and works with muscles and joints to make movement possible.

Figure: none shipped (see Illustrations).

#### Section 2 of 4 — Major Parts of the Skeletal System

*Source:* Skeletal System.docx › Major Parts of the Skeletal System (intro; A. Bones); Two Main Divisions of the Human Skeleton (1. Axial Skeleton; 2. Appendicular Skeleton) and its Remember line (keyword card). Figures 2–4 (Major Bones of the Human Body, Axial Skeleton, Appendicular Skeleton) not shipped: rights unverified; the 3D model shows the same parts.

> The skeletal system is made up of bones and other structures that work together to support the body and allow movement.
>
> **Bones**
>
> Bones are hard and strong structures that form the framework of the body. They support body weight, protect internal organs, and work with muscles to produce movement. The human skeleton contains bones of different shapes and sizes. Each bone has a specific location and function.
>
> **Two Main Divisions of the Human Skeleton**
>
> The human skeleton is divided into two major groups:
>
> **1. Axial Skeleton**
>
> The axial skeleton forms the central part of the body. It supports the head, neck, and trunk and protects important organs.
>
> It includes:
> • Skull – protects the brain.
> • Vertebral column – supports the body and protects the spinal cord.
> • Rib cage – protects the heart and lungs.
> • Sternum – forms the front part of the rib cage.
>
> **2. Appendicular Skeleton**
>
> The appendicular skeleton includes the bones of the arms, legs, shoulders, and hips. These bones help the body perform movements such as walking, running, lifting, and reaching. It includes:
> • Shoulder girdle – connects the arms to the main skeleton.
> • Arms and hands – help in lifting, holding, and grasping objects.
> • Pelvic girdle – connects the legs to the main skeleton.
> • Legs and feet – support body weight and help in walking, running, and jumping.

Keyword card — **Remember**:

> The axial skeleton protects and supports the central part of the body, while the appendicular skeleton helps us move our arms and legs.

Shows an **Open 3D viewer** button.

Figure: none shipped (see Illustrations).

#### Section 3 of 4 — Joints

*Source:* Skeletal System.docx › B. Joints (intro; Types of Joints 1–4 with examples and functions; Table 1, Comparison of the Different Types of Joints, shown as a list) and its Remember line (keyword card); C. Cartilage and Ligaments with the Remember the Difference box. Figures 5–9 (joint and cartilage diagrams) not shipped: rights unverified; the lesson text and list carry the comparison without the model.

> A joint is the place where two or more bones meet. Joints allow the bones to move and help the body perform different activities.
>
> For example, when you bend your elbow, the bones of your upper arm and forearm move at the elbow joint.
>
> **Types of Joints**
>
> There are different types of joints in the human body. Some allow a wide range of movement, while others allow only limited movement or no movement at all.
>
> **1. Hinge Joint**
>
> A hinge joint allows movement mainly in one direction, similar to the opening and closing of a door. Examples are:
> • Elbow joint
> • Knee joint
>
> Function: Allows the arms and legs to bend and straighten.
>
> **2. Ball-and-Socket Joint**
>
> A ball-and-socket joint allows movement in many directions. One rounded bone fit into a cup-like opening of another bone. Examples are:
> • Shoulder joint
> • Hip joint
>
> Function: Allows the arms and legs to move forward, backward, sideways, and rotate.
>
> **3. Pivot Joint**
>
> A pivot joint allows one bone to rotate around another bone. Examples are:
> • Joint between the first and second vertebrae in the neck.
>
> Function: Allows the head to turn from side to side.
>
> **4. Gliding Joint**
>
> A gliding joint allows bones to slide or glide over one another.
>
> Examples:
> • Some joints in the wrist
> • Some joints in the ankle
>
> Function: Allows small sliding movements of the hands and feet.
>
> **Comparison of the Different Types of Joints**
>
> Type of Joint – Example – Movement
> • Hinge – Elbow and knee – Bends and straightens
> • Ball-and-socket – Shoulder and hip – Moves in many directions
> • Pivot – Neck – Rotates or turns
> • Gliding – Wrist and ankle – Slides or glides
>
> **Cartilage and Ligaments**
>
> Aside from bones and joints, other structures help keep the skeletal system strong and functioning properly.
>
> Cartilage is a smooth and flexible tissue found at the ends of many bones. It covers the ends of bones where they meet at joints.
>
> Its main functions are:
> • Reduces friction between bones.
> • Prevents bones from rubbing directly against each other.
> • Helps absorb shock during movement.
> • Supports flexible body parts such as the nose and ears.
>
> Ligaments are strong bands of connective tissue that connect one bone to another bone. Their main functions are:
> • Hold bones together at joints.
> • Help keep joints stable.
> • Prevent excessive or unusual movement that may cause injury.
>
> Remember the Difference:
> • Bones provide support and protection.
> • Joints connect bones and allow movement.
> • Cartilage cushions the ends of bones.
> • Ligaments connect bones to other bones

Keyword card — **Remember**:

> Joints allow bones to move. Different types of joints allow different kinds of movement.

Figure: none shipped (see Illustrations).

#### Section 4 of 4 — How Bones and Joints Work Together to Produce Movement?

*Source:* Skeletal System.docx › How Bones and Joints Work Together to Produce Movement? (intro; Example: Bending and Straightening the Arm, A and B) and its Remember line (keyword card); Process of Body Movement (heading “How Does Body Movement Happen?” left out: it only introduces Figure 11) with its Remember line; How to Keep the Skeletal System Healthy?; Summary of the Lesson. Figures 10–11 not shipped: rights unverified.

> The skeletal system does not work alone. Bones and joints work together with muscles to produce body movements. Bones provide support and act as levers, joints serve as points where bones move, and muscles provide the force needed for movement.
>
> For example, when you bend your arm, the muscles pull on the bones, causing them to move at the elbow joint.
>
> **Example: Bending and Straightening the Arm**
>
> **A. Bending the Arm**
>
> When you bend your arm to bring your hand closer to your shoulder:
> • The brain sends a message through the nerves to the arm muscles.
> • The biceps muscle contracts or tightens.
> • The triceps muscle relaxes.
> • The contracting biceps pulls on the forearm bones through tendons.
> • The forearm moves at the elbow joint.
> • The arm bends.
>
> **B. Straightening the Arm**
>
> When you straighten your bent arm:
> • The brain sends another message through the nerves.
> • The triceps muscle contracts.
> • The biceps muscle relaxes.
> • The triceps pulls on the forearm bones through tendons.
> • The forearm moves in the opposite direction at the elbow joint.
> • The arm straightens.
>
> **Process of Body Movement**
>
> When we perform activities such as walking, running, jumping, or writing, the skeletal and muscular systems work together.
>
> For example, when you walk, the bones in your legs move at the hip, knee, and ankle joints. The muscles contract and relax to pull the bones, allowing your legs and feet to move forward and backward.
>
> Remember: The brain sends the message, the muscles provide the force, the bones move, and the joints allow movement.
>
> **How to Keep the Skeletal System Healthy?**
>
> Our bones and joints need proper care to remain strong and healthy. Developing healthy habits while we are young can help prevent bone problems and injuries as we grow older.
>
> Here are some simple ways to take care of the skeletal system:
> • Eat Calcium-Rich Foods. Eat foods such as milk, cheese, yogurt, small fish with edible bones, and green leafy vegetables. Calcium helps keep bones strong.
> • Get Enough Vitamin D. Vitamin D helps the body absorb calcium. Safe exposure to sunlight and eating foods such as eggs and fish can help provide vitamin D.
> • Exercise Regularly. Walking, running, dancing, jumping, and playing sports help strengthen bones and muscles.
> • Maintain Proper Posture. Sit, stand, and walk properly to help maintain good body alignment and reduce unnecessary strain.
> • Avoid Carrying Heavy Objects Improperly. Use proper body movements when lifting or carrying objects to prevent injuries.
> • Get Enough Sleep and Rest. Adequate sleep supports the body's growth and development.
> • Protect Your Body from Injuries. Wear appropriate protective equipment when participating in sports, cycling, or other physical activities
>
> **Summary of the Lesson**
>
> The skeletal system is one of the major systems of the human body. It is made up of bones, joints, cartilage, and ligaments that work together to provide support, protection, and movement.
> • Bones form the framework of the body, support body weight, protect internal organs, store minerals, and help produce blood cells.
> • Joints are places where two or more bones meet. They allow the body to bend, turn, rotate, and perform different movements.
> • Cartilage is a smooth and flexible tissue that cushions the ends of bones and reduces friction.
> • Ligaments are strong tissues that connect bones to other bones and help stabilize joints.
>
> The human skeleton is divided into two major groups: the axial skeleton and the appendicular skeleton. The axial skeleton includes the skull, vertebral column, and rib cage, while the appendicular skeleton includes the bones of the arms, legs, shoulders, and hips.
>
> There are different types of joints, including hinge, ball-and-socket, pivot, and gliding joints. Each type allows specific movements.
>
> The skeletal system works together with the muscular system to produce body movement. Muscles pull on bones, while joints allow bones to move. Through this cooperation, we can walk, run, jump, bend, and perform everyday activities.
>
> By eating nutritious foods, exercising regularly, maintaining proper posture, and protecting our bodies from injuries, we can keep our skeletal system strong and healthy.

Keyword card — **Remember**:

> Bones cannot move by themselves. Muscles pull on bones, while joints allow bones to move. Together, these structures make body movement possible.

Figure: none shipped (see Illustrations).

### Part labels (Organ detail chips, 3D viewer labels and info sheet)

| Label | Description shown | GLB node | Source |
| --- | --- | --- | --- |
| Skull | Skull – protects the brain. | `skull` | Skeletal System.docx › Two Main Divisions of the Human Skeleton › 1. Axial Skeleton, list item 1 |
| Vertebral column | Vertebral column – supports the body and protects the spinal cord. | `vertebral_column` | Skeletal System.docx › Two Main Divisions of the Human Skeleton › 1. Axial Skeleton, list item 2 |
| Rib cage | Rib cage – protects the heart and lungs. | `rib_cage` | Skeletal System.docx › Two Main Divisions of the Human Skeleton › 1. Axial Skeleton, list item 3 |
| Sternum | Sternum – forms the front part of the rib cage. | `sternum` | Skeletal System.docx › Two Main Divisions of the Human Skeleton › 1. Axial Skeleton, list item 4 |
| Shoulder girdle | Shoulder girdle – connects the arms to the main skeleton. | `shoulder_girdle` | Skeletal System.docx › Two Main Divisions of the Human Skeleton › 2. Appendicular Skeleton, list item 1 |
| Arms and hands | Arms and hands – help in lifting, holding, and grasping objects. | `arms_hands` | Skeletal System.docx › Two Main Divisions of the Human Skeleton › 2. Appendicular Skeleton, list item 2 |
| Pelvic girdle | Pelvic girdle – connects the legs to the main skeleton. | `pelvic_girdle` | Skeletal System.docx › Two Main Divisions of the Human Skeleton › 2. Appendicular Skeleton, list item 3 |
| Legs and feet | Legs and feet – support body weight and help in walking, running, and jumping. | `legs_feet` | Skeletal System.docx › Two Main Divisions of the Human Skeleton › 2. Appendicular Skeleton, list item 4 (Figure 4 caption run into it in Word dropped) |

### Quiz (20 of the module's 20 assessment items)

#### Q1 — Assessment item 1 (lesson section 1)

> During a school activity, the teacher asks the learners to stand straight without leaning on anything. Which characteristic of the skeletal system makes this possible?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Bones produce energy for the body. | Bones do not produce energy for the body. Energy comes from the food we eat and the processes inside our cells. |
| B ✅ | Bones provide a strong framework that supports the body. | Bones form the body's framework, giving it shape and helping it stand upright. |
| C | Bones control the amount of air entering the lungs. | Breathing is mainly controlled by the respiratory system, including the diaphragm and other breathing muscles. |
| D | Bones digest the food we eat. | Food digestion is performed by the digestive system. |

Correct: **B** (index 1). Explanation (`why`, always shown): Bones form the body's framework, giving it shape and helping it stand upright.

#### Q2 — Assessment item 2 (lesson section 1)

> A child accidentally falls while playing and hits the back of his head. Which part of the skeletal system provides protection to the brain?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Vertebral column | The vertebral column protects the spinal cord. |
| B | Rib cage | The rib cage protects the heart and lungs. |
| C ✅ | Skull | The skull surrounds and protects the brain from injury. |
| D | Pelvis | The pelvis supports the upper body and protects some internal organs in the pelvic area. |

Correct: **C** (index 2). Explanation (`why`, always shown): The skull surrounds and protects the brain from injury.

#### Q3 — Assessment item 3 (lesson section 2)

> During a science experiment, learners observe a model of the human skeleton. The teacher explains that the skeleton has two major divisions. Which statement correctly describes these divisions?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A ✅ | The axial skeleton includes the central part of the body, while the appendicular skeleton includes the limbs and their supporting girdles. | The axial skeleton includes the skull, vertebral column, and rib cage. The appendicular skeleton includes the arms, legs, shoulder girdle, and pelvic girdle. |
| B | The axial skeleton includes only the legs, while the appendicular skeleton includes the head. | The axial skeleton includes the central framework, not only the legs. |
| C | The axial skeleton is responsible for movement, while the appendicular skeleton produces blood cells. | Both divisions contribute to body support and movement. The appendicular skeleton does not produce blood cells as its main function. |
| D | Both divisions contain exactly the same bones and perform the same functions. | The two divisions have different bones and functions. |

Correct: **A** (index 0). Explanation (`why`, always shown): The axial skeleton includes the skull, vertebral column, and rib cage. The appendicular skeleton includes the arms, legs, shoulder girdle, and pelvic girdle.

#### Q4 — Assessment item 4 (lesson section 3)

> While playing basketball, Mark bends his elbow to throw the ball. Which type of joint allows his elbow to bend and straighten?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Pivot joint | A pivot joint allows rotation, such as turning the head. |
| B | Gliding joint | A gliding joint allows bones to slide over one another. |
| C | Ball-and-socket joint | A ball-and-socket joint allows movement in many directions, such as at the shoulder. |
| D ✅ | Hinge joint | The elbow is a hinge joint that allows the arm to bend and straighten. |

Correct: **D** (index 3). Explanation (`why`, always shown): The elbow is a hinge joint that allows the arm to bend and straighten.

#### Q5 — Assessment item 5 (lesson section 3)

> Ana raises her arms, moves them sideways, and rotates them while dancing. Which type of joint allows her shoulders to perform these movements?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Hinge joint | Hinge joints mainly allow bending and straightening. |
| B ✅ | Ball-and-socket joint | The shoulder is a ball-and-socket joint that allows the arm to move in many directions and rotate. |
| C | Pivot joint | Pivot joints allow rotational movement, such as turning the head. |
| D | Gliding joint | Gliding joints allow small sliding movements, such as those in the wrist. |

Correct: **B** (index 1). Explanation (`why`, always shown): The shoulder is a ball-and-socket joint that allows the arm to move in many directions and rotate.

#### Q6 — Assessment item 6 (lesson section 3)

> During a classroom discussion, a learner asks why people can turn their heads from left to right. Which type of joint makes this movement possible?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Hinge joint | A hinge joint allows bending and straightening. |
| B | Gliding joint | A gliding joint allows bones to slide over one another. |
| C ✅ | Pivot joint | The pivot joint between the first and second neck vertebrae allows the head to turn from side to side. |
| D | Ball-and-socket joint | A ball-and-socket joint allows movement in many directions, such as at the shoulder and hip. |

Correct: **C** (index 2). Explanation (`why`, always shown): The pivot joint between the first and second neck vertebrae allows the head to turn from side to side.

#### Q7 — Assessment item 7 (lesson section 3)

> A learner observes that the small bones in the wrist can slide over one another when the hand moves. What type of joint allows this movement?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A ✅ | Gliding joint | Gliding joints allow small sliding movements between bones, such as some bones in the wrist and ankle. |
| B | Hinge joint | Hinge joints mainly allow bending and straightening. |
| C | Pivot joint | Pivot joints allow rotation around another bone. |
| D | Ball-and-socket joint | Ball-and-socket joints allow movement in many directions. |

Correct: **A** (index 0). Explanation (`why`, always shown): Gliding joints allow small sliding movements between bones, such as some bones in the wrist and ankle.

#### Q8 — Assessment item 8 (lesson section 4)

> While running, a learner's knees bend and straighten repeatedly. Which statement BEST explains how this movement happens?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | The bones move independently without the help of muscles. | Bones cannot move independently. They need muscles to provide the pulling force. |
| B | The joints produce all the force needed to move the legs. | Joints allow movement but do not produce the force needed to move bones. |
| C | The skin pulls the bones to produce movement. | The skin covers and protects the body but does not pull bones to produce movement. |
| D ✅ | Muscles pull on the bones while the knee joints allow them to move. | Muscles contract and pull on bones, while the knee joints allow the legs to bend and straighten. |

Correct: **D** (index 3). Explanation (`why`, always shown): Muscles contract and pull on bones, while the knee joints allow the legs to bend and straighten.

#### Q9 — Assessment item 9 (lesson section 1)

> A child is learning about the structures that protect internal organs. Which combination correctly identifies the bones and the organs they protect?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Skull – Heart; Rib cage – Brain | The skull protects the brain, not the heart. The rib cage protects the heart and lungs. |
| B ✅ | Skull – Brain; Rib cage – Heart and lungs | The skull protects the brain, while the rib cage surrounds and protects the heart and lungs. |
| C | Femur – Brain; Pelvis – Lungs | The femur supports body weight and helps movement. The pelvis does not protect the lungs. |
| D | Humerus – Heart; Vertebral column – Stomach | The humerus supports arm movement, while the vertebral column protects the spinal cord. |

Correct: **B** (index 1). Explanation (`why`, always shown): The skull protects the brain, while the rib cage surrounds and protects the heart and lungs.

#### Q10 — Assessment item 10 (lesson section 3)

> During a science activity, learners examine a model of a knee joint. They discover a smooth tissue covering the ends of the bones. What is the main function of this tissue?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | To connect muscles to bones | Tendons connect muscles to bones. |
| B | To produce blood cells | Bone marrow produces blood cells. |
| C ✅ | To reduce friction and cushion the bones | Cartilage covers the ends of many bones, reducing friction and cushioning them during movement. |
| D | To make the bones move without muscles | Cartilage does not move bones by itself. Muscles provide the force for movement. |

Correct: **C** (index 2). Explanation (`why`, always shown): Cartilage covers the ends of many bones, reducing friction and cushioning them during movement.

#### Q11 — Assessment item 11 (lesson section 3)

> A learner accidentally twists his knee while playing sports. The doctor explains that a strong band of tissue connecting one bone to another may have been injured. What structure is being described?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A ✅ | Ligament | Ligaments are strong bands of connective tissue that connect one bone to another and help stabilize joints. |
| B | Cartilage | Cartilage cushions the ends of bones and reduces friction. |
| C | Tendon | Tendons connect muscles to bones, not bones to other bones. |
| D | Bone marrow | Bone marrow is soft tissue inside certain bones that produces blood cells. |

Correct: **A** (index 0). Explanation (`why`, always shown): Ligaments are strong bands of connective tissue that connect one bone to another and help stabilize joints.

#### Q12 — Assessment item 12 (lesson section 1)

> The teacher explains that bones are not completely solid inside. Some contain a soft tissue that produces blood cells. What is this tissue called?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Ligament | Ligaments connect bones to other bones. |
| B | Cartilage | Cartilage is a smooth and flexible tissue that cushions bones. |
| C | Tendon | Tendons connect muscles to bones. |
| D ✅ | Bone marrow | Bone marrow is found inside certain bones. Red bone marrow produces blood cells, including red blood cells, white blood cells, and platelets. |

Correct: **D** (index 3). Explanation (`why`, always shown): Bone marrow is found inside certain bones. Red bone marrow produces blood cells, including red blood cells, white blood cells, and platelets.

#### Q13 — Assessment item 13 (lesson section 4)

> During a health lesson, the teacher asks why calcium is important for the skeletal system. Which answer is the MOST appropriate?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Calcium helps the bones become soft and flexible. | Calcium does not make bones soft. It helps maintain their strength. |
| B ✅ | Calcium helps keep bones strong and healthy. | Calcium is an important mineral needed for strong and healthy bones. |
| C | Calcium allows the joints to produce muscles. | Joints do not produce muscles. Muscles are separate body structures. |
| D | Calcium replaces the function of the skull. | Calcium supports bone health but does not replace the skull or its protective function. |

Correct: **B** (index 1). Explanation (`why`, always shown): Calcium is an important mineral needed for strong and healthy bones.

#### Q14 — Assessment item 14 (lesson section 4)

> Carlo wants to pick up a heavy box from the floor. His teacher reminds him to bend his knees and keep his back properly positioned. Why is this important?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | It makes the bones longer immediately. | Bending the knees does not immediately increase bone length. |
| B | It prevents the muscles from working. | Muscles still work when lifting objects. |
| C ✅ | It helps reduce unnecessary strain and the risk of injury. | Using proper body posture and bending the knees when lifting can help reduce unnecessary strain on the back and other body parts. |
| D | It allows the joints to disappear during movement. | Joints remain important during all body movements and do not disappear. |

Correct: **C** (index 2). Explanation (`why`, always shown): Using proper body posture and bending the knees when lifting can help reduce unnecessary strain on the back and other body parts.

#### Q15 — Assessment item 15 (lesson section 2)

> A learner is asked to identify the longest bone in the human body. Which bone should the learner point to?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A ✅ | Femur | The femur, located in the thigh, is the longest and strongest bone in the human body. |
| B | Humerus | The humerus is located in the upper arm. |
| C | Radius | The radius is one of the bones in the forearm. |
| D | Patella | The patella is the kneecap. |

Correct: **A** (index 0). Explanation (`why`, always shown): The femur, located in the thigh, is the longest and strongest bone in the human body.

#### Q16 — Assessment item 16 (lesson section 3)

> Imagine that a person has damaged cartilage in the knee. Which problem might occur during movement?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | The brain can no longer receive messages. | Cartilage damage does not directly prevent the brain from receiving messages. |
| B | The bones will produce too many blood cells. | Cartilage does not control blood cell production. |
| C | The muscles will completely disappear. | Damaged cartilage does not cause muscles to disappear. |
| D ✅ | The bones may rub against each other more, causing pain and difficulty moving. | Cartilage normally reduces friction and cushions bones. When damaged, the bones may rub against each other, causing discomfort and difficulty moving. |

Correct: **D** (index 3). Explanation (`why`, always shown): Cartilage normally reduces friction and cushions bones. When damaged, the bones may rub against each other, causing discomfort and difficulty moving.

#### Q17 — Assessment item 17 (lesson section 4)

> During a science demonstration, the teacher asks learners to explain how the body bends its arm. Which sequence correctly describes the process?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Bones move first → Brain sends a message → Muscles contract → Joints disappear. | Bones do not move first. The brain sends instructions to the muscles before movement occurs. |
| B ✅ | Brain sends a message → Nerves carry the message → Muscles contract and relax → Muscles pull bones → Bones move at the joints. | The brain sends a message through the nerves. The muscles respond by contracting and relaxing, pulling the bones and producing movement at the joints. |
| C | Joints send messages → Bones produce muscles → The arm bends. | Joints do not create muscles or independently send the instructions for movement. |
| D | Muscles relax completely → Bones move without assistance → Movement occurs. | Muscles must contract to provide the force needed to move bones. |

Correct: **B** (index 1). Explanation (`why`, always shown): The brain sends a message through the nerves. The muscles respond by contracting and relaxing, pulling the bones and producing movement at the joints.

#### Q18 — Assessment item 18 (lesson section 4)

> Which of the following activities BEST helps maintain a healthy skeletal system?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Avoiding all physical activities and staying seated all day. | Avoiding physical activity may prevent the body from developing strong bones and muscles. |
| B | Eating sweets instead of nutritious foods. | Sweets alone do not provide the nutrients needed for healthy bones. |
| C ✅ | Exercising regularly, eating calcium-rich foods, and getting enough sleep. | Regular exercise, calcium-rich foods, and enough sleep support bone strength and healthy development. |
| D | Carrying heavy objects using improper posture. | Improper lifting and posture can increase the risk of injury. |

Correct: **C** (index 2). Explanation (`why`, always shown): Regular exercise, calcium-rich foods, and enough sleep support bone strength and healthy development.

#### Q19 — Assessment item 19 (lesson section 4)

> A learner claims that the skeletal system can produce movement without the muscular system. Which statement BEST explains why this claim is incorrect?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A ✅ | Muscles provide the force that pulls bones, while joints allow bones to move. | The skeletal and muscular systems work together. Muscles pull on bones, and joints allow the bones to move. |
| B | Bones produce their own pulling force to move the body. | Bones cannot produce their own pulling force to create movement. |
| C | Joints can move bones even without muscles. | Joints allow movement but require muscles to provide the force. |
| D | The skin is responsible for moving the bones. | The skin protects the body but does not provide the pulling force needed to move bones. |

Correct: **A** (index 0). Explanation (`why`, always shown): The skeletal and muscular systems work together. Muscles pull on bones, and joints allow the bones to move.

#### Q20 — Assessment item 20 (lesson section 1)

> During a school science exhibit, four learners explain the importance of the skeletal system. Which learner provides the MOST complete explanation?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | "The skeletal system is only important because it gives the body its shape." | Providing body shape is only one of the functions of the skeletal system. |
| B | "The skeletal system is responsible only for protecting the brain." | The skeletal system protects several internal organs, not only the brain. |
| C | "The skeletal system allows movement without the help of muscles." | The skeletal system cannot produce movement without the muscular system. |
| D ✅ | "The skeletal system supports the body, protects internal organs, stores minerals, helps produce blood cells, and works with muscles to enable movement." | This answer includes the major functions of the skeletal system: support, protection, movement, mineral storage, and blood cell production. |

Correct: **D** (index 3). Explanation (`why`, always shown): This answer includes the major functions of the skeletal system: support, protection, movement, mineral storage, and blood cell production.

<!-- END GENERATED CONTENT -->

### AI Tutor answers (saved, offline)

| Question (app copy) | Answer (verbatim) | Source |
| --- | --- | --- |
| Why do we have bones? | Our bones do more than give our body shape and help us stand. They also protect our important organs, help us move, store minerals, and produce blood cells. | Functions of Skeletal System, Remember line (first two of its three sentences) |
| How many bones does an adult have? | An adult human body normally has 206 bones, while babies are born with more bones that gradually join together as they grow. | Introduction, paragraph 3 |
| What are the two main divisions of the skeleton? | The human skeleton is divided into two major groups: the axial skeleton and the appendicular skeleton. The axial skeleton includes the skull, vertebral column, and rib cage, while the appendicular skeleton includes the bones of the arms, legs, shoulders, and hips. | Summary of the Lesson |
| What are the types of joints? | There are different types of joints, including hinge, ball-and-socket, pivot, and gliding joints. Each type allows specific movements. | Summary of the Lesson |
| How do bones and muscles make us move? | Bones cannot move by themselves. Muscles pull on bones, while joints allow bones to move. Together, these structures make body movement possible. | How Bones and Joints Work Together to Produce Movement?, Remember line |
| How can I keep my bones healthy? | By eating nutritious foods, exercising regularly, maintaining proper posture, and protecting our bodies from injuries, we can keep our skeletal system strong and healthy. | Summary of the Lesson, last paragraph |

The earlier general answer to "Why do we have bones?" (not from any source) was removed; the
question now has the sourced answer above and is shown only while Skeletal is published. The
matcher scores typed text against the saved question wording only, so "axial and appendicular"
on its own does not find the divisions answer; "main divisions of the skeleton" does.

### Quiz source and corrections (2026-12-27)

All 20 questions come from the client's `Skeletal quiz.docx`
(`design/client-feedback/2026-12-27-questions/`, with a readable `.md` copy) in the same order.
They replace the earlier 5-question quiz. `scripts/content/client_quiz.py` imports them and checks
every answer key against its option and its "Correct." explanation. Missing final full stops were
added. Notes elsewhere in this document about a 5-item quiz, and their Q1–Q5 numbers, describe the
earlier version.

Corrected with the owner's approval; **the client still has to confirm:**

| Item | In the Word file | In the app |
| --- | --- | --- |
| 12 | The explanations for A (Ligament) and B (Cartilage) were swapped | Each sits under its own option |

**For the teacher:** item 15 asks for the longest bone (the femur), which the lesson does not name.
The results note sends pupils to section 2, which covers the bones of the legs.

## Illustrations

| Asset | Status |
| --- | --- |
| DOCX figures 1–11 (incl. animated GIF 11) and decorative images | **Not shipped.** No rights or provenance information is recorded in the DOCX. Figure stages are hidden when `figure` is empty |
| `assets/images/skeleton.png` (lesson, Lessons row, Home, Progress) | Rendered from the app's own `skeleton.glb` with `scripts/artwork/render-organ.html?m=skeleton.glb&a=15&crop=0&fit=0.66` (front view turned 15°, transparent, 800 × 800). The extra margin keeps the whole body inside the AR card's picture area; in the Lessons row thumbnail the slim figure is small. Same licence and credit as the model |
| `assets/ar-cards/card_skeleton.png` and page 4 of `docs/ar-cards/body-explorer-ar-cards.pdf` | Built by `scripts/build-ar-cards.mjs` from the same render (`assets/ar-cards/renders/skeleton.png`). The Circulatory, Respiratory and Digestive cards are unchanged (byte-identical) |

## 3D model — `assets/models/skeleton.glb`

| | |
| --- | --- |
| Source | **BodyParts3D 4.0** `partof_BP3D_4.0_obj_99.zip` + `partof_element_parts.txt` (https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/). The raw archive is the official download used for C2 and C3, kept outside the repo. No 3.0 files are used |
| Licence | **CC BY-SA 2.1 Japan**: https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en |
| Required credit | "BodyParts3D, © The Database Center for Life Science licensed under CC Attribution-Share Alike 2.1 Japan". Shown under the model as "3D model: BodyParts3D © DBCLS, CC BY-SA 2.1 JP" (`modelCredit`) and stored in the GLB `asset.copyright` |
| Redistribution | Allowed, including commercially, with attribution. The GLB is an adaptation and stays CC BY-SA 2.1 JP |
| Why this route | As for C1–C3: no free tool in the session can generate 3-D meshes, so a freely licensed anatomical mesh was used |
| Build | `node scripts/build-bp3d-model.mjs skeleton <4.0 objDir> <partof_element_parts.txt> <3.0 objDir>` with the part list in `scripts/models/skeleton.mjs`, then `node scripts/build-model-meta.mjs`. The shared builder is unchanged |
| Geometry | Y-up, metres, origin at the bounding-box centre, anterior faces +Z. 8 part nodes, **39,688 triangles, 713 KB**, no textures (flat PBR colours, so the AR spec's 2048² skeleton texture allowance is not used), no compression. About 65 × 171 × 25 cm, arms slightly out from the body |
| Triangle budget | The source bones total about 580k triangles. Per-part budgets: skull 9,000; vertebral column 6,000; rib cage 6,000; sternum 800; shoulder girdle 2,400; arms and hands 6,500; pelvic girdle 2,000; legs and feet 7,000 |
| Why one release | Every bone is in 4.0's part_of set, so nothing is mixed with 3.0 (whose trunk sits 10–25 mm higher), and touching bones such as the ribs, sternum and vertebrae line up |
| Known gaps | 4.0 has **no coccyx**, so the vertebral column ends at the sacrum. The vertebral column includes the intervertebral disks (4.0 files them under the vertebral column). The hyoid bone, eyes and lacrimal glands that 4.0 files under the skull, and the vessels and muscles (anconeus; left brachialis and coracobrachialis) and flexor retinacula filed under the free upper limb, are left out. Joints, cartilage (other than the costal cartilages in the rib cage) and ligaments are not modelled; section 3 covers them in text |

### Part-to-node mapping

| Visible label | GLB node | BodyParts3D 4.0 concept(s) (FMA) | Files |
| --- | --- | --- | --- |
| Skull | `skull` | FMA46565 skull, minus FMA52749 hyoid bone, the eye parts (FMA58082, 58236–58243, 58271–58272, 58299–58300, 58828–58829, 58839–58840) and the lacrimal glands (FMA59102–59103): frontal, parietal, temporal, occipital, sphenoid, ethmoid, nasal, lacrimal, zygomatic, palatine bones, maxillae, inferior nasal conchae, vomer, mandible | 22 |
| Vertebral column | `vertebral_column` | FMA13478 vertebral column: atlas, axis, C3–C7, T1–T12, L1–L5, sacrum and the intervertebral disks | 48 |
| Rib cage | `rib_cage` | FMA7480 rib cage minus FMA7485 sternum: left and right ribs 1–12 and costal cartilages 1–7 | 38 |
| Sternum | `sternum` | FMA7485 sternum: manubrium, body, xiphoid process | 3 |
| Shoulder girdle | `shoulder_girdle` | FMA24163 + FMA24164 skeleton of right / left pectoral girdle: clavicles and scapulae | 4 |
| Arms and hands | `arms_hands` | FMA24880 + FMA24881 right / left free upper limb, minus vessels, muscles and flexor retinacula (FMA13325–13326, 22691–22692, 22696–22697, 22707, 22712, 22909–22910, 22935, 37666, 37669, 37705–37706, 40120–40121): humerus, radius, ulna, carpals, metacarpals and phalanges of both arms | 62 |
| Pelvic girdle | `pelvic_girdle` | FMA16582 + FMA16583 right / left pelvic girdle (hip bones) | 2 |
| Legs and feet | `legs_feet` | FMA24882 + FMA24883 right / left free lower limb: femur, patella, tibia, fibula, tarsals, metatarsals and phalanges of both legs | 60 |

`nodeAliases.ts` stays empty: node names equal the `content.json` names. The skull and sternum
labels sit at their bounding-box centres. The other six are anchored with `anchor: { near }`
(BodyParts3D mm), because a paired or ring-shaped part's box centre lies on another bone: rib cage
on the body's left front ribs (95, −175, 1160); vertebral column on the upper lumbar spine just
below the ribs (0, −60, 1000); shoulder girdle on the right clavicle (−90, −140, 1345); arms and
hands on the right humerus (−200, −80, 1150); pelvic girdle on the right hip bone (−115, −110,
880); legs and feet on the left femur (90, −60, 600).

### Model validation

Automated checks (pass, `c4Content.test.ts`): every labelled part's node exists in the GLB and in
`modelMeta.json`; orientation holds (skull above shoulder girdle above sternum above the
vertebral-column label above the pelvic girdle above the legs; sternum in front of the vertebral
column, on the midline; the arm label further out than the rib-cage label); within budget
(≤ 40k triangles, ≤ 3 MB, and more than 20k so it can't be the placeholder).
`build-model-meta.mjs --check` passes.

Headless render check (Edge, SwiftShader, `render-organ.html`): front, 15° and side views
show a complete standing skeleton: skull with mandible, the S-curved spine from atlas to sacrum,
24 ribs with costal cartilages meeting the sternum, clavicles and scapulae, both arms with hands
(fingers visible), hip bones, and both legs with patellae and feet. A first build showed two
muscles on the left upper arm (4.0 files them under the free upper limb); they were removed.

**Anatomy sign-off: pending.** The reviewer should confirm part identity, orientation, relative
positions and label accuracy, especially:
- The sternum is its own label although the source says it "forms the front part of the rib
  cage"; "Rib cage" in the model is the ribs and costal cartilages.
- "Vertebral column" includes the sacrum and the intervertebral disks and has no coccyx.
- Labels for paired parts point at one side only (right arm and shoulder, left leg, right hip).

## Build

No installable or pilot APK was built for C4 and the version was not changed
(`android/app/build.gradle` still `1.3-c2-respiratory`, versionCode 5), as the owner asked. The
emulator checks below used a temporary x86_64 release build (JS bundled, no Metro), installed with
`adb install -r` and not kept.

| | |
| --- | --- |
| Migration | None needed. Skeleton never had lesson sections or quiz items before C4 (its placeholder had `totalLessons: 6` and parts skull, ribs, spine, pelvis, femur, but no sections), so no pupil can have saved progress or quiz attempts for it. The placeholder parts and the unsourced stat "~30% of body weight" are gone |

## Test results

Run on 2026-12-12 from the working tree that becomes the C4 commit.

### Project checks

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | ✅ 0 errors |
| `npm run lint` | ✅ 0 problems |
| `npm test -- --runInBand` | ✅ 21 suites, 246 tests. New: C4 content integrity (GLB nodes, model metadata, budget, orientation, picture and AR card, joint-comparison headings, quiz answer mapping, tutor visibility); tutor matcher cases for Skeletal; published-topic expectations in the C3 test |
| Verbatim check vs DOCX | ✅ 244/254 exact; the other 10 are the documented formatting edits (pieces verbatim) |

### Device: Android emulators (not a physical device)

Temporary x86_64 release build (JS bundled, no Metro), **airplane mode on**, installed as an
upgrade over the existing C3 build with its pupils. Not kept, not copied to `dist/`.

| # | Check | Result |
| --- | --- | --- |
| 1 | Tablet `AR_Tablet_10` landscape: upgrade keeps both pupils; Home **Continue** moves from the finished Digestive topic to Skeletal System 0/4 with the new picture | ✅ |
| 2 | Lessons lists four topics; the Skeletal path shows 4 sections (Introduction; Major Parts of the Skeletal System; Joints; How Bones and Joints Work Together to Produce Movement?) and Quiz | ✅ |
| 3 | Sections 1 → 4 readable: function bullets, axial and appendicular lists, joint types with examples and functions, the joint comparison list, Remember the Difference list, arm-bending steps, healthy habits, Summary, Remember lines and keyword boxes; credit under the picture | ✅ |
| 4 | **Continue** after leaving section 3 through the 3D viewer reopens section 3 (first unfinished) | ✅ |
| 5 | 3D viewer: model loads; eight chips; both stat tiles (206 bones in an adult, 2 main divisions); Skull, Rib cage and Vertebral column labels shown; Arms and hands label on the right humerus, Pelvic girdle on the right hip bone, Legs and feet on the left femur; tapping the leg mesh selects "Legs and feet" | ✅ |
| 6 | Section 4 → **Take the quiz** ("Skeletal system quiz", 5 items); Q1 wrong on purpose → NOT QUITE with the option's feedback and the explanation; Results 4/5, "Strong work on the skeletal system.", review shows "Correct answer: Skull"; **Try again** starts a fresh attempt at 1 of 5 | ✅ |
| 7 | Progress shows Skeletal system (sections 4/4, best score 4 / 5); Achievements: **Skeletal Expert** earned | ✅ |
| 8 | AI Tutor offline: typing "types of joints" answers with the saved joints answer | ✅ |
| 9 | AR & 3D on x86_64: "AR isn't ready on this device yet." → Open 3D viewer, titled Skeletal system | ✅ |
| 10 | Dark mode + tablet portrait: 3D viewer, labels, eight chips, info card, stats | ✅ |
| 11 | Tablet (landscape after selecting it; portrait on first layout): the **"Arms and hands" chip is drawn as "Arms and"**: the word "hands" is clipped although the chip has room. Its accessibility text is complete, the info card shows the full name, and the Digestive chips do not show this. Not seen on the phone | ⚠️ open item 9 |
| 12 | Phone `Medium_Phone_API_37.0` (412 dp) at **1.3× font**, upgrade keeps pupils: Lessons, sections 1 and 3 (long) reflow without clipping; 3D viewer chips (including "Arms and hands") and stats fit | ✅ |
| 13 | Phone at 1.3×, C3's label-pill question: **no Skeletal pill is truncated**. The longest, "Vertebral column", fits on one line. Because the skeleton is tall and slim, the wide pills partly cover the arm and pelvis next to their anchors | ✅ (note in open item 10) |

Not checked this round: the AR card on a real ARCore device, TalkBack, a physical tablet or phone.

## Owner test walkthrough (≈ 10 minutes)

There is no new APK for C4. To try it, ask for a pilot build, or run it from the repository.

1. Turn on **airplane mode**. **Lessons** → Skeletal system. Read sections 1–4; in section 3
   compare the four joint types and the comparison list.
2. In any section, tap **Open 3D viewer**: rotate, tap a leg, tap the Arms and hands chip,
   toggle labels, **Reset**.
3. On section 4 choose **Take the quiz**; get one wrong on purpose, finish, then **Try again**.
4. **Progress** and **Achievements**: Skeletal rows and "Skeletal Expert".
5. **AI Tutor**: tap "Why do we have bones?" or type "types of joints".
6. On an ARCore device, print the updated card PDF (now 4 cards) and point **AR & 3D** at the
   Skeletal card.

Please send feedback per step number, plus your device model and Android version.

## Open items and blockers

| # | Item | Type | Owner / next step |
| --- | --- | --- | --- |
| 1 | **Science/clinical review** of the lesson excerpts, part descriptions, quiz selection and model (see the sign-off list above) | **Blocked: reviewer not designated** | Client to name the reviewer |
| 2 | **Teacher review** of the app copy listed above, the four-section grouping (section 3 is long), the table-as-list layout, the 5-item quiz choice and grade fit | Pending | Teacher reviewer |
| 3 | AR card tracking on an ARCore device (the card is an ivory skeleton on a pale picture; the printed border shapes give ARCore its features, but tracking quality is unverified) | Blocked: no physical device | Owner, with the C1 AR checklist |
| 4 | Physical device run, TalkBack, physical tablet | Blocked: no device | As for C1–C3 |
| 5 | DOCX figures not shipped: rights unknown (joint and cartilage diagrams would help section 3) | Pending rights decision | Client to confirm licence or supply cleared art |
| 6 | Model: no coccyx; joints, ligaments and most cartilage not modelled; paired-part labels point at one side | Model | After reviewer feedback; a team-supplied model may replace it |
| 7 | Source issues: "One rounded bone fit into…", the Functions Remember line's closing sentence, missing final periods; items 10 and 15 rely on facts not in the lesson | For the content author | Fix in the DOCX |
| 8 | No pilot APK for C4 | By owner request | Build on request |
| 9 | ~~Tablet: the 3D-viewer chip "Arms and hands" is drawn as "Arms and"~~ **Fixed 2026-12-20**: chip text uses the full chip width. Checked on the tablet emulator, landscape and portrait | Done | — |
| 10 | Phone at 1.3× font: Skeletal label pills are not truncated, but they partly cover the slim model next to their anchors (not rechecked after the 2026-12-20 pill fix) | UI, shared | Recheck on a device |
| 11 | Owner approval of C4 before starting C5 (Muscular) | Done: approved 2026-12-12; C5 started (see [05-muscular.md](05-muscular.md)) | Owner |
