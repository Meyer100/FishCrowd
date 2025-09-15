import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import appMetrics from '../../constants/appMetrics'
import { appColors, appFonts } from '../../constants/appTheme'
import { Image } from 'expo-image'
import AcceptTermsCheckbox from './AcceptTermsCheckbox'
import * as Location from "expo-location";
import { useToast } from '../../contexts/ToastProvider'

interface OnboardingSlideThreeProps {
  accepted: boolean;
  setAcceptedPrivacy: (accepted: boolean) => void;
}

const OnboardingSlideThree = ({accepted, setAcceptedPrivacy} : OnboardingSlideThreeProps) => {

  const { show } = useToast();

  const requestLocationPermission = async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        show('Tilladelse til placering afvist', 'error');
        return;
      }
      console.log('Virker!');
  }

  return (
    <View style={styles.slide}>
      <Text style={styles.title}>Advokat fisken</Text>

      <Image style={styles.image} source={require('../../assets/icons/shared/fishLawyer.png')}/>

      <View style={styles.textContainer}>
        <Text style={styles.subTitle}>Sidste skridt</Text>
        <Text style={styles.breadText}>Den klassiske side med alle reglerne… godt vores advokat-fisk har kogt det hele ned til bare dette</Text>
      </View>

      <View style={styles.accessContainer}>
        <AcceptTermsCheckbox
        checked={accepted}
        onToggle={() => setAcceptedPrivacy && setAcceptedPrivacy(!accepted)}
        //onPressSubtitle={() => navigation.navigate('Terms')} // or openLink(...)
        />

        <View style={styles.ruleContainer}>
          <Image style={styles.badgeIcon} source={require('../../assets/icons/onboarding/fishIndicator.png')} />

          <View style={styles.leftTextContainer}>
            <TouchableOpacity style={styles.acceptBtn} onPress={requestLocationPermission}>
                <Text style={styles.acceptText}>Giv os adgang til din placering</Text>
            </TouchableOpacity>
            <Text style={styles.placementAcceptText}>Uden adgang til din placering kan du kun se fangster i appen - du vil ikke kunne dele egne fangster eller se relevante spots i nærheden</Text>
          </View>
        </View>

      </View>
    </View>
  )
}

export default OnboardingSlideThree

const styles = StyleSheet.create({
    slide: {
        flex: 1,
        gap: 15,
    },
    title: {
        fontSize: appMetrics.onboarding.title - 5,
        color: appColors.global.textWhite,
        fontFamily: appFonts.semiBold,
        textAlign: 'center',
    },
    image: {
        height: 300,
        width: 300,
        alignSelf: 'center',
    },
    textContainer: {},
    subTitle: {
        fontSize: 20,
        color: appColors.global.textWhite,
        fontFamily: appFonts.semiBold,
    },
    breadText: {
        fontSize: 14,
        color: appColors.global.textGray,
        fontFamily: appFonts.regular,
    },
    accessContainer: {
        gap: 15,
    },
    ruleContainer: {
        flexDirection: 'row',
        gap: 10,
    },
    badgeIcon: {
        height: 45,
        width: 45,
    },
    leftTextContainer: {},
    acceptBtn: {
        height: 40,
        backgroundColor: appColors.global.secondaryBlackColor,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        width: 200,
    },
    acceptText: {
        color: appColors.global.textWhite,
        fontFamily: appFonts.regular,
        fontSize: 12,
        textAlign: 'center',
    },
    placementAcceptText: {
        color: appColors.global.textGray,
        fontFamily: appFonts.regular,
        fontSize: 12,
        marginTop: 5,
    },
})