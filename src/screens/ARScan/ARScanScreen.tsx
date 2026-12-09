import React, { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, AppState, StyleSheet, Text, View } from 'react-native';
import { check, openSettings, PERMISSIONS, request } from 'react-native-permissions';
import { RootStackScreenProps } from '../../app/navigation/types';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { Robot } from '../../components/Robot';
import { Screen } from '../../components/Screen';
import { getOrgan } from '../../data/content';
import {
  ArGate,
  gateFromPermission,
  PermissionStatus,
  SUPPORT_RETRIES,
  SUPPORT_RETRY_MS,
} from '../../features/ar/arGate';
import { edge, maxWidth, radius, spacing, raised } from '../../theme/tokens';
import { themed, useUi } from '../../theme/ui';

// AR Scanner (docs/02-screens.md §6). Before the camera opens: ARCore is checked here at AR entry
// (never at app start), then the camera permission. Every way out offers the 3D viewer, and no
// lesson, activity or quiz depends on AR (docs/04-ar-and-3d.md).

const ARCamera = React.lazy(() => import('./ARCamera'));

const CAMERA = PERMISSIONS.ANDROID.CAMERA;

/** The pupil has answered the system prompt in this app run (Android reports "denied" either way). */
let askedThisRun = false;

export function ARScanScreen({ route, navigation }: RootStackScreenProps<'ARScan'>) {
  const { organId } = route.params;
  const organ = getOrgan(organId);
  const [gate, setGate] = useState<ArGate>('checking');
  const [startFailed, setStartFailed] = useState(false);
  const alive = useRef(true);

  const readPermission = useCallback(async () => {
    try {
      const status = (await check(CAMERA)) as PermissionStatus;
      if (alive.current) setGate(gateFromPermission(status, 'check', askedThisRun));
    } catch {
      if (alive.current) setGate('unsupported');
    }
  }, []);

  // ARCore first: there is no point asking for the camera on a tablet that can't do AR.
  useEffect(() => {
    alive.current = true;
    (async () => {
      const { checkArSupport } = await import('../../features/ar/viro');
      for (let attempt = 0; attempt <= SUPPORT_RETRIES; attempt++) {
        const support = await checkArSupport();
        if (!alive.current) return;
        if (support === 'supported') {
          await readPermission();
          return;
        }
        if (support === 'unsupported') break;
        await new Promise(resolve => setTimeout(resolve, SUPPORT_RETRY_MS));
      }
      if (alive.current) setGate('unsupported');
    })().catch(() => {
      if (alive.current) setGate('unsupported');
    });
    return () => {
      alive.current = false;
    };
  }, [readPermission]);

  // Back from Settings: read the permission again.
  useEffect(() => {
    const sub = AppState.addEventListener('change', state => {
      if (state === 'active' && (gate === 'blocked' || gate === 'denied')) readPermission();
    });
    return () => sub.remove();
  }, [gate, readPermission]);

  const askForCamera = async () => {
    try {
      const status = (await request(CAMERA)) as PermissionStatus;
      askedThisRun = true;
      if (alive.current) setGate(gateFromPermission(status, 'request'));
    } catch {
      if (alive.current) setGate('unsupported');
    }
  };

  const openViewer = () => navigation.replace('Viewer', { organId });

  if (gate === 'ready' && !startFailed) {
    return (
      <Suspense fallback={<Checking title={organ?.name} onBack={navigation.goBack} />}>
        <ARCamera
          organId={organId}
          onClose={navigation.goBack}
          onOpenViewer={openViewer}
          onStartFailed={() => setStartFailed(true)}
        />
      </Suspense>
    );
  }

  if (gate === 'checking') {
    return <Checking title={organ?.name} onBack={navigation.goBack} />;
  }

  return (
    <Screen title="AR Scanner" subtitle={organ?.name} group="model" onBack={navigation.goBack} centered>
      {gate === 'explain' ? (
        <GateCard
          icon="photo-camera"
          title="Camera access"
          body="Used only for AR mode. Everything else works without it."
          primary={{ label: 'Allow camera', onPress: askForCamera }}
          secondary={{ label: 'Skip — use without AR', onPress: openViewer }}
        />
      ) : gate === 'denied' ? (
        <GateCard
          icon="no-photography"
          // † new app copy, pending teacher review
          title="The camera is off."
          body="AR needs the camera to see your AR card. Everything else works without it."
          primary={{ label: 'Allow camera', onPress: askForCamera }}
          secondary={{ label: 'Open 3D viewer', onPress: openViewer }}
        />
      ) : gate === 'blocked' ? (
        <GateCard
          icon="no-photography"
          // † new app copy, pending teacher review
          title="The camera is off."
          body="To use AR, turn on the camera for this app in Settings. Everything else works without it."
          primary={{ label: 'Open Settings', onPress: () => openSettings().catch(() => undefined) }}
          secondary={{ label: 'Open 3D viewer', onPress: openViewer }}
        />
      ) : (
        <Unsupported onOpenViewer={openViewer} startFailed={startFailed} />
      )}
    </Screen>
  );
}

