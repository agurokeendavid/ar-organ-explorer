import { TextStyle } from 'react-native';

export const fontFamily = {
  displayExtraBold: 'BricolageGrotesque-ExtraBold',
  displayBold: 'BricolageGrotesque-Bold',
  bodyRegular: 'SourceSans3-Regular',
  bodySemiBold: 'SourceSans3-SemiBold',
  bodyBold: 'SourceSans3-Bold',
} as const;

export type TextStyleName =
  | 'display'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'question'
  | 'score'
  | 'read'
  | 'body'
  | 'bodyStrong'
  | 'small'
  | 'smallStrong'
  | 'button'
  | 'nav'
  | 'credit';

export type TextStyles = Record<TextStyleName, TextStyle>;

function style(family: string, fontSize: number, ratio: number): TextStyle {
  return {
    fontFamily: family,
    fontSize,
    lineHeight: Math.round(fontSize * ratio),
  };
}

const f = fontFamily;

/** Phone sizes (window narrower than the tablet breakpoint). */
export const phoneText: TextStyles = {
  display: style(f.displayExtraBold, 34, 1.12),
  h1: style(f.displayExtraBold, 25, 1.2),
  h2: style(f.displayExtraBold, 24, 1.2),
  h3: style(f.displayBold, 18.5, 1.25),
  question: style(f.displayBold, 19.5, 1.3),
  score: style(f.displayExtraBold, 44, 1.1),
  read: style(f.bodyRegular, 17, 1.55),
  body: style(f.bodyRegular, 16.5, 1.45),
  bodyStrong: style(f.bodyBold, 16.5, 1.3),
  small: style(f.bodyRegular, 14.5, 1.4),
  smallStrong: style(f.bodyBold, 14.5, 1.3),
  button: style(f.bodyBold, 18, 1.25),
  nav: style(f.bodyBold, 13, 1.25),
  credit: style(f.bodyRegular, 12, 1.35),
};

/** Narrow phones (about 360 dp): headings shrink most, reading text hardly at all. */
export const compactText: TextStyles = {
  display: style(f.displayExtraBold, 30, 1.12),
  h1: style(f.displayExtraBold, 22, 1.2),
  h2: style(f.displayExtraBold, 21, 1.2),
  h3: style(f.displayBold, 17.5, 1.25),
  question: style(f.displayBold, 18, 1.3),
  score: style(f.displayExtraBold, 40, 1.1),
  read: style(f.bodyRegular, 16.5, 1.5),
  body: style(f.bodyRegular, 16, 1.4),
  bodyStrong: style(f.bodyBold, 15.5, 1.3),
  small: style(f.bodyRegular, 14, 1.4),
  smallStrong: style(f.bodyBold, 14, 1.3),
  button: style(f.bodyBold, 17, 1.25),
  nav: style(f.bodyBold, 12, 1.25),
  credit: style(f.bodyRegular, 12, 1.35),
};

/** Tablet sizes, readable at arm's length. */
export const tabletText: TextStyles = {
  display: style(f.displayExtraBold, 50, 1.1),
  h1: style(f.displayExtraBold, 33, 1.18),
  h2: style(f.displayExtraBold, 29, 1.18),
  h3: style(f.displayBold, 21, 1.25),
  question: style(f.displayBold, 25, 1.3),
  score: style(f.displayExtraBold, 52, 1.1),
  read: style(f.bodyRegular, 20, 1.55),
  body: style(f.bodyRegular, 18, 1.45),
  bodyStrong: style(f.bodyBold, 18, 1.3),
  small: style(f.bodyRegular, 16, 1.4),
  smallStrong: style(f.bodyBold, 16, 1.3),
  button: style(f.bodyBold, 20, 1.25),
  nav: style(f.bodyBold, 15, 1.25),
  credit: style(f.bodyRegular, 13, 1.35),
};
