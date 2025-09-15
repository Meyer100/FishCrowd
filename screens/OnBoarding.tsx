import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { appColors, appFonts } from '../constants/appTheme';
import appMetrics from '../constants/appMetrics';
import { ErrorCode } from '../enums/ErrorCode';
import { errorMessages } from '../constants/errorMessages';

// Slide components (you can make as many as you want)
import OnboardingSlideOne from '../components/onboarding/OnboardingSlideOne';
import OnboardingSlideTwo from '../components/onboarding/OnboardingSlideTwo';
import OnboardingSlideThree from '../components/onboarding/OnboardingSlideThree';
import UserService from '../services/UserService';
import { getPersistentDeviceId } from '../utils/deviceId';
import { useUser } from '../contexts/UserContext';
import { useToast } from '../contexts/ToastProvider';

export default function OnBoarding() {
  const [index, setIndex] = useState(0);
  const [name, setName] = useState('');
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  

  const { setUser } = useUser();
  const { show } = useToast();

  const slides = [
    <OnboardingSlideOne key="s1" />,
    <OnboardingSlideTwo key="s2" name={name} setName={setName}/>,
    <OnboardingSlideThree key="s2" accepted={acceptedPrivacy} setAcceptedPrivacy={setAcceptedPrivacy}/>,
  ];

  const isLast = index === slides.length - 1;

  const handleNext = () => {
    if (!isLast) setIndex((i) => i + 1);
    else {
      createNewUser();
    }
    console.log(name);
  };

  const createNewUser = async () => {
    try {
      /* Gets id */
      const id = await getPersistentDeviceId();
      const response = await UserService.createUser({ username: name, deviceId: id });
      if(response.errorCode !== ErrorCode.None) {
          const message = errorMessages[response.errorCode] ?? 'Ukendt fejl.';
          show(message, 'error');
        return;
      }
      setUser(response.data);
      console.log(response.data);
      
      console.log('User created successfully:', response);
    } catch (error) {
      show('Server fejl', 'error');
      console.error('Error creating user:', error);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Render current slide content */}
      {slides[index]}

      {/* Steps */}
      <View style={styles.stepsContainer}>
        {slides.map((_, i) => (
          <View
            key={i}
            style={[
              styles.step,
              { backgroundColor: i === index ? appColors.global.accentBlueColor : appColors.global.secondaryBlackColor },
            ]}
          />
        ))}
      </View>

      {/* Next button */}
      <View style={styles.nextBtnContainer}>
        <TouchableOpacity style={[styles.nextBtn, {opacity: (index === 1 && name.length < 2 || index === 2 && acceptedPrivacy === false) ? 0.5 : 1}]} onPress={handleNext} disabled={(index === 1 && name.length < 2 || index === 2 && acceptedPrivacy === false)}>
          <Text style={styles.nextText}>{isLast ? 'Start' : 'Næste'}</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 15,
    marginHorizontal: appMetrics.onboarding.horizontalMargin,
  },
  stepsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
  },
  step: {
    height: 10,
    width: 10,
    borderRadius: 5,
  },
  nextBtnContainer: {
    alignItems: 'center',
  },
  nextBtn: {
    backgroundColor: appColors.global.accentBlueColor,
    height: 50,
    borderRadius: 30,
    width: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextText: {
    color: appColors.global.textWhite,
    fontFamily: appFonts.semiBold,
    fontSize: 18,
  },
});
