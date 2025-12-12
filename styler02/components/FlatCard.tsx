import {
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import React from 'react';

export default function FlatCard() {
  const isDarkMode = useColorScheme() === 'dark';
  return (
    <View>
      <Text
        style={[
          styles.headingText,
          isDarkMode ? styles.darkText : styles.lightText,
        ]}
      >
        Flat Card
      </Text>
      <ScrollView horizontal={true} style={styles.container}>
        <View
          style={[
            styles.cards,
            isDarkMode ? styles.darkCardOne : styles.cardOne,
          ]}
        >
          <Text style={isDarkMode ? styles.darkText : styles.lightText}>
            Red
          </Text>
        </View>
        <View
          style={[
            styles.cards,
            isDarkMode ? styles.darkCardTwo : styles.cardTwo,
          ]}
        >
          <Text style={isDarkMode ? styles.darkText : styles.lightText}>
            Green
          </Text>
        </View>
        <View
          style={[
            styles.cards,
            isDarkMode ? styles.darkCardThree : styles.cardThree,
          ]}
        >
          <Text style={isDarkMode ? styles.darkText : styles.lightText}>
            Blue
          </Text>
        </View>
        <View
          style={[
            styles.cards,
            isDarkMode ? styles.darkCardFour : styles.cardFour,
          ]}
        >
          <Text style={isDarkMode ? styles.darkText : styles.lightText}>
            Yellow
          </Text>
        </View>
        <View
          style={[
            styles.cards,
            isDarkMode ? styles.darkCardFive : styles.cardFive,
          ]}
        >
          <Text style={isDarkMode ? styles.darkText : styles.lightText}>
            Sky blue
          </Text>
        </View>
        <View
          style={[
            styles.cards,
            isDarkMode ? styles.darkCardSix : styles.cardSix,
          ]}
        >
          <Text style={isDarkMode ? styles.darkText : styles.lightText}>
            Purple
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  headingText: {
    fontSize: 24,
    fontWeight: 'bold',
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  container: {
    flex: 1,
    flexDirection: 'row',
  },
  cards: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 100,
    height: 100,
    borderRadius: 5,
    margin: 8,
  },
  cardOne: {
    backgroundColor: '#EF5354',
  },
  cardTwo: {
    backgroundColor: '#50DBB4',
  },
  cardThree: {
    backgroundColor: '#5DA3FA',
  },
  cardFour: {
    backgroundColor: '#F7C873',
  },
  cardFive: {
    backgroundColor: '#A3CBFA',
  },
  cardSix: {
    backgroundColor: '#B8B5FF',
  },
  darkCardOne: {
    backgroundColor: '#B71C1C', // dark red
  },
  darkCardTwo: {
    backgroundColor: '#00695C', // dark green
  },
  darkCardThree: {
    backgroundColor: '#0D47A1', // dark blue
  },
  darkCardFour: {
    backgroundColor: '#FF8F00', // dark yellow/orange
  },
  darkCardFive: {
    backgroundColor: '#0288D1', // dark sky blue
  },
  darkCardSix: {
    backgroundColor: '#6A1B9A', // dark purple
  },
  darkText: {
    color: '#fff',
  },
  lightText: {
    color: '#000',
  },
});
