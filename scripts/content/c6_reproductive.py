"""C6 (Reproductive) content for data/content.json. Published 2026-12-21 (teacher approval).

Every learner-facing string below is copied verbatim from
"docs/AR CONTENTS/Reproductive System.docx" (local, git-ignored). The only edits are formatting, as
in c5_muscular.py: list bullets rendered as "• ", sub-headings marked "### ", the numbers dropped
from Word's auto-numbered lists (the five functions, each part's "main functions", the
fertilization steps, the stages of development, the puberty changes, the menstrual cycle steps and
the ten care tips), option letters ("A.") removed, layout tabs inside option lines dropped, and the
"Correct." / "Incorrect." prefix removed from feedback because the quiz screen already shows
CORRECT / NOT QUITE. Word layout artifacts are dropped (headings that appear twice in the XML (once
per drawing fallback), the Figure 5 caption that Word runs into the next heading, leading tabs).
No wording is changed. Typed part letters are kept as written, including "2. Scrotum" between
"A. Testes (Testicles)" and "C. Sperm Duct (Vas Deferens)" (suspected source error, flagged).

Word table → list: "A. Sperm Cell and Egg Cell" is a real one-row, two-column Word table with no
header row (each cell: a name, then a description paragraph). It is shown as two bullets
"Name – description".

Picture → list: "Flow of Human Reproduction" (Figure 9, word/media/image20.jpeg) is a picture with
six numbered steps. Its text is transcribed by eye (step titles turned from capitals into title
case) and shown as six bullets in order. These lines cannot be checked against document.xml; the
reviewer must compare them with the picture.

Placement: the "Important: Fertilization and pregnancy do not happen every time an egg is
released. …" box sits in the XML with the puberty heading drawing; it is shown at the end of the
Flow of Human Reproduction (section 3), the process it qualifies. Recorded for review.

Summary: Word nests the part lists under the first summary bullet; the reader has no nested
lists, so the two lead lines ("The major parts of the … include:") start their own paragraph with
the parts as bullets, and the remaining summary bullets follow.

Visibility: published. Setting TEACHER_APPROVED = False below and rerunning this script hides the
topic again (its version moves from `contentVersion` back to `pendingApproval`, docs/decisions.md).

Traceability lives in each `source`. Reviewer copy: docs/content-delivery/06-reproductive.md.

The quiz below is the old 5-question one. Run client_quiz.py afterwards to put the client's
20 questions back.

Usage: python -I scripts/content/c6_reproductive.py data/content.json
"""
import json
import sys

# The teacher approved the topic, with a male and a female model (owner, 2026-12-21).
TEACHER_APPROVED = True

path = sys.argv[1]
with open(path, encoding='utf-8') as f:
    d = json.load(f)
SRC = 'Reproductive System.docx'

