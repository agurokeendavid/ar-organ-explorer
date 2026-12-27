import type { GroupKey } from '../../theme/tokens';
import type { RootStackParamList } from './types';

export type Destination = {
  key: 'home' | GroupKey;
  label: string;
  icon: string;
  /** Screens that highlight this destination. */
  screens: (keyof RootStackParamList)[];
  /** Only on the wide-window rail; the bottom bar keeps five entries (README "Navigation"). */
  railOnly?: boolean;
};

// Games join when they are built (README "App flow").
export const DESTINATIONS: Destination[] = [
  { key: 'home', label: 'Home', icon: 'home', screens: ['Home', 'EditName', 'About'] },
  {
    key: 'lessons',
    label: 'Lessons',
    icon: 'menu-book',
    screens: ['Lessons', 'Lesson', 'Activity'],
  },
  {
    key: 'model',
    label: 'AR & 3D',
    icon: 'view-in-ar',
    screens: ['Viewer', 'ARScan'],
  },
  {
    key: 'videos',
    label: 'Videos',
    icon: 'play-circle',
    screens: ['Videos'],
    railOnly: true,
  },
  { key: 'assess', label: 'Quiz', icon: 'quiz', screens: ['Quiz', 'Results'] },
  {
    key: 'progress',
    label: 'Progress',
    icon: 'insert-chart',
    screens: ['Progress', 'Achievements'],
  },
  {
    key: 'tutor',
    label: 'AI Tutor',
    icon: 'smart-toy',
    screens: ['Tutor'],
    railOnly: true,
  },
];

export function destinationFor(
  screen: string | undefined,
): Destination['key'] | undefined {
  return DESTINATIONS.find(d => (d.screens as string[]).includes(screen ?? ''))
    ?.key;
}
