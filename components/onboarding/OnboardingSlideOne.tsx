import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { appColors, appFonts } from '../../constants/appTheme';
import appMetrics from '../../constants/appMetrics';

export default function OnboardingSlideOne() {
  return (
    <View style={styles.slide}>
      <Text style={styles.title}>FishCrowd</Text>

      <Image style={styles.image} source={require('../../assets/icons/onboarding/mapImage.png')} />

      <Text style={styles.subTitle}>Se hvor der bliver fanget fisk og find dit næste spot</Text>

      <View style={styles.badgeContainer}>
        <View style={styles.badge}>
          <Image style={styles.badgeIcon} source={require('../../assets/icons/onboarding/fishIndicator.png')} />
          <Text style={styles.badgeText}>Track live fangster</Text>
        </View>

        <View style={styles.badge}>
          <Image style={styles.badgeIcon} source={require('../../assets/icons/onboarding/fishHistory.png')} />
          <Text style={styles.badgeText}>Historik over alle fangster</Text>
        </View>

        <View style={styles.badge}>
          <Image style={styles.badgeIcon} source={require('../../assets/icons/shared/premiumCrown.png')} />
          <Text style={styles.badgeText}>Få adgang til nyeste opdateringer med premium</Text>
        </View>

        <View style={styles.badge}>
          <Image style={styles.badgeIcon} source={require('../../assets/icons/shared/fishShareIcon.png')} />
          <Text style={styles.badgeText}>Del fangster med andre</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  slide: {
    flex: 1,
    gap: 15,
    marginTop: 0,
  },
  title: {
    fontSize: appMetrics.onboarding.title,
    color: appColors.global.textWhite,
    fontFamily: appFonts.semiBold,
    textAlign: 'center',
  },
  image: {
    height: 260,
    width: 200,
    borderRadius: 10,
    alignSelf: 'center',
  },
  subTitle: {
    fontSize: 16,
    color: appColors.global.textGray,
    fontFamily: appFonts.regular,
    width: 277,
    textAlign: 'center',
    alignSelf: 'center',
  },
  badgeContainer: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    gap: 10,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  badgeIcon: {
    height: 50,
    width: 50,
  },
  badgeText: {
    fontSize: 16,
    color: appColors.global.textWhite,
    fontFamily: appFonts.regular,
  },
});
