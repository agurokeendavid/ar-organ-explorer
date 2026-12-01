import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Button } from '../../components/Button';
import { Robot } from '../../components/Robot';
import {
  checkName,
  cleanName,
  MAX_NAME_LENGTH,
  NAME_MESSAGES,
} from '../../features/profiles/profileName';
import { edge, maxWidth, radius, spacing, raised } from '../../theme/tokens';
import { themed, useUi } from '../../theme/ui';

export type NameFormProps = {
  initialName?: string;
  /** Names already used on this tablet, without the pupil's own. */
  otherNames: string[];
  saveLabel: string;
  onSave: (name: string) => void;
  children?: React.ReactNode;
};

/** "My name is" tag. Names stay on the tablet (README "Profiles and privacy"). */
export function NameForm({
  initialName = '',
  otherNames,
  saveLabel,
  onSave,
  children,
}: NameFormProps) {
  const { colors, text, layout } = useUi();
  const styles = useStyles();
  const [value, setValue] = useState(initialName);
  const [message, setMessage] = useState('');

  const save = () => {
    const problem = checkName(value, otherNames);
    if (problem) {
      setMessage(NAME_MESSAGES[problem]);
      return;
    }
    onSave(cleanName(value));
  };

  return (
    <View style={styles.root}>
      <View style={styles.robot}>
        <Robot size={layout.tablet ? 150 : 120} />
      </View>
      <View style={styles.tag}>
        <View style={styles.tagTop}>
          <Text style={[text.h2, { color: colors.primary.on }]}>
            My name is
          </Text>
        </View>
        <View style={styles.tagBody}>
          <TextInput
            value={value}
            onChangeText={next => {
              setValue(next);
              setMessage('');
            }}
            onSubmitEditing={save}
            maxLength={MAX_NAME_LENGTH}
            autoComplete="off"
            autoCorrect={false}
            importantForAutofill="no"
            autoCapitalize="words"
            returnKeyType="done"
            accessibilityLabel="My name is"
            placeholder="Name or nickname"
            placeholderTextColor={colors.text.muted}
            style={[
              text.h2,
              styles.input,
              message !== '' && { borderColor: colors.error.solid },
            ]}
          />
        </View>
      </View>
      {message ? (
        <Text
          accessibilityLiveRegion="polite"
          style={[
            text.bodyStrong,
            styles.centered,
            { color: colors.error.solid },
          ]}
        >
          {message}
        </Text>
      ) : null}
      <Button label={saveLabel} tone="assess" onPress={save} />
      {children}
      <Text style={[text.small, styles.centered, { color: colors.text.muted }]}>
        Your name stays on this device. Other pupils who use it can see your
        name. You can change it any time.
      </Text>
    </View>
  );
}

const useStyles = themed(({ colors }) =>
  StyleSheet.create({
    root: {
      width: '100%',
      maxWidth: maxWidth.form,
      alignSelf: 'center',
      gap: spacing[14],
    },
    robot: { alignItems: 'center', marginBottom: -spacing[22] },
    tag: {
      overflow: 'hidden',
      borderRadius: radius.xl,
      borderWidth: 3,
      borderColor: colors.primary.edge,
      ...raised(colors.primary.edge, edge.card),
      backgroundColor: colors.surface,
    },
    tagTop: {
      alignItems: 'center',
      padding: spacing[16],
      backgroundColor: colors.primary.solid,
    },
    tagBody: { padding: spacing[18] },
    input: {
      minHeight: 70,
      paddingHorizontal: spacing[14],
      borderWidth: 2.5,
      borderStyle: 'dashed',
      borderColor: colors.text.muted,
      borderRadius: radius.sm,
      textAlign: 'center',
      color: colors.text.primary,
      backgroundColor: colors.bg,
    },
    centered: { textAlign: 'center' },
  }),
);
