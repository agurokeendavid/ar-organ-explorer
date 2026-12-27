"""C1 (Circulatory pilot) content for data/content.json.

Every learner-facing string below is copied verbatim from
"docs/AR CONTENTS/Circulatory System.docx" (local, git-ignored). The only edits are
formatting: list bullets rendered as "• ", sub-headings marked "### ", option letters
("A.") removed, and the "Correct."/"Incorrect." prefix removed from feedback because the
quiz screen already shows CORRECT / NOT QUITE. Traceability lives in each `source`.
Reviewer copy: docs/content-delivery/01-circulatory.md (keep in sync).

The quiz below is the old 5-question one. Run client_quiz.py afterwards to put the client's
20 questions back.

Usage: python -I scripts/content/c1_circulatory.py data/content.json
"""
import json
import sys

path = sys.argv[1]
with open(path, encoding='utf-8') as f:
    d = json.load(f)
SRC = 'Circulatory System.docx'

heart = {
    "id": "heart",
    "name": "Circulatory system",
    "system": "Circulatory system",
    "model": "heart.glb",
    "modelCredit": "3D model: BodyParts3D © DBCLS, CC BY-SA 2.1 JP",
    "lessonTitle": "Circulatory System",
    "blurb": "The circulatory system is made up of three major parts: the heart, blood, and blood vessels.",
    "totalLessons": 4,
    "stats": [
        {"value": "3", "label": "major parts",
         "source": SRC + " › Introduction: “three major parts: the heart, blood, and blood vessels”"},
        {"value": "4", "label": "heart chambers",
         "source": SRC + " › A. The Heart: “It has four chambers”"},
    ],
    "parts": [
        {"name": "Right atrium", "description": "Right atrium – receives blood returning from the body.",
         "node": "right_atrium", "source": SRC + " › A. The Heart (chamber list)"},
        {"name": "Right ventricle", "description": "Right ventricle – pumps blood toward the lungs.",
         "node": "right_ventricle", "source": SRC + " › A. The Heart (chamber list)"},
        {"name": "Left atrium", "description": "Left atrium – receives oxygen-rich blood from the lungs.",
         "node": "left_atrium", "source": SRC + " › A. The Heart (chamber list)"},
        {"name": "Left ventricle", "description": "Left ventricle – pumps oxygen-rich blood to the rest of the body.",
         "node": "left_ventricle", "source": SRC + " › A. The Heart (chamber list)"},
        {"name": "Pulmonary artery",
         "description": "The right ventricle pumps oxygen-poor blood toward the lungs through the pulmonary artery.",
         "node": "pulmonary_artery", "source": SRC + " › Assessment item 10, feedback for C"},
        {"name": "Pulmonary veins",
         "description": "After receiving oxygen in the lungs, blood travels through the pulmonary veins to the left atrium.",
         "node": "pulmonary_veins", "source": SRC + " › Assessment item 11, feedback for A"},
    ],
}

