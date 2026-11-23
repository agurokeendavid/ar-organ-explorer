import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, textStyles } from '../../theme/tokens';
import { parseLessonBody } from './parseLessonBody';

/** Renders a section body from content.json verbatim, with paragraphs, sub-headings and lists. */
export function LessonBody({ body }: { body: string }) {
  const blocks = parseLessonBody(body);

  return (
    <View style={styles.root}>
      {blocks.map((block, index) => {
        if (block.type === 'heading') {
          return (
            <Text key={index} style={[textStyles.h3, styles.heading]} accessibilityRole="header">
              {block.text}
            </Text>
          );
        }
        if (block.type === 'bullet') {
          return (
            <View key={index} style={styles.bulletRow}>
              <View style={styles.bulletDot} />
              <Text style={[textStyles.bodyLg, styles.text, styles.bulletText]}>{block.text}</Text>
            </View>
          );
        }
        return (
          <Text key={index} style={[textStyles.bodyLg, styles.text]}>
            {block.text}
          </Text>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    gap: spacing[10],
  },
  heading: {
    color: colors.text.primary,
    marginTop: spacing[8],
  },
  text: {
    color: colors.text.body,
  },
  bulletRow: {
    flexDirection: 'row',
    gap: spacing[10],
    paddingLeft: spacing[6],
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: spacing[10],
    backgroundColor: colors.primary.default,
  },
  bulletText: {
    flex: 1,
  },
});
