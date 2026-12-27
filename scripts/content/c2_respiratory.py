"""C2 (Respiratory) content for data/content.json.

Every learner-facing string below is copied verbatim from
"docs/AR CONTENTS/Respiratory System.docx" (local, git-ignored). The only edits are
formatting, as in c1_circulatory.py: list bullets rendered as "• ", sub-headings marked "### ",
a numbered function heading joined to its sentence as "• Heading. Sentence", option letters
("A.") removed, and the "Correct."/"Incorrect." prefix removed from feedback because the quiz
screen already shows CORRECT / NOT QUITE. Word layout artifacts are dropped (a repeated
"Air enters through the nose." line, doubled headings). One heading typo is fixed and recorded
for review: "Why Do We Breathe Faster During Physical? Activities?".
Traceability lives in each `source`. Reviewer copy: docs/content-delivery/02-respiratory.md.

The quiz below is the old 5-question one. Run client_quiz.py afterwards to put the client's
20 questions back.

Usage: python -I scripts/content/c2_respiratory.py data/content.json
"""
import json
import sys

path = sys.argv[1]
with open(path, encoding='utf-8') as f:
    d = json.load(f)
SRC = 'Respiratory System.docx'

lungs = {
    "id": "lungs",
    "name": "Respiratory system",
    "system": "Respiratory system",
    "model": "lungs.glb",
    "modelCredit": "3D model: BodyParts3D © DBCLS, CC BY-SA 2.1 JP",
    "lessonTitle": "Respiratory System",
    "blurb": "The respiratory system is a group of organs that helps the body take in oxygen from the air and remove carbon dioxide, a waste gas produced by the body.",
    "totalLessons": 4,
    "stats": [
        {"value": "3", "label": "major parts",
         "source": SRC + " › Introduction: “The three major parts emphasized in this lesson are the nose, windpipe (trachea), and lungs.”"},
        {"value": "3", "label": "right lung lobes",
         "source": SRC + " › C. Lungs: “The right lung has three lobes”"},
    ],
    "parts": [
        {"name": "Nose",
         "description": "The nose is the main entrance of air into the respiratory system. It allows air to enter and leave the body during breathing.",
         "node": "nose", "source": SRC + " › A. Nose, paragraph 1"},
        {"name": "Windpipe (trachea)",
         "description": "The windpipe, also called the trachea, is a tube that connects the throat to the lungs. It serves as the passageway through which air travels after entering through the nose.",
         "node": "trachea", "source": SRC + " › B. Windpipe (Trachea), paragraph 1"},
        {"name": "Bronchi",
         "description": "The bronchi are two branches formed when the windpipe divides. One bronchus enters each lung.",
         "node": "bronchi", "source": SRC + " › Other Important Structures That Help in Breathing › 1. Bronchi and Bronchioles"},
        {"name": "Right lung",
         "description": "The right lung has three lobes, while the left lung has two lobes to make room for the heart.",
         "node": "right_lung", "source": SRC + " › C. Lungs, paragraph 2"},
        {"name": "Left lung",
         "description": "The right lung has three lobes, while the left lung has two lobes to make room for the heart.",
         "node": "left_lung", "source": SRC + " › C. Lungs, paragraph 2"},
        {"name": "Diaphragm",
         "description": "The diaphragm is a dome-shaped muscle located below the lungs. It plays an important role in breathing by moving up and down.",
         "node": "diaphragm", "source": SRC + " › Other Important Structures That Help in Breathing › 3. Diaphragm"},
    ],
}