reproductive = {
    "id": "reproductive",
    "name": "Reproductive system",
    "system": "Reproductive system",
    "model": "reproductive-system.glb",
    "modelCredit": "3D model: BodyParts3D © DBCLS, CC BY-SA 2.1 JP",
    "lessonTitle": "Reproductive System",
    "blurb": "The reproductive system is a group of organs that allows human beings to reproduce. It includes different organs in males and females, and each organ has a specific function.",
    "totalLessons": 4,
    # The lesson shows a model only beside the sections about its organs: male in section 1,
    # female in section 2 (showModel, modelView).
    "lessonModel": "flagged",
    "stats": [
        {"value": "5", "label": "functions of the reproductive system",
         "source": SRC + " › Functions of the Reproductive System, items 1–5 (counted: Producing Reproductive Cells; Producing Reproductive Hormones; Supporting Fertilization; Supporting the Development of a Baby; Supporting Body Development During Puberty)"},
        {"value": "≈9", "label": "months of pregnancy",
         "source": SRC + " › C. Development of a Baby, stage 6: “Birth. After approximately nine months of pregnancy, the baby is usually ready to be born.” (“≈9” is the stat tile's short form of “approximately nine”)"},
    ],
    # The male view. BodyParts3D has no sperm duct or scrotum (scripts/models/reproductive.mjs).
    "parts": [
        {"name": "Testes",
         "description": "The testes produce sperm cells and the hormone testosterone.",
         "node": "testes",
         "source": SRC + " › Major Parts of the Male Reproductive System › A. Testes (Testicles), Remember line"},
        {"name": "Epididymis",
         "description": "The epididymis is a small, coiled tube attached to each testis where sperm cells mature and are stored.",
         "node": "epididymis",
         "source": SRC + " › Major Parts of the Male Reproductive System › C. Sperm Duct (Vas Deferens), paragraph 2"},
        {"name": "Urethra",
         "description": "The urethra is a tube that carries urine from the urinary bladder out of the body. In males, it also serves as a passageway for semen during ejaculation.",
         "node": "urethra",
         "source": SRC + " › Major Parts of the Male Reproductive System › D. Urethra, paragraph 1"},
        {"name": "Penis",
         "description": "The penis is an external male reproductive organ that contains the urethra.",
         "node": "penis",
         "source": SRC + " › Major Parts of the Male Reproductive System › E. Penis, Remember line"},
        {"name": "Seminal vesicles",
         "description": "These are glands that produce fluid containing nutrients that help provide energy for sperm cells.",
         "node": "seminal_vesicles",
         "source": SRC + " › Other Important Male Reproductive Glands › 1. Seminal Vesicles, its sentence. Label: the heading's term in lower case"},
        {"name": "Prostate gland",
         "description": "This gland produces fluid that becomes part of semen and helps support sperm movement and survival.",
         "node": "prostate_gland",
         "source": SRC + " › Other Important Male Reproductive Glands › 2. Prostate Gland, its sentence. Label: the heading's term in lower case"},
    ],
    # Two models: the first view is the organ's own model and parts above (male, BodyParts3D). The
    # female organs are from the Human Reference Atlas (scripts/build-hra-female-model.mjs). It has
    # no vagina mesh, so "Vagina" has a description but no node and no label.
    "views": [
        {"id": "male", "label": "Male"},
        {"id": "female", "label": "Female",
         "model": "reproductive-system-female.glb",
         "modelCredit": "3D model: adapted from HuBMAP Human Reference Atlas (Visible Human Female), CC BY 4.0",
         "parts": [
                {"name": "Ovaries",
                 "description": "The ovaries produce egg cells and female reproductive hormones.",
                 "node": "ovaries",
                 "source": SRC + " › Major Parts of the Female Reproductive System › A. Ovaries, Remember line"},
                {"name": "Fallopian tubes",
                 "description": "The fallopian tubes transport egg cells toward the uterus and are the usual site of fertilization.",
                 "node": "fallopian_tubes",
                 "source": SRC + " › Major Parts of the Female Reproductive System › B. Fallopian Tubes (Oviducts), Remember line"},
                {"name": "Uterus",
                 "description": "The uterus is where a baby develops during pregnancy.",
                 "node": "uterus",
                 "source": SRC + " › Major Parts of the Female Reproductive System › C. Uterus, Remember line"},
                {"name": "Cervix",
                 "description": "The cervix is the lower opening of the uterus that connects it to the vagina.",
                 "node": "cervix",
                 "source": SRC + " › Major Parts of the Female Reproductive System › D. Cervix, Remember line"},
                {"name": "Vagina",
                 "description": "The vagina connects the cervix to the outside of the body and serves as the birth canal.",
                 "source": SRC + " › Major Parts of the Female Reproductive System › E. Vagina, Remember line"},
         ]},
    ],
}

