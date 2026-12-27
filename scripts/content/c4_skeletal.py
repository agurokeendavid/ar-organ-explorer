"""C4 (Skeletal) content for data/content.json.

Every learner-facing string below is copied verbatim from
"docs/AR CONTENTS/Skeletal System.docx" (local, git-ignored). The only edits are formatting, as
in c3_digestive.py: list bullets rendered as "• ", sub-headings marked "### ", a numbered
function heading joined to its sentence as "• Heading. Sentence", nested list items shown at one
level, Table 1 shown as a bullet list under its caption without the "Table 1." number (header row
"Type of Joint – Example – Movement" as the lead line, each row "• Type – Example – Movement"),
the letters dropped from the headings "A. Bones", "B. Joints" and "C. Cartilage and Ligaments"
(the three parts are split across sections 2 and 3, and "Joints" is section 3's title), the
"Ligaments" list label dropped because the next sentence starts with "Ligaments are …", the
"Remember the Difference:" text box shown as a list, option letters ("A.") removed, line breaks
inside question stems joined, and the "Correct."/"Incorrect." prefix removed from feedback
because the quiz screen already shows CORRECT / NOT QUITE. Word layout artifacts are dropped
(figure captions run into list items or "Function:" lines, doubled headings and text boxes,
leading spaces/tabs, a tab inside the A. Bones paragraph). No wording is changed; missing final
periods in the source (healthy-habits list, "Remember the Difference" box) are kept as written.

Selections (recorded for review): "How Does Body Movement Happen?" is left out because it only
introduces Figure 11 (an animated GIF, not shipped). Suspected source error kept verbatim and
flagged: "One rounded bone fit into a cup-like opening of another bone." ("fits").
Traceability lives in each `source`. Reviewer copy: docs/content-delivery/04-skeletal.md.

The quiz below is the old 5-question one. Run client_quiz.py afterwards to put the client's
20 questions back.

Usage: python -I scripts/content/c4_skeletal.py data/content.json
"""
import json
import sys

path = sys.argv[1]
with open(path, encoding='utf-8') as f:
    d = json.load(f)
SRC = 'Skeletal System.docx'
DIV = SRC + ' › Two Main Divisions of the Human Skeleton'

skeleton = {
    "id": "skeleton",
    "name": "Skeletal system",
    "system": "Skeletal system",
    "model": "skeleton.glb",
    "modelCredit": "3D model: BodyParts3D © DBCLS, CC BY-SA 2.1 JP",
    "lessonTitle": "Skeletal System",
    "blurb": "The skeletal system is one of the major systems of the human body. It is made up of bones, joints, cartilage, and ligaments that work together to provide support, protection, and movement.",
    "totalLessons": 4,
    "stats": [
        {"value": "206", "label": "bones in an adult",
         "source": SRC + " › Introduction, paragraph 3: “An adult human body normally has 206 bones, while babies are born with more bones that gradually join together as they grow.”"},
        {"value": "2", "label": "main divisions",
         "source": DIV + ": “The human skeleton is divided into two major groups:” 1. Axial Skeleton, 2. Appendicular Skeleton"},
    ],
    "parts": [
        {"name": "Skull",
         "description": "Skull – protects the brain.",
         "node": "skull", "source": DIV + " › 1. Axial Skeleton, list item 1"},
        {"name": "Vertebral column",
         "description": "Vertebral column – supports the body and protects the spinal cord.",
         "node": "vertebral_column", "source": DIV + " › 1. Axial Skeleton, list item 2"},
        {"name": "Rib cage",
         "description": "Rib cage – protects the heart and lungs.",
         "node": "rib_cage", "source": DIV + " › 1. Axial Skeleton, list item 3"},
        {"name": "Sternum",
         "description": "Sternum – forms the front part of the rib cage.",
         "node": "sternum", "source": DIV + " › 1. Axial Skeleton, list item 4"},
        {"name": "Shoulder girdle",
         "description": "Shoulder girdle – connects the arms to the main skeleton.",
         "node": "shoulder_girdle", "source": DIV + " › 2. Appendicular Skeleton, list item 1"},
        {"name": "Arms and hands",
         "description": "Arms and hands – help in lifting, holding, and grasping objects.",
         "node": "arms_hands", "source": DIV + " › 2. Appendicular Skeleton, list item 2"},
        {"name": "Pelvic girdle",
         "description": "Pelvic girdle – connects the legs to the main skeleton.",
         "node": "pelvic_girdle", "source": DIV + " › 2. Appendicular Skeleton, list item 3"},
        {"name": "Legs and feet",
         "description": "Legs and feet – support body weight and help in walking, running, and jumping.",
         "node": "legs_feet", "source": DIV + " › 2. Appendicular Skeleton, list item 4 (Figure 4 caption run into it in Word dropped)"},
    ],
}

