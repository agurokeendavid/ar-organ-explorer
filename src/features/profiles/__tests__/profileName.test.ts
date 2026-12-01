import {
  checkName,
  cleanName,
  nameInitial,
  nextExplorerName,
} from '../profileName';

describe('profile names', () => {
  it('trims, collapses spaces and limits to 20 characters', () => {
    expect(cleanName('  Ana   Marie ')).toBe('Ana Marie');
    expect(cleanName('ñ'.repeat(25))).toHaveLength(20);
    expect(cleanName('a'.repeat(19) + ' b')).toBe('a'.repeat(19));
  });

  it('rejects empty names and names already used, ignoring case and spaces', () => {
    expect(checkName('   ', [])).toBe('empty');
    expect(checkName(' ana ', ['Ana'])).toBe('taken');
    expect(checkName('NIÑA', ['Niña'])).toBe('taken');
    expect(checkName('Ana 2', ['Ana'])).toBeNull();
  });

  it('gives skipping pupils the next free Explorer name', () => {
    expect(nextExplorerName([])).toBe('Explorer 1');
    expect(nextExplorerName(['explorer 1', 'Explorer 3'])).toBe('Explorer 2');
  });

  it('uses the first character as the initial', () => {
    expect(nameInitial('ñina')).toBe('Ñ');
    expect(nameInitial('')).toBe('?');
  });
});