sections = [
    {
        "title": "Introduction",
        "body": "\n\n".join([
            "Have you ever wondered how human beings reproduce and how a baby begins to develop inside the mother's body?",
            "These processes are made possible by the reproductive system.",
            "The reproductive system is a group of organs that allows human beings to reproduce. It includes different organs in males and females, and each organ has a specific function.",
            "The male reproductive system produces and delivers sperm cells, while the female reproductive system produces egg cells and provides a place where a baby can develop during pregnancy.",
            "The reproductive systems of males and females have different structures, but they work together in human reproduction.",
            "The reproductive system also undergoes changes as a person grows older. During a stage of development called puberty, the body begins to mature and becomes capable of reproduction.",
            "### Functions of the Reproductive System",
            "The reproductive system performs several important functions in the human body.\n"
            "• Producing Reproductive Cells. The male reproductive system produces sperm cells, while the female reproductive system produces egg cells. These cells are needed for human reproduction.\n"
            "• Producing Reproductive Hormones. The reproductive organs produce hormones that help control body development and reproductive functions. Examples include testosterone in males and estrogen and progesterone in females.\n"
            "• Supporting Fertilization. During human reproduction, a sperm cell may join with an egg cell. This process is called fertilization.\n"
            "• Supporting the Development of a Baby. The female reproductive system provides a suitable place for a developing baby. The uterus is the organ where the baby develops during pregnancy.\n"
            "• Supporting Body Development During Puberty. The reproductive system produces hormones that help bring about physical changes during puberty, such as changes in body shape and the development of reproductive organs.",
            "### Major Parts of the Male Reproductive System",
            "The male reproductive system is made up of organs that produce, store, and transport sperm cells. These organs work together to make reproduction possible.",
            "### A. Testes (Testicles)",
            "The testes, also called testicles, are two small oval-shaped organs found inside a skin pouch called the scrotum.",
            "Their main functions are:\n"
            "• To produce sperm cells, which are the male reproductive cells.\n"
            "• To produce testosterone, a hormone that helps control male body development during puberty.",
            "Example: During puberty, the testes begin producing more testosterone, which contributes to changes such as a deeper voice and the growth of facial hair.",
            "Remember: The testes produce sperm cells and the hormone testosterone.",
            "### 2. Scrotum",
            "The scrotum is a loose pouch of skin located below the penis. It holds and protects the testes.",
            "It also helps maintain a temperature slightly cooler than the normal body temperature, which is important for proper sperm production.",
            "Main Functions:\n"
            "• Holds and protects the testes.\n"
            "• Helps regulate the temperature needed for sperm production.",
            "Remember: The scrotum is the pouch of skin that holds the testes.",
            "### C. Sperm Duct (Vas Deferens)",
            "The sperm duct, also called the vas deferens, is a tube that carries sperm cells from the epididymis toward the urethra.",
            "The epididymis is a small, coiled tube attached to each testis where sperm cells mature and are stored.",
            "Main Functions:\n"
            "• Transports sperm cells from the epididymis.\n"
            "• Carries sperm toward the urethra during ejaculation.",
            "Remember: The sperm duct is the passageway that transports sperm cells.",
            "### D. Urethra",
            "The urethra is a tube that carries urine from the urinary bladder out of the body. In males, it also serves as a passageway for semen during ejaculation.",
            "Semen is a fluid containing sperm cells and other fluids produced by reproductive glands.",
            "Main Functions:\n"
            "• Carries urine out of the body.\n"
            "• Serves as a passageway for semen during ejaculation.",
            "Remember: The urethra is the tube through which urine leaves the body and through which semen passes during ejaculation.",
            "### E. Penis",
            "The penis is an external reproductive organ of the male body. It contains the urethra, which serves as a passageway for urine and semen.",
            "Main Functions:\n"
            "• Allows urine to leave the body.\n"
            "• Delivers semen into the female reproductive tract during reproduction.",
            "Remember: The penis is an external male reproductive organ that contains the urethra.",
            "### Other Important Male Reproductive Glands",
            "Aside from the major parts discussed above, other organs help sperm cells function properly.",
            "### 1. Seminal Vesicles",
            "These are glands that produce fluid containing nutrients that help provide energy for sperm cells.",
            "### 2. Prostate Gland",
            "This gland produces fluid that becomes part of semen and helps support sperm movement and survival.",
            "Remember: The seminal vesicles and prostate gland produce fluids that combine with sperm cells to form semen.",
        ]),
        "keyword": "Remember",
        "definition": "The reproductive system produces reproductive cells, supports human reproduction, and helps the body develop during puberty.",
        "figure": "",
        "showModel": True,
        "source": SRC + " › Introduction (paragraphs 1–6); Functions of the Reproductive System (intro and items 1–5) and its Remember line (keyword card); Major Parts of the Male Reproductive System (intro; A. Testes (Testicles); 2. Scrotum; C. Sperm Duct (Vas Deferens); D. Urethra; E. Penis, each with its main functions and Remember line); Other Important Male Reproductive Glands (intro; 1. Seminal Vesicles; 2. Prostate Gland; Remember line). Figures 1–4 (overview, functions, male parts, other male parts) not shipped: rights unverified. The Competency, Learning Objectives and “Welcome learners!” are not shown (as in C1–C5).",
    },
    {
        "title": "Major Parts of the Female Reproductive System",
        "body": "\n\n".join([
            "The female reproductive system is made up of organs that produce egg cells, support fertilization, and provide a place for a baby to develop during pregnancy.",
            "### A. Ovaries",
            "The ovaries are two small, oval-shaped organs located on each side of the uterus.",
            "Their main functions are:\n"
            "• To produce and release egg cells, also called ova.\n"
            "• To produce female reproductive hormones, such as estrogen and progesterone.",
            "During the reproductive years, an ovary usually releases an egg cell during a process called ovulation.",
            "Remember: The ovaries produce egg cells and female reproductive hormones.",
            "### B. Fallopian Tubes (Oviducts)",
            "The fallopian tubes, also called oviducts, are two narrow tubes that connect the areas near the ovaries to the uterus.",
            "Their main functions are:\n"
            "• To receive and transport an egg cell from the ovary toward the uterus.\n"
            "• To serve as the usual location where fertilization takes place.",
            "When an egg cell is released from an ovary, it enters the fallopian tube. If sperm cells are present, one sperm cell may join with the egg cell in the tube.",
            "Remember: The fallopian tubes transport egg cells toward the uterus and are the usual site of fertilization.",
            "### C. Uterus",
            "The uterus, also called the womb, is a hollow, muscular organ located in the lower part of the abdomen.",
            "Its main functions are:\n"
            "• To provide a place for a fertilized egg to attach to its lining.\n"
            "• To support the growth and development of a baby during pregnancy.\n"
            "• To contract during childbirth to help deliver the baby.",
            "The inner lining of the uterus becomes thicker during the menstrual cycle to prepare for a possible pregnancy.",
            "Remember: The uterus is where a baby develops during pregnancy.",
            "### D. Cervix",
            "The cervix is the narrow, lower part of the uterus that connects the uterus to the vagina.",
            "Its main functions are:\n"
            "• To connect the uterus and vagina.\n"
            "• To allow menstrual blood to pass from the uterus into the vagina.\n"
            "• To widen or open during childbirth to allow the baby to pass through.",
            "Remember: The cervix is the lower opening of the uterus that connects it to the vagina.",
            "### E. Vagina",
            "The vagina is an elastic muscular canal that connects the cervix to the outside of the body.",
            "Its main functions are:\n"
            "• To receive sperm during sexual reproduction.\n"
            "• To serve as the passageway for menstrual blood to leave the body.\n"
            "• To serve as the birth canal during childbirth.",
            "Remember: The vagina connects the cervix to the outside of the body and serves as the birth canal.",
        ]),
        "keyword": "",
        "definition": "",
        "figure": "",
        "source": SRC + " › Major Parts of the Female Reproductive System (intro; A. Ovaries; B. Fallopian Tubes (Oviducts); C. Uterus; D. Cervix; E. Vagina, each with its main functions and Remember line). The source has no section-level Remember line, so there is no keyword card; each part's Remember line stays in the text. Figure 5 (Major Organs in Female Reproductive System) not shipped: rights unverified.",
        "showModel": True,
        "modelView": "female",
    },
    {
        "title": "How the Male and Female Reproductive Systems Work Together?",
        "body": "\n\n".join([
            "The male and female reproductive systems have different functions, but they work together in human reproduction.",
            "The male reproductive system produces sperm cells, while the female reproductive system produces egg cells and provides a place for a baby to develop.",
            "When a sperm cell joins with an egg cell, fertilization may occur. This is the beginning of the development of a new human being.",
            "### A. Sperm Cell and Egg Cell",
            "• Sperm Cell – The male reproductive cell produced in the testes. It has a tail that helps it move.\n"
            "• Egg Cell (Ovum) – The female reproductive cell produced by the ovaries. It is larger than a sperm cell.",
            "Both sperm and egg cells contain genetic information. When they join during fertilization, they form the first cell of a new human organism.",
            "### B. Fertilization",
            "Fertilization is the process in which a sperm cell joins with an egg cell.",
            "Here is how fertilization happens:\n"
            "• The testes produce sperm cells.\n"
            "• The ovaries release an egg cell during ovulation.\n"
            "• During sexual reproduction, sperm cells enter the female reproductive tract through the vagina.\n"
            "• Sperm cells travel through the cervix and uterus toward a fallopian tube.\n"
            "• If an egg cell is present, one sperm cell may join with it.\n"
            "• This joining is called fertilization.\n"
            "• The fertilized egg begins dividing into more cells as it travels toward the uterus.\n"
            "• It may attach to the lining of the uterus, where it continues to develop.",
            "### C. Development of a Baby",
            "After fertilization, the fertilized egg begins to divide into more cells. It travels toward the uterus and may attach to the uterine lining. This attachment is called implantation.",
            "The following are the basic stages of development:\n"
            "• Fertilization. A sperm cell joins with an egg cell, forming a fertilized egg.\n"
            "• Cell Division. The fertilized egg divides into more cells as it travels toward the uterus.\n"
            "• Implantation. The developing group of cells attaches to the lining of the uterus.\n"
            "• Embryo Development. The developing human is called an embryo during the early stages. Important body structures and organs begin to form.\n"
            "• Fetal Development. As development continues, the developing human is called a fetus. The organs and body parts continue to grow and mature.\n"
            "• Birth. After approximately nine months of pregnancy, the baby is usually ready to be born.",
            "Remember: The uterus provides a safe and suitable environment for the developing baby during pregnancy.",
            "### Flow of Human Reproduction",
            "The reproductive systems work together through a series of processes. Each organ performs a specific function that helps make human reproduction possible.",
            # Transcribed by eye from Figure 9 (word/media/image20.jpeg); reviewer to check.
            "• Sperm Production. The testes produce sperm cells.\n"
            "• Egg Release. An ovary releases an egg cell during ovulation.\n"
            "• Fertilization. A sperm cell joins with an egg cell, usually in the fallopian tube.\n"
            "• Cell Division. The fertilized egg divides into more cells.\n"
            "• Implantation. The developing cells attach to the lining of the uterus.\n"
            "• Baby Development. The embryo develops into a fetus and continues to grow inside the uterus.",
            "Important: Fertilization and pregnancy do not happen every time an egg is released. Fertilization must occur, and the developing cells must successfully implant in the uterus.",
        ]),
        "keyword": "Remember",
        "definition": "Fertilization usually takes place in the fallopian tube, while the developing baby grows in the uterus.",
        "figure": "",
        "source": SRC + " › How the Male and Female Reproductive Systems Work Together? (paragraphs 1–3; A. Sperm Cell and Egg Cell, a Word table shown as a list, and the paragraph after it; B. Fertilization, steps 1–8, and its Remember line (keyword card); C. Development of a Baby, stages 1–6, and its Remember line); Flow of Human Reproduction (intro; Figure 9, a picture in the DOCX, word/media/image20.jpeg, transcribed as a list); the “Important:” box (placed here; in the XML it sits with the puberty heading drawing). Figures 6–9 not shipped: rights unverified.",
    },
    {
        "title": "Changes in the Reproductive System During Puberty",
        "body": "\n\n".join([
            "Puberty is the stage when a child's body begins to change and develop into an adult body. These changes happen because of hormones produced by the body.",
            "Puberty does not happen at exactly the same age for everyone. Some children experience changes earlier or later than others.",
            "### A. Changes in Boys",
            "During puberty, boys may experience the following changes:\n"
            "• The testes and penis grow and mature.\n"
            "• The testes begin producing sperm cells.\n"
            "• The voice becomes deeper.\n"
            "• Hair grows on the face, underarms, and around the reproductive organs.\n"
            "• The shoulders may become broader.\n"
            "• The body may become taller and develop more muscles.",
            "### B. Changes in Girls",
            "During puberty, girls may experience the following changes:\n"
            "• The breasts begin to develop.\n"
            "• The hips may become wider.\n"
            "• Hair grows under the arms and around the reproductive organs.\n"
            "• The ovaries begin releasing egg cells.\n"
            "• Menstruation begins.\n"
            "• The body may become taller and change in shape.",
            "### C. Menstruation",
            "Menstruation, commonly called a period, is a natural process that happens as part of the female reproductive cycle.",
            "During the menstrual cycle:\n"
            "• The lining of the uterus becomes thicker in preparation for a possible pregnancy.\n"
            "• An ovary usually releases an egg cell during ovulation.\n"
            "• If fertilization and implantation do not occur, the thickened uterine lining is shed.\n"
            "• Blood and tissue leave the body through the vagina. This is called menstruation.",
            "Menstruation is a normal part of growing up. It is not an illness or something to be ashamed of.",
            "### How to Keep the Reproductive System Healthy?",
            "Taking care of the reproductive system is important for maintaining good health and preventing infections. Both boys and girls should practice proper personal hygiene and respect their bodies.",
            "Here are some simple ways to care for the reproductive system:\n"
            "• Practice Proper Personal Hygiene. Bathe regularly and keep the external reproductive organs clean.\n"
            "• Wear Clean Underwear. Change underwear daily and wear clean, comfortable, and properly fitting clothes.\n"
            "• Practice Proper Menstrual Hygiene. Girls who experience menstruation should change sanitary pads regularly and wash their hands before and after changing them.\n"
            "• Drink Enough Water. Drinking sufficient water helps maintain the body's normal functions.\n"
            "• Eat Nutritious Foods. Eat fruits, vegetables, fish, eggs, and other healthy foods to support growth and development.\n"
            "• Exercise Regularly. Walking, running, dancing, and playing sports help maintain overall health.\n"
            "• Get Enough Sleep and Rest. Proper sleep supports healthy growth and body development.\n"
            "• Avoid Sharing Personal Items. Do not share underwear, towels, or other personal hygiene items.\n"
            "• Respect Your Body and Personal Boundaries. Understand that private parts should be respected. No one should touch your private parts in an inappropriate way. If someone makes you uncomfortable, tell a trusted adult.\n"
            "• Ask for Help When Needed. Talk to a parent, guardian, teacher, or health professional if you have questions or notice unusual pain, itching, or other health concerns.",
            "Remember: Proper hygiene, healthy eating, exercise, rest, and respect for personal boundaries help support reproductive health.",
            "### Summary of the Lesson",
            "• The reproductive system is a group of organs responsible for human reproduction. The male reproductive system produces sperm cells, while the female reproductive system produces egg cells and provides a place for a baby to develop during pregnancy.",
            "The major parts of the male reproductive system include:\n"
            "• Testes – produce sperm cells and testosterone.\n"
            "• Scrotum – holds and protects the testes and helps regulate their temperature.\n"
            "• Sperm Duct (Vas Deferens) – transports sperm cells.\n"
            "• Urethra – carries urine out of the body and serves as a passageway for semen.\n"
            "• Penis – an external reproductive organ that delivers semen during reproduction.",
            "The major parts of the female reproductive system include:\n"
            "• Ovaries – produce egg cells and female reproductive hormones.\n"
            "• Fallopian Tubes – transport egg cells and are the usual location of fertilization.\n"
            "• Uterus – provides a place for a developing baby during pregnancy.\n"
            "• Cervix – connects the uterus to the vagina.\n"
            "• Vagina – connects the cervix to the outside of the body and serves as the birth canal.",
            "• The male and female reproductive systems work together in human reproduction. The testes produce sperm cells, while the ovaries release egg cells. When a sperm cell joins with an egg cell, fertilization occurs. The fertilized egg may attach to the lining of the uterus and continue developing into a baby.\n"
            "• During puberty, the reproductive system matures and the body experiences physical changes. These changes are natural and happen at different times for different individuals.\n"
            "• By practicing proper personal hygiene, eating nutritious foods, exercising regularly, getting enough sleep, and respecting personal boundaries, we can help maintain a healthy reproductive system.",
        ]),
        "keyword": "Remember",
        "definition": "Puberty brings physical and reproductive changes. These changes are natural and happen at different times for different people.",
        "figure": "",
        "source": SRC + " › Changes in the Reproductive System During Puberty (paragraphs 1–2; A. Changes in Boys; B. Changes in Girls; C. Menstruation, steps 1–4 and the paragraph after them) and its Remember line (keyword card); How to Keep the Reproductive System Healthy? (intro; items 1–10; Remember line); Summary of the Lesson (four bullets, with the two part lists Word nests under the first shown as their own paragraphs). Figures 10–12 (changes in boys and girls, the menstrual cycle) not shipped: rights unverified and teacher review of visuals required.",
    },
]


