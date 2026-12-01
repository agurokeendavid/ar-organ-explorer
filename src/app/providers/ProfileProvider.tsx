import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import { setCurrentProfileId } from '../../data/currentProfile';
import {
  createProfile,
  deleteProfile,
  getProfiles,
  Profile,
  renameProfile,
} from '../../data/repositories/profiles';

type ProfileContextValue = {
  profiles: Profile[];
  /** The pupil using the app, or null on the Get started / Who is learning? screens. */
  current: Profile | null;
  select: (id: number) => void;
  /** Back to "Who is learning?". Progress is already saved. */
  leave: () => void;
  create: (name: string) => void;
  rename: (name: string) => void;
  remove: () => void;
};

const ProfileContext = createContext<ProfileContextValue | undefined>(
  undefined,
);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profiles, setProfiles] = useState<Profile[]>(getProfiles);
  const [currentId, setCurrentId] = useState<number | null>(null);

  const select = useCallback((id: number | null) => {
    // Set before rendering, so the first reads of the next screen are already scoped.
    setCurrentProfileId(id);
    setCurrentId(id);
  }, []);

  const leave = useCallback(() => select(null), [select]);

  const create = useCallback(
    (name: string) => {
      const profile = createProfile(name);
      setProfiles(getProfiles());
      select(profile.id);
    },
    [select],
  );

  const rename = useCallback(
    (name: string) => {
      if (currentId === null) return;
      renameProfile(currentId, name);
      setProfiles(getProfiles());
    },
    [currentId],
  );

  const remove = useCallback(() => {
    if (currentId === null) return;
    deleteProfile(currentId);
    setProfiles(getProfiles());
    select(null);
  }, [currentId, select]);

  const value = useMemo<ProfileContextValue>(
    () => ({
      profiles,
      current: profiles.find(profile => profile.id === currentId) ?? null,
      select,
      leave,
      create,
      rename,
      remove,
    }),
    [profiles, currentId, select, leave, create, rename, remove],
  );

  return (
    <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
  );
}

export function useProfiles(): ProfileContextValue {
  const ctx = useContext(ProfileContext);
  if (!ctx) {
    throw new Error('useProfiles must be used within a ProfileProvider');
  }
  return ctx;
}
