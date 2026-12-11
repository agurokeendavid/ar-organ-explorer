"""Renders the content part of docs/content-delivery/<topic>.md from data/content.json.

The generated block sits between the markers
  <!-- BEGIN GENERATED CONTENT -->  and  <!-- END GENERATED CONTENT -->
in the delivery doc, so the reviewer copy always matches the bundled JSON.

Usage: python -I scripts/content/render_delivery.py data/content.json heart docs/content-delivery/01-circulatory.md
"""
import json
import re
import sys

content_path, organ_id, doc_path = sys.argv[1:4]
with open(content_path, encoding='utf-8') as f:
    d = json.load(f)
organ = next(o for o in d['organs'] if o['id'] == organ_id)
sections = d['sections'][organ_id]
quiz = d['quiz'][organ_id]
activity = d.get('activities', {}).get(organ_id)
LETTERS = 'ABCD'


def quote(text):
    return '\n'.join('> ' + line if line else '>' for line in text.split('\n'))


out = []
out.append('### Topic card (Lessons row and Organ detail)\n')
out.append('| Field | Text shown | Source |')
out.append('| --- | --- | --- |')
out.append(f"| Name | {organ['name']} | Module title |")
out.append(f"| Lesson title | {organ['lessonTitle']} | Module title |")
intro_paras = sections[0]['body'].split(chr(10) * 2)
blurb_para = next((i for i, para in enumerate(intro_paras, 1) if organ['blurb'] in para), None)
out.append(f"| Blurb | {organ['blurb']} | Introduction, paragraph {blurb_para} |")
for stat in organ['stats']:
    out.append(f"| Stat | **{stat['value']}** {stat['label']} | {stat.get('source', '')} |")
out.append('')

out.append('### Lesson sections (screen order)\n')
for i, s in enumerate(sections, 1):
    out.append(f"#### Section {i} of {len(sections)} — {s['title']}\n")
    out.append(f"*Source:* {s.get('source', '')}\n")
    body = s['body'].replace('### ', '**').replace('\n\n', '\n\n')
    # bold sub-headings: close the ** at end of the heading line
    body = re.sub(r'^\*\*(.+)$', r'**\1**', body, flags=re.M)
    out.append(quote(body) + '\n')
    if s.get('keyword'):
        out.append(f"Keyword card — **{s['keyword']}**:\n")
        out.append(quote(s['definition']) + '\n')
    else:
        out.append('Keyword card: none (no matching source box).\n')
    if s.get('showModel'):
        out.append('Shows an **Open 3D viewer** button.\n')
    if s.get('activity') and activity:
        out.append(f"Ends with the activity **{activity['title']}** (below). "
                   "*Next section* stays disabled until it is finished.\n")
    out.append('Figure: none shipped (see Illustrations).\n')

if activity:
    out.append(f"### Activity — {activity['title']}\n")
    out.append(f"*Source:* {activity.get('source', '')}\n")
    out.append('| UI string | Text |')
    out.append('| --- | --- |')
    for key in ('instructions', 'tryAgain', 'routeDone', 'allDone', 'continueHint'):
        out.append(f"| `{key}` | {activity[key]} |")
    out.append(f"| Stops (diagram) | {' · '.join(activity['stops'])} |")
    out.append('')
    for r in activity['routes']:
        out.append(f"**{r['name']}** — {r['intro']}\n")
        out.append('| Step | Blood is at | Source text revealed |')
        out.append('| --- | --- | --- |')
        for n, step in enumerate(r['steps'], 1):
            how = 'start' if n == 1 else 'pupil taps'
            out.append(f"| {n} ({how}) | {step['stop']} | {' '.join(step['text'])} |")
        out.append('')

out.append('### Part labels (Organ detail chips, 3D viewer labels and info sheet)\n')
out.append('| Label | Description shown | GLB node | Source |')
out.append('| --- | --- | --- | --- |')
for p in organ['parts']:
    out.append(f"| {p['name']} | {p['description']} | `{p.get('node', '')}` | {p.get('source', '')} |")
out.append('')

out.append(f"### Quiz ({len(quiz)} of the module's 20 assessment items)\n")
for i, q in enumerate(quiz, 1):
    item = q.get('source', '').rsplit(' ', 1)[-1]
    out.append(f"#### Q{i} — Assessment item {item} (lesson section {q['section'] + 1})\n")
    out.append(quote(q['q']) + '\n')
    out.append('| Shown | Option | Feedback shown when picked |')
    out.append('| --- | --- | --- |')
    for k, opt in enumerate(q['options']):
        mark = ' ✅' if k == q['answer'] else ''
        out.append(f"| {LETTERS[k]}{mark} | {opt} | {q['feedback'][k]} |")
    out.append('')
    out.append(f"Correct: **{LETTERS[q['answer']]}** (index {q['answer']}). "
               f"Explanation (`why`, always shown): {q['why']}\n")

generated = '\n'.join(out).rstrip() + '\n'
with open(doc_path, encoding='utf-8') as f:
    doc = f.read()
begin, end = '<!-- BEGIN GENERATED CONTENT -->', '<!-- END GENERATED CONTENT -->'
if begin not in doc or end not in doc:
    sys.exit(f'markers missing in {doc_path}')
pre, rest = doc.split(begin, 1)
_, post = rest.split(end, 1)
with open(doc_path, 'w', encoding='utf-8', newline='\n') as f:
    f.write(pre + begin + '\n\n' + generated + '\n' + end + post)
print('rendered', len(sections), 'sections,', len(quiz), 'questions')
