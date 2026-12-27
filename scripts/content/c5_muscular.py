"""C5 (Muscular) content for data/content.json.

Every learner-facing string below is copied verbatim from
"docs/AR CONTENTS/Muscular System.docx" (local, git-ignored). The only edits are formatting, as
in c4_skeletal.py: list bullets rendered as "• ", sub-headings marked "### ", the numbers dropped
from Word's auto-numbered lists (the seven functions, the three muscle types, the bending and
straightening steps and the seven healthy habits), option letters ("A.") removed, line breaks
and layout spaces inside question stems joined, and the "Option text – Correct." /
"Incorrect." prefix removed from feedback because the quiz screen already shows CORRECT /
NOT QUITE. Word layout artifacts are dropped (figure captions that Word runs into the next
paragraph, headings that appear twice in the XML (once per drawing fallback), leading tabs and
spaces, a trailing space after "How Body Movement Happens?" and before "Eat Healthy Foods.").
No wording is changed. Missing final periods in the source are kept as written.

The "Comparison of the Three Types of Muscles" is a picture in the DOCX (word/media/image9.jpeg,
titled "The Three Types of Muscles"), not a Word table. Its cell text is transcribed by eye and
shown as a list under the Word heading: the header row "Type of Muscle – Location – Main
Function – Control" as the lead line, then one bullet per row. These four strings cannot be
checked against document.xml; the reviewer must compare them with the picture.

Selections (recorded for review): in "How Muscles Work" the sentence "The figure shows how the
brain and muscles work together to produce body movement." is left out, because Figure 5 (Flow of
Muscle Movement) is not shipped; the rest of that paragraph is kept. Remember lines used as
keyword cards are not repeated in the body. Sections 1 and 4 have no Remember line in the source,
so they have no keyword card.
Traceability lives in each `source`. Reviewer copy: docs/content-delivery/05-muscular.md.

The quiz below is the old 5-question one. Run client_quiz.py afterwards to put the client's
20 questions back.

Usage: python -I scripts/content/c5_muscular.py data/content.json
"""
import json
import sys

path = sys.argv[1]
with open(path, encoding='utf-8') as f:
    d = json.load(f)
SRC = 'Muscular System.docx'

muscular = {
    "id": "muscular",
    "name": "Muscular system",
    "system": "Muscular system",
    "model": "muscular-system.glb",
    "modelCredit": "3D model: BodyParts3D © DBCLS, CC BY-SA 2.1 JP",
    "lessonTitle": "Muscular System",
    "blurb": "The muscular system is one of the major systems of the human body. It is made up of more than 600 muscles that work together with the skeletal system and other body systems.",
    "totalLessons": 4,
    "stats": [
        {"value": "600+", "label": "muscles",
         "source": SRC + " › Introduction, paragraph 1: “It is made up of more than 600 muscles that work together with the skeletal system and other body systems.” (“600+” is the stat tile's short form of “more than 600”)"},
        {"value": "3", "label": "major types of muscles",
         "source": SRC + " › Types of Muscles: “There are three major types of muscles in the human body: skeletal muscles, smooth muscles, and cardiac muscles.”"},
    ],
    "parts": [
        {"name": "Biceps",
         "description": "The biceps pull the forearm through the elbow joint.",
         "node": "biceps",
         "source": SRC + " › How Muscles Work: Contraction and Relaxation › A. Bending the Arm (Flexion), step 4"},
        {"name": "Triceps",
         "description": "When you straighten your arm, the triceps contracts while the biceps relax.",
         "node": "triceps",
         "source": SRC + " › How Muscles Work: Contraction and Relaxation, paragraph after the Figure 5 list (second sentence; the Figure 5 caption Word runs into it dropped)"},
        {"name": "Diaphragm",
         "description": "The diaphragm and muscles between the ribs help the lungs expand and contract, allowing air to enter and leave the body.",
         "node": "diaphragm",
         "source": SRC + " › Function, item 5 (Helping in Breathing), its sentence"},
        {"name": "Intercostal muscles",
         "description": "The diaphragm and intercostal muscles help the lungs expand and contract so that air can enter and leave the body.",
         "node": "intercostal_muscles",
         "source": SRC + " › Summary of the Lesson, bullet 3 (second sentence). The label is the summary's term; Function item 5 calls them “muscles between the ribs”"},
        {"name": "Abdominal muscles",
         "description": "Some muscles, especially the abdominal muscles, help support and protect internal organs such as the stomach and intestines.",
         "node": "abdominal_muscles",
         "source": SRC + " › Function, item 3 (Supporting and Protecting Internal Organs), its sentence"},
    ],
}

