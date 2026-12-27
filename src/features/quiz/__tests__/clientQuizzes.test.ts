import { getPublishedOrgans, getQuestions, getSections } from '../../../data/content';

const item = (organId: string, n: number) => getQuestions(organId)[n - 1];

describe("the client's 20-question quizzes (2026-12-27)", () => {
  it.each(getPublishedOrgans().map(o => o.id))('%s has 20 complete questions in the source order', id => {
    const questions = getQuestions(id);
    expect(questions).toHaveLength(20);
    expect(new Set(questions.map(q => q.q)).size).toBe(20);
    questions.forEach((q, i) => {
      expect(q.source).toMatch(new RegExp(` item ${i + 1}$`));
      expect(new Set(q.options).size).toBe(4);
      expect(q.options[q.answer]).toBeDefined();
      expect(q.feedback).toHaveLength(4);
      expect(q.why).toBe(q.feedback![q.answer]);
      [q.q, ...q.options, ...q.feedback!].forEach(t => {
        expect(t).toBe(t.trim());
        expect(t).not.toMatch(/\s{2}|^[A-D]\. |^-?(Correct|Incorrect)\b/);
      });
      q.feedback!.forEach(f => expect(f).toMatch(/[.!?]$/));
      expect(getSections(id)[q.section!]).toBeDefined();
    });
  });

  it('has the corrections the owner approved', () => {
    expect(item('lungs', 7).options).toEqual(['Alveoli', 'Bronchi', 'Capillaries', 'Nasal cavities']);
    expect(item('lungs', 7).feedback![2]).toMatch(/^Capillaries are/);
    expect(item('muscular', 4).options[3]).toBe('Biceps muscle');
    expect(item('muscular', 5).options[1]).toBe('Biceps muscle');
    expect(item('muscular', 5).feedback![1]).toMatch(/bend the elbow/);
    expect(item('muscular', 5).feedback![2]).toMatch(/pumping blood/);
    expect(item('muscular', 13).feedback![3]).toMatch(/produced by contracting muscles\.$/);
    expect(item('skeleton', 12).options.slice(0, 2)).toEqual(['Ligament', 'Cartilage']);
    expect(item('skeleton', 12).feedback![0]).toMatch(/^Ligaments/);
    expect(item('skeleton', 12).feedback![1]).toMatch(/^Cartilage/);
    expect(item('heart', 15).feedback![0]).toMatch(/pulmonary circulation, not systemic/);
    expect(item('heart', 12).feedback![1]).toMatch(/right side of the heart, not the left/);
  });
});
