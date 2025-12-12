import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { playBackService } from '../../musicPlayerService';
import TrackPlayer, {
  State,
  usePlaybackState,
} from 'react-native-track-player';

type ControlCenterProps = {
  goToTrack: (index: number) => void;
  currentIndex: number;
  totalTracks: number;
};

const ControlCenter = ({
  goToTrack,
  currentIndex,
  totalTracks,
}: ControlCenterProps) => {
  const playBackState = usePlaybackState();
  //next song button
  const skipToNext = () => {
    goToTrack(currentIndex + 1);
  };

  //Previous Button
  const skipToPrevious = () => {
    goToTrack(currentIndex - 1);
  };

  const togglePlayback = async (playback: State) => {
    const currentTrack = await TrackPlayer.getActiveTrackIndex();

    if (currentTrack !== null) {
      if (playback === State.Paused || playback === State.Ready) {
        await TrackPlayer.play();
      } else {
        await TrackPlayer.pause();
      }
    }
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={skipToPrevious}>
        <Icon style={styles.icon} name="skip-previous" size={40} />
      </Pressable>
      <Pressable onPress={() => togglePlayback(playBackState.state!)}>
        <Icon
          style={styles.icon}
          name={playBackState.state === State.Playing ? 'pause' : 'play-arrow'}
          size={75}
        />
      </Pressable>
      <Pressable onPress={skipToNext}>
        <Icon style={styles.icon} name="skip-next" size={40} />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 56,
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    color: '#FFFFFF',
  },
  playButton: {
    marginHorizontal: 24,
  },
});

export default ControlCenter;
