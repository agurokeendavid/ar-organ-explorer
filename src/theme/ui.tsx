import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import { useWindowDimensions } from 'react-native';
import { getSetting, setSetting } from '../data/repositories/settings';
import { getLayout, Layout } from './layout';
import { darkColors, lightColors, ThemeColors } from './tokens';
import { compactText, phoneText, tabletText, TextStyles } from './typography';

export type Ui = {
  colors: ThemeColors;
  dark: boolean;
  text: TextStyles;
  layout: Layout;
  toggleDark: () => void;
};

const UiContext = createContext<Ui | undefined>(undefined);

/** Light/dark theme (a device setting) plus the window-size layout and type scale. */
export function UiProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(() => getSetting('theme') === 'dark');
  const { width, height, fontScale } = useWindowDimensions();

  const toggleDark = useCallback(() => {
    setSetting('theme', dark ? 'light' : 'dark');
    setDark(!dark);
  }, [dark]);

  const ui = useMemo<Ui>(() => {
    const layout = getLayout(width, height, fontScale);
    return {
      colors: dark ? darkColors : lightColors,
      dark,
      layout,
      text: layout.tablet
        ? tabletText
        : layout.compact
        ? compactText
        : phoneText,
      toggleDark,
    };
  }, [dark, width, height, fontScale, toggleDark]);

  return <UiContext.Provider value={ui}>{children}</UiContext.Provider>;
}

export function useUi(): Ui {
  const ui = useContext(UiContext);
  if (!ui) {
    throw new Error('useUi must be used within a UiProvider');
  }
  return ui;
}

/** Styles that depend on the theme or window size: `const useStyles = themed(ui => StyleSheet.create({…}))`. */
export function themed<T>(factory: (ui: Ui) => T): () => T {
  return function useThemedStyles() {
    const ui = useUi();
    return useMemo(() => factory(ui), [ui]);
  };
}
