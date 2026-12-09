import 'react-native-gesture-handler';
import React, { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import {
  SafeAreaInsetsContext,
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
  useNavigationContainerRef,
} from '@react-navigation/native';
import { UiProvider, useUi } from '../theme/ui';
import { IntroNavigator, PupilNavigator } from './navigation/RootNavigator';
import { RootStackParamList } from './navigation/types';
import { ActiveOrganProvider } from './providers/ActiveOrganProvider';
import { ProfileProvider, useProfiles } from './providers/ProfileProvider';
import { useIsImmersive } from './shell/immersive';
import { NavBar } from './shell/NavBar';
import { BadgeToast } from '../features/achievements/BadgeToast';

export default function App() {
  return (
    <GestureHandlerRootView style={styles.fill}>
      <SafeAreaProvider>
        <UiProvider>
          <ProfileProvider>
            <Root />
          </ProfileProvider>
        </UiProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

function useNavigationTheme() {
  const { colors, dark } = useUi();
  return useMemo(() => {
    const base = dark ? DarkTheme : DefaultTheme;
    return { ...base, colors: { ...base.colors, background: colors.bg } };
  }, [colors, dark]);
}

function Root() {
  const { current } = useProfiles();
  const theme = useNavigationTheme();

  if (!current) {
    return (
      <NavigationContainer theme={theme}>
        <IntroNavigator />
      </NavigationContainer>
    );
  }
  // Keyed by pupil: switching pupils starts from a clean navigation state.
  return (
    <ActiveOrganProvider key={current.id}>
      <PupilShell />
    </ActiveOrganProvider>
  );
}

function PupilShell() {
  const { layout, colors } = useUi();
  const theme = useNavigationTheme();
  const navigation = useNavigationContainerRef<RootStackParamList>();
  const [currentScreen, setCurrentScreen] = useState<string | undefined>(
    'Home',
  );

  const insets = useSafeAreaInsets();
  // The AR camera is full-bleed: no nav bar and no status-bar strip while it is open.
  const immersive = useIsImmersive();
  // Beside the rail the status bar spans two colours, so wide windows get one strip for it.
  const strip = layout.wide && !immersive ? insets.top : 0;
  const innerInsets = useMemo(
    () => ({ ...insets, top: insets.top - strip }),
    [insets, strip],
  );

  return (
    <View style={[styles.fill, { backgroundColor: colors.bg }]}>
      <View style={{ height: strip, backgroundColor: colors.board.bg }} />
      <SafeAreaInsetsContext.Provider value={innerInsets}>
        {/* The rail is placed by reversing the row, so rotating never remounts the navigator. */}
        <View style={[styles.fill, layout.wide && styles.rowReverse]}>
          <View style={styles.fill}>
            <NavigationContainer
              ref={navigation}
              theme={theme}
              onStateChange={() =>
                setCurrentScreen(navigation.getCurrentRoute()?.name)
              }
            >
              <PupilNavigator />
            </NavigationContainer>
            <BadgeToast
              onOpen={() =>
                navigation.isReady() && navigation.navigate('Achievements')
              }
            />
          </View>
          {immersive ? null : (
            <NavBar navigation={navigation} currentScreen={currentScreen} />
          )}
        </View>
      </SafeAreaInsetsContext.Provider>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  rowReverse: { flexDirection: 'row-reverse' },
});
