import { pickContinueOrgan } from '../organProgress';

const entry = (id: string, ratio: number) => ({ organ: { id }, ratio });

describe('pickContinueOrgan', () => {
  it('keeps the active topic while it is unfinished', () => {
    const list = [entry('heart', 0.5), entry('lungs', 0)];
    expect(pickContinueOrgan(list, 'heart')?.organ.id).toBe('heart');
    expect(pickContinueOrgan(list, 'lungs')?.organ.id).toBe('lungs');
  });

  it('moves on to the first unfinished topic when the active one is done', () => {
    expect(pickContinueOrgan([entry('heart', 1), entry('lungs', 0.25)], 'heart')?.organ.id).toBe(
      'lungs',
    );
  });

  it('stays on the active topic when everything is done', () => {
    expect(pickContinueOrgan([entry('heart', 1), entry('lungs', 1)], 'lungs')?.organ.id).toBe(
      'lungs',
    );
  });

  it('falls back to the first topic when the active one is not published', () => {
    expect(pickContinueOrgan([entry('heart', 0)], 'brain')?.organ.id).toBe('heart');
    expect(pickContinueOrgan([], 'heart')).toBeUndefined();
  });
});