function Checking({ title, onBack }: { title?: string; onBack: () => void }) {
  const { colors, text } = useUi();
  return (
    <Screen title="AR Scanner" subtitle={title} group="model" onBack={onBack} centered>
      <View style={localStyles.checking} accessibilityLiveRegion="polite">
        <ActivityIndicator size="large" color={colors.groups.model.solid} />
        {/* † new app copy */}
        <Text style={[text.body, { color: colors.text.body }]}>Getting AR ready…</Text>
      </View>
    </Screen>
  );
}

type Action = { label: string; onPress: () => void };

function GateCard({
  icon,
  title,
  body,
  primary,
  secondary,
}: {
  icon: string;
  title: string;
  body: string;
  primary: Action;
  secondary: Action;
}) {
  const { colors, text } = useUi();
  const styles = useStyles();
  return (
    <View style={styles.card}>
      <View style={[styles.well, { backgroundColor: colors.groups.model.tint }]}>
        <Icon name={icon} size={34} color={colors.groups.model.ink} />
      </View>
      <Text style={[text.h2, styles.centered, { color: colors.text.primary }]} accessibilityRole="header">
        {title}
      </Text>
      <Text style={[text.body, styles.centered, { color: colors.text.body }]}>{body}</Text>
      <Button label={primary.label} tone="model" style={styles.button} onPress={primary.onPress} />
      <Button label={secondary.label} tone="plain" style={styles.button} onPress={secondary.onPress} />
    </View>
  );
}

/** ARCore missing, or AR failed to start: the spec's one-line explainer and the 3D viewer. */
function Unsupported({ onOpenViewer, startFailed }: { onOpenViewer: () => void; startFailed: boolean }) {
  const { colors, text, layout } = useUi();
  const styles = useStyles();
  return (
    <View style={styles.card}>
      <Robot mood="think" size={layout.short ? 72 : layout.tablet ? 170 : 130} />
      <Text style={[text.h2, styles.centered, { color: colors.text.primary }]} accessibilityRole="header">
        AR isn't ready on this device yet.
      </Text>
      <Text style={[text.body, styles.centered, { color: colors.text.body }]}>
        You can turn and explore the model in 3D instead.
      </Text>
      {startFailed ? (
        // † new app copy: AR started but never began tracking (often ARCore not installed).
        <Text style={[text.small, styles.centered, { color: colors.text.muted }]}>
          This tablet may need Google Play Services for AR.
        </Text>
      ) : null}
      <Button label="Open 3D viewer" tone="model" icon="view-in-ar" style={styles.button} onPress={onOpenViewer} />
    </View>
  );
}

const localStyles = StyleSheet.create({
  checking: { alignItems: 'center', gap: spacing[14], padding: spacing[22] },
});

const useStyles = themed(({ colors }) =>
  StyleSheet.create({
    card: {
      width: '100%',
      maxWidth: maxWidth.form,
      alignSelf: 'center',
      alignItems: 'center',
      gap: spacing[14],
      padding: spacing[22],
      borderWidth: 3,
      borderColor: colors.groups.model.solid,
      ...raised(colors.groups.model.edge, edge.card),
      borderRadius: radius.xl,
      backgroundColor: colors.surface,
    },
    well: {
      width: 72,
      height: 72,
      borderRadius: radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
    },
    centered: { textAlign: 'center' },
    button: { alignSelf: 'stretch' },
  }),
);
