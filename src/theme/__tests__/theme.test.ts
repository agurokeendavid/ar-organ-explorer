import { getLayout } from '../layout';
import { darkColors, lightColors, ThemeColors } from '../tokens';

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map(i => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

describe.each<[string, ThemeColors]>([
  ['light', lightColors],
  ['dark', darkColors],
])('%s colours', (_name, c) => {
  const pairs: [string, string, string][] = [
    ['text on background', c.text.primary, c.bg],
    ['body on surface', c.text.body, c.surface],
    ['body on note', c.text.body, c.note],
    ['muted on background', c.text.muted, c.bg],
    ['muted on disabled button', c.text.muted, c.track],
    ['muted on stage', c.text.muted, c.stage.outer],
    ['link on surface', c.link, c.surface],
    ['link on background', c.link, c.bg],
    ['link on selected', c.link, c.selected],
    ['primary button', c.primary.on, c.primary.solid],
    ['accent button', c.accent.on, c.accent.solid],
    ['organ', c.organ.on, c.organ.solid],
    ['success text', c.success.solid, c.success.bg],
    ['success on surface', c.success.solid, c.surface],
    ['success mark', c.success.on, c.success.solid],
    ['error text', c.error.solid, c.error.bg],
    ['error on background', c.error.solid, c.bg],
    ['error mark', c.error.on, c.error.solid],
    ['board', c.board.on, c.board.bg],
    ...Object.entries(c.groups).flatMap(
      ([key, g]): [string, string, string][] => [
        [`${key} on solid`, g.on, g.solid],
        [`${key} ink on surface`, g.ink, c.surface],
      ],
    ),
  ];

  it.each(pairs)('%s reads at 4.5:1 or better', (_label, fg, bg) => {
    expect(contrast(fg, bg)).toBeGreaterThanOrEqual(4.5);
  });
});

describe('getLayout', () => {
  it.each([
    ['phone', 412, 892, false, false],
    ['phone landscape', 892, 412, false, false],
    ['small phone', 360, 640, false, false],
    ['tablet landscape 1280×800', 1280, 800, true, true],
    ['tablet portrait 800×1280', 800, 1280, true, false],
    ['1920×1200 px at 320 dpi, landscape', 960, 600, true, true],
    ['1920×1200 px at 320 dpi, portrait', 600, 960, true, false],
  ])('%s', (_name, width, height, tablet, wide) => {
    expect(getLayout(width, height)).toMatchObject({ tablet, wide });
  });

  it('gives large text more room', () => {
    expect(getLayout(960, 600, 1.3)).toMatchObject({ wide: false });
    expect(getLayout(1280, 800, 1.3)).toMatchObject({ wide: true });
    expect(getLayout(600, 960, 1.3)).toMatchObject({
      tablet: false,
      twoColumns: false,
    });
  });

  it.each([
    ['Huawei P30 lite, 1080×2312 px at 480 dpi', 360, 770, true],
    ['vivo V50 Lite, 1080×2392 px at 480 dpi', 360, 797, true],
    ['412 dp phone', 412, 892, false],
    ['360 dp phone on its side', 770, 360, false],
    ['600 dp tablet', 600, 960, false],
  ])('compact: %s', (_name, width, height, compact) => {
    expect(getLayout(width, height)).toMatchObject({ compact });
  });

  it('marks only short landscape windows as short', () => {
    expect(getLayout(892, 412)).toMatchObject({ short: true });
    expect(getLayout(412, 892)).toMatchObject({ short: false });
    expect(getLayout(1280, 800)).toMatchObject({ short: false });
    expect(getLayout(960, 600, 1.3)).toMatchObject({ short: false });
  });
});
