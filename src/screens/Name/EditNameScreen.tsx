import React, { useState } from 'react';
import { RootStackScreenProps } from '../../app/navigation/types';
import { useProfiles } from '../../app/providers/ProfileProvider';
import { Button } from '../../components/Button';
import { Screen } from '../../components/Screen';
import { NameForm } from './NameForm';

export function EditNameScreen({
  navigation,
}: RootStackScreenProps<'EditName'>) {
  const { profiles, current, rename, remove } = useProfiles();
  const [confirming, setConfirming] = useState(false);

  if (!current) return null;

  const otherNames = profiles.filter(p => p.id !== current.id).map(p => p.name);

  return (
    <Screen title="Change your name" onBack={navigation.goBack} centered>
      <NameForm
        initialName={current.name}
        otherNames={otherNames}
        saveLabel="Save name"
        onSave={name => {
          rename(name);
          navigation.goBack();
        }}
      >
        <Button
          label={
            confirming
              ? 'Tap again to remove this pupil and all progress'
              : 'Remove this pupil'
          }
          tone="danger"
          small
          onPress={() => (confirming ? remove() : setConfirming(true))}
        />
      </NameForm>
    </Screen>
  );
}