sections = [
    {
        "title": "Introduction",
        "body": "\n\n".join([
            "Have you ever wondered how you are able to stand, walk, run, jump, or bend your body? What keeps your body from becoming soft and shapeless? What protects your brain, heart, and lungs from injury?",
            "These activities are made possible by the skeletal system.",
            "The skeletal system is one of the major systems of the human body. It is made up of bones, joints, cartilage, and ligaments that work together to provide support, protection, and movement. An adult human body normally has 206 bones, while babies are born with more bones that gradually join together as they grow.",
            "The skeleton serves as the framework of the body. It gives the body its shape, supports its weight, and protects important internal organs. It also works with the muscular system to allow the body to perform different movements.",
            "### Functions of Skeletal System",
            "The skeletal system performs several important functions that help the body work properly.\n"
            "• Providing Support and Shape. Bones form the framework of the body. They help us stand upright, maintain our body shape, and support our weight. Without bones, our bodies would not have a firm structure.\n"
            "• Protecting Internal Organs. Some bones protect important organs from injury.\n"
            "• The skull protects the brain.\n"
            "• The rib cage protects the heart and lungs.\n"
            "• The vertebral column or backbone protects the spinal cord.\n"
            "• Allowing Body Movement. Bones work together with muscles and joints to produce movement. Muscles pull on bones, while joints allow bones to move in different directions. This allows us to walk, run, jump, bend, and perform everyday activities.\n"
            "• Producing Blood Cells. Some bones contain a soft tissue called bone marrow. The red bone marrow produces blood cells, including red blood cells, white blood cells, and platelets.\n"
            "• Storing Minerals. Bones store important minerals such as calcium and phosphorus. These minerals help keep bones strong and support other body functions.",
            "Remember: Our bones do more than give our body shape and help us stand. They also protect our important organs, help us move, store minerals, and produce blood cells. Let us discover these amazing functions!",
        ]),
        "keyword": "Remember",
        "definition": "The skeletal system provides the body's framework, protects important organs, and works with muscles and joints to make movement possible.",
        "figure": "",
        "source": SRC + " › Introduction and its Remember line (keyword card); Functions of Skeletal System (items 1–5, with the three protecting bones under item 2) and its Remember line. Figure 1 (Overview of Skeletal System) and the functions pictures not shipped: rights unverified.",
    },
    {
        "title": "Major Parts of the Skeletal System",
        "body": "\n\n".join([
            "The skeletal system is made up of bones and other structures that work together to support the body and allow movement.",
            "### Bones",
            "Bones are hard and strong structures that form the framework of the body. They support body weight, protect internal organs, and work with muscles to produce movement. The human skeleton contains bones of different shapes and sizes. Each bone has a specific location and function.",
            "### Two Main Divisions of the Human Skeleton",
            "The human skeleton is divided into two major groups:",
            "### 1. Axial Skeleton",
            "The axial skeleton forms the central part of the body. It supports the head, neck, and trunk and protects important organs.",
            "It includes:\n"
            "• Skull – protects the brain.\n"
            "• Vertebral column – supports the body and protects the spinal cord.\n"
            "• Rib cage – protects the heart and lungs.\n"
            "• Sternum – forms the front part of the rib cage.",
            "### 2. Appendicular Skeleton",
            "The appendicular skeleton includes the bones of the arms, legs, shoulders, and hips. These bones help the body perform movements such as walking, running, lifting, and reaching. It includes:\n"
            "• Shoulder girdle – connects the arms to the main skeleton.\n"
            "• Arms and hands – help in lifting, holding, and grasping objects.\n"
            "• Pelvic girdle – connects the legs to the main skeleton.\n"
            "• Legs and feet – support body weight and help in walking, running, and jumping.",
        ]),
        "keyword": "Remember",
        "definition": "The axial skeleton protects and supports the central part of the body, while the appendicular skeleton helps us move our arms and legs.",
        "figure": "",
        "showModel": True,
        "source": SRC + " › Major Parts of the Skeletal System (intro; A. Bones); Two Main Divisions of the Human Skeleton (1. Axial Skeleton; 2. Appendicular Skeleton) and its Remember line (keyword card). Figures 2–4 (Major Bones of the Human Body, Axial Skeleton, Appendicular Skeleton) not shipped: rights unverified; the 3D model shows the same parts.",
    },
    {
        "title": "Joints",
        "body": "\n\n".join([
            "A joint is the place where two or more bones meet. Joints allow the bones to move and help the body perform different activities.",
            "For example, when you bend your elbow, the bones of your upper arm and forearm move at the elbow joint.",
            "### Types of Joints",
            "There are different types of joints in the human body. Some allow a wide range of movement, while others allow only limited movement or no movement at all.",
            "### 1. Hinge Joint",
            "A hinge joint allows movement mainly in one direction, similar to the opening and closing of a door. Examples are:\n"
            "• Elbow joint\n"
            "• Knee joint",
            "Function: Allows the arms and legs to bend and straighten.",
            "### 2. Ball-and-Socket Joint",
            "A ball-and-socket joint allows movement in many directions. One rounded bone fit into a cup-like opening of another bone. Examples are:\n"
            "• Shoulder joint\n"
            "• Hip joint",
            "Function: Allows the arms and legs to move forward, backward, sideways, and rotate.",
            "### 3. Pivot Joint",
            "A pivot joint allows one bone to rotate around another bone. Examples are:\n"
            "• Joint between the first and second vertebrae in the neck.",
            "Function: Allows the head to turn from side to side.",
            "### 4. Gliding Joint",
            "A gliding joint allows bones to slide or glide over one another.",
            "Examples:\n"
            "• Some joints in the wrist\n"
            "• Some joints in the ankle",
            "Function: Allows small sliding movements of the hands and feet.",
            "### Comparison of the Different Types of Joints",
            "Type of Joint – Example – Movement\n"
            "• Hinge – Elbow and knee – Bends and straightens\n"
            "• Ball-and-socket – Shoulder and hip – Moves in many directions\n"
            "• Pivot – Neck – Rotates or turns\n"
            "• Gliding – Wrist and ankle – Slides or glides",
            "### Cartilage and Ligaments",
            "Aside from bones and joints, other structures help keep the skeletal system strong and functioning properly.",
            "Cartilage is a smooth and flexible tissue found at the ends of many bones. It covers the ends of bones where they meet at joints.",
            "Its main functions are:\n"
            "• Reduces friction between bones.\n"
            "• Prevents bones from rubbing directly against each other.\n"
            "• Helps absorb shock during movement.\n"
            "• Supports flexible body parts such as the nose and ears.",
            "Ligaments are strong bands of connective tissue that connect one bone to another bone. Their main functions are:\n"
            "• Hold bones together at joints.\n"
            "• Help keep joints stable.\n"
            "• Prevent excessive or unusual movement that may cause injury.",
            "Remember the Difference:\n"
            "• Bones provide support and protection.\n"
            "• Joints connect bones and allow movement.\n"
            "• Cartilage cushions the ends of bones.\n"
            "• Ligaments connect bones to other bones",
        ]),
        "keyword": "Remember",
        "definition": "Joints allow bones to move. Different types of joints allow different kinds of movement.",
        "figure": "",
        "source": SRC + " › B. Joints (intro; Types of Joints 1–4 with examples and functions; Table 1, Comparison of the Different Types of Joints, shown as a list) and its Remember line (keyword card); C. Cartilage and Ligaments with the Remember the Difference box. Figures 5–9 (joint and cartilage diagrams) not shipped: rights unverified; the lesson text and list carry the comparison without the model.",
    },
    {
        "title": "How Bones and Joints Work Together to Produce Movement?",
        "body": "\n\n".join([
            "The skeletal system does not work alone. Bones and joints work together with muscles to produce body movements. Bones provide support and act as levers, joints serve as points where bones move, and muscles provide the force needed for movement.",
            "For example, when you bend your arm, the muscles pull on the bones, causing them to move at the elbow joint.",
            "### Example: Bending and Straightening the Arm",
            "### A. Bending the Arm",
            "When you bend your arm to bring your hand closer to your shoulder:\n"
            "• The brain sends a message through the nerves to the arm muscles.\n"
            "• The biceps muscle contracts or tightens.\n"
            "• The triceps muscle relaxes.\n"
            "• The contracting biceps pulls on the forearm bones through tendons.\n"
            "• The forearm moves at the elbow joint.\n"
            "• The arm bends.",
            "### B. Straightening the Arm",
            "When you straighten your bent arm:\n"
            "• The brain sends another message through the nerves.\n"
            "• The triceps muscle contracts.\n"
            "• The biceps muscle relaxes.\n"
            "• The triceps pulls on the forearm bones through tendons.\n"
            "• The forearm moves in the opposite direction at the elbow joint.\n"
            "• The arm straightens.",
            "### Process of Body Movement",
            "When we perform activities such as walking, running, jumping, or writing, the skeletal and muscular systems work together.",
            "For example, when you walk, the bones in your legs move at the hip, knee, and ankle joints. The muscles contract and relax to pull the bones, allowing your legs and feet to move forward and backward.",
            "Remember: The brain sends the message, the muscles provide the force, the bones move, and the joints allow movement.",
            "### How to Keep the Skeletal System Healthy?",
            "Our bones and joints need proper care to remain strong and healthy. Developing healthy habits while we are young can help prevent bone problems and injuries as we grow older.",
            "Here are some simple ways to take care of the skeletal system:\n"
            "• Eat Calcium-Rich Foods. Eat foods such as milk, cheese, yogurt, small fish with edible bones, and green leafy vegetables. Calcium helps keep bones strong.\n"
            "• Get Enough Vitamin D. Vitamin D helps the body absorb calcium. Safe exposure to sunlight and eating foods such as eggs and fish can help provide vitamin D.\n"
            "• Exercise Regularly. Walking, running, dancing, jumping, and playing sports help strengthen bones and muscles.\n"
            "• Maintain Proper Posture. Sit, stand, and walk properly to help maintain good body alignment and reduce unnecessary strain.\n"
            "• Avoid Carrying Heavy Objects Improperly. Use proper body movements when lifting or carrying objects to prevent injuries.\n"
            "• Get Enough Sleep and Rest. Adequate sleep supports the body's growth and development.\n"
            "• Protect Your Body from Injuries. Wear appropriate protective equipment when participating in sports, cycling, or other physical activities",
            "### Summary of the Lesson",
            "The skeletal system is one of the major systems of the human body. It is made up of bones, joints, cartilage, and ligaments that work together to provide support, protection, and movement.\n"
            "• Bones form the framework of the body, support body weight, protect internal organs, store minerals, and help produce blood cells.\n"
            "• Joints are places where two or more bones meet. They allow the body to bend, turn, rotate, and perform different movements.\n"
            "• Cartilage is a smooth and flexible tissue that cushions the ends of bones and reduces friction.\n"
            "• Ligaments are strong tissues that connect bones to other bones and help stabilize joints.",
            "The human skeleton is divided into two major groups: the axial skeleton and the appendicular skeleton. The axial skeleton includes the skull, vertebral column, and rib cage, while the appendicular skeleton includes the bones of the arms, legs, shoulders, and hips.",
            "There are different types of joints, including hinge, ball-and-socket, pivot, and gliding joints. Each type allows specific movements.",
            "The skeletal system works together with the muscular system to produce body movement. Muscles pull on bones, while joints allow bones to move. Through this cooperation, we can walk, run, jump, bend, and perform everyday activities.",
            "By eating nutritious foods, exercising regularly, maintaining proper posture, and protecting our bodies from injuries, we can keep our skeletal system strong and healthy.",
        ]),
        "keyword": "Remember",
        "definition": "Bones cannot move by themselves. Muscles pull on bones, while joints allow bones to move. Together, these structures make body movement possible.",
        "figure": "",
        "source": SRC + " › How Bones and Joints Work Together to Produce Movement? (intro; Example: Bending and Straightening the Arm, A and B) and its Remember line (keyword card); Process of Body Movement (heading “How Does Body Movement Happen?” left out: it only introduces Figure 11) with its Remember line; How to Keep the Skeletal System Healthy?; Summary of the Lesson. Figures 10–11 not shipped: rights unverified.",
    },
]

