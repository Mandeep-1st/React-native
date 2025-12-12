import React, { JSX } from 'react';

import {
  View,
  StyleSheet,
  useColorScheme,
  SafeAreaView,
  Text,
} from 'react-native';

export default function AppPro(): JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
  return (
    <SafeAreaView
      style={isDarkMode ? styles.blackContainer : styles.whiteContainer}
    >
      <View>
        <Text style={isDarkMode ? styles.whiteText : styles.blackText}>
          Hello World
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  whiteContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  blackContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#000000',
  },
  whiteText: {
    color: '#FFFFFF',
  },
  blackText: {
    color: '#000000',
  },
});
