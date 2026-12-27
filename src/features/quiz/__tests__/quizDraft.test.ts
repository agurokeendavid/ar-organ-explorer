import type { Question } from '../../../data/content';
import { resumeQuiz } from '../quizDraft';

const question = (answer: number) =>
  ({ q: `q${answer}`, options: ['a', 'b', 'c', 'd'], answer, why: '' } as Question);
const questions = [question(0), question(1), question(2)];
const draft = (answers: string, question_set = 'heart:v2') => ({ question_set, answers });
const start = { questionIndex: 0, picked: null, checked: false, answers: [] };

describe('resumeQuiz', () => {
  it('starts at the first question without a draft', () => {
    expect(resumeQuiz(undefined, 'heart:v2', questions)).toEqual(start);
  });

  it('continues at the first question not checked yet', () => {
    expect(resumeQuiz(draft('[3,1]'), 'heart:v2', questions)).toEqual({
      questionIndex: 2,
      picked: null,
      checked: false,
      answers: [3, 1],
    });
  });

  it('shows the last question checked when only the results are left', () => {
    expect(resumeQuiz(draft('[3,1,2]'), 'heart:v2', questions)).toEqual({
      questionIndex: 2,
      picked: 2,
      checked: true,
      answers: [3, 1, 2],
    });
  });

  it.each([
    ['another question set', draft('[3,1]', 'heart:c1')],
    ['too many answers', draft('[0,0,0,0]')],
    ['an option that does not exist', draft('[4]')],
    ['no answers', draft('[]')],
    ['broken data', draft('[1,')],
  ])('ignores a draft with %s', (_, bad) => {
    expect(resumeQuiz(bad, 'heart:v2', questions)).toEqual(start);
  });
});
