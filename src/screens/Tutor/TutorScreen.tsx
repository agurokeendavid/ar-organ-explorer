import React, { useMemo, useRef, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { HostInstance, ScrollViewInstance } from 'react-native';
import { useNetInfo } from '@react-native-community/netinfo';
import { RootStackScreenProps } from '../../app/navigation/types';
import { useActiveOrgan } from '../../app/providers/ActiveOrganProvider';
import { useProfiles } from '../../app/providers/ProfileProvider';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { Pop, Rise } from '../../components/Motion';
import { Robot } from '../../components/Robot';
import { Screen } from '../../components/Screen';
import { useKeyboardOverlap } from '../../components/useKeyboardOverlap';
import { getTutorEntries } from '../../data/content';
import { evaluateAndPersistBadges } from '../../data/repositories/badges';
import {
  appendMessage,
  getThread,
  MessageSource,
} from '../../data/repositories/tutorThread';
import { createTutorClient } from '../../features/tutor/client';
import {
  edge,
  maxWidth,
  minTouch,
  radius,
  raised,
  spacing,
} from '../../theme/tokens';
import { themed, useUi } from '../../theme/ui';

type Message = {
  id: number;
  fromBot: boolean;
  text: string;
  source: MessageSource;
};

/** Typed questions longer than this are cut off by the field. */
const MAX_QUESTION = 200;

// ChatGPT when a key was built in from .env, saved answers otherwise (docs/06-ai-tutor.md).
const tutor = createTutorClient();

/** Label under a bot bubble, so pupils can tell reviewed answers from AI ones. */
function sourceLabel(source: MessageSource): string | null {
  if (source === 'ai') return 'AI answer';
  if (source === 'saved' && tutor.online) return 'Saved answer';
  return null;
}

function loadThread(): Message[] {
  return getThread().map(row => ({
    id: row.id,
    fromBot: row.from_bot === 1,
    text: row.text,
    source: row.source ?? 'saved',
  }));
}

/** AI Tutor (client outline 6.1/6.2): saved questions and typed questions, answered offline. */
export function TutorScreen({ navigation }: RootStackScreenProps<'Tutor'>) {
  const { colors, text, layout } = useUi();
  const styles = useStyles();
  const { current } = useProfiles();
  const { activeOrganId } = useActiveOrgan();
  const [messages, setMessages] = useState<Message[]>(loadThread);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<ScrollViewInstance>(null);
  const frameRef = useRef<HostInstance>(null);
  const keyboard = useKeyboardOverlap(frameRef);
  const net = useNetInfo();
  const connected =
    net.isConnected !== false && net.isInternetReachable !== false;
  const subtitle = !tutor.online
    ? 'saved answers only'
    : connected
    ? 'AI answers on'
    : 'offline · saved answers';

  const asked = useMemo(
    () => new Set(messages.filter(m => !m.fromBot).map(m => m.text)),
    [messages],
  );

  const ask = async (question: string) => {
    const q = question.trim();
    if (!q || busy) return;
    setBusy(true);
    setDraft('');
    const sentAt = Date.now();
    appendMessage(q, false, sentAt);
    setMessages(loadThread());
    try {
      const reply = await tutor.ask(q, { organId: activeOrganId });
      appendMessage(
        reply.text,
        true,
        Math.max(Date.now(), sentAt + 1),
        reply.source,
      );
      setMessages(loadThread());
      evaluateAndPersistBadges();
    } finally {
      setBusy(false);
    }
  };

  const tutorColors = colors.groups.tutor;
  const robotSize = layout.tablet ? 170 : 120;
  const greeting = `Hi ${
    current?.name ?? 'there'
  }! Ask me anything about the human body.`;

  const bubble = (
    m: Pick<Message, 'fromBot' | 'text'> & { source?: MessageSource },
    last: boolean,
  ) => {
    const label = m.fromBot && m.source ? sourceLabel(m.source) : null;
    return (
      <View
        accessible
        accessibilityLabel={`${m.fromBot ? 'Tutor' : 'You'}${
          label ? `, ${label}` : ''
        }: ${m.text}`}
        accessibilityLiveRegion={last && m.fromBot ? 'polite' : 'none'}
        style={[
          styles.bubble,
          m.fromBot
            ? [styles.botBubble, { borderColor: tutorColors.solid }]
            : styles.userBubble,
        ]}
      >
        <Text
          style={[
            text.body,
            { color: m.fromBot ? colors.text.primary : colors.primary.on },
          ]}
        >
          {m.text}
        </Text>
        {label ? (
          <Text
            style={[text.smallStrong, styles.label, { color: tutorColors.ink }]}
          >
            {label}
          </Text>
        ) : null}
      </View>
    );
  };

  const thread = (
    <ScrollView
      ref={scrollRef}
      style={styles.fill}
      contentContainerStyle={styles.thread}
      keyboardShouldPersistTaps="handled"
      onContentSizeChange={() => scrollRef.current?.scrollToEnd()}
    >
      <View style={styles.robot}>
        <Robot mood="glad" size={robotSize} />
      </View>
      {bubble({ fromBot: true, text: greeting }, false)}
      {messages.map((m, i) => (
        <Pop key={m.id}>{bubble(m, i === messages.length - 1)}</Pop>
      ))}
      {busy ? (
        <Pop>{bubble({ fromBot: true, text: 'Thinking…' }, false)}</Pop>
      ) : null}
    </ScrollView>
  );

  const chips = getTutorEntries().map(entry => {
    const done = asked.has(entry.q);
    return (
      <Pressable
        key={entry.q}
        onPress={() => ask(entry.q)}
        disabled={busy}
        accessibilityRole="button"
        accessibilityLabel={entry.q}
        accessibilityHint={done ? 'Asked before' : undefined}
        style={({ pressed }) => [
          styles.chip,
          done
            ? { backgroundColor: tutorColors.tint }
            : [
                { backgroundColor: tutorColors.solid },
                raised(tutorColors.edge, edge.button),
              ],
          pressed && styles.pressed,
        ]}
      >
        {done ? <Icon name="check" size={22} color={tutorColors.ink} /> : null}
        <Text
          style={[
            text.bodyStrong,
            styles.chipText,
            { color: done ? tutorColors.ink : tutorColors.on },
          ]}
        >
          {entry.q}
        </Text>
      </Pressable>
    );
  });

  const panel = (
    <View style={[styles.panel, layout.wide && styles.sidePanel]}>
      <Text style={[text.bodyStrong, { color: colors.text.primary }]}>
        Saved questions
      </Text>
      {layout.tablet ? (
        <ScrollView
          style={layout.wide ? styles.fill : styles.chipScroll}
          contentContainerStyle={styles.chipWrap}
          keyboardShouldPersistTaps="handled"
        >
          {chips}
        </ScrollView>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}
          keyboardShouldPersistTaps="handled"
        >
          {chips}
        </ScrollView>
      )}
      <View style={styles.composer}>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          onSubmitEditing={() => ask(draft)}
          placeholder="Type a question…"
          placeholderTextColor={colors.text.muted}
          accessibilityLabel="Type a question"
          maxLength={MAX_QUESTION}
          returnKeyType="send"
          submitBehavior="blurAndSubmit"
          style={[text.body, styles.input]}
        />
        <Button
          label="Send"
          small
          onPress={() => ask(draft)}
          disabled={busy || !draft.trim()}
          style={styles.send}
        />
      </View>
    </View>
  );

  return (
    <Screen
      title="AI Tutor"
      subtitle={subtitle}
      group="tutor"
      onBack={navigation.goBack}
      fixed
    >
      <View ref={frameRef} style={[styles.fill, { paddingBottom: keyboard }]}>
        <Rise style={[styles.fill, styles.body, layout.wide && styles.wide]}>
          {thread}
          {panel}
        </Rise>
      </View>
    </Screen>
  );
}

