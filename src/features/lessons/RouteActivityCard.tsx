import React, { useEffect, useReducer } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Icon } from '../../components/Icon';
import type { RouteActivity } from '../../data/content';
import { colors, radius, spacing, textStyles } from '../../theme/tokens';
import {
  currentStop,
  initialRouteActivityState,
  RouteActivityState,
  tapStop,
} from './routeActivity';

type Props = {
  activity: RouteActivity;
  /** Already finished on an earlier visit (persisted). */
  previouslyCompleted: boolean;
  onComplete: () => void;
};

/**
 * Offline tap-through of the circulation routes. The "diagram" is the set of stops laid out
 * as a loop (lungs on top, the two sides of the heart in the middle, the body below), drawn
 * with plain views so it needs no image asset or network.
 */
export function RouteActivityCard({ activity, previouslyCompleted, onComplete }: Props) {
  const [state, tap] = useReducer(
    (s: RouteActivityState, stop: string) => tapStop(activity, s, stop),
    initialRouteActivityState,
  );

  useEffect(() => {
    if (state.complete) onComplete();
  }, [state.complete, onComplete]);

  const route = activity.routes[state.routeIndex];
  const here = state.complete ? null : currentStop(activity, state);
  const visited = new Set(route.steps.slice(0, state.stepIndex + 1).map(step => step.stop));
  const finishedRoutes = state.complete
    ? activity.routes
    : activity.routes.slice(0, state.routeIndex);

  const [top, left, right, bottom] = layoutStops(activity.stops);

  const renderStop = (stop: string | undefined) => {
    if (!stop) return null;
    const isHere = stop === here;
    const isVisited = !isHere && !state.complete && visited.has(stop);
    const isWrong = stop === state.wrongStop;
    return (
      <Pressable
        key={stop}
        accessibilityRole="button"
        accessibilityLabel={stop}
        accessibilityState={{ selected: isHere, disabled: state.complete }}
        accessibilityHint={isHere ? 'The blood is here' : undefined}
        disabled={state.complete}
        onPress={() => tap(stop)}
        style={({ pressed }) => [
          styles.stop,
          isVisited && styles.stopVisited,
          isWrong && styles.stopWrong,
          isHere && styles.stopHere,
          pressed && !isHere && styles.stopPressed,
        ]}
      >
        <Text
          style={[
            textStyles.labelStrong,
            styles.stopText,
            isHere && styles.stopTextHere,
            isWrong && styles.stopTextWrong,
          ]}
        >
          {stop}
        </Text>
      </Pressable>
    );
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={[textStyles.h3, styles.title]} accessibilityRole="header">
          {activity.title}
        </Text>
        <Text style={[textStyles.bodySm, styles.instructions]}>{activity.instructions}</Text>
        {previouslyCompleted && !state.complete ? (
          <View style={styles.doneRow}>
            <Icon name="check-circle" size={18} color={colors.success.default} />
            <Text style={[textStyles.bodySm, styles.doneText]}>{activity.allDone}</Text>
          </View>
        ) : null}
      </View>

      {finishedRoutes.map(done => (
        <View key={done.name} style={styles.routeDone}>
          <View style={styles.doneRow}>
            <Icon name="check-circle" size={18} color={colors.success.default} />
            <Text style={[textStyles.labelStrong, styles.doneText]}>
              {done.name} · {activity.routeDone}
            </Text>
          </View>
          <Text style={[textStyles.bodySm, styles.stepText]}>
            {done.steps.map(step => step.stop).join(' → ')}
          </Text>
        </View>
      ))}

      {!state.complete ? (
        <View style={styles.routeBlock}>
          <Text style={[textStyles.labelStrong, styles.routeName]}>{route.name}</Text>
          <Text style={[textStyles.bodySm, styles.routeIntro]}>{route.intro}</Text>
        </View>
      ) : null}

      <View style={styles.diagram}>
        <View style={styles.diagramRow}>{renderStop(top)}</View>
        <View style={styles.diagramRow}>
          {renderStop(left)}
          {renderStop(right)}
        </View>
        <View style={styles.diagramRow}>{renderStop(bottom)}</View>
      </View>

      {!state.complete ? (
        <View style={styles.steps}>
          {route.steps.slice(0, state.stepIndex + 1).map((step, index) => (
            <View key={step.stop + index} style={styles.stepRow}>
              <View style={styles.stepNumber}>
                <Text style={[textStyles.metaStrong, styles.stepNumberText]}>{index + 1}</Text>
              </View>
              <View style={styles.stepBody}>
                {step.text.map(line => (
                  <Text key={line} style={[textStyles.bodySm, styles.stepText]}>
                    {line}
                  </Text>
                ))}
              </View>
            </View>
          ))}
        </View>
      ) : null}

      <Text
        accessibilityLiveRegion="polite"
        style={[
          textStyles.bodySm,
          state.complete ? styles.doneText : styles.tryAgain,
          !state.complete && !state.wrongStop && styles.hidden,
        ]}
      >
        {state.complete ? activity.allDone : state.wrongStop ? activity.tryAgain : ''}
      </Text>
    </View>
  );
}

