// Generated from docs/01-design-tokens.md. Every colour, radius, spacing and motion value
// comes from here; screens never hold literals. Colours exist as a light and a dark set with
// the same shape — read them through useUi() (src/theme/ui.tsx), never directly in a screen.

export type GroupColors = {
  /** Pale background for icon wells. */
  tint: string;
  /** Text/icon on `tint` or on a surface. */
  ink: string;
  /** Header bands, cards and buttons. */
  solid: string;
  /** Text/icon on `solid`. */
  on: string;
  /** Raised bottom edge of a `solid` shape. */
  edge: string;
};

export type GroupKey =
  | 'lessons'
  | 'model'
  | 'videos'
  | 'assess'
  | 'progress'
  | 'tutor';

export type ThemeColors = {
  bg: string;
  surface: string;
  border: string;
  track: string;
  selected: string;
  text: { primary: string; body: string; muted: string };
  link: string;
  primary: { solid: string; on: string; edge: string };
  accent: { solid: string; on: string; edge: string };
  organ: { solid: string; on: string; edge: string; tint: string };
  success: { solid: string; on: string; bg: string };
  error: { solid: string; on: string; bg: string };
  note: string;
  board: {
    bg: string;
    on: string;
    track: string;
    /** Continue progress fill on the chalkboard. */
    progress: string;
    wood: string;
    woodEdge: string;
  };
  stage: { inner: string; outer: string };
  label: { bg: string; line: string; text: string };
  /** AR chrome drawn straight on the camera image (same in light and dark). */
  camera: { control: string; pill: string; on: string; shadow: string; reticle: string; bg: string };
  star: { fill: string; line: string };
  blood: { rich: string; poor: string };
  groups: Record<GroupKey, GroupColors>;
};

export const lightColors: ThemeColors = {
  bg: '#f3f7ff',
  surface: '#ffffff',
  border: '#dde1ea',
  track: '#e1e5ee',
  selected: '#e7edfd',
  text: { primary: '#23262e', body: '#3d424e', muted: '#5c6270' },
  link: '#2f5fd0',
  primary: { solid: '#2f5fd0', on: '#ffffff', edge: '#1d4199' },
  accent: { solid: '#e8963f', on: '#23262e', edge: '#b4691c' },
  organ: { solid: '#cf3355', on: '#ffffff', edge: '#a8243f', tint: '#fde8ec' },
  success: { solid: '#1f7547', on: '#ffffff', bg: '#e8f5ed' },
  error: { solid: '#b23a26', on: '#ffffff', bg: '#fbece8' },
  note: '#fff4e0',
  board: {
    bg: '#1e5748',
    on: '#ffffff',
    track: 'rgba(255,255,255,0.25)',
    progress: '#5bdc6c',
    wood: '#c98b4a',
    woodEdge: '#94602b',
  },
  stage: { inner: '#ffffff', outer: '#fdeef1' },
  label: {
    bg: 'rgba(255,255,255,0.94)',
    line: 'rgba(35,38,46,0.6)',
    text: '#23262e',
  },
  camera: {
    control: 'rgba(0,0,0,0.35)',
    pill: 'rgba(0,0,0,0.45)',
    on: '#ffffff',
    shadow: 'rgba(0,0,0,0.6)',
    reticle: 'rgba(255,255,255,0.7)',
    bg: '#000000',
  },
  star: { fill: '#ffc83d', line: '#8a5c00' },
  blood: { rich: '#cf3355', poor: '#2f6be0' },
  groups: {
    lessons: {
      tint: '#fff1cc',
      ink: '#7a5200',
      solid: '#ffc83d',
      on: '#3b2a00',
      edge: '#d79a12',
    },
    model: {
      tint: '#ddebff',
      ink: '#1f4fa8',
      solid: '#2f6be0',
      on: '#ffffff',
      edge: '#1c479c',
    },
    videos: {
      tint: '#fde1f1',
      ink: '#9b2470',
      solid: '#c42a80',
      on: '#ffffff',
      edge: '#8a1759',
    },
    assess: {
      tint: '#dff3dd',
      ink: '#226b2c',
      solid: '#27803c',
      on: '#ffffff',
      edge: '#185728',
    },
    progress: {
      tint: '#e9e1fb',
      ink: '#5b35a6',
      solid: '#7547d1',
      on: '#ffffff',
      edge: '#50299f',
    },
    tutor: {
      tint: '#dbf1f7',
      ink: '#0f5f78',
      solid: '#117a96',
      on: '#ffffff',
      edge: '#0a566b',
    },
  },
};

