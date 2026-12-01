import React from 'react';
import { RootStackScreenProps } from '../../app/navigation/types';
import { useProfiles } from '../../app/providers/ProfileProvider';
import { Button } from '../../components/Button';
import { Screen } from '../../components/Screen';
import { nextExplorerName } from '../../features/profiles/profileName';
import { NameForm } from './NameForm';

export function NewNameScreen({ navigation }: RootStackScreenProps<'NewName'>) {
  const { profiles, create } = useProfiles();
  const names = profiles.map(profile => profile.name);

  return (
    <Screen
      title="What should we call you?"
      onBack={navigation.goBack}
      centered
      standalone
    >
      <NameForm otherNames={names} saveLabel="Start exploring" onSave={create}>
        <Button
          label="Skip for now"
          tone="link"
          onPress={() => create(nextExplorerName(names))}
        />
      </NameForm>
    </Screen>
  );
}