sections = [
    {
        "title": "Introduction",
        "body": "\n\n".join([
            "The muscular system is one of the major systems of the human body. It is made up of more than 600 muscles that work together with the skeletal system and other body systems. Muscles allow the body to move, maintain posture, support body parts, and perform important activities such as walking, running, jumping, lifting, and breathing. They also help protect some internal organs and produce heat that keeps the body warm. Without muscles, the body would not be able to perform its daily movements and activities.",
            "Muscles are made up of special tissues that can contract and relax. Contraction happens when a muscle becomes shorter and produces force, while relaxation happens when it returns to a resting state. These actions allow different body parts to move in a controlled manner. Muscles are connected to bones through strong bands of connective tissue called tendons. When muscles contract, they pull on the bones and help produce movement.",
            "### Function",
            "The muscular system performs several important functions that help the body work properly.\n"
            "• Body Movement. Muscles help us perform different movements, such as walking, running, jumping, swimming, writing, and playing. They work with bones and joints to make these movements possible.\n"
            "• Maintaining Body Posture. Muscles help keep our bodies upright when standing, sitting, and walking. They also help us maintain balance.\n"
            "• Supporting and Protecting Internal Organs. Some muscles, especially the abdominal muscles, help support and protect internal organs such as the stomach and intestines.\n"
            "• Producing Body Heat. When muscles contract during movement or exercise, they produce heat. This helps maintain the normal temperature of the body.\n"
            "• Helping in Breathing. The diaphragm and muscles between the ribs help the lungs expand and contract, allowing air to enter and leave the body.\n"
            "• Helping in Digestion. Smooth muscles in the stomach and intestines contract and relax to move food through the digestive system.\n"
            "• Pumping Blood. The cardiac muscle found in the heart contracts and relaxes continuously to pump blood throughout the body.",
        ]),
        "keyword": "",
        "definition": "",
        "figure": "",
        "showModel": True,
        "source": SRC + " › Introduction (paragraphs 1–2); Function (intro and items 1–7). The source has no Remember line here, so there is no keyword card. The Competency is not shown (as in C1–C4).",
    },
    {
        "title": "Types of Muscles",
        "body": "\n\n".join([
            "There are three major types of muscles in the human body: skeletal muscles, smooth muscles, and cardiac muscles. Each type has a different structure, location, and function.",
            "Skeletal muscles are attached to bones and are mainly responsible for voluntary movements. Voluntary movements are actions that a person can consciously control, such as raising an arm, bending a knee, walking, and writing. Skeletal muscles often work in pairs because they can pull but cannot push bones. For example, the biceps and triceps work together to bend and straighten the elbow.",
            "Note: Voluntary and striated",
            "Smooth muscles are found in the walls of internal organs, such as the stomach, intestines, and blood vessels. These muscles work automatically and involuntarily. They help move food through the digestive tract and regulate the movement of substances within different organs. For example, smooth muscles in the intestines contract and relax to move digested food along the digestive system.",
            "Note: Involuntary and Nonstriated",
            "Cardiac muscle is found only in the heart. It contracts and relaxes continuously to pump blood throughout the body. Unlike skeletal muscles, cardiac muscles work involuntarily, meaning they function without conscious control. Their continuous activity helps deliver oxygen and nutrients to different parts of the body.",
            "Note: Involuntary and striated",
            "### Comparison of the Three Types of Muscles",
            "Type of Muscle – Location – Main Function – Control\n"
            "• Skeletal Muscle – Attached to bones – Helps the body move, walk, run, and jump. – Voluntary\n"
            "• Smooth Muscle – Walls of internal organs, such as the stomach and intestines – Moves food and other substances inside the organs. – Involuntary\n"
            "• Cardiac Muscle – Heart – Pumps blood throughout the body. – Involuntary",
        ]),
        "keyword": "Remember",
        "definition": "Skeletal muscles help us move, smooth muscles help internal organs work, and cardiac muscles keep the blood flowing.",
        "figure": "",
        "source": SRC + " › Types of Muscles (intro; items 1–3 with their Notes; Figures 1–3, Sample Photos of Skeletal, Smooth and Cardiac Muscle, not shipped: rights unverified); Comparison of the Three Types of Muscles (a picture in the DOCX, word/media/image9.jpeg, transcribed as a list) and its Remember line (keyword card).",
    },
    {
        "title": "How Muscles Work: Contraction and Relaxation",
        "body": "\n\n".join([
            "Muscles work through two important actions: contraction and relaxation.\n"
            "• Contraction happens when a muscle tightens and produces force.\n"
            "• Relaxation happens when a muscle releases tension and returns toward its resting position.",
            "Muscles work with bones, joints, and tendons to produce movement. Most skeletal muscles work in pairs because muscles can pull bones but cannot push them.",
            "### Example: How the Biceps and Triceps Work",
            "The biceps and triceps are two muscles found in the upper arm. They work together to bend and straighten the elbow.",
            "### A. Bending the Arm (Flexion)",
            "When you bend your arm to bring your hand closer to your shoulder:\n"
            "• The brain sends a message through the nerves to the arm muscles.\n"
            "• The biceps contracts or tightens.\n"
            "• The triceps relaxes.\n"
            "• The biceps pull the forearm through the elbow joint.\n"
            "• The arm bends.",
            "### B. Straightening the Arm (Extension)",
            "When you straighten your bent arm:\n"
            "• The brain sends another message through the nerves.\n"
            "• The triceps contracts.\n"
            "• The biceps relax.\n"
            "• The triceps pulls the forearm in the opposite direction.\n"
            "• The arm straightens.",
            "Every time we move our arms, legs, or other body parts, the brain sends messages through the nerves to tell the muscles what to do.\n"
            "• The process begins when the brain sends a message to the muscles through the nerves.\n"
            "• Once the muscles receive the message, one muscle contracts or tightens while the other relaxes.\n"
            "• The contracting muscle pulls the bones through the tendons, allowing the bones to move at the joints. As a result, body movement occurs.",
            "For example, when you bend your arm, the biceps contracts while the triceps relaxes. When you straighten your arm, the triceps contracts while the biceps relax.",
        ]),
        "keyword": "Remember",
        "definition": "The brain sends the message, the nerves carry it, and the muscles work together to move the bones. This process allows us to perform everyday activities such as walking, running, writing, and lifting objects.",
        "figure": "",
        "showModel": True,
        "source": SRC + " › How Muscles Work: Contraction and Relaxation (intro and two bullets; Example: How the Biceps and Triceps Work; A. Bending the Arm (Flexion) steps 1–5; B. Straightening the Arm (Extension) steps 1–5; the Figure 5 paragraph without its first sentence, “The figure shows how the brain and muscles work together to produce body movement.”, and its three bullets; the paragraph after them, without the Figure 5 caption Word runs into it) and its Remember line (keyword card). Figures 4–5 (arm movement; flow of muscle movement) not shipped: rights unverified; the 3D model shows the biceps and triceps.",
    },
    {
        "title": "Process of Body Movement",
        "body": "\n\n".join([
            "When we perform activities such as walking, running, or jumping, the muscular system works with the skeletal and nervous systems.",
            "### How Body Movement Happens?",
            "• The brain decides what movement to perform.\n"
            "• The brain sends messages through the nerves.\n"
            "• The muscles receive the messages.\n"
            "• Some muscles contract while others relax.\n"
            "• Contracting muscles pull on the bones through tendons.\n"
            "• The bones move at the joints.\n"
            "• The body performs the desired movement.",
            "For example, when you walk, the muscles in your legs contract and relax in an organized manner. This allows your legs and feet to move forward and backward.",
            "### How to Keep the Muscular System Healthy",
            "Our muscles need proper care to remain strong and healthy. Here are some simple ways to take care of them:\n"
            "• Exercise Regularly. Walking, running, cycling, swimming, dancing, and playing sports help strengthen muscles.\n"
            "• Eat Healthy Foods. Eat nutritious foods such as fish, eggs, chicken, beans, milk, fruits, and vegetables. Protein-rich foods help build and repair muscles.\n"
            "• Drink Enough Water. Water helps muscles function properly and prevents dehydration, especially during physical activities.\n"
            "• Get Enough Sleep and Rest. Rest allows the muscles to recover after exercise and other activities.\n"
            "• Practice Proper Posture. Sit, stand, and walk properly to avoid unnecessary strain on your muscles.\n"
            "• Warm Up and Stretch. Perform simple warm-up activities before exercising to prepare your muscles for movement.\n"
            "• Avoid Carrying Heavy Objects Improperly. Use correct body movements when lifting or carrying objects to prevent muscle injuries.",
            "### Summary of the Lesson",
            "• The muscular system is made up of more than 600 muscles that help the body move, maintain posture, protect internal organs, and perform important body processes. The three major types of muscles are skeletal, smooth, and cardiac muscles.\n"
            "• Muscles work through contraction and relaxation. Skeletal muscles work with bones, joints, tendons, and the nervous system to produce body movements. Smooth muscles help move food through the digestive system, while cardiac muscles continuously pump blood throughout the body.\n"
            "• The muscular system also plays an important role in breathing. The diaphragm and intercostal muscles help the lungs expand and contract so that air can enter and leave the body.\n"
            "• By exercising regularly, eating nutritious foods, drinking enough water, maintaining proper posture, and getting sufficient rest, we can keep our muscles strong and healthy.",
        ]),
        "keyword": "",
        "definition": "",
        "figure": "",
        "source": SRC + " › Process of Body Movement (intro; How Body Movement Happens? list; walking example); How to Keep the Muscular System Healthy (intro and items 1–7); Summary of the Lesson (four bullets). The source has no Remember line here, so there is no keyword card.",
    },
]


