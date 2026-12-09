import { breakpoints } from './tokens';

export type Layout = {
  width: number;
  height: number;
  /** Tablet type sizes and gutters. */
  tablet: boolean;
  /** Side rail and two-pane screens. */
  wide: boolean;
  /** Cards beside each other on Home. */
  twoColumns: boolean;
  /** Model beside its text: any landscape window, even a phone or very large text. */
  sideBySide: boolean;
  /** Landscape window too short for the rail (a phone on its side): compact header and bar. */
  short: boolean;
};

/**
 * Layout from the window size. Widths are divided by the font scale, so large text moves to the
 * roomier layout before words start to break.
 */
export function getLayout(
  width: number,
  height: number,
  fontScale: number = 1,
): Layout {
  const scale = Math.max(1, fontScale);
  const room = width / scale;
  const wide = room >= breakpoints.wide && height >= breakpoints.wideMinHeight;
  return {
    width,
    height,
    tablet: wide || Math.min(width, height) / scale >= breakpoints.tablet,
    wide,
    twoColumns: room >= breakpoints.twoColumns,
    sideBySide: wide || (width > height && width >= breakpoints.tablet),
    short: !wide && width > height && height < breakpoints.wideMinHeight,
  };
}
