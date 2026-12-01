// Layout and progress of the circulation map (no React), so it can be tested.
//
// Slots: top = lungs, left = right side of the heart (a front view mirrors it), right = left
// side of the heart, bottom = body. The colours follow the content: the right side of the heart
// carries oxygen-poor blood to the lungs, the left side carries oxygen-rich blood to the body.

import type { RouteActivity } from '../../data/content';
import { RouteActivityState } from './routeActivity';

export type Slot = 'top' | 'left' | 'right' | 'bottom';
export type Vessel = 'topLeft' | 'topRight' | 'bottomRight' | 'bottomLeft';

/** Centre of each stop, in percent of the map. */
export const SLOT_POSITION: Record<Slot, { x: number; y: number }> = {
  top: { x: 50, y: 24 },
  left: { x: 25, y: 54 },
  right: { x: 75, y: 54 },
  bottom: { x: 50, y: 85 },
};

/** Which vessel joins two neighbouring stops, in the direction blood flows. */
const VESSEL_BETWEEN: Record<string, Vessel> = {
  'left>top': 'topLeft',
  'top>right': 'topRight',
  'right>bottom': 'bottomRight',
  'bottom>left': 'bottomLeft',
};

/** Blood leaving a slot. */
export const SLOT_BLOOD: Record<Slot, 'rich' | 'poor'> = {
  left: 'poor',
  top: 'rich',
  right: 'rich',
  bottom: 'poor',
};

export const VESSEL_BLOOD: Record<Vessel, 'rich' | 'poor'> = {
  topLeft: 'poor',
  topRight: 'rich',
  bottomRight: 'rich',
  bottomLeft: 'poor',
};

/** Assigns every stop to a slot. Falls back to content order for unknown stop names. */
export function assignSlots(stops: readonly string[]): Map<string, Slot> {
  const find = (re: RegExp) => stops.find(stop => re.test(stop));
  const named = [
    find(/lung/i),
    find(/^right side/i),
    find(/^left side/i),
    find(/body/i),
  ];
  const complete = named.every(Boolean) && new Set(named).size === stops.length;
  const ordered = complete ? (named as string[]) : stops.slice(0, 4);
  const slots: Slot[] = ['top', 'left', 'right', 'bottom'];
  return new Map(ordered.map((stop, index) => [stop, slots[index]]));
}

/** Vessels the blood has already travelled along. */
export function travelledVessels(
  activity: RouteActivity,
  state: RouteActivityState,
): Set<Vessel> {
  const slots = assignSlots(activity.stops);
  const done = new Set<Vessel>();
  activity.routes.forEach((route, routeIndex) => {
    const reached =
      state.complete || routeIndex < state.routeIndex
        ? route.steps.length - 1
        : routeIndex === state.routeIndex
        ? state.stepIndex
        : 0;
    for (let step = 1; step <= reached; step++) {
      const from = slots.get(route.steps[step - 1].stop);
      const to = slots.get(route.steps[step].stop);
      const vessel = VESSEL_BETWEEN[`${from}>${to}`];
      if (vessel) done.add(vessel);
    }
  });
  return done;
}
