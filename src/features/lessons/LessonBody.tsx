import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { spacing } from '../../theme/tokens';
import { themed, useUi } from '../../theme/ui';
import { parseLessonBody } from './parseLessonBody';

/** Renders a section body from content.json verbatim, with paragraphs, sub-headings and lists. */
export function LessonBody({ body }: { body: string }) {
  const { text } = useUi();
  const styles = useStyles();

  return (
    <View style={styles.root}>
      {parseLessonBody(body).map((block, index) => {
        if (block.type === 'heading') {
          return (
            <Text
              key={index}
              style={[text.h3, styles.heading]}
              accessibilityRole="header"
            >
              {block.text}
            </Text>
          );
        }
        if (block.type === 'bullet') {
          return (
            <View key={index} style={styles.bulletRow}>
              <View
                style={[
                  styles.dot,
                  { marginTop: ((text.read.lineHeight ?? 24) - 10) / 2 },
                ]}
              />
              <Text style={[text.read, styles.text, styles.bulletText]}>
                {block.text}
              </Text>
            </View>
          );
        }
        return (
          <Text key={index} style={[text.read, styles.text]}>
            {block.text}
          </Text>
        );
      })}
    </View>
  );
}

const useStyles = themed(({ colors }) =>
  StyleSheet.create({
    root: { gap: spacing[12] },
    heading: { color: colors.text.primary, marginTop: spacing[8] },
    text: { color: colors.text.body },
    bulletRow: {
      flexDirection: 'row',
      gap: spacing[10],
      paddingLeft: spacing[6],
    },
    dot: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: colors.organ.solid,
    },
    bulletText: { flex: 1 },
  }),
);
