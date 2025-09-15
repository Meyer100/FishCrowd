import React, { useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput } from 'react-native';
import { Image } from 'expo-image';
import { appColors, appFonts } from '../../constants/appTheme';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';

type RegisterTileProps = {
  imageSource: any;
  nothingSelectedError : boolean,
  text: string | undefined;
  placeholderSearch : string
  expanded?: boolean;
  onPress?: () => void;
  children?: React.ReactNode;
  searchValue?: string;
  onChangeSearch?: (val: string) => void;
};

const EXPANDED_HEIGHT = 200; // or adjust as needed

const RegisterTile = ({
  imageSource,
  nothingSelectedError,
  text,
  placeholderSearch,
  expanded = false,
  onPress,
  children,
  searchValue,
  onChangeSearch
}: RegisterTileProps) => {
  const contentHeight = useSharedValue(0);

  useEffect(() => {
    contentHeight.value = withTiming(expanded ? EXPANDED_HEIGHT : 0, { duration: 350 });
  }, [expanded]);

  const animatedContent = useAnimatedStyle(() => ({
    height: contentHeight.value,
    opacity: contentHeight.value === 0 ? 0 : 1,
  }));

  return (
    <View style={[styles.container, {borderColor: 'red', borderWidth: nothingSelectedError ? 1 : 0,}]}>
      <TouchableOpacity
        style={styles.row}
        onPress={onPress}
        activeOpacity={0.8}
      >
        <View style={styles.leftContainer}>
          <Image style={styles.image} source={imageSource} contentFit='contain' />
            {expanded ? (
              <TextInput
                style={styles.input}
                placeholder={placeholderSearch}
                placeholderTextColor={appColors.global.textGray}
                value={searchValue}
                onChangeText={onChangeSearch}
              />
            ) : (
              <Text style={styles.text}>{text}</Text>
            )}
        </View>
          <Image
            style={styles.nextImage}
            source={require('../../assets/icons/mapScreen/downArrow.png')}
          />
      </TouchableOpacity>
      {/* Animated expanded content below the row */}
      <Animated.View style={[styles.expandedContent, animatedContent]}>
        {/* Only render children when expanded, to avoid "phantom" space */}
        {expanded ? children : null}
      </Animated.View>
    </View>
  );
};

export default RegisterTile;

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
  },
  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1, // so it takes up all row space except right content
  },
  image: {
    height: 50,
    width: 50,
  },
  input: {
    flex: 1, // fill remaining space in leftContainer
    color: appColors.global.textWhite,
    fontFamily: appFonts.regular,
    fontSize: 16,
    backgroundColor: appColors.global.primaryBlackColor,
    height: 40,
    borderRadius: 20,
    paddingHorizontal: 10,
    marginRight: 10,
  },
  text: {
    color: appColors.global.textWhite,
    fontFamily: appFonts.regular,
    fontSize: 16,
  },
  nextImage: {
    height: 30,
    width: 30,
  },
  expandedContent: {
    paddingHorizontal: 10,
    backgroundColor: 'transparent', // Or any other color if you want
  },
});
