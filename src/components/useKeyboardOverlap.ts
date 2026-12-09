import { RefObject, useEffect, useState } from 'react';
import { Keyboard } from 'react-native';
import type { HostInstance } from 'react-native';

/**
 * How far the on-screen keyboard covers the bottom of `ref`, in dp. Edge-to-edge Android does
 * not resize the window for the keyboard, so a screen with a text field pads the inside of
 * `ref` by this. Returns 0 when the window does resize, or when the keyboard is hidden.
 */
export function useKeyboardOverlap(
  ref: RefObject<HostInstance | null>,
): number {
  const [overlap, setOverlap] = useState(0);

  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', event => {
      const keyboardTop = event.endCoordinates.screenY;
      ref.current?.measureInWindow((_x, y, _width, height) => {
        setOverlap(Math.max(0, Math.round(y + height - keyboardTop)));
      });
    });
    const hide = Keyboard.addListener('keyboardDidHide', () => setOverlap(0));
    return () => {
      show.remove();
      hide.remove();
    };
  }, [ref]);

  return overlap;
}
