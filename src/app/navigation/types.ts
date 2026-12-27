import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { OrganId } from '../../data/content';

export type RootStackParamList = {
  // No pupil chosen yet
  Welcome: undefined;
  Who: undefined;
  NewName: undefined;
  // With a pupil
  Home: undefined;
  Lessons: undefined;
  Lesson: { organId: OrganId; sectionIndex?: number };
  Activity: { organId: OrganId; activityId: string };
  ARScan: { organId: OrganId };
  Viewer: { organId: OrganId; partName?: string; view?: string };
  Quiz: { organId: OrganId };
  Results: {
    organId: OrganId;
    answers: (number | null)[];
    newBadgeKeys: string[];
  };
  Progress: undefined;
  Achievements: undefined;
  EditName: undefined;
  Tutor: undefined;
  Videos: { organId?: OrganId } | undefined;
  About: undefined;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;
