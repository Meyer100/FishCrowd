import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Image } from 'expo-image'
import { appColors, appFonts } from '../../constants/appTheme'

type StatsCardProps = {
  imageSource: any; // Or: ImageSourcePropType (if using react-native Image)
  title: string;
  amount: string | number;
};

const StatsCard = ({ imageSource, title, amount }: StatsCardProps) => {
  return (
    <View style={styles.container}>
        <View style={styles.card}>
            <Image style={styles.image} source={imageSource} />
            
            <View style={styles.textContainer}>
                <Text style={styles.titleText}>{title}</Text>
                <Text style={styles.undertitleText}>{amount}</Text>
            </View>
        </View>
    </View>
  )
}

export default StatsCard

const styles = StyleSheet.create({
    container: {
        flex: 1,
        },
    card: {
        backgroundColor: appColors.global.secondaryBlackColor,
        paddingVertical: 10,
        paddingHorizontal: 5,
        borderRadius: 20,
        flexDirection: 'row',
    },
    image: {
        height: 60,
        width: 60,
    },
    textContainer: {
        justifyContent: 'center',
    },
    titleText: {
        color: appColors.global.textWhite,
        fontFamily: appFonts.regular,
        fontSize: 14,
    },
    undertitleText: {
        color: appColors.global.textWhite,
        fontFamily: appFonts.semiBold,
        fontSize: 18,
    },
})