PREFIXES = ('Correct. ', 'Incorrect. ')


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
    # Protection. Word lays the options out in two columns (A | C, B | D).
    q(2, 0,
      "A child accidentally falls while playing and hits the back of his head. Which part of the skeletal system provides protection to the brain?",
      ["Vertebral column", "Rib cage", "Skull", "Pelvis"], 2,
      ["Incorrect. The vertebral column protects the spinal cord.",
       "Incorrect. The rib cage protects the heart and lungs.",
       "Correct. The skull surrounds and protects the brain from injury.",
       "Incorrect. The pelvis supports the upper body and protects some internal organs in the pelvic area."]),
    # Division. Options are an upper-letter Word list (A–D).
    q(3, 1,
      "During a science experiment, learners observe a model of the human skeleton. The teacher explains that the skeleton has two major divisions. Which statement correctly describes these divisions?",
      ["The axial skeleton includes the central part of the body, while the appendicular skeleton includes the limbs and their supporting girdles.",
       "The axial skeleton includes only the legs, while the appendicular skeleton includes the head.",
       "The axial skeleton is responsible for movement, while the appendicular skeleton produces blood cells.",
       "Both divisions contain exactly the same bones and perform the same functions."], 0,
      ["Correct. The axial skeleton includes the skull, vertebral column, and rib cage. The appendicular skeleton includes the arms, legs, shoulder girdle, and pelvic girdle.",
       "Incorrect. The axial skeleton includes the central framework, not only the legs.",
       "Incorrect. Both divisions contribute to body support and movement. The appendicular skeleton does not produce blood cells as its main function.",
       "Incorrect. The two divisions have different bones and functions."]),
    # Joint type, answerable from the reader (Hinge Joint examples; Table 1). Two-column options.
    q(4, 2,
      "While playing basketball, Mark bends his elbow to throw the ball. Which type of joint allows his elbow to bend and straighten?",
      ["Pivot joint", "Gliding joint", "Ball-and-socket joint", "Hinge joint"], 3,
      ["Incorrect. A pivot joint allows rotation, such as turning the head.",
       "Incorrect. A gliding joint allows bones to slide over one another.",
       "Incorrect. A ball-and-socket joint allows movement in many directions, such as at the shoulder.",
       "Correct. The elbow is a hinge joint that allows the arm to bend and straighten."]),
    # Movement.
    q(8, 3,
      "While running, a learner's knees bend and straighten repeatedly. Which statement BEST explains how this movement happens?",
      ["The bones move independently without the help of muscles.",
       "The joints produce all the force needed to move the legs.",
       "The skin pulls the bones to produce movement.",
       "Muscles pull on the bones while the knee joints allow them to move."], 3,
      ["Incorrect. Bones cannot move independently. They need muscles to provide the pulling force.",
       "Incorrect. Joints allow movement but do not produce the force needed to move bones.",
       "Incorrect. The skin covers and protects the body but does not pull bones to produce movement.",
       "Correct. Muscles contract and pull on bones, while the knee joints allow the legs to bend and straighten."]),
    # Care.
    q(18, 3,
      "Which of the following activities BEST helps maintain a healthy skeletal system?",
      ["Avoiding all physical activities and staying seated all day.",
       "Eating sweets instead of nutritious foods.",
       "Exercising regularly, eating calcium-rich foods, and getting enough sleep.",
       "Carrying heavy objects using improper posture."], 2,
      ["Incorrect. Avoiding physical activity may prevent the body from developing strong bones and muscles.",
       "Incorrect. Sweets alone do not provide the nutrients needed for healthy bones.",
       "Correct. Regular exercise, calcium-rich foods, and enough sleep support bone strength and healthy development.",
       "Incorrect. Improper lifting and posture can increase the risk of injury."]),
]

