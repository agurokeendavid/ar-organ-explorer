// The pupil whose progress is being read and written. Set by ProfileProvider; every
// per-pupil repository scopes its SQL with it, so pupils sharing a tablet never mix.

let currentId: number | null = null;

export function setCurrentProfileId(id: number | null): void {
  currentId = id;
}

/** For reads: -1 matches no row, so nothing leaks when no pupil is chosen. */
export function readProfileId(): number {
  return currentId ?? -1;
}

/** For writes: there must be a pupil to write for. */
export function writeProfileId(): number {
  if (currentId === null) {
    throw new Error('No pupil profile is selected');
  }
  return currentId;
}
