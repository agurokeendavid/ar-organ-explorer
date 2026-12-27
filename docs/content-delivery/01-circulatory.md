# C1 — Circulatory System (pilot) delivery

| | |
| --- | --- |
| **Status** | **Pending review** — content, model and device checks are waiting on reviewer, owner and physical-device sign-off (see [Open items](#open-items-and-blockers)) |
| Phase / runtime ID | C1 pilot · `heart` · content version `heart:c1` |
| Source | `docs/AR CONTENTS/Circulatory System.docx` (local, git-ignored) |
| Topic brief | [content-topics/01-circulatory.md](../content-topics/01-circulatory.md) |
| Pilot build | Latest: `ar-organ-explorer-1.7-videos-quizzes.apk` — versionName `1.7-videos-quizzes`, versionCode 9, arm64 only. C1's AR pilot: `ar-organ-explorer-1.2-m7-ar.apk` — versionCode 4, arm64 only (see [Installing the AR pilot APK](#installing-the-ar-pilot-apk-on-an-arcore-device)); previous: `1.1-c1-classroom` (versionCode 3) |
| Science / clinical reviewer | _Not yet assigned — approval and date pending_ |
| Owner approval to start C2 | **Given 2026-12-12**, before the device and reviewer checks below; those stay open. C2: [02-respiratory.md](02-respiratory.md) |

## Competency and objectives (from the source)

> **Competency:** Identify the major parts of the circulatory system, namely the heart, blood,
> and blood vessels, and describe how they work together to transport materials throughout the
> body.

At the end of this lesson, you should be able to:

1. Identify the three major parts of the circulatory system. → Sections 1–2; quiz Q1
2. Describe the basic functions of the heart, blood, and blood vessels. → Section 2; Q2, Q3
3. Explain how these three parts works together to transport oxygen, nutrients, and waste
   materials throughout the body. → Sections 2–3; Q1
4. Arrange the basic flow of blood through the heart, lungs, and body. → Section 3 and the
   *Follow the blood* activity; Q4
5. Demonstrate simple ways to keep the circulatory system healthy. → Section 4; Q5

Curriculum or grade alignment has **not** been confirmed with a teacher reviewer, so the app
makes no curriculum claim.

## Pupil flow as built

> Updated for the Bright Classroom redesign: see `docs/02-screens.md`. Organ detail is now part of the
> 3D Viewer, *Follow the blood* has its own screen, and each pupil has a profile.

1. **Lessons → Circulatory system.** This opens Organ detail with the blurb, two source-backed
   stats, six part chips, and the buttons **Start lesson** (or **Continue lesson** / **Read the
   lesson again**), **Open 3D viewer** and **See it in AR**.
2. **Lesson (4 sections).** Step bars and "Section n of 4". Section 2 offers **Open 3D viewer**.
   Section 3 ends with the offline **Follow the blood** activity, and **Next section** stays
   disabled (with a hint) until both routes are done. Completion of the activity is saved, so a
   pupil re-reading the lesson isn't blocked again.
3. **Finish and choose.** The last section shows **Take the quiz** and **Back to lessons**.
   Either one records section 4 once (`INSERT OR IGNORE`).
4. **Resume.** Home's *Continue* card and Organ detail open the **first unfinished** section,
   including after the app is closed and relaunched.
5. **Quiz now or later.** Five questions, one at a time, with **Check answer**. Options lock,
   CORRECT / NOT QUITE appears, a wrong pick also shows that option's source feedback, then the
   source explanation. Results show the score, a review list, **Try again** (a fresh attempt)
   and **Back to lessons**. The **Quiz** tab starts the same quiz later.
6. **3D and AR.** The 3D viewer works offline, with no permissions. **See it in AR** and the AR
   tab show the "AR isn't ready on this device yet" fallback with **Open 3D viewer** (see
   blockers).

Pilot catalog: only Circulatory is listed (`contentVersion`). In the release build, the
unfinished Tutor (M9) and Progress/Me (M8) screens are hidden (`src/app/pilot.ts`).

## Learner-facing content

The block below is generated from `data/content.json` by
`python -I scripts/content/render_delivery.py data/content.json heart docs/content-delivery/01-circulatory.md`.
The JSON itself is produced by `scripts/content/c1_circulatory.py`, which also documents the
formatting-only edits. Do not hand-edit this block.

**Verbatim check:** all 144 learner-facing strings (blurb, part descriptions, section titles,
body lines, keyword boxes, quiz stems/options/feedback, activity steps and stops) were matched
automatically against the DOCX text. The only string that isn't a single DOCX paragraph is the
section 2 "Example: When you run or exercise…" sentence, which Word splits across two
paragraphs mid-sentence. It is joined here, unchanged.

**Formatting-only edits** (no wording changes): list items shown as bullets and sub-headings
shown as headings. Option letters "A."–"D." are dropped because the app shows its own rows.
The "Correct." / "Incorrect." prefixes are dropped from feedback, because the screen already
says CORRECT / NOT QUITE.

**Not from the source (app UI copy, pending teacher review):** the stat labels "major parts" /
"heart chambers"; the activity strings `title`, `instructions`, `tryAgain`, `routeDone`,
`allDone`, `continueHint`; buttons such as "Start lesson", "Continue lesson", "Read the lesson
again", "Open 3D viewer"; the AR fallback lines; and the results note ("Strong work on the
circulatory system." / "Worth another look at sections …").

<!-- BEGIN GENERATED CONTENT -->

### Topic card (Lessons row and Organ detail)

| Field | Text shown | Source |
| --- | --- | --- |
| Name | Circulatory system | Module title |
| Lesson title | Circulatory System | Module title |
| Blurb | The circulatory system is made up of three major parts: the heart, blood, and blood vessels. | Introduction, paragraph 4 |
| Stat | **3** major parts | Circulatory System.docx › Introduction: “three major parts: the heart, blood, and blood vessels” |
| Stat | **4** heart chambers | Circulatory System.docx › A. The Heart: “It has four chambers” |

### Lesson sections (screen order)

#### Section 1 of 4 — Introduction

*Source:* Circulatory System.docx › Introduction and its Remember box. Figure 1 (Overview of Circulatory System) not shipped: rights unverified.

> Have you ever wondered why your heart beats faster after running, jumping, or playing? Have you noticed that you could feel your heartbeat by placing your hand on your chest?
>
> These activities show that your circulatory system is always working.
>
> The circulatory system, also called the cardiovascular system, is one of the major systems of the human body. It is responsible for transporting blood throughout the body. Blood carries oxygen and nutrients that body cells need to function properly. It also carries waste materials, such as carbon dioxide, away from the cells.
>
> The circulatory system is made up of three major parts: the heart, blood, and blood vessels. These parts work together to ensure that every part of the body receives the materials it needs.

Keyword card — **Remember**:

> The heart pumps the blood, the blood carries important materials, and the blood vessels serve as pathways that allow blood to travel throughout the body.

Figure: none shipped (see Illustrations).

#### Section 2 of 4 — Major Parts of Circulatory System

*Source:* Circulatory System.docx › Major Parts of Circulatory System (A. The Heart; B. Blood; How the components of Blood Work together?; C. Blood Vessels); How the Heart, Blood, and Blood Vessels Work Together?; Remember box under B. Blood. Figures 2–5 not shipped: rights unverified.

> The circulatory system has three major parts. Each part performs an important function in transporting materials throughout the body.
>
> **A. The Heart**
>
> The heart is a muscular organ found inside the chest, slightly toward the left side. It is about the size of a closed fist. Its main function is to pump blood throughout the body.
>
> The heart works like a pump. It continuously contracts and relaxes to move blood through the blood vessels.
>
> It has four chambers that help receive and pump blood:
> • Right atrium – receives blood returning from the body.
> • Right ventricle – pumps blood toward the lungs.
> • Left atrium – receives oxygen-rich blood from the lungs.
> • Left ventricle – pumps oxygen-rich blood to the rest of the body.
>
> Example: When you run or exercise, your heart beats faster to deliver more oxygen and nutrients to the working muscles.
>
> **B. Blood**
>
> Blood is a liquid that flows throughout the body. It carries oxygen and nutrients to different body parts and transports waste materials away from the cells.
>
> Blood is made up of four major components: red blood cells, white blood cells, platelets, and plasma. Each component has a special function that helps the body stay healthy and work properly.
> • Red blood cells carry oxygen from the lungs to different parts of the body. Oxygen is needed by the body's organs and tissues to produce the energy they need to function.
> • White blood cells protect the body against germs, such as bacteria and viruses, that can cause diseases. They help the body fight infections and stay healthy.
> • Platelets help stop bleeding when a person gets a cut or wound. They gather at the injured area and work together to form a blood clot, which helps prevent too much blood from escaping.
> • Plasma is the yellowish liquid part of blood. It carries the blood cells and transports dissolved substances, such as nutrients, throughout the body.
>
> **C. Blood Vessels**
>
> Blood vessels are tube-like structures that carry blood throughout the body. They connect the heart to different body parts and allow blood to travel in a continuous pathway.
> • Arteries. Arteries carry blood away from the heart. Most arteries carry oxygen-rich blood to different parts of the body.
> • Veins. Veins carry blood back toward the heart. Most veins carry oxygen-poor blood from the body back to the heart.
> • Capillaries. Capillaries are the smallest and thinnest blood vessels. They connect arteries and veins and allow oxygen, nutrients, and waste materials to move between the blood and body cells.
>
> **How the Heart, Blood, and Blood Vessels Work Together?**
>
> The heart, blood, and blood vessels work as a team to transport materials throughout the body.
>
> Think of the circulatory system as a delivery service:
> • The heart is the pump that moves the blood.
> • The blood is the delivery vehicle that carries oxygen and nutrients.
> • The blood vessels are the roads or pathways where the blood travels.
>
> Without one of these parts, the circulatory system would not be able to perform its job properly.

Keyword card — **Remember**:

> Blood is more than just a red liquid. It is made up of different components that work together to transport materials, protect the body, and help it recover from injuries.

Shows an **Open 3D viewer** button.

Figure: none shipped (see Illustrations).

#### Section 3 of 4 — The Amazing Journey of Blood Around Our Body

*Source:* Circulatory System.docx › The Amazing Journey of Blood Around Our Body; Two Main Circuits of Blood Circulation (A. Pulmonary Circulation; B. Systemic Circulation); Easy Way to Remember box. Figures 5–8 and the journey infographic not shipped: rights unverified.

> Imagine that you are a tiny drop of blood traveling inside the human body. Your journey begins when you collect oxygen from the lungs and travel to the heart.
>
> First, you arrive at the heart. The heart is like a powerful pump that pushes blood to different parts of the body. It sends oxygen-rich blood through the blood vessels to the brain, arms, legs, and other body parts.
>
> As you travel around the body, the cells use the oxygen to perform their activities. After delivering oxygen, you become oxygen-poor blood. You now need to return to the heart so you can collect more oxygen.
>
> Next, you travel back to the heart, which pumps you toward the lungs. Inside the lungs, you release carbon dioxide, a waste gas, and pick up fresh oxygen from the air we breathe.
>
> Once you have collected oxygen, you return to the heart. The heart then pumps you out again to the rest of the body. And just like that, your journey begins all over again! This process happens continuously, even when we are sleeping.
>
> **Two Main Circuits of Blood Circulation**
>
> Blood travels through two main pathways: pulmonary circulation and systemic circulation.
>
> **A. Pulmonary Circulation**
>
> This is the movement of blood between the heart and the lungs.
> • The right side of the heart pumps oxygen-poor blood toward the lungs.
> • In the lungs, blood releases carbon dioxide and receives oxygen.
> • Oxygen-rich blood returns to the left side of the heart.
>
> **B. Systemic Circulation**
>
> This is the movement of blood between the heart and the rest of the body.
> • The left side of the heart pumps oxygen-rich blood to the body.
> • Blood delivers oxygen and nutrients to body cells.
> • Blood collects carbon dioxide and other waste materials.
> • The blood returns to the right side of the heart.

Keyword card — **Easy Way to Remember**:

> Pulmonary circulation = Heart to lungs and back.
> Systemic circulation = Heart to body and back

Ends with the activity **Follow the blood** (below). *Next section* stays disabled until it is finished.

Figure: none shipped (see Illustrations).

#### Section 4 of 4 — How to Keep the Circulatory System Healthy?

*Source:* Circulatory System.docx › How to Keep the Circulatory System Healthy?; Summary of the Lesson

> The circulatory system works every day to transport blood throughout the body. Taking care of it is important to keep the heart, blood, and blood vessels healthy.
>
> Here are some simple ways to maintain a healthy circulatory system:
> • Exercise Regularly. Walking, jogging, cycling, swimming, and playing outdoor games help strengthen the heart.
> • Eat Healthy Foods. Eat fruits, vegetables, fish, whole grains, and other nutritious foods. Avoid eating too much food that is high in salt, sugar, and unhealthy fats.
> • Drink Enough Water. Water helps maintain normal body functions and supports healthy blood circulation.
> • Get Enough Sleep. Adequate sleep allows the body to rest and recover.
> • Avoid Smoking and Secondhand Smoke. Smoke can damage the heart and blood vessels.
> • Maintain a Healthy Lifestyle. Stay physically active, eat balanced meals, and maintain good personal hygiene.
>
> **Summary of the Lesson**
>
> The circulatory system is responsible for transporting blood and important materials throughout the body. It is made up of three major parts: the heart, blood, and blood vessels.
> • The heart is a muscular organ that pumps blood throughout the body.
> • Blood carries oxygen and nutrients to body cells and transports waste materials away.
> • Blood vessels are pathways that allow blood to travel throughout the body. These include arteries, veins, and capillaries.
>
> The heart, blood, and blood vessels work together to keep the body functioning properly. The right side of the heart pumps oxygen-poor blood to the lungs, where it receives oxygen. The oxygen-rich blood returns to the left side of the heart, which pumps it to the rest of the body. Blood then delivers oxygen and nutrients to the cells and collects waste materials before returning to the heart.
>
> By exercising regularly, eating nutritious foods, drinking enough water, and getting sufficient sleep, we can help keep our circulatory system healthy.

Keyword card: none (no matching source box).

Figure: none shipped (see Illustrations).

### Activity — Follow the blood

*Source:* Circulatory System.docx › Two Main Circuits of Blood Circulation (step lists A and B); stop names from Assessment item 12 options. title, instructions, tryAgain, routeDone, allDone and continueHint are app UI copy pending teacher review.

| UI string | Text |
| --- | --- |
| `instructions` | Tap where the blood goes next. |
| `tryAgain` | Not quite. Read the step again and try another place. |
| `routeDone` | Route complete! |
| `allDone` | You followed blood through both routes. |
| `continueHint` | Follow both routes to go on to the next section. |
| Stops (diagram) | Lungs · Right side of the heart · Left side of the heart · Body |

**A. Pulmonary Circulation** — This is the movement of blood between the heart and the lungs.

| Step | Blood is at | Source text revealed |
| --- | --- | --- |
| 1 (start) | Right side of the heart | The right side of the heart pumps oxygen-poor blood toward the lungs. |
| 2 (pupil taps) | Lungs | In the lungs, blood releases carbon dioxide and receives oxygen. |
| 3 (pupil taps) | Left side of the heart | Oxygen-rich blood returns to the left side of the heart. |

**B. Systemic Circulation** — This is the movement of blood between the heart and the rest of the body.

| Step | Blood is at | Source text revealed |
| --- | --- | --- |
| 1 (start) | Left side of the heart | The left side of the heart pumps oxygen-rich blood to the body. |
| 2 (pupil taps) | Body | Blood delivers oxygen and nutrients to body cells. Blood collects carbon dioxide and other waste materials. |
| 3 (pupil taps) | Right side of the heart | The blood returns to the right side of the heart. |

### Part labels (Organ detail chips, 3D viewer labels and info sheet)

| Label | Description shown | GLB node | Source |
| --- | --- | --- | --- |
| Right atrium | Right atrium – receives blood returning from the body. | `right_atrium` | Circulatory System.docx › A. The Heart (chamber list) |
| Right ventricle | Right ventricle – pumps blood toward the lungs. | `right_ventricle` | Circulatory System.docx › A. The Heart (chamber list) |
| Left atrium | Left atrium – receives oxygen-rich blood from the lungs. | `left_atrium` | Circulatory System.docx › A. The Heart (chamber list) |
| Left ventricle | Left ventricle – pumps oxygen-rich blood to the rest of the body. | `left_ventricle` | Circulatory System.docx › A. The Heart (chamber list) |
| Pulmonary artery | The right ventricle pumps oxygen-poor blood toward the lungs through the pulmonary artery. | `pulmonary_artery` | Circulatory System.docx › Assessment item 10, feedback for C |
| Pulmonary veins | After receiving oxygen in the lungs, blood travels through the pulmonary veins to the left atrium. | `pulmonary_veins` | Circulatory System.docx › Assessment item 11, feedback for A |

### Quiz (20 of the module's 20 assessment items)

#### Q1 — Assessment item 1 (lesson section 2)

> During a school fun run, Daniel notices that his heartbeat becomes faster after running several laps. Why does this happen?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | The heart needs to rest after running. | The heart does not beat faster because it needs to rest. It works harder to meet the body's needs during exercise. |
| B ✅ | The body needs more oxygen and nutrients during physical activity. | During physical activity, muscles need more oxygen and nutrients. The heart pumps blood faster to help deliver these materials. |
| C | The blood stops moving when the body exercises. | Blood continues circulating during exercise. It does not stop moving. |
| D | The lungs take over the function of the heart. | The lungs help exchange oxygen and carbon dioxide, but they do not replace the heart's pumping function. |

Correct: **B** (index 1). Explanation (`why`, always shown): During physical activity, muscles need more oxygen and nutrients. The heart pumps blood faster to help deliver these materials.

#### Q2 — Assessment item 2 (lesson section 2)

> A doctor explains that the heart works like a water pump. Which statement BEST describes this comparison?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | The heart stores blood until the body needs it. | The heart does not simply store blood. It continuously pumps blood. |
| B | The heart produces oxygen for the blood. | The lungs are responsible for providing oxygen to the blood, not the heart. |
| C ✅ | The heart pushes blood through blood vessels to different parts of the body. | Like a pump that moves water through pipes, the heart pushes blood through blood vessels. |
| D | The heart removes all waste materials from the body. | Blood carries waste materials away from body cells, while the heart provides the pumping force. |

Correct: **C** (index 2). Explanation (`why`, always shown): Like a pump that moves water through pipes, the heart pushes blood through blood vessels.

#### Q3 — Assessment item 3 (lesson section 2)

> During a science activity, the teacher shows a picture of the circulatory system. A learner identifies the heart, blood, and blood vessels as its major parts. Why are all three important?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A ✅ | They work together to transport materials throughout the body. | The heart pumps blood, blood carries important materials, and blood vessels provide pathways for circulation. |
| B | They perform exactly the same function. | Each part has a different function, although they work together. |
| C | They are responsible only for helping the body move. | The circulatory system is mainly responsible for transporting blood and materials, not directly producing body movement. |
| D | They work independently without depending on one another. | These three parts depend on one another to perform circulation. |

Correct: **A** (index 0). Explanation (`why`, always shown): The heart pumps blood, blood carries important materials, and blood vessels provide pathways for circulation.

#### Q4 — Assessment item 4 (lesson section 2)

> Maria accidentally cuts her finger while preparing an art project. After a few minutes, the bleeding begins to slow down. Which component of the blood helps stop the bleeding?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Red blood cells | Red blood cells carry oxygen to different body parts. |
| B | White blood cells | White blood cells help protect the body against germs and diseases. |
| C | Plasma | Plasma is the liquid part of blood that carries blood cells and dissolved substances. |
| D ✅ | Platelets | Platelets help form blood clots that slow down or stop bleeding. |

Correct: **D** (index 3). Explanation (`why`, always shown): Platelets help form blood clots that slow down or stop bleeding.

#### Q5 — Assessment item 5 (lesson section 2)

> During a laboratory activity, learners observe that red blood cells contain a substance that helps carry oxygen. What is the main purpose of this function?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | To help the body fight germs | Fighting germs is the function of white blood cells. |
| B ✅ | To deliver oxygen to body cells | Red blood cells contain hemoglobin, which helps transport oxygen to different body parts. |
| C | To stop bleeding from wounds | Platelets help stop bleeding by forming blood clots. |
| D | To produce new blood vessels | Red blood cells do not produce blood vessels. |

Correct: **B** (index 1). Explanation (`why`, always shown): Red blood cells contain hemoglobin, which helps transport oxygen to different body parts.

#### Q6 — Assessment item 6 (lesson section 2)

> Carlo gets sick because germs enter his body. Which component of his blood helps protect him against these harmful germs?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Platelets | Platelets help stop bleeding. |
| B | Plasma | Plasma transports blood cells and dissolved substances. |
| C ✅ | White blood cells | White blood cells help the body defend itself against germs and infections. |
| D | Red blood cells | Red blood cells mainly transport oxygen. |

Correct: **C** (index 2). Explanation (`why`, always shown): White blood cells help the body defend itself against germs and infections.

#### Q7 — Assessment item 7 (lesson section 2)

> A learner compares arteries and veins using a model of the circulatory system. Which statement correctly describes their difference?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A ✅ | Arteries carry blood away from the heart, while veins carry blood toward the heart. | This is the main difference between arteries and veins based on the direction of blood flow. |
| B | Arteries carry blood toward the heart, while veins carry blood away from the heart. | The directions are reversed. |
| C | Both arteries and veins carry blood only to the lungs. | Arteries and veins transport blood through different parts of the body, not only the lungs. |
| D | Both arteries and veins carry only oxygen-rich blood. | Not all arteries and veins carry oxygen-rich blood. For example, the pulmonary artery carries oxygen-poor blood, while the pulmonary veins carry oxygen-rich blood. |

Correct: **A** (index 0). Explanation (`why`, always shown): This is the main difference between arteries and veins based on the direction of blood flow.

#### Q8 — Assessment item 8 (lesson section 2)

> The teacher explains that capillaries are very small blood vessels. Why are these tiny vessels important to the body?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | They pump blood like the heart. | The heart pumps blood. Capillaries do not pump blood. |
| B | They store oxygen for future use. | Capillaries are pathways for exchanging materials, not storage areas for oxygen. |
| C | They prevent blood from reaching the body cells. | Capillaries allow materials to reach body cells rather than prevent their delivery. |
| D ✅ | They allow oxygen, nutrients, and waste materials to move between the blood and body cells. | Their thin walls allow oxygen and nutrients to move into body cells and waste materials to enter the blood. |

Correct: **D** (index 3). Explanation (`why`, always shown): Their thin walls allow oxygen and nutrients to move into body cells and waste materials to enter the blood.

#### Q9 — Assessment item 9 (lesson section 3)

> After playing football, Mark's leg muscles need oxygen to continue working. Which pathway correctly describes how oxygen-rich blood reaches his leg muscles?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Heart → Veins → Lungs → Body cells | Veins generally return blood toward the heart; they are not the main pathway for delivering oxygen-rich blood to body cells. |
| B ✅ | Lungs → Left side of the heart → Arteries → Capillaries → Body cells | Blood receives oxygen in the lungs, returns to the left side of the heart, and is pumped through arteries and capillaries to body cells. |
| C | Body cells → Right side of the heart → Arteries → Lungs | The pathway begins with blood returning from the body and does not describe the delivery of oxygen to the muscles. |
| D | Lungs → Right side of the heart → Veins → Body cells | The right side of the heart pumps oxygen-poor blood toward the lungs. It does not send oxygen-rich blood directly to the body through veins. |

Correct: **B** (index 1). Explanation (`why`, always shown): Blood receives oxygen in the lungs, returns to the left side of the heart, and is pumped through arteries and capillaries to body cells.

#### Q10 — Assessment item 10 (lesson section 3)

> Blood returning from different parts of the body enters the right side of the heart. Where does the right side of the heart pump this blood next?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | To the stomach | The right side of the heart does not directly pump blood to the stomach. |
| B | Directly to the brain | Blood must first pass through the lungs to receive oxygen. |
| C ✅ | To the lungs | The right ventricle pumps oxygen-poor blood toward the lungs through the pulmonary artery. |
| D | To the left side of the heart without passing through the lungs | Blood passes through the lungs before returning to the left side of the heart. |

Correct: **C** (index 2). Explanation (`why`, always shown): The right ventricle pumps oxygen-poor blood toward the lungs through the pulmonary artery.

#### Q11 — Assessment item 11 (lesson section 3)

> Inside the lungs, blood releases carbon dioxide and receives oxygen. What happens after this process?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A ✅ | Oxygen-rich blood returns to the left side of the heart. | After receiving oxygen in the lungs, blood travels through the pulmonary veins to the left atrium. |
| B | Oxygen-rich blood immediately returns to the stomach. | Blood does not travel directly from the lungs to the stomach. |
| C | Blood stops circulating throughout the body. | Blood continues circulating after receiving oxygen. |
| D | Blood returns to the right side of the heart. | Oxygen-rich blood returns to the left side, not the right side, of the heart. |

Correct: **A** (index 0). Explanation (`why`, always shown): After receiving oxygen in the lungs, blood travels through the pulmonary veins to the left atrium.

#### Q12 — Assessment item 12 (lesson section 3)

> During a class discussion, the teacher asks the learners to identify the correct sequence of blood circulation. Which sequence shows the correct pathway?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Left side of the heart → Lungs → Right side of the heart → Body | It begins with the left side of the heart instead of the right side. |
| B | Body → Left side of the heart → Lungs → Right side of the heart | Blood from the body returns to the right side of the heart, not the left side. |
| C | Lungs → Right side of the heart → Body → Left side of the heart | It incorrectly sends blood from the lungs to the right side of the heart. |
| D ✅ | Right side of the heart → Lungs → Left side of the heart → Body | This is the correct basic pathway: the right side pumps blood to the lungs, the left side receives oxygen-rich blood and then pumps it to the body. |

Correct: **D** (index 3). Explanation (`why`, always shown): This is the correct basic pathway: the right side pumps blood to the lungs, the left side receives oxygen-rich blood and then pumps it to the body.

#### Q13 — Assessment item 13 (lesson section 3)

> Ana learns that blood carries oxygen and nutrients to the cells. What happens to the blood after delivering these materials to the body cells?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | It immediately stops moving. | Blood does not stop circulating after delivering oxygen and nutrients. |
| B ✅ | It collects carbon dioxide and other waste materials before returning toward the heart. | Blood collects carbon dioxide and other waste materials from the body cells and returns toward the heart. |
| C | It changes into a solid substance. | Blood remains a liquid as it circulates throughout the body. |
| D | It returns to the lungs without passing through the heart. | Blood returns to the heart before being pumped toward the lungs. |

Correct: **B** (index 1). Explanation (`why`, always shown): Blood collects carbon dioxide and other waste materials from the body cells and returns toward the heart.

#### Q14 — Assessment item 14 (lesson section 3)

> During a science experiment, two learners compare pulmonary and systemic circulation. Which statement correctly explains pulmonary circulation?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A ✅ | It is the movement of blood between the heart and the lungs. | Pulmonary circulation transports oxygen-poor blood from the right side of the heart to the lungs and returns oxygen-rich blood to the left side. |
| B | It is the movement of food from the stomach to the intestines. | Moving food through the digestive system is not pulmonary circulation. |
| C | It is the movement of blood between the heart and the rest of the body. | This describes systemic circulation. |
| D | It is the movement of air into and out of the lungs. | This describes breathing, not blood circulation. |

Correct: **A** (index 0). Explanation (`why`, always shown): Pulmonary circulation transports oxygen-poor blood from the right side of the heart to the lungs and returns oxygen-rich blood to the left side.

#### Q15 — Assessment item 15 (lesson section 3)

> A learner explains that systemic circulation is responsible for delivering oxygen-rich blood to different body parts. Which pathway BEST describes this process?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Right side of the heart → Lungs → Left side of the heart | This describes pulmonary circulation, not systemic circulation. |
| B | Lungs → Right side of the heart → Body | The right side of the heart sends blood to the lungs, not directly to the body. |
| C ✅ | Left side of the heart → Body → Right side of the heart | Systemic circulation begins when the left side pumps oxygen-rich blood to the body. Blood then returns to the right side of the heart. |
| D | Body → Lungs → Left side of the heart | This is not the correct sequence of systemic circulation. |

Correct: **C** (index 2). Explanation (`why`, always shown): Systemic circulation begins when the left side pumps oxygen-rich blood to the body. Blood then returns to the right side of the heart.

#### Q16 — Assessment item 16 (lesson section 1)

> A learner asks why the circulatory system must continuously transport blood throughout the body. Which answer is the MOST accurate?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Because blood is needed only when a person exercises. | The body needs blood circulation even when resting or sleeping. |
| B | Because blood keeps the bones from becoming longer. | Blood does not primarily function to make bones longer. |
| C | Because the heart needs to practice pumping blood. | The heart does not pump blood simply for practice. |
| D ✅ | Because body cells continuously need oxygen and nutrients and must remove waste materials. | Body cells need a continuous supply of oxygen and nutrients and need waste materials carried away. |

Correct: **D** (index 3). Explanation (`why`, always shown): Body cells need a continuous supply of oxygen and nutrients and need waste materials carried away.

#### Q17 — Assessment item 17 (lesson section 2)

> Imagine that a person's blood vessels become blocked, preventing enough blood from reaching a certain part of the body. What is the most likely effect?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A ✅ | The affected body cells may not receive enough oxygen and nutrients. | Blocked blood vessels can reduce blood flow, preventing cells from receiving enough oxygen and nutrients. |
| B | The affected body cells will produce unlimited energy. | Cells cannot produce unlimited energy without the materials they need. |
| C | The heart will no longer need to pump blood. | The heart must continue pumping blood throughout the body. |
| D | The body will stop producing carbon dioxide. | Body cells continue producing carbon dioxide as part of their normal activities. |

Correct: **A** (index 0). Explanation (`why`, always shown): Blocked blood vessels can reduce blood flow, preventing cells from receiving enough oxygen and nutrients.

#### Q18 — Assessment item 18 (lesson section 4)

> During a health lesson, the teacher asks learners how to maintain a healthy circulatory system. Which combination of habits is the BEST choice?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Eating salty foods, avoiding exercise, and sleeping late. | Too much salt, lack of exercise, and insufficient sleep can negatively affect health. |
| B ✅ | Exercising regularly, eating nutritious foods, drinking enough water, and getting sufficient sleep. | These habits support the health of the heart and blood vessels. |
| C | Drinking sugary beverages and avoiding fruits and vegetables. | Too much sugar and avoiding nutritious foods are not healthy habits. |
| D | Spending most of the day sitting and avoiding physical activities. | Regular physical activity is important for maintaining a healthy circulatory system. |

Correct: **B** (index 1). Explanation (`why`, always shown): These habits support the health of the heart and blood vessels.

#### Q19 — Assessment item 19 (lesson section 2)

> After conducting a heartbeat investigation, Lea observes that her pulse is faster after marching in place than when she is resting. What conclusion can she make?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | Physical activity causes the heart to stop pumping blood. | Physical activity does not cause the heart to stop pumping blood. |
| B | The heart only works when a person is moving. | The heart works continuously, even when a person is resting or sleeping. |
| C ✅ | The heart pumps blood faster during physical activity to help meet the body's increased needs. | A faster pulse after exercise shows that the heart is working harder to deliver oxygen and nutrients to the body. |
| D | The blood vessels disappear during exercise. | Blood vessels remain present and continue transporting blood during exercise. |

Correct: **C** (index 2). Explanation (`why`, always shown): A faster pulse after exercise shows that the heart is working harder to deliver oxygen and nutrients to the body.

#### Q20 — Assessment item 20 (lesson section 2)

> Imagine that the heart, blood, and blood vessels are compared to a delivery service. Which comparison BEST explains how the circulatory system works?

| Shown | Option | Feedback shown when picked |
| --- | --- | --- |
| A | The heart is the delivery package, blood is the road, and blood vessels are the driver. | The heart is not the package, and blood vessels are not the driver. |
| B | The heart is the road, blood is the building, and blood vessels are the package. | The heart is not the road, and blood is not a building. |
| C | The heart is the passenger, blood is the driver, and blood vessels are the destination. | Blood vessels are not the destination; they are the pathways through which blood travels. |
| D ✅ | The heart is the pump or delivery center, blood carries the materials, and blood vessels are the pathways. | This comparison clearly explains how the heart, blood, and blood vessels work together to deliver important materials throughout the body. |

Correct: **D** (index 3). Explanation (`why`, always shown): This comparison clearly explains how the heart, blood, and blood vessels work together to deliver important materials throughout the body.

<!-- END GENERATED CONTENT -->

### Quiz source and corrections (2026-12-27)

All 20 questions come from the client's `Circulatory quiz.docx`
(`design/client-feedback/2026-12-27-questions/`, with a readable `.md` copy) in the same order.
They replace the earlier 5-question quiz. `scripts/content/client_quiz.py` imports them and checks
every answer key against its option and its "Correct." explanation. Missing final full stops were
added. Notes elsewhere in this document about a 5-item quiz, and their Q1–Q5 numbers, describe the
earlier version.

Corrected with the owner's approval; **the client still has to confirm:**

| Item | In the Word file | In the app |
| --- | --- | --- |
| 12 | The explanation for B gave the wrong reason ("It places the body before the lungs in the circulation sequence.") | "Blood from the body returns to the right side of the heart, not the left side." |
| 15 | The explanation for A said the pathway is "in the wrong direction", but it is correct pulmonary circulation | "This describes pulmonary circulation, not systemic circulation." |

## Illustrations

| Asset | Status |
| --- | --- |
| DOCX figures 1–8, the "Journey of Blood" infographic, and the decorative module images | **Not shipped.** No rights or provenance information is recorded in the DOCX, and several look AI-generated. Figure stages are hidden when `figure` is empty. Pending a rights decision |
| *Follow the blood* diagram | Drawn in code from the four stop names (Lungs at the top, right and left sides of the heart in the middle in front-view orientation, Body at the bottom). No image asset |

## 3D model — `assets/models/heart.glb`

| | |
| --- | --- |
| Source | **BodyParts3D 4.0**, `partof_BP3D_4.0_obj_99.zip`, https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/ |
| Licence | **CC BY-SA 2.1 Japan** — https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en |
| Required credit | "BodyParts3D, © The Database Center for Life Science licensed under CC Attribution-Share Alike 2.1 Japan". Shown in the app under the model in the 3D viewer as "3D model: BodyParts3D © DBCLS, CC BY-SA 2.1 JP", and stored in the GLB `asset.copyright` |
| Redistribution | Allowed, including commercially, with attribution. The GLB is an adaptation, so it must stay CC BY-SA 2.1 JP (share-alike applies to the model, not the app code) |
| Why this route | No free MCP tool, connector or skill in the session could generate 3-D meshes (only 2-D image generation was available), so a freely licensed anatomical mesh was used |
| Build | `node scripts/build-heart-model.mjs <objDir> <partof_element_parts.txt> assets/models/heart.glb` (glTF-Transform 4 + meshoptimizer; raw OBJs are not committed) |
| Geometry | Y-up, metres, origin at the bounding-box centre, anterior faces +Z (front view = body's left on viewer's right). 9 mesh nodes, **19,413 triangles, 351 KB**, no textures (flat PBR colours: right-side chambers blue, left-side red), no compression needed |
| Representation | The four chambers are the BodyParts3D **cavity** meshes (the blood-filled space of each chamber), so all four are visible without a cut plane. Great vessels are shown as stubs near the heart |

### Part-to-node mapping

| Visible label | GLB node | BodyParts3D element(s) (FMA concept) |
| --- | --- | --- |
| Right atrium | `right_atrium` | FJ2424 — Cavity of right atrium |
| Right ventricle | `right_ventricle` | FJ2423 — Cavity of right ventricle |
| Left atrium | `left_atrium` | FJ2425 — Cavity of left atrium |
| Left ventricle | `left_ventricle` | FJ2422 — Cavity of left ventricle |
| Pulmonary artery | `pulmonary_artery` | FJ2966 pulmonary trunk (FMA8612) + FJ3019, FJ2924 extrapulmonary right/left pulmonary arteries (FMA50872/50873 minus intrapulmonary parts) |
| Pulmonary veins | `pulmonary_veins` | FJ3020, FJ3040, FJ2925, FJ2933, FJ2944, FJ2950, FJ2955 — extrapulmonary segments of the four pulmonary veins (FMA49914/49911/49916/49913), within 30 mm of the heart |
| _(unlabelled)_ | `aorta` | FJ3413 ascending aorta, FJ3411 arch of aorta |
| _(unlabelled)_ | `superior_vena_cava` | FJ3645 |
| _(unlabelled)_ | `inferior_vena_cava` | FJ3441, clipped to 20 mm below the chambers |

The aorta and venae cavae are shown for anatomical context but aren't labelled, because the
module has no description of them. `nodeAliases.ts` is empty: node names equal the
`content.json` names. Each part node's origin is its bounding-box centre, which is where its
label anchors.

### Model validation

Automated checks (pass): every labelled part's node exists in the GLB
(`c1Content.test.ts`); the orientation checks on source coordinates hold (left ventricle on
the body's left, right ventricle anterior, aortic arch superior, IVC inferior); within budget
(≤ 40k triangles, ≤ 3 MB).

Device results: see [Test results](#test-results).

**Anatomy sign-off: pending.** The reviewer should confirm part identity, orientation, relative
positions and label accuracy, especially the following:
- "Pulmonary artery" is labelled on the pulmonary *trunk* plus the proximal right/left
  pulmonary arteries.
- Chamber casts may be less familiar to pupils than an external heart.
- The "Pulmonary artery" / "Pulmonary veins" descriptions come from assessment feedback
  (items 10 and 11), not the lesson body.

## Build

| | |
| --- | --- |
| File | `dist/ar-organ-explorer-1.1-c1-classroom.apk` (git-ignored; 75.9 MB) |
| SHA-256 | `0b5a886cdccc557a53ee4af8258f985131e9cddd5f253948a2cad87bdc253d29` |
| Variant | `release`, JS bundled (no Metro), ABIs `arm64-v8a` (64-bit phones and tablets) + `x86_64` (emulator) |
| Version | versionName `1.1-c1-classroom`, versionCode 3, package `com.arorganexplorer` |
| Signing | **Debug keystore** (pilot sideload only; distribution signing is still open) |
| Rebuild | See RUNNING.md → "Release / pilot APK". Needs `CMAKE_VERSION=4.1.2` on Windows |

## Test results

Run on 2026-11-24 from the working tree that becomes the C1 commit.

### Project checks

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | ✅ 0 errors |
| `npm run lint` | ✅ 0 problems |
| `npm test -- --runInBand` | ✅ 10 suites, 70 tests. New: C1 content integrity (incl. GLB node presence, item 4 mapping), route activity, body parser, resume selector, results note, migration 002 on real SQLite (`node:sqlite`) |
| Verbatim check vs DOCX | ✅ 144/144 strings (one joined across a Word paragraph break, see above) |

### Device: Android emulator (not a physical device)

Pixel-class AVD `Medium_Phone_API_37.0`: Android 17 (API 37), x86_64, Google Play image,
1080×2400 @ 420 dpi (≈ 411 dp wide, matching the 412 dp spec). The **release APK was
installed and run with airplane mode on and no Metro.**

| # | Check | Result |
| --- | --- | --- |
| 1 | Lessons lists only "Circulatory system" ("1 system · 4 lessons"); Home shows 1 tile; Tutor card and Me tab are hidden | ✅ |
| 2 | Lessons → Circulatory → Organ detail: blurb, stats 3 / 4, six part chips, description swaps, **Start lesson** | ✅ |
| 3 | Sections 1 → 4 readable; headings, bullets and keyword cards render; scroll resets on each new section | ✅ |
| 4 | Section 2 → **Open 3D viewer**: real heart renders; labels attach to `right_atrium`, `left_atrium`, `right_ventricle`; licence credit is visible | ✅ |
| 5 | Viewer: tapping the left-ventricle mesh selects "Left ventricle" and opens the info sheet; drag rotates about Y; Back to parts; chip select ("Pulmonary veins"); Reset; labels hide/show; back returns to the lesson | ✅ |
| 6 | Activity: **Next section** disabled with hint; wrong tap (Body) shows red stop + "Not quite…"; both routes completed in source order; "Route complete!" ×2, "You followed blood through both routes."; Next unlocks | ✅ |
| 7 | Resume: at section 4, force-stop + relaunch → Home "CONTINUE 3/4" → opens **Section 4 of 4** | ✅ |
| 8 | Final section shows **Take the quiz** + **Back to lessons**; Back to lessons → Lessons, progress 4/4, Organ detail now "Read the lesson again" | ✅ |
| 9 | Re-read from section 1: the saved activity no longer blocks; **Take the quiz** on section 4 opens "Circulatory system quiz · 1 of 5" | ✅ |
| 10 | Quiz: wrong pick → options lock, NOT QUITE, the option's feedback, then the explanation; 4 correct → **4 / 5**, "Strong work on the circulatory system.", review list, "Quiz starter" badge pill | ✅ |
| 11 | **Try again** → fresh attempt at 1 of 5; all wrong → 0 / 5, "Worth another look at sections 2, 3 and 4." | ✅ |
| 12 | Later access: relaunch → **Quiz** tab opens the circulatory quiz | ✅ |
| 13 | AR tab and **See it in AR** → "AR isn't ready on this device yet." → **Open 3D viewer** works; back returns. No camera prompt | ✅ (fallback only, see blockers) |
| 14 | 1.3× font scale: Home, Organ detail, lesson, activity diagram and buttons reflow without clipping | ✅ |
| 15 | Saved data, read from the app's SQLite file after the run (debuggable build installed over the same data): `user_version` 2; `lesson_progress` has exactly one row per section 0–3, and section 3 keeps the timestamp of the first (Back to lessons) completion, not the later Take-the-quiz one; `quiz_attempt` has **2 rows** (4/5 and 0/5), both `question_set = heart:c1`; `app_state` `activity:heart:circulation-routes` set | ✅ |
| 16 | **Upgrade** from the pre-C1 release (versionCode 1) with old heart progress 2/8 and a 5/5 quiz: `adb install -r` → launches, migration 002 runs, Circulatory shows 0/4 (old sections archived, not miscounted). The archive/quiz-tag SQL is covered by `migrations.test.ts` | ✅ |
| 17 | Accessibility tree (uiautomator): buttons expose labels and disabled state (Next section `enabled=false` while gated); activity stops are labelled buttons; quiz options are radios; viewer tools have labels | ✅ tree only. **Audible TalkBack pass not done** |

Screenshots are in the session scratchpad and aren't committed. They can be regenerated with
the walkthrough below.

### Not yet tested

- **Physical, representative school Android device** (low-end, arm64): not available.
- **ARCore-capable physical device**: not available. AR (M7) is built, but card scanning, table
  placement, AR labels and placement writes need one (checklist under M7 below).
- **Real TalkBack listen-through** of the core flow.
- **10" tablet** hardware (the tablet emulator was checked on 2026-12-01, below).

## Bright Classroom redesign — device results (2026-12-01)

Release build (JS bundled, x86_64, no Metro) in **airplane mode** on Android 17 (API 37)
emulators. Lesson, quiz and activity text is unchanged and still read from `content.json`.
**No physical device, and no TalkBack listen-through.**

Project checks: `tsc` 0 errors · `eslint` 0 problems · **14 suites, 155 tests** (new: profile
migration on real SQLite, names, lesson path, blood map, breakpoints, colour contrast in both themes).
No colour literals in `src/` outside the tokens.

The walkthroughs ran with the device's animations off (this is also the reduced-motion path), because
the looping animations stop the UI-inspection tool. Animations were then switched on and checked on
the tablet Home screen: the robot and heart move, 4 % slow frames.

### Tablet — new AVD `AR_Tablet_10` (1920×1200, 240 dpi = 1280×800 dp)

| Check | Result |
| --- | --- |
| Landscape: Get started, name (empty and duplicate errors), Who, Home with rail, Lessons path, two-pane Lesson, Activity, Quiz, 3D Viewer; Results and Progress | ✅ |
| Portrait: 3D Viewer, Home, Lessons, Lesson, Activity, Quiz, Progress, Who (bottom bar, one column) | ✅ |
| Full flow: sections → activity gate → wrong and right stops → both routes → section 4 → quiz (4/5) → review with correct answers → Lessons all done | ✅ |
| Rotating during a quiz keeps the picked answer; the 3D Viewer survives rotation | ✅ |
| Dark mode: switches at once, kept after relaunch; portrait screens checked | ✅ |
| Second pupil starts at 0; removing them keeps the first pupil's 4/4 and 4/5; relaunch opens Who | ✅ |
| 960×600 dp and 600×960 dp (1920×1200 at 320 dpi) | ✅ Home, Lessons, Quiz |
| 1.3× text at 1280×800, 960×600 and 600×960 | ✅ after fixes (words broke, labels clipped, 3D stage too short) |
| Touch targets ≥ 44 dp | ✅ the 3D label pills draw 35 dp tall with 8 dp of extra hit area on each side |

### Phone — `Medium_Phone_API_37.0` (412×914 dp)

| Check | Result |
| --- | --- |
| Upgrade over 1.0-c1-pilot with saved progress (1/4): kept in "Explorer 1" | ✅ |
| Who, Home, Progress, change name with keyboard open, Lessons, Lesson, 3D Viewer, AR fallback, Activity, Quiz right and wrong, Results, Try again | ✅ |
| Second pupil separate; dark mode | ✅ |
| 1.3× text on Who, Home, Lessons, Activity, 3D Viewer, Quiz | ✅ |
| Landscape | ⚠️ Usable but cramped: the header and bar leave little room |

The walkthroughs used x86_64 builds of the same code. The final APK (`1.1-c1-classroom`) was then
installed over the previous build on the tablet emulator: data kept, and the last edits (blood map,
quiz opening at the top), both orientations and the 3D Viewer checked, with no crash or freeze. Its
arm64 code has not been run on any device.

### Found on device

- **Freeze:** one "isn't responding" dialog, traced to Android's GWP-ASan sampler with Hermes, not to
  app code. Opted out in the manifest; see `docs/decisions.md`. Watch for it on real tablets.
- Fixed: status bar clock invisible over the rail, long button labels losing a word, sections and
  questions opening scrolled, dark switch highlight, 3D labels offset by the stage border.

## M10 polish pass — device results (2026-12-10)

Release build (x86_64, no Metro), **airplane mode and 1.3× text** throughout, API 37 emulators.
Project checks: `tsc` 0 errors · `eslint` 0 problems · **16 suites, 176 tests**. No network calls
exist in `src/`, so every screen works with the radio off. **Still no physical device or TalkBack
listen-through.**

| Check | Result |
| --- | --- |
| Tablet landscape, from a cleared install: Get started → empty-name error → name → Home, Lessons, every lesson section, activity (wrong stop, both routes), quiz (right and wrong), Results, Progress, Achievements, AI Tutor, AR Scanner fallback, 3D Viewer | ✅ |
| Tablet dark mode: Achievements, Change your name with remove confirmation, 3D Viewer, Who is learning? | ✅ |
| Tablet portrait: Home (bottom bar, AI Support card) | ✅ |
| Second pupil via Skip for now ("Explorer 1"): starts at 0, earns First lesson | ✅ |
| Phone portrait: Get started, Home, Quiz, Progress, Lesson, 3D Viewer | ✅ |
| Phone landscape: Home, Lesson | ✅ after fixes (was cramped) |

Fixed in this pass: badge pop-up covered the screen title and had a stray comma in its TalkBack
label; the lesson picture scrolled away on wide windows, leaving an empty column; phone landscape
was cramped and had a one-column lesson; "1 lessons finished" and similar labels; one lint warning.

## M7 AR Scanner and AR View — device results (2026-12-10)

Project checks: `tsc` 0 errors · `eslint` 0 problems · **17 suites, 206 tests** (new:
`src/features/ar/__tests__/arLogic.test.ts`: tracking-state reducer, card → organ mapping, ARCore
and permission gate, AR pose and labels, placement writes, usage ping off). Release builds, airplane
mode on, API 37 emulators. Emulators can't scan a printed card, so the AR scene itself was not run.

| Check | Result |
| --- | --- |
| Tablet, x86_64 build (Viro has no x86 libraries): app starts, AR & 3D → "AR isn't ready on this device yet." → Open 3D viewer → Back to Home; no camera request | ✅ (before the guard in `MainApplication`, the x86 build crashed at launch: fixed) |
| Tablet, arm64 build under ARM translation: Viro loads, ARCore check answers "checking" then "unknown" (no Google Play Services for AR) → fallback | ✅ |
| Tablet, temporary test build with the ARCore check forced to "supported" (not committed): Camera access explainer → Allow camera → Don't allow → "The camera is off." → Don't allow again → (next tap) Open Settings → granted in Settings → back in the app the camera opens | ✅ |
| Same build, camera open: full-bleed chrome (close, organ pill, help), pulsing reticle, card coach text, "Place on a table" → table mode with disabled **Place organ**, help card, Close → Home with the nav bar back; light and dark; portrait at 1.3× | ✅ |
| ARCore not installed: Viro sends the pupil to the Play Store (offline here); after Back the scanner keeps waiting while in front, then shows the fallback with "This tablet may need Google Play Services for AR." | ✅ after a fix (the timer used to run while the Play Store was open) |
| Phone, x86_64: AR fallback in portrait and landscape, light and dark, 1.3× | ✅ after a fix (smaller robot in short landscape) |
| Changing the font size with the app open | ✅ after a fix: crashed since M0 (react-native-screens restore); now restarts at "Who is learning?" |

### Installing the AR pilot APK on an ARCore device

**File:** `dist/ar-organ-explorer-1.7-videos-quizzes.apk` (138 MB, versionName `1.7-videos-quizzes`,
versionCode 9, built 2026-12-27). SHA-256
`fafbc8c4c04e35b53ebe3149d051304688ea23dd062ea69b9855712eebc67b48`. It is built for
**64-bit ARM (arm64-v8a)** only and signed with the project's debug key, so it is for a pilot
sideload, not a store. `dist/` is git-ignored: send the file itself, not a repo link.

**What the device needs**
- Android 7.0 or newer, 64-bit ARM (almost every phone or tablet since 2017).
- For AR: a model on Google's ARCore list (https://developers.google.com/ar/devices) and
  **Google Play Services for AR** installed. Without them the app still works and AR & 3D shows
  the 3D viewer instead.
- About 200 MB free. No account, sign-in or internet is needed to use the app.

**Before installing (online, about 2 minutes)**
1. On the device, open the Play Store and install or update **Google Play Services for AR**.
   If the Play Store says the device isn't compatible, it can't do AR; the rest of the app can
   still be tested.
2. Print `docs/ar-cards/body-explorer-ar-cards.pdf` at **100% / actual size** (not "fit to page"),
   on matte paper if possible, and cut out the cards. Showing the PDF on a laptop screen also works
   for a quick test, but screens reflect light; paper is more reliable.

**Install**
1. Copy the APK to the device: USB cable (into *Download*), Google Drive, email to yourself, or
   Quick Share/Nearby Share.
2. On the device, open the file (Files app → *Download*) and tap **Install**. If Android asks,
   allow **Install unknown apps** for that app (Files, Drive, Chrome…), go back and tap
   **Install** again. If Play Protect warns about an unrecognised app, choose **Install anyway**.
   (It warns because the build is not from the Play Store.)
3. If the friend already has an earlier pilot (1.0 to 1.6), it upgrades in place and keeps the
   pupils' progress. If Android says **App not installed**, uninstall the old one first.
4. With a computer instead: enable *Developer options → USB debugging*, connect, and run
   `adb install -r dist/ar-organ-explorer-1.7-videos-quizzes.apk`.

**First run**
1. Turn on **airplane mode** (optional, but this is how a classroom would use it).
2. Open **AR Organ Explorer** → **Get started** → type a name or skip.
3. Tap **AR & 3D** → **Allow camera** → **While using the app**, then follow the checklist below
   from step 2. If the app shows "AR isn't ready on this device yet." with "This tablet may need
   Google Play Services for AR.", go back to *Before installing*, step 1.

**Privacy:** the app sends nothing anywhere. Names and progress stay on the device; the camera is
used only while AR is open and nothing is recorded or saved. Uninstalling removes everything.

**Report back:** device model and Android version, the checklist step numbers that failed, and
screenshots (power + volume down). A screen recording of the AR part helps most.

### Checklist for a real ARCore phone or tablet

Install the newest APK in `dist/` (the AR card view fix of 2026-12-21 needs a build after 1.5) as described above, with the card printed and
airplane mode on.

1. AR & 3D → Camera access → Allow camera. The camera opens full screen, the nav bar hides.
2. Point at the Circulatory card on a table: the heart appears on the card within a few
   seconds, a bit larger than the card, leaning back with its front towards you, in normal colours
   (not white). Try every card; the two Reproductive cards open the male and the female model. AR beginner pops up (first time per pupil).
3. Labels: up to three pills whose lines end on the right chambers/vessels. If every line is off by
   the same factor (about 2–3×), Viro's `project()` answers in dp, not pixels: remove the
   `PixelRatio` division in `OrganARView.tsx`.
4. Rotate / Scale / Move pills and one-finger drag, pinch, labels toggle, Reset, a part chip and a
   label tap (info sheet, Back to parts). The heart never jumps to a new spot.
5. Cover or move the card away: after about a second the heart hides with "Move slowly and point at
   your AR card again."; point back and it returns. Shake the tablet: "lost"; dim the room: "Too dark
   to track — try more light".
6. Close, reopen AR, tap **Place on a table**, point at the table: the reticle turns solid with
   "Tap to place"; tap — the heart sits on the table facing you; repeat step 4.
7. Progress → "organs in AR" is 1; Achievements shows AR beginner earned.
8. Settings → Apps → camera permission off → AR & 3D: "The camera is off." flow; deny twice →
   Open Settings.
9. Note the device, Android version, how long the card takes to detect, and the frame rate.

## Owner test walkthrough (≈ 15 minutes)

1. Copy `dist/ar-organ-explorer-1.1-c1-classroom.apk` to an Android 7+ phone or tablet (64-bit) and
   install it (allow "install unknown apps"). If an older build is installed, keep it to test
   the upgrade, or uninstall it for a clean start.
2. Turn on **airplane mode**. Open the app.
3. **Get started**, type a name, then **Lessons**. In **AR & 3D**, check the blurb, the 3 / 4 stats and
   a few parts. (Steps below: the activity now opens on its own screen, and a relaunch asks who is learning.)
4. **Start lesson.** Read sections 1–2. In section 2, tap **Open 3D viewer**: drag to rotate,
   pinch to scale, tap a chamber or chip, toggle labels, **Reset**, then back.
5. Section 3: scroll to **Follow the blood**. Try a wrong stop first, then follow both
   routes. Confirm **Next section** unlocks only afterwards.
6. On section 4, **swipe the app away** (close it), reopen → Home **Continue** should open
   section 4.
7. Choose **Back to lessons** (or **Take the quiz**). The row should read 4/4.
8. Take the quiz from the **Quiz** tab: get one wrong on purpose, check the feedback, finish,
   then **Try again**.
9. Tap the **AR & 3D** tab. On a tablet without ARCore you should see "AR isn't ready on this device
   yet." and **Open 3D viewer**. On an ARCore tablet, follow the M7 checklist above with the printed
   card (or **Place on a table**).
10. Optional: Settings → Display → font size to the largest setting, and turn on TalkBack,
    then repeat steps 3–5.

Please send feedback per step number, plus your device model and Android version.

## Open items and blockers

| # | Item | Type | Owner / next step |
| --- | --- | --- | --- |
| 1 | **Science/clinical review** of the lesson excerpts, part descriptions, quiz selection and model (identity, orientation, relative positions, labels). Also flag: "Pulmonary artery" covers the trunk; chamber casts as a representation | **Blocked: reviewer not designated** | Client to name the reviewer; record their approval and date here |
| 2 | **Teacher review** of the app UI copy listed above, the four-section grouping, the 5-item quiz choice, and grade/curriculum fit | Pending | Teacher reviewer |
| 3 | **AR on an ARCore device**: card scanning, table placement, labels, placement writes (M7 checklist above) | **Blocked: no physical device.** M7 is built and its permission, unsupported and fallback paths pass on emulators | Owner, with an ARCore tablet and the printed card PDF |
| 4 | Physical representative school device run (performance, install size 75.6 MB) | Blocked: no device. On 2026-11-27 the owner said they have no Android device yet; C1 was merged to `main` untested on hardware so design work can continue | Owner, when a device is available |
| 5 | Audible TalkBack walkthrough; physical 10" tablet check | Pending | Owner pilot or next session with a device |
| 6 | DOCX figures (1–8, infographic) not shipped: rights unknown | Pending rights decision | Client to confirm licence or supply cleared art |
| 7 | 3D viewer: the "Left atrium" label anchors on a posterior chamber, so in the default front view its leader line points at structures in front of it. The IVC's clipped lower edge is jagged | Cosmetic, model | Fix after reviewer feedback (e.g. a front-facing anchor empty or a capped IVC) |
| 8 | Lesson and thumbnails show a still picture rendered from `heart.glb` (the jagged lower vessel edge is cropped in it) | Done; needs the same anatomy review as the model | Reviewer |
| 9 | Greeting now uses the pupil's own name; other new app copy is marked † in `docs/02-screens.md` | Pending teacher review | Teacher reviewer |
| 10 | Placeholder GLBs for the five unpublished topics are still packaged (registry needs static requires), but no pilot path reaches them | Audit note | Removed or replaced as C2–C6 land |
| 11 | Release is signed with the debug keystore | Blocker for distribution only | Configure local release signing before any store/MDM release |
| 12 | Owner approval to start C2 (Respiratory) | **Given 2026-12-12** (C1 device and reviewer checks still open) | Done; C2 delivered in 02-respiratory.md |
| 13 | AR cards: Circulatory and (since C2) Respiratory have cards; table placement kept as a fallback until the client answers follow-up 1; card tracking quality (ARCore image score) not measured | Pending | Client answer; make the other cards when their models are final (`scripts/build-ar-cards.mjs`) |
