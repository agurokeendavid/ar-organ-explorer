import React, { useRef, useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import Video, { type VideoRef } from 'react-native-video';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { radius, spacing } from '../../theme/tokens';
import { themed, useUi } from '../../theme/ui';
import type { VideoAsset } from './videoAssets';

type PlayerState = 'loading' | 'ready' | 'error';

/** Seconds of forward jump that count as skipping rather than normal playback. */
const SKIP_TOLERANCE = 1.5;
/** Tallest the player may be, as a share of the window, so the quiz button stays in reach. */
const MAX_HEIGHT_SHARE = 0.55;
/** A phone on its side, where the header and bar take most of the height. */
const SHORT_MAX_HEIGHT_SHARE = 0.36;
/** How close to the end "played to the end" must get, for clips whose last frame is short. */
const END_TOLERANCE = 2;

/**
 * The lesson's video step. Until the pupil has watched it once, skipping ahead is undone: the
 * player jumps back to the furthest point reached by normal playback, and only a real finish
 * calls `onFinished`. Once watched, the player is free.
 */
export function LessonVideo({
  video,
  label,
  watched,
  onFinished,
}: {
  video: VideoAsset;
  label: string;
  watched: boolean;
  onFinished: () => void;
}) {
  const { colors, text, layout } = useUi();
  const styles = useStyles();
  const focused = useIsFocused();
  const window = useWindowDimensions();
  // Keep the 16:9 frame short enough to leave the buttons in reach.
  const share = layout.short ? SHORT_MAX_HEIGHT_SHARE : MAX_HEIGHT_SHARE;
  const maxFrameWidth = (window.height * share * 16) / 9;
  const ref = useRef<VideoRef>(null);
  const furthest = useRef(0);
  const duration = useRef(0);
  const [player, setPlayer] = useState<PlayerState>('loading');
  // Starts paused: a classroom of tablets should not all start talking at once.
  const [playing, setPlaying] = useState(false);
  // Bumped to remount the player after an error.
  const [attempt, setAttempt] = useState(0);

  const locked = !watched;

  const onProgress = (currentTime: number) => {
    if (locked && currentTime > furthest.current + SKIP_TOLERANCE) {
      ref.current?.seek(furthest.current);
      return;
    }
    furthest.current = Math.max(furthest.current, currentTime);
  };

  const onEnd = () => {
    if (locked && furthest.current < duration.current - END_TOLERANCE) {
      ref.current?.seek(furthest.current);
      setPlaying(true);
      return;
    }
    setPlaying(false);
    onFinished();
  };

  const retry = () => {
    setPlayer('loading');
    setAttempt(n => n + 1);
  };

  return (
    <View style={[styles.frame, { maxWidth: maxFrameWidth }]}>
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
          key={attempt}
          ref={ref}
          source={video.source}
          style={StyleSheet.absoluteFill}
          resizeMode="contain"
          controls
          paused={!focused || !playing}
          onLoad={e => {
            duration.current = e.duration;
            setPlayer('ready');
          }}
          onError={() => setPlayer('error')}
          onProgress={e => onProgress(e.currentTime)}
          onEnd={onEnd}
          onPlaybackStateChanged={e => setPlaying(e.isPlaying)}
          accessibilityLabel={`Video: ${label}`}
        />
      )}
      {player === 'loading' ? (
        <View style={styles.overlay} pointerEvents="none">
          <ActivityIndicator color={colors.camera.on} size="large" />
        </View>
      ) : null}
    </View>
  );
}

const useStyles = themed(({ colors }) =>
  StyleSheet.create({
    frame: {
      width: '100%',
      aspectRatio: 16 / 9,
      alignSelf: 'center',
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
    center: { textAlign: 'center' },
  }),
);
