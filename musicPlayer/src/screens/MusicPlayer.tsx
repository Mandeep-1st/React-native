import {
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import TrackPlayer, {
  Event,
  Track,
  useTrackPlayerEvents,
} from 'react-native-track-player';
import { playListData } from '../constants';
import SongInfo from '../components/SongInfo';
import SongSlider from '../components/SongSlider';
import ControlCenter from '../components/ControlCenter';

const { width } = Dimensions.get('window');

const MusicPlayer = () => {
  const [track, setTrack] = useState<Track | null>(playListData[0]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList<any>>(null);

  useEffect(() => {
    // Set the initial track to the first song
    setTrack(playListData[0]);
    setCurrentIndex(0);
  }, []);

  useEffect(() => {
    // Scroll FlatList to currentIndex when it changes
    if (flatListRef.current) {
      try {
        flatListRef.current.scrollToIndex({
          index: currentIndex,
          animated: true,
        });
      } catch (e) {
        // If out of bounds, scroll to first song
        flatListRef.current.scrollToIndex({ index: 0, animated: true });
      }
    }
  }, [currentIndex]);

  useTrackPlayerEvents([Event.PlaybackActiveTrackChanged], async event => {
    switch (event.type) {
      case Event.PlaybackActiveTrackChanged:
        if (typeof event.index === 'number') {
          const nextTrack = await TrackPlayer.getTrack(event.index);
          setTrack(nextTrack || null);
          setCurrentIndex(event.index);
        } else {
          setTrack(null);
        }
        break;
    }
  });

  const renderArtWork = ({ item, index }: { item: Track; index: number }) => {
    return (
      <View style={styles.listArtWrapper}>
        <View style={styles.albumContainer}>
          {item.artwork && typeof item.artwork !== 'string' && (
            <Image
              style={styles.albumArtImg}
              source={item.artwork}
              resizeMode="contain"
            />
          )}
        </View>
      </View>
    );
  };

  // Use onMomentumScrollEnd to update track when user scrolls manually
  const onMomentumScrollEnd = (event: any) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const newIndex = Math.round(offsetX / width);
    goToTrack(newIndex);
  };

  // Function to go to a specific track index and update everything
  const goToTrack = (index: number) => {
    let wrappedIndex = index;
    if (index < 0) wrappedIndex = playListData.length - 1;
    if (index >= playListData.length) wrappedIndex = 0;
    setTrack(playListData[wrappedIndex]);
    setCurrentIndex(wrappedIndex);
    TrackPlayer.skip(wrappedIndex);
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        horizontal
        data={playListData}
        renderItem={renderArtWork}
        keyExtractor={song => song.id.toString()}
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        initialScrollIndex={0}
        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
        onMomentumScrollEnd={onMomentumScrollEnd}
      />
      <SongInfo track={track} />
      <SongSlider />
      <ControlCenter
        goToTrack={goToTrack}
        currentIndex={currentIndex}
        totalTracks={playListData.length}
      />
    </View>
  );
};

export default MusicPlayer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#001d23',
  },
  listArtWrapper: {
    width: width,
    justifyContent: 'center',
    alignItems: 'center',
  },
  albumContainer: {
    width: 300,
    height: 300,
  },
  albumArtImg: {
    width: '100%',
    height: '100%',
    borderRadius: 4,
    resizeMode: 'cover',
  },
});
