import { parseLessonBody } from '../parseLessonBody';

describe('parseLessonBody', () => {
  it('splits paragraphs, headings and bullets without changing text', () => {
    const body = 'Intro text.\n\n### A. The Heart\n\nLead line:\n• One – first.\n• Two.\n\nOutro.';
    expect(parseLessonBody(body)).toEqual([
      { type: 'paragraph', text: 'Intro text.' },
      { type: 'heading', text: 'A. The Heart' },
      { type: 'paragraph', text: 'Lead line:' },
      { type: 'bullet', text: 'One – first.' },
      { type: 'bullet', text: 'Two.' },
      { type: 'paragraph', text: 'Outro.' },
    ]);
  });

  it('ignores empty input', () => {
    expect(parseLessonBody('')).toEqual([]);
  });
});