export const darkColors: ThemeColors = {
  bg: '#141924',
  surface: '#1f232c',
  border: '#363c49',
  track: '#363c49',
  selected: '#2a3550',
  text: { primary: '#f1f3f7', body: '#cdd2dd', muted: '#a3aaba' },
  link: '#9db8ff',
  primary: { solid: '#8fb0ff', on: '#0e1422', edge: '#4f6fbf' },
  accent: { solid: '#f0a75c', on: '#14161c', edge: '#a86a28' },
  organ: { solid: '#ff7f98', on: '#2b0d14', edge: '#b34f63', tint: '#3a1e26' },
  success: { solid: '#62d195', on: '#0e2a14', bg: '#15301f' },
  error: { solid: '#ff9a85', on: '#33100a', bg: '#3a1f1a' },
  note: '#38301f',
  board: {
    bg: '#143b31',
    on: '#ffffff',
    track: 'rgba(255,255,255,0.25)',
    progress: '#4fc960',
    wood: '#8a5e33',
    woodEdge: '#5c3d1f',
  },
  stage: { inner: '#33242b', outer: '#2c1d23' },
  label: {
    bg: 'rgba(31,35,44,0.94)',
    line: 'rgba(241,243,247,0.6)',
    text: '#f1f3f7',
  },
  camera: {
    control: 'rgba(0,0,0,0.35)',
    pill: 'rgba(0,0,0,0.45)',
    on: '#ffffff',
    shadow: 'rgba(0,0,0,0.6)',
    reticle: 'rgba(255,255,255,0.7)',
    bg: '#000000',
  },
  star: { fill: '#ffc83d', line: '#8a5c00' },
  blood: { rich: '#ff7f98', poor: '#8db8ff' },
  groups: {
    lessons: {
      tint: '#3a3014',
      ink: '#ffd56b',
      solid: '#f2c14e',
      on: '#2a1f00',
      edge: '#a37d22',
    },
    model: {
      tint: '#1c2d4a',
      ink: '#9cc2ff',
      solid: '#8db8ff',
      on: '#0e1a30',
      edge: '#4e74b3',
    },
    videos: {
      tint: '#40203a',
      ink: '#ff9cd6',
      solid: '#f59ad0',
      on: '#33102a',
      edge: '#a85788',
    },
    assess: {
      tint: '#1b3820',
      ink: '#8fdd98',
      solid: '#8fdd98',
      on: '#0e2a14',
      edge: '#4e9558',
    },
    progress: {
      tint: '#2d2447',
      ink: '#c4a8ff',
      solid: '#c4a8ff',
      on: '#1f1238',
      edge: '#7c62b3',
    },
    tutor: {
      tint: '#153641',
      ink: '#86dcf2',
      solid: '#86dcf2',
      on: '#06252f',
      edge: '#4593a6',
    },
  },
};

export const spacing = {
  2: 2,
  3: 3,
  4: 4,
  6: 6,
  8: 8,
  10: 10,
  12: 12,
  14: 14,
  16: 16,
  18: 18,
  20: 20,
  22: 22,
  24: 24,
  28: 28,
  32: 32,
} as const;

export const radius = {
  xl: 26,
  lg: 24,
  md: 20,
  button: 18,
  sm: 16,
  chip: 14,
  pill: 999,
} as const;

/** Raised bottom edge of chunky buttons and cards. */
export const edge = { button: 5, card: 6, board: 7 } as const;

/** Solid raised edge under a shape. Drawn on Android 9+; older devices just show it flat. */
export function raised(color: string, size: number) {
  return { boxShadow: `0 ${size}px 0 ${color}`, marginBottom: size };
}

/** Window-size breakpoints (dp). `wide` also needs some height, so a phone in landscape
 * keeps the phone layout. */
export const breakpoints = {
  /** Narrower phones (360 dp wide is common on 1080 px screens): smaller type and gutters. */
  compact: 400,
  twoColumns: 700,
  tablet: 600,
  wide: 840,
  wideMinHeight: 480,
} as const;

/** Content never stretches wider than this; reading text is narrower still. */
export const maxWidth = {
  content: 1080,
  reading: 640,
  form: 560,
  list: 760,
} as const;

export const minTouch = 48;

export const motion = {
  pressShift: 3,
  rise: { duration: 260, translateY: 12 },
  pop: { duration: 380 },
  shake: { duration: 60, distance: 7 },
  drop: { duration: 700 },
  robotBob: { duration: 1200, translateY: -4 },
  heartBeat: { scale: 1.05, step: 160, rest: 780 },
  confetti: { duration: 1600, fall: 220 },
  reticle: { duration: 1600, scale: 1.08 },
} as const;
