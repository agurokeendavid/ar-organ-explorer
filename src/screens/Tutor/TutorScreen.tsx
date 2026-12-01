import React from 'react';
import { RootStackScreenProps } from '../../app/navigation/types';
import { ComingSoon } from '../../components/ComingSoon';
import { Screen } from '../../components/Screen';

/** M9. Only reachable in debug builds (src/app/pilot.ts). */
export function TutorScreen({ navigation }: RootStackScreenProps<'Tutor'>) {
  return (
    <Screen title="AI Tutor" group="tutor" onBack={navigation.goBack} centered>
      <ComingSoon message="Chat UI lands in M9." />
    </Screen>
  );
}
