import { getQuestions } from '../../../data/content';
import { getResultsNote } from '../resultsNote';

const questions = getQuestions('heart');
const correct = questions.map(q => q.answer);
const wrong = (q: { answer: number }) => (q.answer + 1) % 4;

describe('getResultsNote', () => {
  it('praises 20/20 and 16/20 using the system name, but not 15/20', () => {
    expect(getResultsNote('Circulatory system', questions, correct)).toBe(
      'Strong work on the circulatory system.',
    );
    const missFirst = (n: number) =>
      questions.map((q, i) => (i < n ? wrong(q) : q.answer));
    expect(getResultsNote('Circulatory system', questions, missFirst(4))).toMatch(/^Strong work/);
    expect(getResultsNote('Circulatory system', questions, missFirst(5))).toMatch(/^Worth another/);
  });

  it('points at the sections behind the missed questions', () => {
    const answers = questions.map(q => wrong(q));
    expect(getResultsNote('Circulatory system', questions, answers)).toBe(
      'Worth another look at sections 1, 2, 3 and 4.',
    );
  });

  it('treats unanswered questions as missed', () => {
    // Items 9–13 come from section 3 and item 18 from section 4.
    const answers = correct.map((a, i) => ((i >= 8 && i <= 12) || i === 17 ? null : a));
    expect(getResultsNote('Circulatory system', questions, answers)).toBe(
      'Worth another look at sections 3 and 4.',
    );
  });
});