const useStyles = themed(({ colors, layout }) =>
  StyleSheet.create({
    fill: { flex: 1 },
    body: {
      width: '100%',
      maxWidth: layout.wide ? maxWidth.content : maxWidth.list,
      alignSelf: 'center',
      gap: spacing[12],
    },
    wide: { flexDirection: 'row', gap: spacing[22] },
    thread: { gap: spacing[12], paddingBottom: spacing[8] },
    robot: { alignItems: 'center' },
    bubble: {
      alignSelf: 'flex-start',
      maxWidth: '84%',
      borderRadius: radius.md,
      paddingVertical: spacing[12],
      paddingHorizontal: spacing[16],
    },
    botBubble: { backgroundColor: colors.surface, borderWidth: 2.5 },
    label: { marginTop: spacing[6], opacity: 0.85 },
    userBubble: {
      alignSelf: 'flex-end',
      backgroundColor: colors.primary.solid,
    },
    panel: {
      gap: spacing[12],
      borderRadius: radius.lg,
      backgroundColor: colors.surface,
      borderWidth: 2,
      borderColor: colors.border,
      padding: spacing[14],
    },
    sidePanel: { width: 380 },
    chipScroll: { maxHeight: 260, flexGrow: 0 },
    chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing[10] },
    chipRow: { gap: spacing[10], paddingBottom: spacing[2] },
    chip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing[6],
      minHeight: 50,
      maxWidth: layout.tablet ? '100%' : 300,
      borderRadius: radius.sm,
      paddingHorizontal: spacing[16],
      paddingVertical: spacing[8],
    },
    chipText: { flexShrink: 1 },
    pressed: { opacity: 0.8 },
    composer: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: spacing[10],
    },
    input: {
      flex: 1,
      minWidth: 0,
      minHeight: 50,
      borderRadius: radius.sm,
      borderWidth: 2,
      borderColor: colors.border,
      backgroundColor: colors.bg,
      color: colors.text.primary,
      paddingHorizontal: spacing[14],
      paddingVertical: spacing[8],
    },
    send: { minWidth: 84, minHeight: minTouch + 2 },
  }),
);