sections = [
    {
        "title": "Introduction",
        "body": "\n\n".join([
            "Have you ever wondered why you breathe faster after running, playing basketball, or dancing? Why do you need to breathe even when you are sleeping? What happens to the air when you breathe in through your nose?",
            "These activities are made possible by the respiratory system.",
            "The respiratory system is a group of organs that helps the body take in oxygen from the air and remove carbon dioxide, a waste gas produced by the body. Oxygen is important because our body cells need it to release energy from the food we eat.",
            "Every time you breathe, air enters your body through your nose and travels through different passageways until it reaches your lungs. Inside the lungs, oxygen passes into the blood and is carried to different parts of the body. At the same time, carbon dioxide moves from the blood into the lungs and is removed when you breathe out.",
            "The three major parts emphasized in this lesson are the nose, windpipe (trachea), and lungs. These organs work together to make breathing possible.",
            "### Functions of the Respiratory System",
            "The respiratory system performs several important functions that help the body stay alive and healthy.\n"
            "• Taking in Oxygen. The respiratory system allows oxygen from the air to enter the body. Oxygen is needed by body cells to release energy from food.\n"
            "• Removing Carbon Dioxide. The body produces carbon dioxide as a waste gas. The respiratory system removes this gas when we breathe out.\n"
            "• Filtering the Air. The nose has tiny hairs and mucus that help trap dust, dirt, and some germs before they enter the lungs.\n"
            "• Warming and Moistening the Air. The inside of the nose helps warm and moisten the air we breathe, making it more suitable for the lungs.\n"
            "• Supporting Speech and Smell. The respiratory system helps us produce sounds when air passes through the voice box. The nose also contains structures that allow us to recognize different smells.",
            "Remember: Breathing is important because it supplies oxygen to the body and removes carbon dioxide",
        ]),
        "keyword": "Remember",
        "definition": "The respiratory system helps the body get the oxygen it needs and remove carbon dioxide through breathing.",
        "figure": "",
        "source": SRC + " › Introduction and its Remember box; Functions of the Respiratory System (items 1–5) and its Remember line. Figure 1 (Overview of Respiratory System) and the second Figure 1 (Processes involve in Respiratory System) not shipped: rights unverified.",
    },
    {
        "title": "Major Parts of the Respiratory System",
        "body": "\n\n".join([
            "The respiratory system is made up of different organs and structures that work together to allow air to enter and leave the body.",
            "The three major parts emphasized in this lesson are the nose, windpipe, and lungs.",
            "### A. Nose",
            "The nose is the main entrance of air into the respiratory system. It allows air to enter and leave the body during breathing.",
            "Inside the nose is the nasal cavity, which contains tiny hairs and a moist lining called the mucous membrane. These structures help prepare the air before it travels deeper into the respiratory system.",
            "Important Structures and Their Functions:\n"
            "• Nasal hairs – help trap dust and other large particles.\n"
            "• Mucus – catches dust, dirt, and some germs in the air.\n"
            "• Nasal cavity – helps warm and moisten the air before it reaches the lungs.",
            "Main Functions of the Nose:\n"
            "• Allows air to enter and leave the body.\n"
            "• Filters dust and other particles from the air.\n"
            "• Helps warm the air we breathe.\n"
            "• Moistens the air before it travels to the lungs.\n"
            "• Allows us to recognize different smells.",
            "Example: When you breathe in through your nose, tiny hairs and mucus help trap some dust particles before the air travels toward your lungs.",
            "Remember: The nose is the main entrance of air. It filters, warms, and moistens the air we breathe.",
            "### B. Windpipe (Trachea)",
            "The windpipe, also called the trachea, is a tube that connects the throat to the lungs. It serves as the passageway through which air travels after entering through the nose.\n"
            "• The windpipe has strong C-shaped rings of cartilage that help keep it open so that air can pass through easily. Its inner lining contains mucus and tiny hair-like structures called cilia.\n"
            "• The mucus traps dust and other particles, while the cilia help move these trapped particles upward toward the throat, where they can be coughed out or swallowed.\n"
            "• At its lower end, the windpipe divides into two branches called the bronchi. Each bronchus carries air toward one lung.",
            "Main Functions of the Windpipe:\n"
            "• Provides a passageway for air traveling toward and away from the lungs.\n"
            "• Helps keep the airway open through its cartilage rings.\n"
            "• Traps and helps remove dust and other particles through mucus and cilia.\n"
            "• Divides into two bronchi that carry air into the lungs.",
            "Remember: The windpipe is the air passageway that connects the throat to the lungs.",
            "### C. Lungs",
            "The lungs are two soft, spongy organs located inside the chest. They are protected by the rib cage and are the main organs responsible for exchanging gases during breathing.",
            "The right lung has three lobes, while the left lung has two lobes to make room for the heart.",
            "Inside the lungs, the bronchi divide into smaller tubes called bronchioles. These tiny tubes lead to small air sacs called alveoli.",
            "The alveoli are surrounded by tiny blood vessels called capillaries. This is where gas exchange takes place.\n"
            "• Oxygen from the air inside the alveoli passes into the blood.\n"
            "• Carbon dioxide from the blood passes into the alveoli.\n"
            "• Carbon dioxide is then removed when we breathe out.",
            "Main Functions of the Lungs:\n"
            "• Receive air from the windpipe through the bronchi.\n"
            "• Allow oxygen to pass into the blood.\n"
            "• Remove carbon dioxide from the blood.\n"
            "• Help maintain the proper exchange of gases needed by the body.",
            "### Other Important Structures That Help in Breathing",
            "Aside from the nose, windpipe, and lungs, other structures help the respiratory system function properly.",
            "### 1. Bronchi and Bronchioles",
            "The bronchi are two branches formed when the windpipe divides. One bronchus enters each lung.",
            "Inside the lungs, the bronchi divide into smaller tubes called bronchioles. These carry air toward the alveoli.",
            "### 2. Alveoli",
            "The alveoli are tiny air sacs found inside the lungs. They have very thin walls and are surrounded by blood vessels.",
            "Their main function is gas exchange. Oxygen moves from the alveoli into the blood, while carbon dioxide moves from the blood into the alveoli.",
        ]),
        "keyword": "Remember",
        "definition": "The lungs are the main organs where oxygen enters the blood and carbon dioxide leaves the blood.",
        "figure": "",
        "showModel": True,
        "source": SRC + " › Major Parts of the Respiratory System (A. Nose; B. Windpipe (Trachea); C. Lungs) with their Remember lines; Other Important Structures That Help in Breathing (1. Bronchi and Bronchioles; 2. Alveoli). Figures 2–6 not shipped: rights unverified.",
    },
    {
        "title": "How the Respiratory System Works?",
        "body": "\n\n".join([
            "The respiratory system works through a series of connected processes. The nose, windpipe, and lungs work together to bring oxygen into the body and remove carbon dioxide.",
            "Let us discover what happens when you breathe.",
            "### Diaphragm",
            "The diaphragm is a dome-shaped muscle located below the lungs. It plays an important role in breathing by moving up and down.\n"
            "• During inhalation, the diaphragm contracts and moves downward, allowing the lungs to expand.\n"
            "• During exhalation, the diaphragm relaxes and moves upward, helping the lungs become smaller.",
            "Remember: The diaphragm is the main muscle that helps the lungs expand and contract during breathing",
            "### A. Inhalation (Breathing In)",
            "Inhalation is the process of taking air into the lungs.",
            "When you breathe in:\n"
            "• Air enters through the nose.\n"
            "• The nose filters, warms, and moistens the air.\n"
            "• Air passes through the throat and enters the windpipe.\n"
            "• The windpipe carries air toward the lungs through the bronchi.\n"
            "• The diaphragm contracts and moves downward.\n"
            "• The chest cavity becomes larger, allowing the lungs to expand.\n"
            "• Air enters the lungs and reaches the alveoli.",
            "What happens? Oxygen-rich air enters the lungs.",
            "### B. Exhalation (Breathing Out)",
            "Exhalation is the process of releasing air from the lungs.",
            "When you breathe out:\n"
            "• The diaphragm relaxes and moves upward.\n"
            "• The chest cavity becomes smaller.\n"
            "• The lungs become smaller as air moves out.\n"
            "• Carbon dioxide travels from the blood into the alveoli.\n"
            "• Air containing carbon dioxide moves through the bronchi and windpipe.\n"
            "• Air leaves the body through the nose or mouth.",
            "What happens? Carbon dioxide is removed from the body.",
        ]),
        "keyword": "Remember",
        "definition": "Inhalation brings air into the lungs, while exhalation removes air containing carbon dioxide.",
        "figure": "",
        "showModel": True,
        "source": SRC + " › Other Important Structures That Help in Breathing › How the Respiratory System Works? (intro; A. Inhalation; B. Exhalation) and its Remember line; Other Important Structures That Help in Breathing › 3. Diaphragm (shown as “Diaphragm”) and its Remember line. Figures 7–9 not shipped: rights unverified.",
    },
    {
        "title": "How Gas Exchange Happens in the Lungs",
        "body": "\n\n".join([
            "Breathing does not end when air reaches the lungs. An important process called gas exchange takes place inside the alveoli.",
            "Gas exchange is the process in which oxygen enters the blood and carbon dioxide leaves the blood.",
            "Here is how gas exchange happens:\n"
            "• When you inhale, oxygen-rich air enters the lungs and reaches the alveoli.\n"
            "• Oxygen passes through the thin walls of the alveoli into the tiny blood vessels surrounding them.\n"
            "• The blood carries oxygen to different parts of the body.\n"
            "• Body cells use oxygen to release energy from food.\n"
            "• Carbon dioxide, a waste gas produced by body cells, enters the blood.\n"
            "• The blood carries carbon dioxide back to the lungs.\n"
            "• Carbon dioxide moves from the blood into the alveoli.\n"
            "• When you exhale, carbon dioxide leaves the body.",
            "Example: When you run or play, your muscles need more oxygen to release energy. Your breathing becomes faster to help bring more oxygen into your body and remove carbon dioxide.",
            "### Why Do We Breathe Faster During Physical Activities?",
            "Have you noticed that your breathing becomes faster after running, dancing, playing basketball, or climbing stairs?",
            "This happens because your body needs more oxygen when you are physically active.",
            "During exercise:\n"
            "• Your muscles use more oxygen to release energy.\n"
            "• Your body produces more carbon dioxide.\n"
            "• Your breathing becomes faster and sometimes deeper.\n"
            "• Your lungs bring in more oxygen and remove more carbon dioxide.",
            "Example: When you are sitting quietly, your body needs less oxygen. However, when you run, your muscles work harder and need more oxygen. This causes your breathing rate to increase.",
            "Remember: Breathing becomes faster during physical activities because the body needs more oxygen and must remove more carbon dioxide.",
            "### How to Keep the Respiratory System Healthy?",
            "The respiratory system needs proper care to function well. Developing healthy habits can help protect the lungs and other breathing organs.",
            "Here are some simple ways to keep the respiratory system healthy:\n"
            "• Avoid Smoking and Secondhand Smoke. Cigarette smoke can damage the lungs and make breathing difficult. Stay away from places where people are smoking.\n"
            "• Keep the Surroundings Clean. Regularly clean your home and classroom to reduce dust and other particles that may enter the respiratory system.\n"
            "• Avoid Breathing Polluted Air. Stay away from smoke, burning garbage, and harmful fumes whenever possible.\n"
            "• Exercise Regularly. Walking, running, swimming, cycling, and playing outdoor games help improve overall fitness and support healthy breathing.\n"
            "• Wash Your Hands Regularly. Washing your hands with soap and water helps prevent the spread of germs that can cause respiratory infections.\n"
            "• Cover Your Mouth and Nose When Coughing or Sneezing. Use a tissue or your elbow to help prevent the spread of germs.\n"
            "• Drink Enough Water. Water helps keep mucus moist and supports the normal functioning of the body.\n"
            "• Eat Nutritious Foods. Eat fruits, vegetables, and other nutritious foods to support your immune system and overall health.\n"
            "• Get Enough Sleep and Rest. Proper rest helps the body recover and maintain good health.\n"
            "• Practice Proper Hygiene. Keep your surroundings clean and avoid sharing personal items that may spread germs.",
            "### Summary of the Lesson",
            "The respiratory system is one of the major systems of the human body. It helps the body take in oxygen and remove carbon dioxide through breathing.",
            "The three major parts emphasized in this lesson are:\n"
            "• Nose – serves as the main entrance of air. It filters, warms, and moistens the air before it travels into the respiratory system.\n"
            "• Windpipe (Trachea) – serves as the passageway that carries air from the throat toward the lungs. It divides into two branches called bronchi.\n"
            "• Lungs – are the main organs where gas exchange takes place. Oxygen enters the blood, while carbon dioxide leaves the blood.",
            "Other structures also help the respiratory system function properly. The bronchi and bronchioles carry air into the lungs, the alveoli allow gas exchange, and the diaphragm helps the lungs expand and become smaller during breathing.",
            "Breathing involves two important processes:\n"
            "• Inhalation – the process of breathing in. The diaphragm contracts and moves downward, the chest cavity becomes larger, and air enters the lungs.\n"
            "• Exhalation – the process of breathing out. The diaphragm relaxes and moves upward, the chest cavity becomes smaller, and air leaves the lungs.",
            "During gas exchange, oxygen passes from the alveoli into the blood, while carbon dioxide moves from the blood into the alveoli and is released when we breathe out.",
            "The respiratory system plays an important role in keeping the body alive and healthy. By avoiding smoke and polluted air, exercising regularly, eating nutritious foods, drinking enough water, and practicing proper hygiene, we can help keep our respiratory system healthy.",
        ]),
        "keyword": "Remember",
        "definition": "The lungs exchange gases with the blood. Oxygen enters the blood, while carbon dioxide leaves the blood and is breathed out.",
        "figure": "",
        "source": SRC + " › How Gas Exchange Happens in the Lungs and its Remember box; Why Do We Breathe Faster During Physical Activities? (heading typo “Physical? Activities?” fixed) and its Remember line; How to Keep the Respiratory System Healthy?; Summary of the Lesson. Flow of Air Through the Respiratory System is a figure only (Figure 11) and is not shipped. Figures 10–12 not shipped: rights unverified.",
    },
]

