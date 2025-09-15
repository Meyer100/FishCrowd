// components/FishList.tsx
import React, { useMemo } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ImageSourcePropType,
} from "react-native";
import { Image } from "expo-image";
import { searchBait } from "../../data/baitList";
import { appColors, appFonts } from "../../constants/appTheme";
import { BottomSheetFlashList } from "@gorhom/bottom-sheet";
import { BaitType } from "../../enums/BaitType";

export type BaitItem = {
  name: string;
  image: ImageSourcePropType;
  type: BaitType; // Or FishType enum
};

type BaitListCompProps = {
  onSelect?: (type: BaitType) => void; // returns enum value
  searchTerm?: string;
};

const BaitListComp = ({ onSelect, searchTerm = "" }: BaitListCompProps) => {

  const data = useMemo(() => searchBait(searchTerm), [searchTerm]);

  return (
    <BottomSheetFlashList<BaitItem>
      data={data}
      keyExtractor={(item) => item.type}
      numColumns={3}
      nestedScrollEnabled
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingVertical: 10 }}
      estimatedItemSize={7}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.item}
          onPress={() => onSelect?.(item.type)}
        >
          <View style={styles.circle}>
            <Image
              source={item.image}
              style={styles.image}
              contentFit="contain"
            />
          </View>
          <Text style={styles.name}>{item.name}</Text>
        </TouchableOpacity>
      )}
    />
  );
};

export default BaitListComp;

const styles = StyleSheet.create({
  item: {
    flex: 1,
    alignItems: "center",
  },
  circle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: appColors.global.primaryBlackColor,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: 75,
    height: 40,
  },
  name: {
    marginTop: 5,
    color: appColors.global.textWhite,
    fontFamily: appFonts.regular,
    fontSize: 14,
  },
});
