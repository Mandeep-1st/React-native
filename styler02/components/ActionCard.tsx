import {
  Image,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { useColorScheme } from 'react-native';

export default function ActionCard() {
  const isDarkMode = useColorScheme() === 'dark';

  const styles = StyleSheet.create({
    headingText: {
      fontSize: 22,
      fontWeight: 'bold',
      marginBottom: 12,
      color: isDarkMode ? '#fff' : '#333',
      textAlign: 'center',
    },
    card: {
      borderRadius: 8,
      backgroundColor: isDarkMode ? '#222' : '#fff',
      marginHorizontal: 16,
      marginVertical: 8,
      shadowColor: isDarkMode ? '#000' : '#000',
      shadowOpacity: 0.1,
      shadowRadius: 6,
      shadowOffset: { width: 0, height: 2 },
      elevation: 4,
    },
    elevatedCard: {
      elevation: 30,
      shadowColor: isDarkMode ? '#000' : '#000',
    },
    cardImage: {
      height: 180,
      resizeMode: 'cover',
      marginVertical: 20,
      borderRadius: 5,
      width: '100%',
    },
    headingContainer: {
      padding: 12,
      borderTopLeftRadius: 8,
      borderTopRightRadius: 8,
    },
    headerText: {
      fontSize: 18,
      fontWeight: '600',
      color: isDarkMode ? '#fff' : '#222',
    },
    bodyContainer: {
      padding: 12,
    },
    bodyText: {
      color: isDarkMode ? '#fff' : '#000',
      fontSize: 14,
      lineHeight: 18,
      letterSpacing: 0.8,
    },
    footerContainer: {
      padding: 12,
      borderBottomLeftRadius: 8,
      borderBottomRightRadius: 8,
      alignItems: 'flex-end',
    },
    socialLinks: {
      color: isDarkMode ? '#fff' : '#fff',
      fontWeight: 'bold',
      fontSize: 16,
      textAlign: 'center',
      backgroundColor: isDarkMode ? 'rgb(26, 65, 103)' : 'rgb(119, 165, 211)',
      paddingVertical: 10,
      paddingHorizontal: 24,
      borderRadius: 6,
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: 100,
    },
  });

  function openWebsite(webUrl: string) {
    Linking.openURL(webUrl);
  }
  return (
    <View>
      <Text style={styles.headingText}>Blog Card</Text>
      <View style={[styles.card, styles.elevatedCard]}>
        <View style={styles.headingContainer}>
          <Text style={styles.headerText}>
            What's new in Javascript 21 - ES12
          </Text>
        </View>
        <Image
          source={require('../images/Es12.jpg')}
          style={styles.cardImage}
        />

        <View style={styles.bodyContainer}>
          <Text style={styles.bodyText} numberOfLines={5}>
            ES12 brought several exciting updates to JavaScript. Numeric
            separators now make large numbers more readable. The replaceAll
            method was added to String for easier global replacements. Logical
            assignment operators like &&=, ||=, and ??= simplify code.
            Additionally, Promise.any and AggregateError were introduced to
            enhance promise handling.
          </Text>
        </View>

        <View style={styles.footerContainer}>
          <TouchableOpacity
            onPress={() =>
              openWebsite(
                'https://blog.learncodeonline.in/whats-new-in-javascript-21-es12',
              )
            }
          >
            <Text style={styles.socialLinks}>Read More</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
