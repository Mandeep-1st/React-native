import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { JSX, useState } from 'react';

export default function App(): JSX.Element {
  const [randomBgColor, setRandomBgColor] = useState('#ffffff');

  const generateColor = () => {
    const hexRange = '0123456789ABCDEF'; //this are the only characters that make Hexadecimal system.
    let newColor = '#';

    for (let i = 0; i < 6; i++) {
      let randomValue = Math.floor(Math.random() * 16); // 0 to 15
      newColor += hexRange.charAt(randomValue);
    }

    //you will get a new color here, set it in the state
    setRandomBgColor(newColor);
  };

  function handlePress() {
    generateColor();
  }

  return (
    <>
      <StatusBar backgroundColor={'#000000'} />
      <View style={[styles.container, { backgroundColor: randomBgColor }]}>
        <TouchableOpacity onPress={handlePress}>
          <View style={styles.actionBtn}>
            <Text style={styles.btnText}>Press me</Text>
          </View>
        </TouchableOpacity>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionBtn: {
    borderRadius: 12,
    backgroundColor: '#6A1B4D',
    paddingVertical: 10,
    paddingHorizontal: 40,
  },
  btnText: {
    fontSize: 24,
    color: '#fff',
    textTransform: 'uppercase',
  },
});
