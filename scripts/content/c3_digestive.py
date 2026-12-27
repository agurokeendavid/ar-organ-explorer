"""C3 (Digestive) content for data/content.json.

Every learner-facing string below is copied verbatim from
"docs/AR CONTENTS/Digestive System.docx" (local, git-ignored). The only edits are formatting, as
in c2_respiratory.py: list bullets rendered as "• ", sub-headings marked "### ", a numbered
function heading joined to its sentence as "• Heading. Sentence", nested list items shown at one
level, the two Word tables shown as bullet lists ("• Organ – Main Function"; Table 2 adds
"Food Sources: …") under their captions without the "Table n." numbers, a "What happens?" label
joined to its sentence, option letters ("A.") removed, and the "Correct."/"Incorrect." prefix
removed from feedback because the quiz screen already shows CORRECT / NOT QUITE. Word layout
artifacts are dropped (the mouth's doubled Remember line, figure captions run into list items,
leading spaces/tabs, a double space after "Trivia:"). One typo is fixed and recorded for review:
"to function\tn well" → "to function well".

Selections (recorded for review): the liver's step list is left out because it skips a step
("This process is called emulsification." has nothing before it to refer to) and the
gallbladder's list, which is shipped, covers the same steps; "It shows six steps:" (which
describes the unshipped Figure 9) is left out. The supporting organs (liver, gallbladder,
pancreas) follow the food's journey in section 3 instead of preceding it.
Traceability lives in each `source`. Reviewer copy: docs/content-delivery/03-digestive.md.

The quiz below is the old 5-question one. Run client_quiz.py afterwards to put the client's
20 questions back.

Usage: python -I scripts/content/c3_digestive.py data/content.json
"""
import json
import sys

path = sys.argv[1]
with open(path, encoding='utf-8') as f:
    d = json.load(f)
SRC = 'Digestive System.docx'

digestive = {
    "id": "digestive",
    "name": "Digestive system",
    "system": "Digestive system",
    "model": "digestive-system.glb",
    "modelCredit": "3D model: BodyParts3D © DBCLS, CC BY-SA 2.1 JP",
    "lessonTitle": "Digestive System",
    "blurb": "The digestive system is a group of organs that work together to break down food into smaller substances called nutrients. These nutrients are absorbed by the body and used for energy, growth, and repair.",
    "totalLessons": 4,
    "stats": [
        {"value": "5", "label": "major organs",
         "source": SRC + " › Major Organs of the Digestive System: “The five major organs emphasized in this lesson are the mouth, gullet, stomach, small intestine, and large intestine.”"},
        {"value": "3", "label": "accessory organs",
         "source": SRC + " › Other Important Organs That Help in Digestion: “These are called accessory organs because food does not pass through them.” and Trivia: “The liver, gallbladder, and pancreas help digestion, but food does not pass through these organs.”"},
    ],
    "parts": [
        {"name": "Mouth",
         "description": "The mouth is the first part of the digestive system. It is where food enters the body and where digestion begins.",
         "node": "mouth", "source": SRC + " › A. Mouth, paragraph 1"},
        {"name": "Gullet (esophagus)",
         "description": "The gullet, also called the esophagus, is a muscular tube that connects the throat to the stomach.",
         "node": "esophagus", "source": SRC + " › B. Gullet (Esophagus), paragraph 1"},
        {"name": "Stomach",
         "description": "The stomach is a J-shaped, muscular organ located in the upper part of the abdomen, below the diaphragm.",
         "node": "stomach", "source": SRC + " › C. Stomach, paragraph 1"},
        {"name": "Small intestine",
         "description": "The small intestine is a long, narrow, and coiled tube located in the abdomen. Although it is called the small intestine because it is narrower than the large intestine, it is actually several meters long.",
         "node": "small_intestine", "source": SRC + " › D. Small Intestine, paragraph 1"},
        {"name": "Large intestine",
         "description": "The large intestine is a wider and shorter tube that comes after the small intestine. It surrounds part of the small intestine in the abdomen.",
         "node": "large_intestine", "source": SRC + " › E. Large Intestine, paragraph 1"},
        {"name": "Liver",
         "description": "The liver is a large organ located in the upper right part of the abdomen. It produces a digestive liquid called bile, which helps break large drops of fat into smaller droplets so they can be digested more easily.",
         "node": "liver", "source": SRC + " › Other Important Organs That Help in Digestion › A. Liver, paragraph 1"},
        {"name": "Gallbladder",
         "description": "The gallbladder is a small, pear-shaped organ located beneath the liver. It stores and releases bile into the small intestine when needed.",
         "node": "gallbladder", "source": SRC + " › Other Important Organs That Help in Digestion › B. Gallbladder, paragraph 1"},
        {"name": "Pancreas",
         "description": "The pancreas is located behind the stomach. It produces digestive juices containing enzymes that help break down carbohydrates, proteins, and fats in the small intestine.",
         "node": "pancreas", "source": SRC + " › Other Important Organs That Help in Digestion › C. Pancreas, paragraph 1"},
    ],
}