def strip(s, option):
    """Drop layout tabs and the 'Option text – Correct.' / 'Incorrect.' prefix."""
    s = s.strip()
    for sep in (' – ',):
        head = option + sep
        if s.startswith(head):
            s = s[len(head):]
    for p in ('Correct. ', 'Incorrect. '):
        if s.startswith(p):
            return s[len(p):]
    raise ValueError('unexpected feedback: ' + s)


def q(item, section, stem, options, answer, feedback, fb_options=None):
    # fb_options: the option text each feedback line starts with, when it differs from `options`
    # (a source feedback line can repeat an option with different wording).
    fb_options = fb_options or options
    fb = [strip(f, o) for f, o in zip(feedback, fb_options)]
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
    # Function: posture. Word lays the options out in two columns (A | C, B | D).
    q(2, 0,
      "Ana is sitting quietly while reading a book. Although she is not moving much, her muscles help keep her body upright. What function of the muscular system is being demonstrated?",
      ["Producing body heat", "Pumping blood", "Maintaining body posture", "Moving food through the stomach"], 2,
      ["Producing body heat – Incorrect. This happens when muscles contract, especially during physical activities.",
       "Pumping blood – Incorrect. This is the function of cardiac muscle.",
       "Maintaining body posture – Correct. Muscles help keep the body upright and balanced when sitting or standing.",
       "Moving food through the stomach – Incorrect. This is performed by smooth muscles."]),
    # The three muscle types. Options are an upper-letter Word list (A–D).
    q(20, 1,
      "Two learners are discussing the three types of muscles. One says that all muscles are controlled consciously. The other disagrees. Which statement correctly explains why the second learner is right?",
      ["All muscles stop working when a person sleeps.",
       "Skeletal muscles are voluntary, while smooth and cardiac muscles work involuntarily.",
       "Smooth muscles are attached to bones, while cardiac muscles are found in the arms.",
       "Cardiac muscles can be controlled by simply deciding to stop the heartbeat."], 1,
      ["Incorrect. Muscles do not all stop working during sleep. The heart and smooth muscles continue performing their functions.",
       "Correct. Skeletal muscles are generally controlled consciously, while smooth and cardiac muscles work automatically without conscious control.",
       "Incorrect. Smooth muscles are found in internal organs, and cardiac muscles are found only in the heart.",
       "Incorrect. Cardiac muscles work involuntarily and cannot be stopped simply by deciding to stop the heartbeat."]),
    # Contraction. Two-column options (A | C, B | D). The stem spans two Word lines.
    q(9, 2,
      "During a classroom demonstration, the teacher explains that a muscle becomes shorter and tighter to produce force. What is this process called?",
      ["Contraction", "Relaxation", "Digestion", "Circulation"], 0,
      ["Contraction – Correct. It occurs when a muscle tightens, becomes shorter, and produces force.",
       "Relaxation – Incorrect. This happens when a muscle releases tension.",
       "Digestion – Incorrect. It is the process of breaking down food.",
       "Circulation – Incorrect. It refers to the movement of blood throughout the body."]),
    # The opposing arm muscles. One option per line; the stem spans two Word lines.
    q(7, 2,
      "During a physical activity, a learner bends his arm to bring his hand closer to his shoulder. What happens to the biceps and triceps?",
      ["Both muscles relax.",
       "The biceps contracts while the triceps relaxes.",
       "The triceps contracts while the biceps relaxes.",
       "Both muscles contract equally."], 1,
      ["\tBoth muscles relax – Incorrect. The arm would not produce the required bending movement through this action.",
       "\tThe biceps contracts while the triceps relaxes – Correct. The biceps tighten and pull the forearm toward the upper arm.",
       "\tThe triceps contracts while the biceps relax – Incorrect. This action helps straighten the arm.",
       "\tBoth muscles contract equally – Incorrect. The two muscles work in opposite ways during this movement. "],
      # Feedback c repeats option C as "…while the biceps relax" (option: "relaxes").
      fb_options=["Both muscles relax", "The biceps contracts while the triceps relaxes",
                  "The triceps contracts while the biceps relax", "Both muscles contract equally"]),
    # Healthy habit (exercise). One option per line.
    q(17, 3,
      "A learner wants to develop stronger muscles. Which activity is the BEST choice?",
      ["Sitting for several hours without moving",
       "Avoiding all physical activities",
       "Walking, swimming, and playing sports regularly",
       "Sleeping throughout the day without exercise"], 2,
      ["Incorrect. Sitting for long periods without movement does not provide enough physical activity to strengthen muscles.",
       "Incorrect. Avoiding physical activity does not help develop strong muscles.",
       "Correct. Regular physical activities help strengthen muscles and improve their ability to work.",
       "Incorrect. Rest is important, but it should be balanced with regular exercise."]),
]