def strip(s):
    """Drop layout tabs and the 'Correct.' / 'Incorrect.' prefix."""
    s = s.strip()
    for p in ('Correct. ', 'Incorrect. '):
        if s.startswith(p):
            return s[len(p):]
    raise ValueError('unexpected feedback: ' + s)


def q(item, section, stem, options, answer, feedback):
    fb = [strip(f) for f in feedback]
    assert feedback[answer].startswith('Correct.'), item
    return {
        "q": stem,
        "options": options,
        "answer": answer,
        "why": fb[answer],
        "feedback": fb,
        "section": section,
        "source": f"{SRC} › Assessment item {item}",
    }


quiz = [
    # Male structure and function (testes, also puberty). One option per line.
    q(6, 0,
      "A learner asks why the testes are important during puberty. Which answer BEST explains their function?",
      ["They produce sperm cells and testosterone.",
       "They produce egg cells and estrogen.",
       "They store urine before it leaves the body.",
       "They provide a place for a baby to grow."], 0,
      ["Correct. The testes produce sperm cells and testosterone, which contributes to male development during puberty.",
       "Incorrect. Egg cells and female reproductive hormones are produced by the ovaries.",
       "Incorrect. Urine is stored in the urinary bladder.",
       "Incorrect. The uterus provides a place for a baby to develop."]),
    # Female structure and function (uterus). Options on one line, tab-separated, A–D in order.
    q(10, 1,
      "During a lesson, the teacher explains that a developing baby needs a safe place to grow during pregnancy. Which organ provides this place?",
      ["Ovary", "Fallopian tube", "Uterus", "Cervix"], 2,
      ["Incorrect. The ovaries produce egg cells and hormones.",
       "Incorrect. The fallopian tubes transport egg cells and are the usual site of fertilization.",
       "Correct. The uterus provides a place for a developing baby during pregnancy.",
       "Incorrect. The cervix connects the uterus to the vagina."]),
    # Fertilization. Options on one line, tab-separated, A–D in order.
    q(14, 2,
      "A sperm cell joins with an egg cell during human reproduction. What is this process called?",
      ["Menstruation", "Ovulation", "Fertilization", "Digestion"], 2,
      ["Incorrect. Menstruation is the shedding of the uterine lining.",
       "Incorrect. Ovulation is the release of an egg cell from an ovary.",
       "Correct. Fertilization happens when a sperm cell joins with an egg cell.",
       "Incorrect. Digestion is the process of breaking down food."]),
    # Development. Two-column options (A | C, B | D); the feedback list confirms A, B, C, D.
    q(15, 2,
      "After fertilization, the fertilized egg begins to divide into more cells. Where does it usually travel before attaching to the uterine lining?",
      ["Toward the uterus", "Toward the ovaries", "Toward the urinary bladder", "Toward the testes"], 0,
      ["Correct. After fertilization, the developing cells travel toward the uterus, where implantation may occur.",
       "Incorrect. The fertilized egg does not travel back toward the ovaries.",
       "Incorrect. The urinary bladder stores urine and is not part of the reproductive pathway.",
       "Incorrect. The testes produce sperm cells and are part of the male reproductive system."]),
    # Hygiene. One option per line.
    q(18, 3,
      "Which of the following practices BEST helps maintain reproductive health?",
      ["Sharing personal underwear with friends.",
       "Ignoring unusual pain or discomfort.",
       "Practicing proper hygiene and wearing clean underwear.",
       "Avoiding nutritious foods and physical activities."], 2,
      ["Incorrect. Sharing personal underwear may spread germs and infections.",
       "Incorrect. Unusual pain or discomfort should be discussed with a trusted adult or health professional.",
       "Correct. Proper hygiene and clean underwear help maintain reproductive health.",
       "Incorrect. Nutritious food and physical activity support overall health."]),
]