/**
 * Diagram slots: top = lungs, middle = right side of the heart (shown on the left, as in a
 * front view) and left side of the heart, bottom = body. Falls back to content order.
 */
function layoutStops(stops: string[]): (string | undefined)[] {
  const find = (re: RegExp) => stops.find(s => re.test(s));
  const top = find(/lung/i);
  const left = find(/^right side/i);
  const right = find(/^left side/i);
  const bottom = find(/body/i);
  const slots = [top, left, right, bottom];
  if (slots.every(Boolean) && new Set(slots).size === stops.length) return slots;
  return [stops[0], stops[1], stops[2], stops[3]];
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface.default,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing[14],
    gap: spacing[12],
  },
  header: {
    gap: spacing[5],
  },
  title: {
    color: colors.text.primary,
  },
  instructions: {
    color: colors.text.secondary,
  },
  routeBlock: {
    gap: spacing[3],
  },
  routeName: {
    color: colors.primary.default,
  },
  routeIntro: {
    color: colors.text.body,
  },
  diagram: {
    gap: spacing[8],
    padding: spacing[10],
    borderRadius: radius.sm,
    backgroundColor: colors.surface.sunken,
  },
  diagramRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing[8],
  },
  stop: {
    flex: 1,
    maxWidth: 220,
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing[10],
    paddingVertical: spacing[8],
    borderRadius: radius.sm,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.surface.default,
  },
  stopPressed: {
    backgroundColor: colors.surface.sunkenAlt,
  },
  stopVisited: {
    borderColor: colors.primary.default,
    backgroundColor: colors.primary.tint,
  },
  stopHere: {
    borderColor: colors.primary.default,
    backgroundColor: colors.primary.default,
  },
  stopWrong: {
    borderColor: colors.error.default,
    backgroundColor: colors.error.bg,
  },
  stopText: {
    color: colors.text.primary,
    textAlign: 'center',
  },
  stopTextHere: {
    color: colors.text.onDark,
  },
  stopTextWrong: {
    color: colors.error.default,
  },
  steps: {
    gap: spacing[8],
  },
  stepRow: {
    flexDirection: 'row',
    gap: spacing[10],
  },
  stepNumber: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary.tint,
  },
  stepNumberText: {
    color: colors.primary.default,
  },
  stepBody: {
    flex: 1,
    gap: spacing[3],
  },
  stepText: {
    color: colors.text.body,
  },
  routeDone: {
    gap: spacing[3],
  },
  doneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[6],
  },
  doneText: {
    flexShrink: 1,
    color: colors.success.default,
  },
  tryAgain: {
    color: colors.error.default,
  },
  hidden: {
    display: 'none',
  },
});