TUTOR_NOTE = " Question wording is app copy pending teacher review."
tutor = [
    {"q": "What do muscles do?",
     "a": "The muscular system is made up of more than 600 muscles that help the body move, maintain posture, protect internal organs, and perform important body processes. The three major types of muscles are skeletal, smooth, and cardiac muscles.",
     "organId": "muscular", "source": SRC + " › Summary of the Lesson, bullet 1 (lesson section 4)." + TUTOR_NOTE},
    {"q": "What are the three types of muscles?",
     "a": "There are three major types of muscles in the human body: skeletal muscles, smooth muscles, and cardiac muscles. Each type has a different structure, location, and function.",
     "organId": "muscular", "source": SRC + " › Types of Muscles, intro paragraph (lesson section 2)." + TUTOR_NOTE},
    {"q": "What are contraction and relaxation?",
     "a": "Muscles are made up of special tissues that can contract and relax. Contraction happens when a muscle becomes shorter and produces force, while relaxation happens when it returns to a resting state.",
     "organId": "muscular", "source": SRC + " › Introduction, paragraph 2, first two sentences (lesson section 1)." + TUTOR_NOTE},
    {"q": "What do the biceps and triceps do?",
     "a": "The biceps and triceps are two muscles found in the upper arm. They work together to bend and straighten the elbow.",
     "organId": "muscular", "source": SRC + " › How Muscles Work › Example: How the Biceps and Triceps Work (lesson section 3)." + TUTOR_NOTE},
    {"q": "What are tendons?",
     "a": "Muscles are connected to bones through strong bands of connective tissue called tendons. When muscles contract, they pull on the bones and help produce movement.",
     "organId": "muscular", "source": SRC + " › Introduction, paragraph 2, last two sentences (lesson section 1)." + TUTOR_NOTE},
    {"q": "How can I keep my muscles healthy?",
     "a": "By exercising regularly, eating nutritious foods, drinking enough water, maintaining proper posture, and getting sufficient rest, we can keep our muscles strong and healthy.",
     "organId": "muscular", "source": SRC + " › Summary of the Lesson, bullet 4 (lesson section 4)." + TUTOR_NOTE},
]

# Muscular takes the visible catalog slot that Brain held in the original six-topic catalog
# (docs/08-content-update.md). Brain and Kidneys keep their ids and entries (hidden, no
# contentVersion) so their saved records stay interpretable. The published order follows the
# module order C1–C6, so Muscular is listed after Skeletal.
d['organs'] = [o for o in d['organs'] if o['id'] != 'muscular']
d['organs'].insert([o['id'] for o in d['organs']].index('skeleton') + 1, muscular)
d['sections']['muscular'] = sections
d['quiz']['muscular'] = quiz
d['tutor'] = [t for t in d['tutor'] if t.get('organId') != 'muscular'] + tutor
d.setdefault('contentVersion', {})['muscular'] = 'c5'
if 'demoProgress' in d:
    d['demoProgress']['muscular'] = 0

with open(path, 'w', encoding='utf-8', newline='\n') as f:
    json.dump(d, f, ensure_ascii=False, indent=2)
    f.write('\n')
print('ok')