PREFIXES = ('Correct. ', 'Incorrect. ', '-Incorrect. ')


def strip(s):
    for p in PREFIXES:
        if s.startswith(p):
            return s[len(p):]
    return s


def q(item, section, stem, options, answer, feedback):
    return {
        "q": stem,
        "options": options,
        "answer": answer,
        "why": strip(feedback[answer]),
        "feedback": [strip(f) for f in feedback],
        "section": section,
        "source": f"{SRC} › Assessment item {item}",
    }


quiz = [
    q(1, 1,
      "During a science lesson, the teacher asks why people breathe through their noses. Which statement BEST describes the function of the nose in the respiratory system?",
      ["It pumps oxygen into the blood.",
       "It filters, warms, and moistens the air we breathe.",
       "It removes carbon dioxide directly from the blood.",
       "It controls the movement of the diaphragm."], 1,
      ["Incorrect. Oxygen enters the blood through gas exchange in the lungs, not because the nose pumps it.",
       "Correct. The nose filters dust and particles and helps warm and moisten incoming air.",
       "Incorrect. Carbon dioxide is exchanged in the lungs and released during exhalation.",
       "Incorrect. The diaphragm helps breathing by contracting and relaxing, but it is not controlled by the nose."]),
    q(15, 1,
      "Which sequence correctly shows the pathway of air during inhalation?",
      ["Nose → Windpipe → Bronchi → Bronchioles → Alveoli",
       "Lungs → Nose → Windpipe → Bronchi → Alveoli",
       "Windpipe → Nose → Lungs → Bronchioles → Alveoli",
       "Nose → Lungs → Stomach → Windpipe → Alveoli"], 0,
      ["Correct. Air passes through the nose, throat, windpipe, bronchi, and bronchioles before reaching the alveoli.",
       "Incorrect. Air enters through the nose before reaching the windpipe and lungs.",
       "Incorrect. The nose comes before the windpipe, not after it.",
       "Incorrect. The stomach is part of the digestive system and is not part of the pathway of air."]),
    q(10, 2,
      "During inhalation, the diaphragm contracts and moves downward. What happens to the chest cavity?",
      ["It becomes smaller.",
       "It completely closes.",
       "It becomes larger, allowing the lungs to expand.",
       "It stops moving."], 2,
      ["Incorrect. The chest cavity becomes smaller during exhalation.",
       "Incorrect. The chest cavity does not completely close during normal breathing.",
       "Correct. When the diaphragm contracts and moves downward, the chest cavity becomes larger and the lungs expand.",
       "Incorrect. The chest cavity changes size during normal breathing."]),
    q(16, 3,
      "Imagine that the alveoli are damaged and cannot exchange gases properly. Which process would be MOST affected?",
      ["Chewing food inside the mouth.",
       "Filtering dust inside the nose.",
       "Transporting air through the windpipe.",
       "Moving oxygen into the blood and carbon dioxide out of the blood."], 3,
      ["Incorrect. Chewing takes place in the mouth and is part of digestion.",
       "Incorrect. Filtering dust is mainly performed by the nose and other airway structures.",
       "Incorrect. The windpipe transports air, but gas exchange takes place in the alveoli.",
       "Correct. The alveoli are the main sites of gas exchange. Damage to them can make it difficult for oxygen to enter the blood and carbon dioxide to leave it."]),
    q(18, 3,
      "Which of the following activities BEST helps maintain a healthy respiratory system?",
      ["Staying near people who are smoking.",
       "Burning plastic and garbage near the house.",
       "Exercising regularly, avoiding smoke, and keeping surroundings clean.",
       "Staying in dusty and poorly ventilated places."], 2,
      ["Incorrect. Secondhand smoke can damage the lungs and increase the risk of respiratory problems.",
       "Incorrect. Burning plastic and garbage releases harmful smoke and pollutants.",
       "Correct. Exercise supports overall respiratory health, while avoiding smoke and maintaining cleanliness help protect the lungs.",
       "Incorrect. Dusty and poorly ventilated places may expose people to harmful particles and pollutants."]),
]

