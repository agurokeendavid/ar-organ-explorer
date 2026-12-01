import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { RootStackScreenProps } from '../../app/navigation/types';
import { Button } from '../../components/Button';
import { Rise } from '../../components/Motion';
import { OrganImage } from '../../components/OrganImage';
import { Robot } from '../../components/Robot';
import { Screen } from '../../components/Screen';
import { edge, radius, spacing, raised } from '../../theme/tokens';
import { themed, useUi } from '../../theme/ui';

export function WelcomeScreen({ navigation }: RootStackScreenProps<'Welcome'>) {
  const { colors, text, layout } = useUi();
  const styles = useStyles();
  const heart = layout.wide ? 290 : layout.tablet ? 360 : 180;
  const robot = layout.wide ? 150 : layout.tablet ? 200 : 110;

  return (
    <Screen title="Body Explorer" centered standalone>
      <Rise style={styles.panes}>
        <View style={styles.board}>
          <View style={styles.shrink}>
            <OrganImage
              organId="heart"
              size={heart}
              beat
              label="3D model of the heart"
            />
          </View>
          <Robot mood="glad" size={robot} />
        </View>
        <View style={styles.words}>
          <Text
            style={[text.display, { color: colors.text.primary }]}
            accessibilityRole="header"
          >
            See inside the body, right on your desk.
          </Text>
          <Text style={[text.read, { color: colors.text.body }]}>
            Six organ systems, in 3D. Lessons, quizzes and progress all work
            with no internet.
          </Text>
          <Button
            label="Get started"
            onPress={() => navigation.navigate('NewName')}
          />
        </View>
      </Rise>
    </Screen>
  );
}

const useStyles = themed(({ colors, layout }) =>
  StyleSheet.create({
    panes: {
      flexDirection: layout.wide ? 'row' : 'column',
      alignItems: layout.wide ? 'center' : 'stretch',
      gap: spacing[28],
    },
    board: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      width: layout.wide ? '48%' : '100%',
      padding: spacing[14],
      borderWidth: 12,
      borderColor: colors.board.wood,
      ...raised(colors.board.woodEdge, edge.board),
      borderRadius: radius.lg,
      backgroundColor: colors.board.bg,
    },
    shrink: { flexShrink: 1 },
    words: { flex: layout.wide ? 1 : undefined, gap: spacing[16] },
  }),
);
