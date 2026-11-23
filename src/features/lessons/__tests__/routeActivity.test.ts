import { content } from '../../../data/content';
import {
  currentStop,
  expectedStop,
  initialRouteActivityState,
  tapStop,
} from '../routeActivity';

const activity = content.activities!.heart;

describe('route activity', () => {
  it('starts on the right side of the heart and expects the lungs next', () => {
    expect(currentStop(activity, initialRouteActivityState)).toBe('Right side of the heart');
    expect(expectedStop(activity, initialRouteActivityState)).toBe('Lungs');
  });

  it('a wrong tap records feedback without advancing', () => {
    const next = tapStop(activity, initialRouteActivityState, 'Body');
    expect(next.wrongStop).toBe('Body');
    expect(next.stepIndex).toBe(0);
    expect(next.complete).toBe(false);
  });

  it('walks both routes in source order and completes', () => {
    let state = initialRouteActivityState;
    const taps = ['Lungs', 'Left side of the heart', 'Body', 'Right side of the heart'];
    const routes: number[] = [];
    for (const stop of taps) {
      state = tapStop(activity, state, stop);
      routes.push(state.routeIndex);
      expect(state.wrongStop).toBeNull();
    }
    // after the pulmonary route ends, systemic starts at the left side of the heart
    expect(routes).toEqual([0, 1, 1, 1]);
    expect(state.complete).toBe(true);
    expect(expectedStop(activity, state)).toBeNull();
  });

  it('ignores taps after completion', () => {
    let state = initialRouteActivityState;
    for (const stop of ['Lungs', 'Left side of the heart', 'Body', 'Right side of the heart']) {
      state = tapStop(activity, state, stop);
    }
    expect(tapStop(activity, state, 'Lungs')).toBe(state);
  });
});
