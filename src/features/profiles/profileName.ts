export const MAX_NAME_LENGTH = 20;

/** Trims and collapses spaces. Length counts characters, so "ñ" and emoji count once. */
export function cleanName(input: string): string {
  const collapsed = input.trim().replace(/\s+/g, ' ');
  return Array.from(collapsed).slice(0, MAX_NAME_LENGTH).join('').trim();
}

export type NameProblem = 'empty' | 'taken';

export const NAME_MESSAGES: Record<NameProblem, string> = {
  empty: 'Type your name or nickname first.',
  taken: 'That name is already used. Add a letter or a number.',
};

export function checkName(
  input: string,
  otherNames: readonly string[],
): NameProblem | null {
  const name = cleanName(input);
  if (!name) return 'empty';
  const key = name.toLocaleLowerCase();
  return otherNames.some(other => other.toLocaleLowerCase() === key)
    ? 'taken'
    : null;
}

/** Name for a pupil who skips: "Explorer 1", or the next free number. */
export function nextExplorerName(names: readonly string[]): string {
  let n = 1;
  while (checkName(`Explorer ${n}`, names) === 'taken') n += 1;
  return `Explorer ${n}`;
}

export function nameInitial(name: string): string {
  return (Array.from(name)[0] ?? '?').toLocaleUpperCase();
}
