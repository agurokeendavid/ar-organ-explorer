"""The client's 20-question quizzes (2026-12-27) for all six topics in data/content.json.

Reads the six Word files directly, so the text stays verbatim. The only edits are formatting
(option letters, the "Correct."/"Incorrect." prefix and the muscular "<option> – Correct."
prefix are removed because the quiz screen shows them itself; a missing final full stop is
added to feedback) and the owner-approved corrections in FIXES. Every correction must match
its source text exactly, so the script stops if the client sends a changed file.

Also writes a readable .md copy of each Word file beside it (as sent, without corrections).

Run it after any c1–c6 script: those still write their old 5-question quizzes.

Usage: python -I -X utf8 scripts/content/client_quiz.py data/content.json design/client-feedback/2026-12-27-questions
"""
import json
import os
import re
import sys
import xml.etree.ElementTree as ET
import zipfile

W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
QUIZ_VERSION = 'q20-2026-12-27'

# organ id -> (Word file, lesson section index that teaches items 1..20)
TOPICS = {
    'heart': ('Circulatory quiz', [1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 0, 1, 3, 1, 1]),
    'lungs': ('Respiratory quiz', [1, 1, 1, 1, 1, 1, 1, 3, 3, 2, 2, 2, 3, 1, 1, 3, 1, 3, 2, 0]),
    'digestive': ('Digestive quiz', [1, 1, 1, 1, 1, 1, 1, 3, 1, 1, 1, 0, 2, 2, 2, 1, 2, 3, 1, 2]),
    # Item 15 (the femur) is not named in the lesson; the bones of the legs are in section 2.
    'skeleton': ('Skeletal quiz', [0, 0, 1, 2, 2, 2, 2, 3, 0, 2, 2, 0, 3, 3, 1, 2, 3, 3, 3, 0]),
    'muscular': ('Muscular quiz', [0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 0, 3, 3, 0, 0, 0, 3, 3, 3, 1]),
    'reproductive': ('Reproductive quiz', [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 2, 2, 2, 3, 3, 3, 1, 2]),
}

# (organ, item, field, option index, text in the Word file, corrected text)
FIXES = [
    ('lungs', 7, 'feedback', 2,
     'Cartilage is a flexible supporting tissue found in different parts of the body.',
     'Capillaries are tiny blood vessels surrounding the alveoli.'),
    ('muscular', 4, 'options', 3, 'Stomach muscle', 'Biceps muscle'),
    ('muscular', 13, 'feedback', 3,
     'Tendons do not initiate movement. They transfer the pulling force produced by contracting.',
     'Tendons do not initiate movement. They transfer the pulling force produced by contracting muscles.'),
    ('heart', 15, 'feedback', 0,
     'This describes part of the pulmonary circulation pathway in the wrong direction.',
     'This describes pulmonary circulation, not systemic circulation.'),
    ('heart', 12, 'feedback', 1,
     'It places the body before the lungs in the circulation sequence.',
     'Blood from the body returns to the right side of the heart, not the left side.'),
]
# (organ, item, first option index, its feedback in the Word file, second option index)
SWAPS = [
    ('skeleton', 12, 0, 'Cartilage is a smooth and flexible tissue that cushions bones.', 1),
    ('muscular', 5, 1, 'It is responsible for pumping blood.', 2),
]


def tidy(s):
    return re.sub(r'\s+', ' ', s).strip()


def paragraphs(path):
    """(is a Word list item, text) for each non-empty paragraph."""
    body = ET.fromstring(zipfile.ZipFile(path).read('word/document.xml'))
    for p in body.iter(W + 'p'):
        text = ''
        for el in p.iter():
            if el.tag == W + 't':
                text += el.text or ''
            elif el.tag == W + 'tab':
                text += '\t'
            elif el.tag == W + 'br':
                text += '\n'
        is_list = p.find(f'{W}pPr/{W}numPr') is not None
        for line in text.split('\n'):
            if line.strip():
                yield is_list, line.strip()


def parse(path, organ):
    items = []
    for is_list, line in paragraphs(path):
        start = None if is_list else re.match(r'(\d+)\.\s+(.*)', line)
        if start:
            items.append({'n': int(start[1]), 'head': [(False, start[2])], 'key': None, 'fb': []})
        elif not items:
            continue
        elif line.startswith('Correct Answer:'):
            items[-1]['key'] = line[len('Correct Answer:'):]
        elif items[-1]['key'] is None:
            items[-1]['head'].append((is_list, line))
        elif is_list:
            items[-1]['fb'].append(tidy(line))
        else:
            items[-1]['key'] += ' ' + line

    if [i['n'] for i in items] != list(range(1, 21)):
        sys.exit(f"{path}: question numbers are {[i['n'] for i in items]}")
    return [question(i, f'{path} item {i["n"]}', organ) for i in items]


