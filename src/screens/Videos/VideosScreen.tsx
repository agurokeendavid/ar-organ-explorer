import React, { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import Video from 'react-native-video';
import { RootStackScreenProps } from '../../app/navigation/types';
import { useActiveOrgan } from '../../app/providers/ActiveOrganProvider';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { Rise } from '../../components/Motion';
import { OrganImage } from '../../components/OrganImage';
import { Screen } from '../../components/Screen';
import { getPublishedOrgans, Organ, OrganId } from '../../data/content';
import { evaluateAndPersistBadges } from '../../data/repositories/badges';
import {
  getAllVideoWatches,
  markVideoWatched,
} from '../../data/repositories/videoWatch';
import { getVideo } from '../../features/videos/videoAssets';
import { minTouch, motion, radius, spacing } from '../../theme/tokens';
import { themed, useUi } from '../../theme/ui';

type PlayerState = 'loading' | 'ready' | 'error';

const loadWatched = () =>
  new Set(getAllVideoWatches().map(row => row.organ_id));

/**
 * Supplementary Videos (client outline 3.1): one bundled video per published body system, so it
 * plays with no internet. Finishing a video marks it watched and can earn Video Fan.
 */
export function VideosScreen({
  navigation,
  route,
}: RootStackScreenProps<'Videos'>) {
  const { activeOrganId, setActiveOrganId } = useActiveOrgan();
  const { colors, text, layout } = useUi();
  const styles = useStyles();
  const focused = useIsFocused();
  const [organs] = useState<Organ[]>(() =>
    getPublishedOrgans().filter(organ => getVideo(organ.id)),
  );
  const [selectedId, setSelectedId] = useState<OrganId | undefined>(() => {
    const wanted = route.params?.organId ?? activeOrganId;
    return organs.find(organ => organ.id === wanted)?.id ?? organs[0]?.id;
  });
  const [watched, setWatched] = useState(loadWatched);
  const [playing, setPlaying] = useState(false);
  const [player, setPlayer] = useState<PlayerState>('loading');
  // Bumped to remount the player after an error.
  const [attempt, setAttempt] = useState(0);

  const organ = organs.find(o => o.id === selectedId);
  const video = organ ? getVideo(organ.id) : undefined;
  const tone = colors.groups.videos;

  const choose = (id: OrganId) => {
    if (id === selectedId) return;
    setSelectedId(id);
    setActiveOrganId(id);
    setPlaying(false);
    setPlayer('loading');
  };

  const finish = () => {
    if (!organ) return;
    setPlaying(false);
    markVideoWatched(organ.id);
    evaluateAndPersistBadges();
    setWatched(loadWatched());
  };

  const retry = () => {
    setPlayer('loading');
    setAttempt(n => n + 1);
  };

  const watchedCount = organs.filter(o => watched.has(o.id)).length;

  const playerPane =
    organ && video ? (
      <View style={styles.playerPane}>
        <View style={styles.frame}>
          {player === 'error' ? (
            <View style={styles.overlay}>
              <Icon name="error-outline" size={40} color={colors.camera.on} />
              <Text
                style={[text.bodyStrong, styles.center, { color: colors.camera.on }]}
              >
                This video can't play right now.
              </Text>
              <Button label="Try again" tone="videos" small onPress={retry} />
            </View>
          ) : (
            <Video
              key={`${organ.id}:${attempt}`}
              source={video.source}
              style={StyleSheet.absoluteFill}
              resizeMode="contain"
              controls
              paused={!focused || !playing}
              onLoad={() => setPlayer('ready')}
              onError={() => setPlayer('error')}
              onEnd={finish}
              onPlaybackStateChanged={e => setPlaying(e.isPlaying)}
              accessibilityLabel={`Video: ${organ.system}`}
            />
          )}
          {player === 'loading' ? (
            <View style={styles.overlay} pointerEvents="none">
              <ActivityIndicator color={colors.camera.on} size="large" />
            </View>
          ) : null}
        </View>

        <View style={styles.caption}>
          <View style={styles.captionTitle}>
            <Text
              style={[text.h3, styles.flex, { color: colors.text.primary }]}
              accessibilityRole="header"
            >
              {organ.system}
            </Text>
            {watched.has(organ.id) ? (
              <View style={[styles.chip, { backgroundColor: colors.success.bg }]}>
                <Icon name="check-circle" size={18} color={colors.success.solid} />
                <Text style={[text.smallStrong, { color: colors.success.solid }]}>
                  Watched
                </Text>
              </View>
            ) : null}
          </View>
          {video.placeholder ? (
            <Text style={[text.small, { color: colors.text.muted }]}>
              Placeholder clip. The video for this system is coming soon.
            </Text>
          ) : null}
        </View>
      </View>
    ) : (
      <View style={[styles.playerPane, styles.empty]}>
        <Icon name="videocam-off" size={40} color={colors.text.muted} />
        <Text style={[text.body, styles.center, { color: colors.text.body }]}>
          No videos yet.
        </Text>
      </View>
    );

  const list = (
    <View style={styles.list}>
      {organs.map(o => {
        const selected = o.id === selectedId;
        const done = watched.has(o.id);
        return (
          <Pressable
            key={o.id}
            onPress={() => choose(o.id)}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            accessibilityLabel={`${o.system}${done ? ', watched' : ''}`}
            style={({ pressed }) => [
              styles.row,
              selected && { borderColor: tone.solid, backgroundColor: tone.tint },
              pressed && styles.pressed,
            ]}
          >
            <OrganImage organId={o.id} size={layout.tablet ? 64 : 52} />
            <Text
              style={[
                text.bodyStrong,
                styles.flex,
                { color: selected ? tone.ink : colors.text.primary },
              ]}
            >
              {o.system}
            </Text>
            <Icon
              name={done ? 'check-circle' : 'play-circle'}
              size={28}
              color={done ? colors.success.solid : tone.ink}
            />
          </Pressable>
        );
      })}
    </View>
  );

  return (
    <Screen
      title="Videos"
      subtitle={
        organs.length > 0
          ? `${watchedCount} of ${organs.length} watched`
          : undefined
      }
      group="videos"
      onBack={navigation.goBack}
    >
      <Rise style={layout.wide ? styles.wideBody : styles.body}>
        {playerPane}
        {list}
      </Rise>
    </Screen>
  );
}

const useStyles = themed(({ colors, layout }) =>
  StyleSheet.create({
    body: { gap: spacing[18] },
    wideBody: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: spacing[24],
    },
    playerPane: {
      flex: layout.wide ? 3 : undefined,
      gap: spacing[12],
    },
    frame: {
      width: '100%',
      aspectRatio: 16 / 9,
      overflow: 'hidden',
      borderRadius: radius.lg,
      backgroundColor: colors.camera.bg,
    },
    overlay: {
      ...StyleSheet.absoluteFill,
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing[12],
      padding: spacing[16],
    },
    caption: { gap: spacing[10] },
    captionTitle: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing[10],
    },
    chip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing[4],
      paddingHorizontal: spacing[10],
      paddingVertical: spacing[4],
      borderRadius: radius.pill,
    },
    empty: {
      alignItems: 'center',
      justifyContent: 'center',
      padding: spacing[24],
    },
    list: {
      flex: layout.wide ? 2 : undefined,
      gap: spacing[10],
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing[12],
      minHeight: minTouch,
      paddingHorizontal: spacing[12],
      paddingVertical: spacing[8],
      borderWidth: 2.5,
      borderColor: colors.border,
      borderRadius: radius.md,
      backgroundColor: colors.surface,
    },
    pressed: { transform: [{ translateY: motion.pressShift }] },
    flex: { flex: 1 },
    center: { textAlign: 'center' },
  }),
);
