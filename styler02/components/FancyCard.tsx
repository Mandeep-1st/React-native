import { Image, StyleSheet, Text, useColorScheme, View } from 'react-native';
import React from 'react';

export default function FancyCard() {
  const isDarkMode = useColorScheme() === 'dark';
  const styles = StyleSheet.create({
    headingText: {
      fontSize: 24,
      fontWeight: 'bold',
      marginVertical: 12,
      color: isDarkMode ? '#fff' : '#222',
      textAlign: 'center',
    },
    card: {
      backgroundColor: isDarkMode ? '#222' : '#fff',
      borderRadius: 12,
      marginHorizontal: 16,
      marginVertical: 8,
      shadowColor: isDarkMode ? '#000' : '#000',
      shadowOpacity: 0.2,
      shadowRadius: 6,
      shadowOffset: { width: 0, height: 2 },
      elevation: 4,
    },
    cardElevated: {
      elevation: 30,
      shadowColor: isDarkMode ? '#000' : '#333',
    },
    cardImage: {
      height: 180,
      width: '100%',
      borderTopLeftRadius: 12,
      borderTopRightRadius: 12,
      resizeMode: 'cover',
    },
    cardBody: {
      padding: 16,
    },
    cardTitle: {
      fontSize: 20,
      fontWeight: '600',
      color: isDarkMode ? '#fff' : '#222',
      marginBottom: 4,
    },
    cardLabel: {
      fontSize: 14,
      color: isDarkMode ? '#bbb' : '#888',
      marginBottom: 8,
    },
    cardDescription: {
      fontSize: 14,
      color: isDarkMode ? '#ddd' : '#444',
      marginBottom: 14,
    },
    cardFooter: {
      fontSize: 12,
      color: isDarkMode ? '#aaa' : '#aaa',
      textAlign: 'right',
    },
  });

  return (
    <View>
      <Text style={styles.headingText}>Trending Places</Text>
      <View style={[styles.card, styles.cardElevated]}>
        <Image
          source={require('../images/Kurukshetra.jpg')}
          style={styles.cardImage}
        />
        <View style={styles.cardBody}>
          <Text style={styles.cardTitle}>Arjun and Krishna on Chariot</Text>
          <Text style={styles.cardLabel}>Land of Mahabharat, Kurukshetra</Text>
          <Text style={styles.cardDescription}>
            This magnificent statue depicts Arjun and Krishna on their chariot,
            symbolizing the epic teachings of the Bhagavad Gita in the historic
            land of Kurukshetra.
          </Text>
          <Text style={styles.cardFooter}>Photo by Local Tourism Board</Text>
        </View>
      </View>
    </View>
  );
}
