import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  Pressable,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Image } from 'expo-image';
import appMetrics from '../../constants/appMetrics';
import { appColors, appFonts } from '../../constants/appTheme';

interface OnboardingSlideTwoProps {
  name: string;
  setName: (name: string) => void;
}

const OnboardingSlideTwo = ({name, setName} : OnboardingSlideTwoProps) => {
  const dismiss = () => Keyboard.dismiss();
  const [error, setError] = useState(false);
  const [deviceId, setDeviceId] = useState('');


  const submitName = () => {
    if(name.length < 2 || name.length > 20) {
      setError(true);
    }
    dismiss();
  }

  const setNameAndVerifyError = (text: string) => {
    if(name.length < 2 || name.length > 20) {
      setError(true);
    }
    else {
      setError(false);
    }
    setName(text);
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.select({ ios: 'padding', android: 'height' })}
      keyboardVerticalOffset={Platform.select({ ios: 12, android: 0 })} // tweak if header exists
    >
      {/* Press anywhere to dismiss keyboard */}
      <Pressable style={{ flex: 1 }} onPress={dismiss}>
        {/* Scroll if keyboard would hide lower content on small screens */}
        <ScrollView
          contentContainerStyle={styles.slide}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>Information</Text>

          <Image
            style={styles.image}
            source={require('../../assets/icons/onboarding/nameImage.png')}
          />

          <View style={styles.textContainer}>
            <Text style={styles.subTitle}>Hvad må vi kalde dig?</Text>
            <Text style={styles.breadText}>
              Vælg et navn, så andre kan dele fangster med dig — og du kan dele
              dine egne tilbage
            </Text>
          </View>

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Mads..."
              placeholderTextColor="#808080"
              returnKeyType="done"
              maxLength={20}
              onSubmitEditing={submitName}
              onChangeText={setNameAndVerifyError}
            />
            <Text style={styles.disclaimerText}>
              Dit navn er ikke dit endelige brugernavn. Der tilføjes automatisk
              et ID bagefter, f.eks. Mads#3213
            </Text>
            {error ?
              <View style={styles.errorContainer}>
                <Text style={styles.errorText}>Navn skal være mere end 2 og mindre end x karakter </Text>
              </View>
             : null}

          </View>


          <View style={styles.alreadyUserContainer}>
            <TouchableOpacity style={styles.userBtn}>
              <Image style={styles.userIcon} source={require('../../assets/icons/shared/userIcon.png')} />
              <Text style={styles.userText}>Jeg har allerde en bruger</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </Pressable>
    </KeyboardAvoidingView>
  );
}

export default OnboardingSlideTwo;

const styles = StyleSheet.create({
  slide: {
    flexGrow: 1,
    gap: 20,
    paddingBottom: 20, // breathing room above keyboard
  },
  title: {
    fontSize: appMetrics.onboarding.title,
    color: appColors.global.textWhite,
    fontFamily: appFonts.semiBold,
    textAlign: 'center',
  },
  image: {
    height: 320,
    width: 320,
    alignSelf: 'center',
  },
  textContainer: {
    alignItems: 'center',
    gap: 2,
  },
  subTitle: {
    fontSize: 20,
    color: appColors.global.textWhite,
    fontFamily: appFonts.semiBold,
  },
  breadText: {
    fontSize: 14,
    color: appColors.global.textGray,
    fontFamily: appFonts.regular,
    textAlign: 'center',
  },
  inputContainer: {
    gap: 5,
  },
  input: {
    height: 50,
    borderRadius: 15,
    padding: 10,
    backgroundColor: appColors.global.secondaryBlackColor,
    fontSize: 16,
    color: appColors.global.textWhite,
  },
  disclaimerText: {
    fontSize: 10,
    color: appColors.global.textGray,
    marginLeft: 5,
  },
  errorContainer: {},
  errorText: {
    fontSize: 10,
    color: '#FE4848',
  },
  alreadyUserContainer: {},
  userBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  userIcon: {
    height: 30,
    width: 30,
    opacity: 0.5
  },
  userText: {
    fontSize: 14,
    color: appColors.global.textWhite,
    fontFamily: appFonts.regular,
    opacity: 0.5,
  },
});