TUTOR_NOTE = " Question wording is app copy pending teacher review."
tutor = [
    {"q": "What is the reproductive system?",
     "a": "The reproductive system is a group of organs that allows human beings to reproduce. It includes different organs in males and females, and each organ has a specific function.",
     "organId": "reproductive", "source": SRC + " › Introduction, paragraph 3 (lesson section 1)." + TUTOR_NOTE},
    {"q": "What do the testes do?",
     "a": "The testes produce sperm cells and the hormone testosterone.",
     "organId": "reproductive", "source": SRC + " › A. Testes (Testicles), Remember line (lesson section 1)." + TUTOR_NOTE},
    {"q": "What do the ovaries do?",
     "a": "The ovaries produce egg cells and female reproductive hormones.",
     "organId": "reproductive", "source": SRC + " › A. Ovaries, Remember line (lesson section 2)." + TUTOR_NOTE},
    {"q": "What is fertilization?",
     "a": "Fertilization is the process in which a sperm cell joins with an egg cell.",
     "organId": "reproductive", "source": SRC + " › B. Fertilization, paragraph 1 (lesson section 3)." + TUTOR_NOTE},
    {"q": "What is puberty?",
     "a": "Puberty is the stage when a child's body begins to change and develop into an adult body. These changes happen because of hormones produced by the body.",
     "organId": "reproductive", "source": SRC + " › Changes in the Reproductive System During Puberty, paragraph 1 (lesson section 4)." + TUTOR_NOTE},
    {"q": "What is menstruation?",
     "a": "Menstruation, commonly called a period, is a natural process that happens as part of the female reproductive cycle.",
     "organId": "reproductive", "source": SRC + " › C. Menstruation, paragraph 1 (lesson section 4)." + TUTOR_NOTE},
    {"q": "How can I keep my reproductive system healthy?",
     "a": "By practicing proper personal hygiene, eating nutritious foods, exercising regularly, getting enough sleep, and respecting personal boundaries, we can help maintain a healthy reproductive system.",
     "organId": "reproductive", "source": SRC + " › Summary of the Lesson, bullet 4 (lesson section 4)." + TUTOR_NOTE},
]

