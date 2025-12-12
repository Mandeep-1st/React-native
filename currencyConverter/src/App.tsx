import {
  FlatList,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { currencyByRupee } from './constants';
import CurrencyButton from './components/CurrencyButton';
import Snackbar from 'react-native-snackbar';
import { useState } from 'react';

function App() {
  const [inputValue, setInputValue] = useState('');
  const [resultValue, setResultValue] = useState('');
  const [targetCurrency, setTargetCurrency] = useState('');

  const buttonPress = (targetValue: Currency) => {
    if (!inputValue) {
      return Snackbar.show({
        text: 'Enter some value to convert',
        backgroundColor: '#EA7773',
        textColor: '#000000',
      });
    }

    const inputAmount = parseFloat(inputValue);
    if (!isNaN(inputAmount)) {
      const convertedValue = inputAmount * targetValue.value;
      const result = `${targetValue.symbol} ${convertedValue.toFixed(2)} 🤑`;
      setResultValue(result);
      setTargetCurrency(targetValue.name);
    } else {
      return Snackbar.show({
        text: 'Not a valid Number',
        backgroundColor: '#f4be2c',
        textColor: '#000000',
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar />
      <View style={styles.container}>
        <View style={styles.topContainer}>
          <View style={styles.rupeesContainer}>
            <Text style={styles.rupee}>₹</Text>
            <TextInput
              maxLength={14}
              value={inputValue}
              clearButtonMode="always"
              onChangeText={setInputValue}
              keyboardType="number-pad"
              placeholder="Enter amount in Rupees"
              style={styles.inputAmountField}
            />
          </View>
          {resultValue && <Text style={styles.resultTxt}>{resultValue}</Text>}
        </View>
        <View style={styles.bottomContainer}>
          <FlatList
            numColumns={3}
            data={currencyByRupee}
            keyExtractor={item => item.name}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => buttonPress(item)}
                style={[
                  styles.button,
                  targetCurrency == item.name && styles.selected,
                ]}
              >
                <CurrencyButton {...item} />
              </Pressable>
            )}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#23272F',
    paddingHorizontal: 16,
    paddingTop: 32, // Add padding to avoid merging with notch
  },
  topContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
  },
  resultTxt: {
    fontSize: 36,
    color: '#fff',
    fontWeight: 'bold',
    marginTop: 24,
    letterSpacing: 1,
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 4,
  },
  rupee: {
    marginRight: 10,
    fontSize: 28,
    color: '#FFD700',
    fontWeight: 'bold',
  },
  rupeesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2D313A',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  inputAmountField: {
    height: 44,
    width: 200,
    padding: 10,
    borderRadius: 6,
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 4,
    // Improved visibility and border
    borderColor: '#FFD700',
    borderWidth: 1.5,
    color: '#fff',
  },
  bottomContainer: {
    flex: 3,
    justifyContent: 'center',
    marginTop: 12,
  },
  button: {
    flex: 1,
    margin: 10,
    height: 100,
    width: '100%',
    borderRadius: 14,
    backgroundColor: '#353B48',
    elevation: 4,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selected: {
    backgroundColor: '#FFD700',
    borderColor: '#fff',
    borderWidth: 2,
  },
});

export default App;