def question(item, where, organ):
    listed = [t for is_list, t in item['head'] if is_list]
    text = '\n'.join(t for is_list, t in item['head'] if not is_list)
    if organ == 'lungs' and item['n'] == 7:
        # The fourth option is lettered "B." a second time in the Word file.
        text = text.replace('B. Nasal cavities', 'D. Nasal cavities')
    parts = re.split(r'(?:^|(?<=\s))([A-D])\.\s+', text)
    lettered = [(letter, tidy(o)) for letter, o in zip(parts[1::2], parts[2::2])]
    if listed:
        lettered = list(zip('ABCD', map(tidy, listed)))
    # Two-column layouts read A, C, B, D.
    lettered.sort()
    if [letter for letter, _ in lettered] != list('ABCD'):
        sys.exit(f'{where}: options {lettered}')
    options = [o for _, o in lettered]

    letter, key_text = re.match(r'\s*([A-D])\.\s*(.*)', item['key'], re.S).groups()
    answer = 'ABCD'.index(letter)
    plain = lambda s: re.sub(r'\W+', ' ', s).strip().lower()
    if plain(key_text) != plain(options[answer]):
        sys.exit(f'{where}: key "{key_text}" is not option "{options[answer]}"')

    feedback, marked = [], []
    for line in item['fb']:
        m = re.match(r'(?:-|.+? – )?(Correct|Incorrect)\. (.*)', line)
        if not m:
            sys.exit(f'{where}: feedback "{line}"')
        marked.append(m[1] == 'Correct')
        feedback.append(m[2] if m[2][-1] in '.!?' else m[2] + '.')
    if marked != [i == answer for i in range(4)]:
        sys.exit(f'{where}: feedback marks {marked}, key is {letter}')
    return {'q': tidy(parts[0]), 'options': options, 'answer': answer, 'feedback': feedback}


def write_markdown(path, name, questions):
    out = [f'# {name}', '', f'Converted from `{name}.docx`, as the client sent it (2026-12-27).', '']
    for n, q in enumerate(questions, 1):
        out += [f"## {n}. {q['q']}", '']
        for i, option in enumerate(q['options']):
            mark = '✅' if i == q['answer'] else '❌'
            out.append(f"- {mark} **{'ABCD'[i]}. {option}** — {q['feedback'][i]}")
        out.append('')
    with open(path, 'w', encoding='utf-8', newline='\n') as f:
        f.write('\n'.join(out))


content_path, folder = sys.argv[1:3]
with open(content_path, encoding='utf-8') as f:
    d = json.load(f)

quizzes = {}
for organ, (name, _) in TOPICS.items():
    quizzes[organ] = parse(os.path.join(folder, name + '.docx'), organ)
    write_markdown(os.path.join(folder, name + '.md'), name, quizzes[organ])

for organ, n, field, i, old, new in FIXES:
    values = quizzes[organ][n - 1][field]
    if values[i] != old:
        sys.exit(f'{organ} item {n}: expected "{old}", found "{values[i]}"')
    values[i] = new
for organ, n, i, old, j in SWAPS:
    values = quizzes[organ][n - 1]['feedback']
    if values[i] != old:
        sys.exit(f'{organ} item {n}: expected "{old}", found "{values[i]}"')
    values[i], values[j] = values[j], values[i]

for organ, (name, section_of) in TOPICS.items():
    d['quiz'][organ] = [
        {
            'q': q['q'],
            'options': q['options'],
            'answer': q['answer'],
            'why': q['feedback'][q['answer']],
            'feedback': q['feedback'],
            'section': section,
            'source': f'{name}.docx › Assessment item {n}',
        }
        for n, (q, section) in enumerate(zip(quizzes[organ], section_of), 1)
    ]
    d.setdefault('quizVersion', {})[organ] = QUIZ_VERSION

with open(content_path, 'w', encoding='utf-8', newline='\n') as f:
    json.dump(d, f, ensure_ascii=False, indent=2)
    f.write('\n')
print('ok', {organ: len(q) for organ, q in quizzes.items()})
