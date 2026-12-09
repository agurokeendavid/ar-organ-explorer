import React, { useEffect, useReducer } from 'react';
import { PixelRatio, StyleSheet, Text, View } from 'react-native';
import { RootStackScreenProps } from '../../app/navigation/types';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { Confetti, Pop } from '../../components/Motion';
import { Robot } from '../../components/Robot';
import { Screen } from '../../components/Screen';
import { getActivity, RouteActivity } from '../../data/content';
import {
  isActivityComplete,
  markActivityComplete,
} from '../../data/repositories/activityProgress';
import { evaluateAndPersistBadges } from '../../data/repositories/badges';
import {
  initialRouteActivityState,
  RouteActivityState,
  tapStop,
} from '../../features/lessons/routeActivity';
import { RouteMap } from '../../features/lessons/RouteMap';
import { maxWidth, radius, spacing } from '../../theme/tokens';
import { themed, useUi } from '../../theme/ui';

export function ActivityScreen({
  route,
  navigation,
}: RootStackScreenProps<'Activity'>) {
  const { organId, activityId } = route.params;
  const activity = getActivity(organId, activityId);
  if (!activity) return null;
  return (
    <RouteActivityView
      organId={organId}
      activity={activity}
      onBack={navigation.goBack}
    />
  );
}

function RouteActivityView({
  organId,
  activity,
  onBack,
}: {
  organId: string;
  activity: RouteActivity;
  onBack: () => void;
}) {
  const { colors, text, layout } = useUi();
  const styles = useStyles();
  const [state, tap] = useReducer(
    (s: RouteActivityState, stop: string) => tapStop(activity, s, stop),
    initialRouteActivityState,
  );
  const [doneBefore] = React.useState(() =>
    isActivityComplete(organId, activity.id),
  );

  useEffect(() => {
    if (state.complete) {
      markActivityComplete(organId, activity.id);
      evaluateAndPersistBadges();
    }
  }, [state.complete, organId, activity.id]);

  const route = activity.routes[state.routeIndex];
  const finished = state.complete
    ? activity.routes
    : activity.routes.slice(0, state.routeIndex);
  const mapHeight =
    (layout.wide ? 470 : layout.tablet ? 540 : 390) *
    Math.min(1.3, PixelRatio.getFontScale());

  const message = state.complete
    ? activity.allDone
    : state.wrongStop
    ? activity.tryAgain
    : activity.instructions;
  const messageColor = state.complete
    ? colors.success.solid
    : state.wrongStop
    ? colors.error.solid
    : colors.link;

  return (
    <Screen title={activity.title} group="assess" onBack={onBack}>
      <View style={styles.panes}>
        <View style={styles.mapPane}>
          <RouteMap
            activity={activity}
            state={state}
            height={mapHeight}
            onTap={tap}
          />
          {state.complete ? <Confetti /> : null}
        </View>

        <View style={styles.words}>
          <View style={styles.messageRow}>
            <Robot
              size={layout.tablet ? 84 : 66}
              mood={
                state.complete ? 'glad' : state.wrongStop ? 'think' : 'happy'
              }
            />
            <View style={[styles.message, { borderColor: messageColor }]}>
              <Text
                accessibilityLiveRegion="polite"
                style={[text.bodyStrong, { color: messageColor }]}
              >
                {message}
              </Text>
            </View>
          </View>

          {doneBefore && !state.complete ? (
            <DoneRow label={activity.allDone} />
          ) : null}

          {finished.map(done => (
            <View key={done.name} style={styles.finished}>
              <DoneRow label={`${done.name} · ${activity.routeDone}`} />
              <Text style={[text.small, { color: colors.text.body }]}>
                {done.steps.map(step => step.stop).join(' → ')}
              </Text>
            </View>
          ))}

          {state.complete ? (
            <Button label="Done" onPress={onBack} />
          ) : (
            <>
              <Text
                style={[text.h3, { color: colors.text.primary }]}
                accessibilityRole="header"
              >
                {route.name}
              </Text>
              <Text style={[text.body, { color: colors.text.body }]}>
                {route.intro}
              </Text>
              {route.steps.slice(0, state.stepIndex + 1).map((step, index) => (
                <Pop key={`${route.name}-${index}`} style={styles.step}>
                  <View style={styles.number}>
                    <Text
                      style={[
                        text.smallStrong,
                        { color: colors.groups.assess.on },
                      ]}
                    >
                      {index + 1}
                    </Text>
                  </View>
                  <View style={styles.stepText}>
                    {step.text.map(line => (
                      <Text
                        key={line}
                        style={[text.body, { color: colors.text.body }]}
                      >
                        {line}
                      </Text>
                    ))}
                  </View>
                </Pop>
              ))}
            </>
          )}
        </View>
      </View>
    </Screen>
  );
}

function DoneRow({ label }: { label: string }) {
  const { colors, text } = useUi();
  const styles = useStyles();
  return (
    <View style={styles.doneRow}>
      <Icon name="check-circle" size={22} color={colors.success.solid} />
      <Text
        style={[
          text.bodyStrong,
          styles.doneText,
          { color: colors.success.solid },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const useStyles = themed(({ colors, layout }) =>
  StyleSheet.create({
    panes: {
      flexDirection: layout.wide ? 'row' : 'column',
      gap: spacing[20],
    },
    mapPane: { width: layout.wide ? '48%' : '100%' },
    words: {
      flex: layout.wide ? 1 : undefined,
      maxWidth: layout.wide ? maxWidth.reading : undefined,
      gap: spacing[12],
    },
    messageRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing[10],
    },
    message: {
      flex: 1,
      paddingHorizontal: spacing[14],
      paddingVertical: spacing[12],
      borderWidth: 2.5,
      borderRadius: radius.button,
      backgroundColor: colors.surface,
    },
    finished: { gap: spacing[4] },
    doneRow: { flexDirection: 'row', alignItems: 'center', gap: spacing[8] },
    doneText: { flexShrink: 1 },
    step: {
      flexDirection: 'row',
      gap: spacing[12],
      padding: spacing[14],
      borderRadius: radius.sm,
      backgroundColor: colors.note,
    },
    number: {
      width: 28,
      height: 28,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radius.pill,
      backgroundColor: colors.groups.assess.solid,
    },
    stepText: { flex: 1, gap: spacing[4] },
  }),
);
