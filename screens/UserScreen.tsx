import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Image } from 'expo-image'
import { SafeAreaView } from 'react-native-safe-area-context'
import {appColors, appFonts} from '../constants/appTheme'
import appMetrics from '../constants/appMetrics'
import StatsCard from '../components/userScreen/StatsCard'
import GeneralCard from '../components/userScreen/GeneralCard'

const UserScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.avatarContainer}>
        <TouchableOpacity style={styles.avatarButton}>
            <Image style={styles.avatarIcon} source={require('../assets/icons/userScreen/avatarIcon1.png')}/>
        </TouchableOpacity>
        <Text style={styles.username}>Mads#3213</Text>
      </View>

      {/* Stats Container */}
      <View style={styles.statsContainer}>
        <View style={styles.titleTextContainer}>
          <Text style={styles.titleText}>Stats</Text>
          <Text style={styles.underTitleText}>Tip: Click on tiles to view more</Text>
        </View>

        <View style={styles.cardStatsContainer}>

          <View style={styles.horizontalCardStatsContainer}>
          <StatsCard 
            imageSource={require('../assets/icons/shared/fish.png')} 
            title={'Fish Caught'} 
            amount={8}/>
          <StatsCard 
            imageSource={require('../assets/icons/shared/fishShareIcon.png')} 
            title={'Fish shared'} 
            amount={12}/>
          </View>

                    <View style={styles.horizontalCardStatsContainer}>
          <StatsCard 
            imageSource={require('../assets/icons/shared/fishWeightIcon.png')} 
            title={'Heaviest Fish'} 
            amount={8}/>
          <StatsCard 
            imageSource={require('../assets/icons/shared/fishHeightIcon.png')} 
            title={'Biggest Fish'} 
            amount={'173cm'}/>
          </View>
        </View>

        {/* General */}
        <View style={styles.generalContainer}>
          <Text style={styles.titleText}>General</Text>
          <GeneralCard />
          <GeneralCard />
          <GeneralCard />
        </View>
      </View>

      {/* Premium button showed if not premium */}
      <View style={styles.premiumContainer}>
        <TouchableOpacity style={styles.premiumButton}>
          <Text style={styles.premiumButtonText}>Access all features</Text>
          <Image style={styles.premiumIcon} source={require('../assets/icons/userScreen/premiumCrownDarkBlue.png')} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

export default UserScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginHorizontal: appMetrics.userScreen.horizontalMargin,
    },
    avatarContainer: {
        alignItems: 'center',
        gap: 5,
    },
    avatarButton: {
        height: 150,
        width: 150,
        borderRadius: 100,
        backgroundColor: appColors.global.secondaryBlackColor,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarIcon: {
        height: 100,
        width: 100,
    },
    username: {
        color: appColors.global.textWhite,
        fontFamily: appFonts.semiBold,
        fontSize: 28,
    },
    statsContainer: {
      gap: 10,
    },
    titleTextContainer: {},
    titleText: {
      color: appColors.global.textWhite,
      fontSize: 18,
      fontFamily: appFonts.semiBold,
    },
    underTitleText: {
      color: appColors.global.textGray,
      fontFamily: appFonts.regular,
    },
    cardStatsContainer: {
        flexDirection: 'column',
        gap: 15,
    },
    horizontalCardStatsContainer: {
      flexDirection: 'row',
      gap: 15,
    },
    generalContainer: {
      gap: 10,
    },
    premiumContainer: {
      flex: 1,
      justifyContent: 'flex-end',
    },
    premiumButton: {
      backgroundColor: appColors.global.accentBlueColor,
      flexDirection: 'row',
      gap: 5,
      justifyContent: 'center',
      alignItems: 'center',
      height: 60,
      borderRadius: 10,
    },
    premiumButtonText: {
      fontSize: 20,
      color: appColors.global.textWhite,
      fontFamily: appFonts.semiBold,
    },
    premiumIcon: {
      height: 28,
      width: 28,
    },
})