import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native';
import React, { useState } from 'react';

//importing Validation
import * as y from 'yup';
import { Formik } from 'formik';
import BouncyCheckbox from 'react-native-bouncy-checkbox';

const passwordSchema = y.object().shape({
  passwordLength: y
    .number()
    .min(6, 'Length Should be Minimum 6 Characters')
    .max(16, 'Length should be Maximum of 16 characters')
    .required('Length is Required'),
});

interface UserTheme {
  colorScheme: 'light' | 'dark';
}

export default function App() {
  //theme
  const colorScheme = (useColorScheme() || 'light') as 'light' | 'dark';
  const styles = getStyles({ colorScheme });

  const [password, setPassword] = useState('');
  const [isPassGenerated, setIsPassGenerated] = useState(false);

  const [isLowercase, setIsLowercase] = useState(true);
  const [isUppercase, setIsUppercase] = useState(false);
  const [isNumbers, setIsNumbers] = useState(false);
  const [isSymbols, setIsSymbols] = useState(false);

  const generatePasswordString = (passwordLength: number) => {
    let characterList = '';

    const upperCaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowerCaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '1234567890';
    const specialCharacters = '!@#$%^&*()_+';

    if (isUppercase) {
      characterList += upperCaseChars;
    }
    if (isLowercase) {
      characterList += lowerCaseChars;
    }
    if (isNumbers) {
      characterList += numbers;
    }
    if (isSymbols) {
      characterList += specialCharacters;
    }

    const passwordResult = createPassword(characterList, passwordLength);

    //now we add thiss in the state
    setPassword(passwordResult);
    setIsPassGenerated(true);
  };

  const createPassword = (characters: string, passwordLength: number) => {
    let result = '';
    for (let i = 0; i < passwordLength; i++) {
      const charIdx = Math.floor(Math.random() * characters.length);
      result += characters.charAt(charIdx);
    }
    return result;
  };

  const resetPasswordState = () => {
    //here we reset the state by hardcoding them
    setPassword('');
    setIsLowercase(true);
    setIsUppercase(false);
    setIsNumbers(false);
    setIsSymbols(false);
    setIsPassGenerated(false);
  };
  return (
    <ScrollView keyboardShouldPersistTaps>
      <SafeAreaView style={styles.appContainer}>
        <View style={styles.formContainer}>
          <Text style={styles.title}>Password Generator</Text>
          <Formik
            initialValues={{ passwordLength: '' }}
            validationSchema={passwordSchema}
            onSubmit={values => {
              console.log(values);
              generatePasswordString(Number(values.passwordLength));
            }}
          >
            {({
              values,
              errors,
              touched,
              handleChange,
              isValid,
              handleBlur,
              handleSubmit,
              handleReset,
            }) => (
              <>
                <View style={styles.inputWrapper}>
                  <View style={styles.inputColumn}>
                    <Text style={styles.heading}>Password Length</Text>
                    {touched.passwordLength && errors.passwordLength && (
                      <Text style={styles.errorText}>
                        {errors.passwordLength}
                      </Text>
                    )}
                  </View>
                  <TextInput
                    style={styles.inputStyle}
                    value={values.passwordLength}
                    onChangeText={handleChange('passwordLength')}
                    placeholder="Ex: 8"
                    keyboardType="number-pad"
                  />
                </View>

                <View style={styles.inputWrapper}>
                  <Text style={styles.heading}>Include LowerCase (a,b..)</Text>
                  <View style={styles.bouncyView}>
                    <BouncyCheckbox
                      useBuiltInState={false}
                      isChecked={isLowercase}
                      onPress={() => setIsLowercase(!isLowercase)}
                      fillColor="#29AB87"
                    />
                  </View>
                </View>
                <View style={styles.inputWrapper}>
                  <Text style={styles.heading}>
                    Include Uppercase (A,B,C...)
                  </Text>
                  <View style={styles.bouncyView}>
                    <BouncyCheckbox
                      useBuiltInState={false}
                      isChecked={isUppercase}
                      onPress={() => setIsUppercase(!isUppercase)}
                      fillColor="#fed85d"
                    />
                  </View>
                </View>
                <View style={styles.inputWrapper}>
                  <Text style={styles.heading}>Include Numbers</Text>
                  <View style={styles.bouncyView}>
                    <BouncyCheckbox
                      useBuiltInState={false}
                      isChecked={isNumbers}
                      onPress={() => setIsNumbers(!isNumbers)}
                      fillColor="#c9f2dc"
                    />
                  </View>
                </View>
                <View style={styles.inputWrapper}>
                  <Text style={styles.heading}>Include Symbols</Text>
                  <View style={styles.bouncyView}>
                    <BouncyCheckbox
                      useBuiltInState={false}
                      isChecked={isSymbols}
                      onPress={() => setIsSymbols(!isSymbols)}
                      fillColor="#fc80a5"
                    />
                  </View>
                </View>

                <View style={styles.formActions}>
                  <TouchableOpacity
                    disabled={!isValid}
                    style={styles.primaryBtn}
                    onPress={() => handleSubmit()}
                  >
                    <Text style={styles.primaryBtnTxt}>Generate</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.secondaryBtn}
                    onPress={() => {
                      handleReset();
                      resetPasswordState();
                    }}
                  >
                    <Text style={styles.secondaryBtnTxt}>Reset</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </Formik>
        </View>
        {isPassGenerated ? (
          <View style={[styles.card, styles.cardElevated]}>
            <Text style={styles.subTitle}>Result:</Text>
            <Text style={styles.description}>Long Press to copy</Text>
            <Text selectable style={styles.generatedPassword}>
              {password}
            </Text>
          </View>
        ) : null}
      </SafeAreaView>
    </ScrollView>
  );
}

const getStyles = ({ colorScheme }: UserTheme) =>
  StyleSheet.create({
    appContainer: {
      flex: 1,
      paddingTop: 40,
      minHeight: '100%', // Ensures background covers the whole screen
      backgroundColor: colorScheme === 'dark' ? '#181A20' : '#fff',
    },
    formContainer: {
      margin: 8,
      padding: 8,
      backgroundColor: colorScheme === 'dark' ? '#23262F' : '#fff',
      borderRadius: 8,
    },
    title: {
      fontSize: 32,
      fontWeight: '600',
      marginBottom: 15,
      color: colorScheme === 'dark' ? '#fff' : '#181A20',
    },
    subTitle: {
      fontSize: 26,
      fontWeight: '600',
      marginBottom: 2,
      color: colorScheme === 'dark' ? '#fff' : '#181A20',
    },
    description: {
      color: colorScheme === 'dark' ? '#A1A7B3' : '#758283',
      marginBottom: 8,
    },
    heading: {
      fontSize: 15,
      color: colorScheme === 'dark' ? '#fff' : '#181A20',
    },
    inputWrapper: {
      marginBottom: 15,
      justifyContent: 'space-between',
      alignItems: 'center',
      flexDirection: 'row',
    },
    bouncyView: {
      marginLeft: 16,
    },
    inputColumn: {
      flexDirection: 'column',
    },
    inputStyle: {
      padding: 8,
      width: '30%',
      borderWidth: 1,
      borderRadius: 4,
      borderColor: colorScheme === 'dark' ? '#444' : '#16213e',
      color: colorScheme === 'dark' ? '#fff' : '#181A20',
      backgroundColor: colorScheme === 'dark' ? '#23262F' : '#fff',
    },
    errorText: {
      fontSize: 12,
      color: '#ff0d10',
    },
    formActions: {
      flexDirection: 'row',
      justifyContent: 'center',
    },
    primaryBtn: {
      width: 120,
      padding: 10,
      borderRadius: 8,
      marginHorizontal: 8,
      backgroundColor: colorScheme === 'dark' ? '#3B82F6' : '#5DA3FA',
    },
    primaryBtnTxt: {
      color: '#fff',
      textAlign: 'center',
      fontWeight: '700',
    },
    secondaryBtn: {
      width: 120,
      padding: 10,
      borderRadius: 8,
      marginHorizontal: 8,
      backgroundColor: colorScheme === 'dark' ? '#374151' : '#CAD5E2',
    },
    secondaryBtnTxt: {
      textAlign: 'center',
      color: colorScheme === 'dark' ? '#fff' : '#181A20',
    },
    card: {
      padding: 12,
      borderRadius: 6,
      marginHorizontal: 12,
      backgroundColor: colorScheme === 'dark' ? '#23262F' : '#ffffff',
    },
    cardElevated: {
      elevation: 1,
      shadowOffset: {
        width: 1,
        height: 1,
      },
      shadowColor: colorScheme === 'dark' ? '#000' : '#333',
      shadowOpacity: 0.2,
      shadowRadius: 2,
    },
    generatedPassword: {
      fontSize: 22,
      textAlign: 'center',
      marginBottom: 12,
      color: colorScheme === 'dark' ? '#fff' : '#000',
    },
  });
