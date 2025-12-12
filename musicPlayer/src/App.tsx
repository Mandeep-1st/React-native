import {
  ActivityIndicator,
  StatusBar,
  StyleSheet,
  useColorScheme,
  SafeAreaView,
  View,
} from 'react-native';
import { setupPlayer, addTrack } from '../musicPlayerService';
import { useEffect, useState } from 'react';
import MusicPlayer from './screens/MusicPlayer';

function App() {
  const [isPlayerReady, setIsPlayerReady] = useState(false);

  async function setup() {
    let isSetup = await setupPlayer();

    if (isSetup) {
      await addTrack();
    }
    setIsPlayerReady(isSetup);
  }

  useEffect(() => {
    setup();
  }, []);

  //if player is not ready show them buffering
  if (!isPlayerReady) {
    return (
      <SafeAreaView>
        <ActivityIndicator />
      </SafeAreaView>
    );
  } else {
    return (
      <View style={styles.container}>
        <StatusBar barStyle={'light-content'} />
        <MusicPlayer />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
