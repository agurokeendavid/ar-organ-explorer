import { getActivityForOrgan } from '../../../data/content';
import { initialRouteActivityState, tapStop } from '../routeActivity';
import { assignSlots, travelledVessels } from '../routeMapLayout';

const activity = getActivityForOrgan('heart')!;

describe('circulation map', () => {
  it('places the stops as in a front view', () => {
    const slots = assignSlots(activity.stops);
    expect(slots.get('Lungs')).toBe('top');
    expect(slots.get('Right side of the heart')).toBe('left');
    expect(slots.get('Left side of the heart')).toBe('right');
    expect(slots.get('Body')).toBe('bottom');
  });

  it('falls back to content order for unknown stops', () => {
    expect([...assignSlots(['A', 'B', 'C', 'D']).values()]).toEqual([
      'top',
      'left',
      'right',
      'bottom',
    ]);
  });

  it('fills the vessels in the order the blood travels', () => {
    let state = initialRouteActivityState;
    expect([...travelledVessels(activity, state)]).toEqual([]);
    const seen: string[][] = [];
    for (const stop of [
      'Lungs',
      'Left side of the heart',
      'Body',
      'Right side of the heart',
    ]) {
      state = tapStop(activity, state, stop);
      seen.push([...travelledVessels(activity, state)]);
    }
    expect(seen).toEqual([
      ['topLeft'],
      ['topLeft', 'topRight'],
      ['topLeft', 'topRight', 'bottomRight'],
      ['topLeft', 'topRight', 'bottomRight', 'bottomLeft'],
    ]);
    expect(state.complete).toBe(true);
  });

  it('does not move on a wrong tap', () => {
    const state = tapStop(activity, initialRouteActivityState, 'Body');
    expect([...travelledVessels(activity, state)]).toEqual([]);
  });
});