# Reproductive takes the visible catalog slot that Kidneys held in the original six-topic catalog
# (docs/08-content-update.md), listed after Muscular in module order. Brain and Kidneys keep their
# ids and entries (hidden, no contentVersion) so their saved records stay interpretable.
d['organs'] = [o for o in d['organs'] if o['id'] != 'reproductive']
d['organs'].insert([o['id'] for o in d['organs']].index('muscular') + 1, reproductive)
d['sections']['reproductive'] = sections
d['quiz']['reproductive'] = quiz
d['tutor'] = [t for t in d['tutor'] if t.get('organId') != 'reproductive'] + tutor

# Visibility: published topics are those in `contentVersion`. Until the teacher approves, the
# version waits in `pendingApproval`, which the app never reads for visibility.
pending = d.setdefault('pendingApproval', {})
pending['$note'] = ('Topics built but hidden from pupils until a teacher approves them. To publish, '
                    'move the entry into contentVersion (docs/decisions.md).')
d['contentVersion'].pop('reproductive', None)
pending.pop('reproductive', None)
if TEACHER_APPROVED:
    d['contentVersion']['reproductive'] = 'c6'
else:
    pending['reproductive'] = 'c6'
if 'demoProgress' in d:
    d['demoProgress']['reproductive'] = 0

with open(path, 'w', encoding='utf-8', newline='\n') as f:
    json.dump(d, f, ensure_ascii=False, indent=2)
    f.write('\n')
print('ok')