TUTOR_NOTE = " Question wording is app copy pending teacher review."
tutor = [
    {"q": "Why do we have bones?",
     "a": "Our bones do more than give our body shape and help us stand. They also protect our important organs, help us move, store minerals, and produce blood cells.",
     "organId": "skeleton", "source": SRC + " › Functions of Skeletal System, Remember line, first two sentences (lesson section 1)." + TUTOR_NOTE},
    {"q": "How many bones does an adult have?",
     "a": "An adult human body normally has 206 bones, while babies are born with more bones that gradually join together as they grow.",
     "organId": "skeleton", "source": SRC + " › Introduction, paragraph 3 (lesson section 1)." + TUTOR_NOTE},
    {"q": "What are the two main divisions of the skeleton?",
     "a": "The human skeleton is divided into two major groups: the axial skeleton and the appendicular skeleton. The axial skeleton includes the skull, vertebral column, and rib cage, while the appendicular skeleton includes the bones of the arms, legs, shoulders, and hips.",
     "organId": "skeleton", "source": SRC + " › Summary of the Lesson (lesson section 4)." + TUTOR_NOTE},
    {"q": "What are the types of joints?",
     "a": "There are different types of joints, including hinge, ball-and-socket, pivot, and gliding joints. Each type allows specific movements.",
     "organId": "skeleton", "source": SRC + " › Summary of the Lesson (lesson section 4)." + TUTOR_NOTE},
    {"q": "How do bones and muscles make us move?",
     "a": "Bones cannot move by themselves. Muscles pull on bones, while joints allow bones to move. Together, these structures make body movement possible.",
     "organId": "skeleton", "source": SRC + " › How Bones and Joints Work Together to Produce Movement?, Remember line (lesson section 4)." + TUTOR_NOTE},
    {"q": "How can I keep my bones healthy?",
     "a": "By eating nutritious foods, exercising regularly, maintaining proper posture, and protecting our bodies from injuries, we can keep our skeletal system strong and healthy.",
     "organId": "skeleton", "source": SRC + " › Summary of the Lesson, last paragraph (lesson section 4)." + TUTOR_NOTE},
]

d['organs'] = [skeleton if o['id'] == 'skeleton' else o for o in d['organs']]
d['sections']['skeleton'] = sections
d['quiz']['skeleton'] = quiz
# The unsourced placeholder "Why do we have bones?" (no organId) is replaced by a sourced answer
# to the same question.
d['tutor'] = [t for t in d['tutor'] if t['q'] != 'Why do we have bones?' and t.get('organId') != 'skeleton'] + tutor
d.setdefault('contentVersion', {})['skeleton'] = 'c4'

with open(path, 'w', encoding='utf-8', newline='\n') as f:
    json.dump(d, f, ensure_ascii=False, indent=2)
    f.write('\n')
print('ok')
