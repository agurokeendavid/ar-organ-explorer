// Parses a content.json section body into blocks. Formatting only — text is never changed.
//   blank line   → new paragraph
//   "### Title"  → sub-heading (whole paragraph)
//   "• item"     → list item (any line inside a paragraph)

export type BodyBlock =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'bullet'; text: string };

export function parseLessonBody(body: string): BodyBlock[] {
  const blocks: BodyBlock[] = [];
  for (const paragraph of body.split(/\n\s*\n/)) {
    const trimmed = paragraph.trim();
    if (!trimmed) continue;
    if (trimmed.startsWith('### ')) {
      blocks.push({ type: 'heading', text: trimmed.slice(4).trim() });
      continue;
    }
    let pending: string[] = [];
    const flush = () => {
      if (pending.length) blocks.push({ type: 'paragraph', text: pending.join('\n') });
      pending = [];
    };
    for (const line of trimmed.split('\n')) {
      if (line.startsWith('• ')) {
        flush();
        blocks.push({ type: 'bullet', text: line.slice(2).trim() });
      } else {
        pending.push(line);
      }
    }
    flush();
  }
  return blocks;
}