sections = [
    {
        "title": "Introduction",
        "body": "\n\n".join([
            "Have you ever wondered what happens to the food you eat after swallowing it? How does a piece of bread become nutrients that your body can use for energy? Why do you feel hungry again after several hours?",
            "These activities and processes are made possible by the digestive system.",
            "The digestive system is a group of organs that work together to break down food into smaller substances called nutrients. These nutrients are absorbed by the body and used for energy, growth, and repair.",
            "Every time you eat rice, vegetables, fruits, fish, or meat, your digestive system begins working. It changes the food into simpler substances that the body can use. The parts of the food that cannot be digested are prepared for removal as waste.",
            "The digestive system includes the mouth, gullet or esophagus, stomach, small intestine, and large intestine. Each organ has a special function, but they work together to complete the process of digestion.",
            "### Functions of the Digestive System",
            "The digestive system performs several important functions that help the body stay healthy and active.\n"
            "• Breaking Down Food. The digestive system breaks large pieces of food into smaller substances that the body can use. This process begins in the mouth and continues through the digestive organs.\n"
            "• Digesting Food. Food is broken down through two processes:\n"
            "• Mechanical digestion – the physical breaking down of food into smaller pieces, such as chewing food with the teeth and mixing food in the stomach.\n"
            "• Chemical digestion – the breaking down of food using digestive juices and substances called enzymes.\n"
            "• Absorbing Nutrients. After food is broken down into simpler substances, nutrients are absorbed mainly through the walls of the small intestine. These nutrients enter the blood and are carried to different parts of the body.\n"
            "• Absorbing Water. The large intestine absorbs much of the remaining water and some salts from undigested food materials. This helps form solid waste.\n"
            "• Removing Waste. The digestive system prepares undigested materials for removal from the body through the anus during bowel movements.",
            "Remember: Digestion does not only break down food. It also helps the body absorb nutrients and remove waste.",
        ]),
        "keyword": "Remember",
        "definition": "The digestive system breaks down food, absorbs nutrients, and removes undigested waste from the body.",
        "figure": "",
        "source": SRC + " › Introduction and its Remember line (keyword card); Functions of the Digestive System (items 1–5, with the two digestion processes under item 2) and its Remember line. Figure 1 (Overview of the Digestive System) and Figure 2 (Animated GIF showing the Process of Digestion) not shipped: rights unverified.",
    },
    {
        "title": "Major Organs of the Digestive System",
        "body": "\n\n".join([
            "The digestive system is made up of different organs that work together to process the food we eat.",
            "The five major organs emphasized in this lesson are the mouth, gullet, stomach, small intestine, and large intestine.",
            "### Major Organs and Their Functions",
            "• Mouth – Chews food and mixes it with saliva.\n"
            "• Gullet (Esophagus) – Pushes swallowed food toward the stomach.\n"
            "• Stomach – Churns food and mixes it with digestive juices.\n"
            "• Small Intestine – Completes most digestion and absorbs nutrients.\n"
            "• Large Intestine – Absorbs remaining water and forms feces.",
            "### A. Mouth",
            "The mouth is the first part of the digestive system. It is where food enters the body and where digestion begins.",
            "Inside the mouth are the teeth, tongue, and salivary glands. These structures work together to prepare food for swallowing.",
            "Important Structures and Their Functions:\n"
            "• Teeth – cut, tear, and grind food into smaller pieces.\n"
            "• Tongue – moves food around the mouth and helps push it toward the throat for swallowing.\n"
            "• Salivary glands – produce saliva, a liquid that moistens food and contains an enzyme that begins breaking down starch.",
            "When you eat rice, for example, your teeth chew the rice into smaller pieces. Saliva mixes with the rice, making it soft and easier to swallow. An enzyme in saliva called amylase begins breaking down starch into simpler sugars.",
            "Main Functions of the Mouth:\n"
            "• Receives food.\n"
            "• Breaks food into smaller pieces through chewing.\n"
            "• Mixes food with saliva.\n"
            "• Begins the digestion of starch.\n"
            "• Forms food into a soft mass called a bolus for swallowing.",
            "Remember: Digestion begins in the mouth through chewing and the action of saliva.",
            "### B. Gullet (Esophagus)",
            "The gullet, also called the esophagus, is a muscular tube that connects the throat to the stomach.\n"
            "• After food is chewed and swallowed, it passes through the esophagus and travels toward the stomach.\n"
            "• The esophagus does not digest food significantly. Its main function is to transport swallowed food to the stomach.\n"
            "• The walls of the esophagus contain muscles that contract and relax in a wave-like movement called peristalsis.\n"
            "• Peristalsis pushes food downward toward the stomach, even when a person is not standing upright.",
            "Main Functions of the Gullet:\n"
            "• Serves as a passageway for swallowed food.\n"
            "• Transports food from the throat to the stomach.\n"
            "• Uses wave-like muscle movements called peristalsis to push food downward.",
            "Remember: The gullet is like a food passageway that pushes swallowed food toward the stomach.",
            "### C. Stomach",
            "The stomach is a J-shaped, muscular organ located in the upper part of the abdomen, below the diaphragm.\n"
            "• When food reaches the stomach, the stomach muscles contract and relax to mix the food with digestive juices. These juices contain substances that help break down food, especially proteins.\n"
            "• The stomach also contains an acid that helps kill many harmful microorganisms that may enter the body with food.\n"
            "• As the food is mixed and broken down, it becomes a thick, soupy mixture called chyme.\n"
            "• The stomach does not complete all digestion. It gradually releases the partially digested food into the small intestine.",
            "Main Functions of the Stomach:\n"
            "• Temporarily stores food.\n"
            "• Mixes and churns food using muscular movements.\n"
            "• Produces digestive juices that help break down food, especially proteins.\n"
            "• Helps destroy many harmful microorganisms through stomach acid.\n"
            "• Releases partially digested food into the small intestine.",
            "### D. Small Intestine",
            "The small intestine is a long, narrow, and coiled tube located in the abdomen. Although it is called the small intestine because it is narrower than the large intestine, it is actually several meters long.",
            "It is one of the most important organs of digestion because most chemical digestion and nutrient absorption take place here.\n"
            "• When partially digested food from the stomach enters the small intestine, it mixes with digestive juices from the pancreas and bile from the liver and gallbladder. These substances help break down food further.\n"
            "• The inner walls of the small intestine contain millions of tiny finger-like structures called villi. The villi increase the surface area, allowing nutrients to be absorbed efficiently.\n"
            "• The absorbed nutrients pass into the blood and are transported to different parts of the body.",
            "For example:\n"
            "• Carbohydrates are broken down into simple sugars, such as glucose.\n"
            "• Proteins are broken down into amino acids.\n"
            "• Fats are broken down into fatty acids and other smaller substances.",
            "Main Functions of the Small Intestine:\n"
            "• Completes most chemical digestion.\n"
            "• Breaks food down into simpler nutrients.\n"
            "• Absorbs most nutrients from digested food.\n"
            "• Transfers absorbed nutrients into the blood for distribution throughout the body.",
            "### E. Large Intestine",
            "The large intestine is a wider and shorter tube that comes after the small intestine. It surrounds part of the small intestine in the abdomen.\n"
            "• After most nutrients have been absorbed in the small intestine, the remaining undigested materials move into the large intestine.\n"
            "• The large intestine absorbs much of the remaining water and some salts from these materials. This helps turn the remaining waste into a more solid form called feces.\n"
            "• The feces are stored in the rectum until they are removed from the body through the anus during a bowel movement.",
            "Main Functions of the Large Intestine:\n"
            "• Absorbs much of the remaining water and some salts.\n"
            "• Helps form solid waste or feces.\n"
            "• Temporarily stores feces in the rectum.\n"
            "• Helps remove undigested waste from the body.",
            "Remember: The large intestine absorbs remaining water and helps prepare undigested materials for removal from the body.",
        ]),
        "keyword": "Remember",
        "definition": "The small intestine is the main site where nutrients from digested food are absorbed into the blood.",
        "figure": "",
        "showModel": True,
        "source": SRC + " › Major Organs of the Digestive System (intro; A. Mouth; B. Gullet (Esophagus); C. Stomach; D. Small Intestine, whose Remember line is the keyword card; E. Large Intestine) with their Remember lines; Table 1 (Major Organs and Their Functions, from Flow of Food Through the Digestive System) shown as a list. C. Stomach has no Remember line in the source. Figures 3–7 not shipped: rights unverified.",
    },
    {
        "title": "How the Digestive System Works?",
        "body": "\n\n".join([
            "The digestive system works through a series of connected processes. Each organ performs a specific task to make sure that the food we eat is properly broken down, nutrients are absorbed, and waste is removed.",
            "Let us follow the journey of a piece of bread as it travels through the digestive system.",
            "### Step 1. Food Enters the Mouth",
            "Digestion begins when food enters the mouth.\n"
            "• The teeth chew food into smaller pieces.\n"
            "• The tongue moves food around the mouth.\n"
            "• Saliva moistens food and begins breaking down starch.\n"
            "• The chewed food forms a soft mass called a bolus.",
            "What happens? The food is mechanically and chemically broken down.",
            "### Step 2. Food Travels Through the Gullet (Esophagus)",
            "After swallowing, food passes through the gullet or esophagus.\n"
            "• The esophagus receives the swallowed food.\n"
            "• Its muscles contract and relax in wave-like movements.\n"
            "• This movement, called peristalsis, pushes food toward the stomach.",
            "What happens? The food is transported from the mouth and throat to the stomach.",
            "### Step 3. Food Is Mixed in the Stomach",
            "When food reaches the stomach:\n"
            "• Stomach muscles contract and relax to churn food.\n"
            "• Digestive juices mix with the food.\n"
            "• Stomach acid helps break down food and kill many harmful microorganisms.\n"
            "• Food becomes a thick, soupy mixture called chyme.",
            "What happens? The food is further broken down and prepared for the small intestine.",
            "### Step 4. Nutrients Are Digested and Absorbed in the Small Intestine",
            "The chyme moves into the small intestine.\n"
            "• Digestive juices from the pancreas and bile from the liver help break down food further.\n"
            "• Food is broken down into simpler nutrients.\n"
            "• Tiny structures called villi absorb nutrients through the intestinal walls.\n"
            "• Nutrients enter the blood and travel to different parts of the body.",
            "What happens? Most digestion is completed, and most nutrients are absorbed into the bloodstream.",
            "### Step 5. Water Is Absorbed in the Large Intestine",
            "The remaining undigested materials move into the large intestine.\n"
            "• Much of the remaining water and some salts are absorbed.\n"
            "• The remaining waste becomes more solid.\n"
            "• Feces are formed and moved toward the rectum.",
            "What happens? The water is absorbed, and solid waste is formed.",
            "### Step 6. Waste Is Removed from the Body",
            "The feces are stored in the rectum until they are ready to leave the body.\n"
            "• The rectum temporarily stores feces.\n"
            "• During a bowel movement, feces pass through the anus.\n"
            "• Undigested waste is removed from the body.",
            "What happens? The digestive system removes waste that the body cannot use.",
            "### Flow of Food Through the Digestive System",
            "The food we eat follows a specific pathway as it travels through the digestive system. Each organ performs a particular function before passing the food to the next organ.",
            "### Other Important Organs That Help in Digestion",
            "Aside from the five major organs discussed, some other organs help the digestive system break down food. These are called accessory organs because food does not pass through them.",
            "### A. Liver",
            "The liver is a large organ located in the upper right part of the abdomen. It produces a digestive liquid called bile, which helps break large drops of fat into smaller droplets so they can be digested more easily.",
            "### B. Gallbladder",
            "The gallbladder is a small, pear-shaped organ located beneath the liver. It stores and releases bile into the small intestine when needed.\n"
            "• The gallbladder is located beneath the liver.\n"
            "• Bile produced by the liver flows into the gallbladder.\n"
            "• The gallbladder stores and concentrates bile.\n"
            "• When food enters the small intestine, the gallbladder releases bile.\n"
            "• Bile breaks large fat droplets into smaller droplets (emulsification).\n"
            "• This helps digestive enzymes break down fats more easily.",
            "### C. Pancreas",
            "The pancreas is located behind the stomach. It produces digestive juices containing enzymes that help break down carbohydrates, proteins, and fats in the small intestine.",
            "The process happens as follows:\n"
            "• Produces pancreatic juice. The pancreas makes digestive juice containing enzymes.\n"
            "• Releases pancreatic juice. The juice travels through the pancreatic duct into the small intestine.\n"
            "• Mixes with food. It combines with partially digested food coming from the stomach.\n"
            "• Breaks down nutrients. Pancreatic enzymes help digest:\n"
            "• Carbohydrates into simple sugars.\n"
            "• Proteins into amino acids.\n"
            "• Fats into smaller substances, including fatty acids.\n"
            "• Nutrients are absorbed. The small intestine absorbs the digested nutrients into the blood.",
            "Another important function: The pancreas also produces insulin, a hormone that helps control the amount of sugar (glucose) in the blood.",
            "Remember: The pancreas produces digestive juices that help break down carbohydrates, proteins, and fats in the small intestine.",
            "Trivia: The liver, gallbladder, and pancreas help digestion, but food does not pass through these organs.",
        ]),
        "keyword": "Remember",
        "definition": "Food travels from the mouth to the gullet, stomach, small intestine, and large intestine before the remaining waste is removed from the body.",
        "figure": "",
        "showModel": True,
        "source": SRC + " › How the Digestive System Works? (intro; Steps 1–6); Flow of Food Through the Digestive System (paragraph; its Remember line is the keyword card; Table 1 is in section 2); Other Important Organs That Help in Digestion (A. Liver, paragraph 1; B. Gallbladder with its six steps; C. Pancreas with its process, Another important function and Remember line; Trivia), moved after the steps. Figures 8–15 not shipped: rights unverified.",
    },
    {
        "title": "How Nutrients Help the Body?",
        "body": "\n\n".join([
            "After food is digested and broken down into simpler substances, the nutrients are absorbed into the blood and transported to different parts of the body.",
            "Different nutrients have different functions.",
            "### Nutrients in the Body",
            "• Carbohydrates – Provide energy for daily activities. Food Sources: Rice, bread, corn, potatoes\n"
            "• Proteins – Help build and repair body tissues. Food Sources: Fish, eggs, chicken, beans\n"
            "• Fats – Provide stored energy and help protect organs. Food Sources: Nuts, oils, avocado\n"
            "• Vitamins – Help the body function properly and stay healthy. Food Sources: Fruits and vegetables\n"
            "• Minerals – Support strong bones, teeth, and other body functions. Food Sources: Milk, fish, leafy vegetables\n"
            "• Water – Helps transport nutrients and regulate body temperature. Food Sources: Drinking water, fruits, vegetables",
            "### How to Keep the Digestive System Healthy?",
            "The digestive system needs proper care to function well. Developing healthy eating habits and practicing good hygiene can help prevent digestive problems.",
            "Here are some ways to maintain a healthy digestive system:\n"
            "• Eat a Balanced Diet. Include fruits, vegetables, whole grains, fish, and other nutritious foods in your meals.\n"
            "• Eat Fiber-Rich Foods. Foods such as bananas, papayas, vegetables, oats, and whole grains help support proper bowel movement.\n"
            "• Drink Enough Water. Water helps digestion and prevents hard stools that may cause constipation.\n"
            "• Chew Food Properly. Chewing food well makes swallowing easier and helps begin digestion.\n"
            "• Wash Your Hands Before Eating. Proper handwashing helps prevent harmful microorganisms from entering the digestive system.\n"
            "• Eat Clean and Safe Food. Wash fruits and vegetables, cook food properly, and avoid spoiled or contaminated food.\n"
            "• Exercise Regularly. Walking, playing, dancing, and other physical activities help support normal digestion.\n"
            "• Avoid Eating Too Much Junk Food. Limit foods that are high in sugar, salt, and unhealthy fats.\n"
            "• Maintain Regular Bowel Habits. Do not ignore the natural urge to have a bowel movement.",
            "### Summary of the Lesson",
            "The digestive system is a group of organs that work together to break down food into simpler substances called nutrients. These nutrients are absorbed by the body and used for energy, growth, and repair.",
            "The five major organs emphasized in this lesson are:\n"
            "• Mouth – receives food, chews it, and mixes it with saliva. Digestion begins here.\n"
            "• Gullet or Esophagus – transports swallowed food from the throat to the stomach through wave-like movements called peristalsis.\n"
            "• Stomach – churns food and mixes it with digestive juices to form a thick mixture called chyme.\n"
            "• Small Intestine – completes most digestion and absorbs most nutrients into the blood.\n"
            "• Large Intestine – absorbs much of the remaining water and helps form solid waste.",
            "Other organs, such as the liver, gallbladder, and pancreas, help the digestive process by producing, storing, or releasing substances that break down food.",
            "Food travels through the digestive system in a specific order: mouth, gullet, stomach, small intestine, and large intestine. The remaining waste is stored in the rectum and removed through the anus.",
            "The digestive system plays an important role in maintaining good health. By eating nutritious and fiber-rich foods, drinking enough water, practicing proper hygiene, exercising regularly, and maintaining healthy eating habits, we can help our digestive system function properly.",
        ]),
        "keyword": "Remember",
        "definition": "The digestive system makes nutrients available to the body. These nutrients help us grow, repair damaged tissues, and perform daily activities.",
        "figure": "",
        "source": SRC + " › How Nutrients Help the Body? with Table 2 (Nutrients in the Body) shown as a list and its Remember line (keyword card); How to Keep the Digestive System Healthy? (typo “function\\tn well” fixed); Summary of the Lesson.",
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
    q(1, 1,
      "During lunchtime, Miguel eats a piece of bread. Before swallowing, he chews it several times and notices that it becomes softer. Which organ begins the process of digestion?",
      ["Stomach", "Mouth", "Small intestine", "Large intestine"], 1,
      ["Incorrect. The stomach further breaks down food after it is swallowed.",
       "Correct. The mouth is where digestion begins. Teeth chew food, and saliva starts breaking down starch.",
       "Incorrect. The small intestine is where most nutrient absorption occurs.",
       "Incorrect. The large intestine mainly absorbs remaining water and helps form waste."]),
    q(15, 2,
      "Which of the following shows the CORRECT pathway of food through the digestive system?",
      ["Mouth → Gullet → Stomach → Small Intestine → Large Intestine",
       "Mouth → Stomach → Gullet → Large Intestine → Small Intestine",
       "Stomach → Mouth → Small Intestine → Gullet → Large Intestine",
       "Mouth → Small Intestine → Stomach → Gullet → Large Intestine"], 0,
      ["Correct. This is the correct pathway followed by food through the major digestive organs.",
       "Incorrect. Food passes through the gullet before reaching the stomach, and the small intestine comes before the large intestine.",
       "Incorrect. Food enters through the mouth, not the stomach.",
       "Incorrect. Food must pass through the stomach before entering the small intestine."]),
    q(9, 1,
      "A learner eats a meal containing rice, fish, and vegetables. Which organ completes most chemical digestion and absorbs most of the nutrients?",
      ["Mouth", "Small intestine", "Gullet", "Large intestine"], 1,
      ["Incorrect. The mouth begins digestion through chewing and saliva.",
       "Correct. Most chemical digestion and nutrient absorption occur in the small intestine.",
       "Incorrect. The gullet transports food to the stomach.",
       "Incorrect. The large intestine mainly absorbs remaining water and forms feces."]),
    q(11, 1,
      "Carlo does not drink enough water and often has difficulty passing stool. Which digestive organ is directly involved in absorbing water from undigested materials?",
      ["Large intestine", "Mouth", "Gullet", "Stomach"], 0,
      ["Correct. The large intestine absorbs much of the remaining water. If too much water is removed, stools may become hard and difficult to pass.",
       "Incorrect. The mouth begins digestion and mixes food with saliva.",
       "Incorrect. The gullet transports swallowed food.",
       "Incorrect. The stomach churns food and mixes it with digestive juices."]),
    q(18, 3,
      "Which combination of habits BEST helps maintain a healthy digestive system?",
      ["Eating only meat and avoiding water.",
       "Eating quickly and skipping fruits and vegetables.",
       "Eating balanced meals, drinking enough water, and exercising regularly.",
       "Avoiding physical activities and eating too much junk food."], 2,
      ["Incorrect. A healthy diet requires different nutrients, and water is important for normal digestion.",
       "Incorrect. Eating too quickly and avoiding fruits and vegetables may negatively affect digestion.",
       "Correct. A balanced diet, sufficient water, and regular exercise support healthy digestion.",
       "Incorrect. Too much junk food and lack of physical activity are unhealthy habits."]),
]

TUTOR_NOTE = " Question wording is app copy pending teacher review."
tutor = [
    {"q": "What happens to food after we eat?",
     "a": "Food travels from the mouth to the gullet, stomach, small intestine, and large intestine before the remaining waste is removed from the body.",
     "organId": "digestive", "source": SRC + " › Flow of Food Through the Digestive System, Remember line (lesson section 3)." + TUTOR_NOTE},
    {"q": "What are the five major organs of the digestive system?",
     "a": "The five major organs emphasized in this lesson are the mouth, gullet, stomach, small intestine, and large intestine.",
     "organId": "digestive", "source": SRC + " › Major Organs of the Digestive System (lesson section 2)." + TUTOR_NOTE},
    {"q": "Where does digestion begin?",
     "a": "Digestion begins in the mouth through chewing and the action of saliva.",
     "organId": "digestive", "source": SRC + " › A. Mouth, Remember line (lesson section 2)." + TUTOR_NOTE},
    {"q": "What does the stomach do?",
     "a": "When food reaches the stomach, the stomach muscles contract and relax to mix the food with digestive juices. These juices contain substances that help break down food, especially proteins.",
     "organId": "digestive", "source": SRC + " › C. Stomach (lesson section 2)." + TUTOR_NOTE},
    {"q": "What does the small intestine do?",
     "a": "The small intestine is the main site where nutrients from digested food are absorbed into the blood.",
     "organId": "digestive", "source": SRC + " › D. Small Intestine, Remember line (lesson section 2)." + TUTOR_NOTE},
    {"q": "What does the large intestine do?",
     "a": "The large intestine absorbs remaining water and helps prepare undigested materials for removal from the body.",
     "organId": "digestive", "source": SRC + " › E. Large Intestine, Remember line (lesson section 2)." + TUTOR_NOTE},
]

d['organs'] = [digestive if o['id'] == 'digestive' else o for o in d['organs']]
d['sections']['digestive'] = sections
d['quiz']['digestive'] = quiz
# The unsourced placeholder "What happens to food after we eat?" (no organId) is replaced by a
# sourced answer to the same question.
d['tutor'] = [t for t in d['tutor'] if t['q'] != 'What happens to food after we eat?' and t.get('organId') != 'digestive'] + tutor
d.setdefault('contentVersion', {})['digestive'] = 'c3'

with open(path, 'w', encoding='utf-8', newline='\n') as f:
    json.dump(d, f, ensure_ascii=False, indent=2)
    f.write('\n')
print('ok')
