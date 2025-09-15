import { ImageSourcePropType, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import { Image } from 'expo-image';
import { appColors, appFonts } from '../../constants/appTheme';
import { BottomSheetTextInput } from '@gorhom/bottom-sheet';

export type FishMetricsCompProps = {
    image: ImageSourcePropType;
    placeholder: string;
    metric: string;
    value?: string;
    onChangeValue?: (text: string) => void;
}

const FishMetricsComp = ({image, placeholder, metric, value, onChangeValue} : FishMetricsCompProps) => {
  return (
    <View style={styles.container}>
        <View style={styles.row}>
            <View style={styles.leftContainer}>
                <View style={styles.imageContainer}>
                    <Image style={styles.image} source={image} contentFit='contain'/>
                </View>

                <View style={styles.inputContainer}>
                    <BottomSheetTextInput 
                    style={styles.input} 
                    placeholder={placeholder} 
                    keyboardType='numeric' 
                    maxLength={7} 
                    placeholderTextColor={appColors.global.textGray}
                    value={value}
                    onChangeText={onChangeValue}
                    returnKeyType='done' />
                </View>
            </View>

        <View style={styles.metricContainer}>
            <Text style={styles.metricText}>{metric}</Text>
        </View>
        </View>
    </View>
  )
}

export default FishMetricsComp

const styles = StyleSheet.create({
    container: {
        backgroundColor: appColors.global.secondaryBlackColor,
        borderRadius: 20,
        marginVertical: 10,
        overflow: 'hidden',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 10,
        paddingHorizontal: 15,
    },
    leftContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        flex: 1,
    },
    imageContainer: {
    
    },
    image: {
        height: 50,
        width: 50,
    },
    inputContainer: {
        flex: 1,
    },
    input: {
        fontSize: 16,
        color: appColors.global.textWhite,
        fontFamily: appFonts.regular,
    },
    metricContainer: {
    },
    metricText: {
        color: appColors.global.textWhite,
        fontFamily: appFonts.regular,
    },
})