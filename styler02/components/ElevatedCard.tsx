import {
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import React from 'react';

export default function ElevatedCard() {
  const isDarkMode = useColorScheme() === 'dark';
  const styles = StyleSheet.create({
    headingText: {
      fontSize: 24,
      fontWeight: 'bold',
      paddingHorizontal: 10,
      paddingVertical: 3,
      color: isDarkMode ? '#fff' : '#000',
    },
    container: {
      flex: 1,
      flexDirection: 'row',
      padding: 8,
    },
    card: {
      alignItems: 'center',
      justifyContent: 'center',
      height: 100,
      width: 100,
      borderRadius: 4,
      margin: 8,
    },
    cardElevated: {
      backgroundColor: isDarkMode ? '#333C4A' : '#CAD5E2',
      elevation: 8,
      shadowOffset: {
        width: 1,
        height: 1,
      },
      shadowColor: isDarkMode ? '#000' : 'red',
      shadowOpacity: 0.5,
      shadowRadius: 2,
    },
    cardText: {
      color: isDarkMode ? '#fff' : '#000',
    },
  });
  return (
    <View>
      <Text style={styles.headingText}>Elevated Card</Text>

      <ScrollView style={styles.container} horizontal={true}>
        <View style={[styles.card, styles.cardElevated]}>
          <Text style={styles.cardText}>Slide</Text>
        </View>
        <View style={[styles.card, styles.cardElevated]}>
          <Text style={styles.cardText}>me</Text>
        </View>
        <View style={[styles.card, styles.cardElevated]}>
          <Text style={styles.cardText}>to</Text>
        </View>
        <View style={[styles.card, styles.cardElevated]}>
          <Text style={styles.cardText}>get</Text>
        </View>
        <View style={[styles.card, styles.cardElevated]}>
          <Text style={styles.cardText}>scrolled</Text>
        </View>
        <View style={[styles.card, styles.cardElevated]}>
          <Text style={styles.cardText}>more:</Text>
        </View>
        <View style={[styles.card, styles.cardElevated]}>
          <Text style={styles.cardText}>😂😂😂</Text>
        </View>
      </ScrollView>
    </View>
  );
}