sections = [
    {
        "title": "Introduction",
        "body": "\n\n".join([
            "Have you ever wondered why your heart beats faster after running, jumping, or playing? Have you noticed that you could feel your heartbeat by placing your hand on your chest?",
            "These activities show that your circulatory system is always working.",
            "The circulatory system, also called the cardiovascular system, is one of the major systems of the human body. It is responsible for transporting blood throughout the body. Blood carries oxygen and nutrients that body cells need to function properly. It also carries waste materials, such as carbon dioxide, away from the cells.",
            "The circulatory system is made up of three major parts: the heart, blood, and blood vessels. These parts work together to ensure that every part of the body receives the materials it needs.",
        ]),
        "keyword": "Remember",
        "definition": "The heart pumps the blood, the blood carries important materials, and the blood vessels serve as pathways that allow blood to travel throughout the body.",
        "figure": "",
        "source": SRC + " › Introduction and its Remember box. Figure 1 (Overview of Circulatory System) not shipped: rights unverified.",
    },
    {
        "title": "Major Parts of Circulatory System",
        "body": "\n\n".join([
            "The circulatory system has three major parts. Each part performs an important function in transporting materials throughout the body.",
            "### A. The Heart",
            "The heart is a muscular organ found inside the chest, slightly toward the left side. It is about the size of a closed fist. Its main function is to pump blood throughout the body.",
            "The heart works like a pump. It continuously contracts and relaxes to move blood through the blood vessels.",
            "It has four chambers that help receive and pump blood:\n"
            "• Right atrium – receives blood returning from the body.\n"
            "• Right ventricle – pumps blood toward the lungs.\n"
            "• Left atrium – receives oxygen-rich blood from the lungs.\n"
            "• Left ventricle – pumps oxygen-rich blood to the rest of the body.",
            "Example: When you run or exercise, your heart beats faster to deliver more oxygen and nutrients to the working muscles.",
            "### B. Blood",
            "Blood is a liquid that flows throughout the body. It carries oxygen and nutrients to different body parts and transports waste materials away from the cells.",
            "Blood is made up of four major components: red blood cells, white blood cells, platelets, and plasma. Each component has a special function that helps the body stay healthy and work properly.\n"
            "• Red blood cells carry oxygen from the lungs to different parts of the body. Oxygen is needed by the body's organs and tissues to produce the energy they need to function.\n"
            "• White blood cells protect the body against germs, such as bacteria and viruses, that can cause diseases. They help the body fight infections and stay healthy.\n"
            "• Platelets help stop bleeding when a person gets a cut or wound. They gather at the injured area and work together to form a blood clot, which helps prevent too much blood from escaping.\n"
            "• Plasma is the yellowish liquid part of blood. It carries the blood cells and transports dissolved substances, such as nutrients, throughout the body.",
            "### C. Blood Vessels",
            "Blood vessels are tube-like structures that carry blood throughout the body. They connect the heart to different body parts and allow blood to travel in a continuous pathway.\n"
            "• Arteries. Arteries carry blood away from the heart. Most arteries carry oxygen-rich blood to different parts of the body.\n"
            "• Veins. Veins carry blood back toward the heart. Most veins carry oxygen-poor blood from the body back to the heart.\n"
            "• Capillaries. Capillaries are the smallest and thinnest blood vessels. They connect arteries and veins and allow oxygen, nutrients, and waste materials to move between the blood and body cells.",
            "### How the Heart, Blood, and Blood Vessels Work Together?",
            "The heart, blood, and blood vessels work as a team to transport materials throughout the body.",
            "Think of the circulatory system as a delivery service:\n"
            "• The heart is the pump that moves the blood.\n"
            "• The blood is the delivery vehicle that carries oxygen and nutrients.\n"
            "• The blood vessels are the roads or pathways where the blood travels.",
            "Without one of these parts, the circulatory system would not be able to perform its job properly.",
        ]),
        "keyword": "Remember",
        "definition": "Blood is more than just a red liquid. It is made up of different components that work together to transport materials, protect the body, and help it recover from injuries.",
        "figure": "",
        "showModel": True,
        "source": SRC + " › Major Parts of Circulatory System (A. The Heart; B. Blood; How the components of Blood Work together?; C. Blood Vessels); How the Heart, Blood, and Blood Vessels Work Together?; Remember box under B. Blood. Figures 2–5 not shipped: rights unverified.",
    },
    {
        "title": "The Amazing Journey of Blood Around Our Body",
        "body": "\n\n".join([
            "Imagine that you are a tiny drop of blood traveling inside the human body. Your journey begins when you collect oxygen from the lungs and travel to the heart.",
            "First, you arrive at the heart. The heart is like a powerful pump that pushes blood to different parts of the body. It sends oxygen-rich blood through the blood vessels to the brain, arms, legs, and other body parts.",
            "As you travel around the body, the cells use the oxygen to perform their activities. After delivering oxygen, you become oxygen-poor blood. You now need to return to the heart so you can collect more oxygen.",
            "Next, you travel back to the heart, which pumps you toward the lungs. Inside the lungs, you release carbon dioxide, a waste gas, and pick up fresh oxygen from the air we breathe.",
            "Once you have collected oxygen, you return to the heart. The heart then pumps you out again to the rest of the body. And just like that, your journey begins all over again! This process happens continuously, even when we are sleeping.",
            "### Two Main Circuits of Blood Circulation",
            "Blood travels through two main pathways: pulmonary circulation and systemic circulation.",
            "### A. Pulmonary Circulation",
            "This is the movement of blood between the heart and the lungs.\n"
            "• The right side of the heart pumps oxygen-poor blood toward the lungs.\n"
            "• In the lungs, blood releases carbon dioxide and receives oxygen.\n"
            "• Oxygen-rich blood returns to the left side of the heart.",
            "### B. Systemic Circulation",
            "This is the movement of blood between the heart and the rest of the body.\n"
            "• The left side of the heart pumps oxygen-rich blood to the body.\n"
            "• Blood delivers oxygen and nutrients to body cells.\n"
            "• Blood collects carbon dioxide and other waste materials.\n"
            "• The blood returns to the right side of the heart.",
        ]),
        "keyword": "Easy Way to Remember",
        "definition": "Pulmonary circulation = Heart to lungs and back.\nSystemic circulation = Heart to body and back",
        "figure": "",
        "activity": "circulation-routes",
        "source": SRC + " › The Amazing Journey of Blood Around Our Body; Two Main Circuits of Blood Circulation (A. Pulmonary Circulation; B. Systemic Circulation); Easy Way to Remember box. Figures 5–8 and the journey infographic not shipped: rights unverified.",
    },
    {
        "title": "How to Keep the Circulatory System Healthy?",
        "body": "\n\n".join([
            "The circulatory system works every day to transport blood throughout the body. Taking care of it is important to keep the heart, blood, and blood vessels healthy.",
            "Here are some simple ways to maintain a healthy circulatory system:\n"
            "• Exercise Regularly. Walking, jogging, cycling, swimming, and playing outdoor games help strengthen the heart.\n"
            "• Eat Healthy Foods. Eat fruits, vegetables, fish, whole grains, and other nutritious foods. Avoid eating too much food that is high in salt, sugar, and unhealthy fats.\n"
            "• Drink Enough Water. Water helps maintain normal body functions and supports healthy blood circulation.\n"
            "• Get Enough Sleep. Adequate sleep allows the body to rest and recover.\n"
            "• Avoid Smoking and Secondhand Smoke. Smoke can damage the heart and blood vessels.\n"
            "• Maintain a Healthy Lifestyle. Stay physically active, eat balanced meals, and maintain good personal hygiene.",
            "### Summary of the Lesson",
            "The circulatory system is responsible for transporting blood and important materials throughout the body. It is made up of three major parts: the heart, blood, and blood vessels.\n"
            "• The heart is a muscular organ that pumps blood throughout the body.\n"
            "• Blood carries oxygen and nutrients to body cells and transports waste materials away.\n"
            "• Blood vessels are pathways that allow blood to travel throughout the body. These include arteries, veins, and capillaries.",
            "The heart, blood, and blood vessels work together to keep the body functioning properly. The right side of the heart pumps oxygen-poor blood to the lungs, where it receives oxygen. The oxygen-rich blood returns to the left side of the heart, which pumps it to the rest of the body. Blood then delivers oxygen and nutrients to the cells and collects waste materials before returning to the heart.",
            "By exercising regularly, eating nutritious foods, drinking enough water, and getting sufficient sleep, we can help keep our circulatory system healthy.",
        ]),
        "keyword": "",
        "definition": "",
        "figure": "",
        "source": SRC + " › How to Keep the Circulatory System Healthy?; Summary of the Lesson",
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
    q(3, 1,
      "During a science activity, the teacher shows a picture of the circulatory system. A learner identifies the heart, blood, and blood vessels as its major parts. Why are all three important?",
      ["They work together to transport materials throughout the body.",
       "They perform exactly the same function.",
       "They are responsible only for helping the body move.",
       "They work independently without depending on one another."], 0,
      ["Correct. The heart pumps blood, blood carries important materials, and blood vessels provide pathways for circulation.",
       "Incorrect. Each part has a different function, although they work together.",
       "Incorrect. The circulatory system is mainly responsible for transporting blood and materials, not directly producing body movement.",
       "Incorrect. These three parts depend on one another to perform circulation."]),
    q(4, 1,
      "Maria accidentally cuts her finger while preparing an art project. After a few minutes, the bleeding begins to slow down. Which component of the blood helps stop the bleeding?",
      ["Red blood cells", "White blood cells", "Plasma", "Platelets"], 3,
      ["Incorrect. Red blood cells carry oxygen to different body parts.",
       "Incorrect. White blood cells help protect the body against germs and diseases.",
       "Incorrect. Plasma is the liquid part of blood that carries blood cells and dissolved substances.",
       "Correct. Platelets help form blood clots that slow down or stop bleeding."]),
    q(7, 1,
      "A learner compares arteries and veins using a model of the circulatory system. Which statement correctly describes their difference?",
      ["Arteries carry blood away from the heart, while veins carry blood toward the heart.",
       "Arteries carry blood toward the heart, while veins carry blood away from the heart.",
       "Both arteries and veins carry blood only to the lungs.",
       "Both arteries and veins carry only oxygen-rich blood."], 0,
      ["Correct. This is the main difference between arteries and veins based on the direction of blood flow.",
       "Incorrect. The directions are reversed.",
       "Incorrect. Arteries and veins transport blood through different parts of the body, not only the lungs.",
       "Incorrect. Not all arteries and veins carry oxygen-rich blood. For example, the pulmonary artery carries oxygen-poor blood, while the pulmonary veins carry oxygen-rich blood."]),
    q(12, 2,
      "During a class discussion, the teacher asks the learners to identify the correct sequence of blood circulation. Which sequence shows the correct pathway?",
      ["Left side of the heart → Lungs → Right side of the heart → Body",
       "Body → Left side of the heart → Lungs → Right side of the heart",
       "Lungs → Right side of the heart → Body → Left side of the heart",
       "Right side of the heart → Lungs → Left side of the heart → Body"], 3,
      ["Incorrect. It begins with the left side of the heart instead of the right side.",
       "Incorrect. It places the body before the lungs in the circulation sequence.",
       "Incorrect. It incorrectly sends blood from the lungs to the right side of the heart.",
       "Correct. This is the correct basic pathway: the right side pumps blood to the lungs, the left side receives oxygen-rich blood and then pumps it to the body."]),
    q(18, 3,
      "During a health lesson, the teacher asks learners how to maintain a healthy circulatory system. Which combination of habits is the BEST choice?",
      ["Eating salty foods, avoiding exercise, and sleeping late.",
       "Exercising regularly, eating nutritious foods, drinking enough water, and getting sufficient sleep.",
       "Drinking sugary beverages and avoiding fruits and vegetables.",
       "Spending most of the day sitting and avoiding physical activities."], 1,
      ["Incorrect. Too much salt, lack of exercise, and insufficient sleep can negatively affect health.",
       "Correct. These habits support the health of the heart and blood vessels.",
       "Incorrect. Too much sugar and avoiding nutritious foods are not healthy habits.",
       "Incorrect. Regular physical activity is important for maintaining a healthy circulatory system."]),
]

activity = {
    "id": "circulation-routes",
    "title": "Follow the blood",
    "instructions": "Tap where the blood goes next.",
    "tryAgain": "Not quite. Read the step again and try another place.",
    "routeDone": "Route complete!",
    "allDone": "You followed blood through both routes.",
    "continueHint": "Follow both routes to go on to the next section.",
    "stops": ["Lungs", "Right side of the heart", "Left side of the heart", "Body"],
    "routes": [
        {"name": "A. Pulmonary Circulation",
         "intro": "This is the movement of blood between the heart and the lungs.",
         "steps": [
             {"stop": "Right side of the heart",
              "text": ["The right side of the heart pumps oxygen-poor blood toward the lungs."]},
             {"stop": "Lungs", "text": ["In the lungs, blood releases carbon dioxide and receives oxygen."]},
             {"stop": "Left side of the heart",
              "text": ["Oxygen-rich blood returns to the left side of the heart."]},
         ]},
        {"name": "B. Systemic Circulation",
         "intro": "This is the movement of blood between the heart and the rest of the body.",
         "steps": [
             {"stop": "Left side of the heart",
              "text": ["The left side of the heart pumps oxygen-rich blood to the body."]},
             {"stop": "Body", "text": ["Blood delivers oxygen and nutrients to body cells.",
                                       "Blood collects carbon dioxide and other waste materials."]},
             {"stop": "Right side of the heart", "text": ["The blood returns to the right side of the heart."]},
         ]},
    ],
    "source": SRC + " › Two Main Circuits of Blood Circulation (step lists A and B); stop names from Assessment item 12 options. title, instructions, tryAgain, routeDone, allDone and continueHint are app UI copy pending teacher review.",
}

d['organs'] = [heart if o['id'] == 'heart' else o for o in d['organs']]
d['sections']['heart'] = sections
d['quiz']['heart'] = quiz
d.setdefault('activities', {})['heart'] = activity
d.setdefault('contentVersion', {})['heart'] = 'c1'

with open(path, 'w', encoding='utf-8', newline='\n') as f:
    json.dump(d, f, ensure_ascii=False, indent=2)
    f.write('\n')
print('ok')
