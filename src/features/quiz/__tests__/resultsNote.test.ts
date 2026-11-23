import { getQuestions } from '../../../data/content';
import { getResultsNote } from '../resultsNote';

const questions = getQuestions('heart');
const correct = questions.map(q => q.answer);
const wrong = (q: { answer: number }) => (q.answer + 1) % 4;

describe('getResultsNote', () => {
  it('praises 5/5 and 4/5 using the system name', () => {
    expect(getResultsNote('Circulatory system', questions, correct)).toBe(
      'Strong work on the circulatory system.',
    );
    const fourOfFive = [...correct];
    fourOfFive[0] = wrong(questions[0]);
    expect(getResultsNote('Circulatory system', questions, fourOfFive)).toMatch(/^Strong work/);
  });

  it('points at the sections behind the missed questions', () => {
    const answers = questions.map(q => wrong(q));
    // C1 items draw on sections 2, 3 and 4 (1-based).
    expect(getResultsNote('Circulatory system', questions, answers)).toBe(
      'Worth another look at sections 2, 3 and 4.',
    );
  });

  it('treats unanswered questions as missed', () => {
    const answers = [...correct.slice(0, 3), null, null];
    expect(getResultsNote('Circulatory system', questions, answers)).toBe(
      'Worth another look at sections 3 and 4.',
    );
  });
});