TUTOR_NOTE = " Question wording is app copy pending teacher review."
tutor = [
    {"q": "What are the three major parts of the respiratory system?",
     "a": "The three major parts emphasized in this lesson are the nose, windpipe (trachea), and lungs. These organs work together to make breathing possible.",
     "organId": "lungs", "source": SRC + " › Introduction (lesson section 1)." + TUTOR_NOTE},
    {"q": "What does the nose do?",
     "a": "The nose is the main entrance of air. It filters, warms, and moistens the air we breathe.",
     "organId": "lungs", "source": SRC + " › A. Nose, Remember line (lesson section 2)." + TUTOR_NOTE},
    {"q": "What do the lungs do?",
     "a": "The lungs are the main organs where oxygen enters the blood and carbon dioxide leaves the blood.",
     "organId": "lungs", "source": SRC + " › C. Lungs, Remember line (lesson section 2)." + TUTOR_NOTE},
    {"q": "What are alveoli?",
     "a": "The alveoli are tiny air sacs found inside the lungs. They have very thin walls and are surrounded by blood vessels.",
     "organId": "lungs", "source": SRC + " › 2. Alveoli (lesson section 2)." + TUTOR_NOTE},
    {"q": "What does the diaphragm do?",
     "a": "The diaphragm is a dome-shaped muscle located below the lungs. It plays an important role in breathing by moving up and down.",
     "organId": "lungs", "source": SRC + " › 3. Diaphragm (lesson section 3)." + TUTOR_NOTE},
    {"q": "Why do I breathe faster when I run?",
     "a": "Breathing becomes faster during physical activities because the body needs more oxygen and must remove more carbon dioxide.",
     "organId": "lungs", "source": SRC + " › Why Do We Breathe Faster During Physical Activities?, Remember line (lesson section 4)." + TUTOR_NOTE},
]

d['organs'] = [lungs if o['id'] == 'lungs' else o for o in d['organs']]
d['sections']['lungs'] = sections
d['quiz']['lungs'] = quiz
# The unsourced placeholder answer "Why do we need lungs?" is replaced by the sourced entries.
d['tutor'] = [t for t in d['tutor'] if t['q'] != 'Why do we need lungs?' and t.get('organId') != 'lungs'] + tutor
d.setdefault('contentVersion', {})['lungs'] = 'c2'

with open(path, 'w', encoding='utf-8', newline='\n') as f:
    json.dump(d, f, ensure_ascii=False, indent=2)
    f.write('\n')
print('ok')
