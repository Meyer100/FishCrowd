import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Image } from 'expo-image'
import { appColors, appFonts } from '../../constants/appTheme'

const GeneralCard = () => {
  return (
    <TouchableOpacity>
      <View style={styles.card}>
        <View style={styles.leftContainer}>
            <Image style={styles.image} source={require('../../assets/icons/userScreen/settingsIcon.png')} />

            <View style={styles.textContainer}>
                <Text style={styles.title}>Settings</Text>
                <Text style={styles.underTitle}>Adjust app related settings</Text>
            </View>
        </View>



        <Image style={styles.arrowIcon} source={require('../../assets/icons/userScreen/nextIcon.png')} />
      </View>
    </TouchableOpacity>
  )
}

export default GeneralCard

const styles = StyleSheet.create({
    card: {
        backgroundColor: appColors.global.secondaryBlackColor,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 10,
        borderRadius: 20,
    },
    leftContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    image: {
        height: 40,
        width: 40,
    },
    textContainer: {
        justifyContent: 'center',
    },
    title: {
        fontSize: 18,
        color: appColors.global.textWhite,
        fontFamily: appFonts.semiBold,

    },
    underTitle: {
        fontSize: 14,
        color: appColors.global.textGray,
        fontFamily: appFonts.regular,
    },
    arrowIcon: {
        height: 36,
        width: 36,
    },
})