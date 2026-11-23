// State machine for the tap-through route activity (content.activities[organId]).
// The pupil starts at the first stop of each route and taps the stop the blood goes to next.
// A wrong tap only shows feedback; a right tap reveals that step's source text.

import type { RouteActivity } from '../../data/content';

export type RouteActivityState = {
  routeIndex: number;
  /** Index of the last revealed step in the current route. */
  stepIndex: number;
  /** The stop just tapped wrongly, cleared on the next correct tap. */
  wrongStop: string | null;
  complete: boolean;
};

export const initialRouteActivityState: RouteActivityState = {
  routeIndex: 0,
  stepIndex: 0,
  wrongStop: null,
  complete: false,
};

/** The stop the pupil should tap next, or null when the activity is complete. */
export function expectedStop(activity: RouteActivity, state: RouteActivityState): string | null {
  if (state.complete) return null;
  const route = activity.routes[state.routeIndex];
  return route?.steps[state.stepIndex + 1]?.stop ?? null;
}

/** Current position of the blood, i.e. the stop of the last revealed step. */
export function currentStop(activity: RouteActivity, state: RouteActivityState): string | null {
  const route = activity.routes[state.routeIndex];
  return route?.steps[state.stepIndex]?.stop ?? null;
}

export function tapStop(
  activity: RouteActivity,
  state: RouteActivityState,
  stop: string,
): RouteActivityState {
  const expected = expectedStop(activity, state);
  if (expected === null) return state;
  if (stop !== expected) return { ...state, wrongStop: stop };

  const route = activity.routes[state.routeIndex];
  const nextStep = state.stepIndex + 1;
  if (nextStep < route.steps.length - 1) {
    return { ...state, stepIndex: nextStep, wrongStop: null };
  }
  // Route finished: move on to the next route, or finish.
  const nextRoute = state.routeIndex + 1;
  if (nextRoute < activity.routes.length) {
    return { routeIndex: nextRoute, stepIndex: 0, wrongStop: null, complete: false };
  }
  return { ...state, stepIndex: nextStep, wrongStop: null, complete: true };
}
