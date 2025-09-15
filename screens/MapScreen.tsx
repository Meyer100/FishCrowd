import React, { use, useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import ClusterMapView from 'react-native-map-clustering';
import RNMapView, { Marker, Region } from 'react-native-maps';
import { BottomSheetModal, BottomSheetModalProvider, BottomSheetView } from '@gorhom/bottom-sheet';
import { Image } from 'expo-image';
import * as Location from "expo-location";

import FishPulseMarker from '../components/mapScreen/FishPulseMarker';
import RegisterFishCaughtModal from '../components/mapScreen/RegisterFishCaughtModal';

import { appColors } from '../constants/appTheme';
import appMetrics from '../constants/appMetrics';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import FishService from '../services/FishService';
import { FishCaughtResponse } from '../models/Models';

const DEFAULT_REGION: Region = {
  latitude: 56.13613,
  longitude: 8.97662,
  latitudeDelta: 0.1,
  longitudeDelta: 0.1,
};

export default function MapScreen() {
  // NOTE: clustering MapView extends RN MapView, so this ref type is fine
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [isLocationAllowed, setIsLocationAllowed] = useState(false);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [catches, setCatches] = useState<FishCaughtResponse[]>([]);

  const bottomSheetModalRef = useRef<BottomSheetModal>(null);
  const snapPoints = useMemo(() => ['80%'], []);

  const openBottomSheet = async () => {
    // ask permission + fetch coords
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      console.warn("Permission denied");
      return;
    }

    const location = await Location.getCurrentPositionAsync({});
    setCoords({
      lat: location.coords.latitude,
      lng: location.coords.longitude,
    });
    bottomSheetModalRef.current?.present();
  };

  const closeBottomSheet = () => {
    bottomSheetModalRef.current?.dismiss();
  }

  useEffect(() => {
    const getLocation = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        console.warn("Permission denied");
        setIsLocationAllowed(false);
        return;
      }
      setIsLocationAllowed(true);
    }
    getLocation();
  }, [])


  useEffect(() => {
    const test = async () => {
      const result = await FishService.getAllFish();
      setCatches(result.data);
      console.log(result.data);
    };

    test();
  },[])



  const navigateToUserScreen = () => navigation.navigate('User');

  return (
    <BottomSheetModalProvider>
      <View style={styles.container}>
        {/* Using the clustering MapView */}
        <ClusterMapView
          style={styles.map}
          // Clustering options (tweak as you like)
          radius={50}               // cluster radius in px
          extent={512}              // performance hint for large sets
          minPoints={2}             // min markers to form a cluster
          spiralEnabled             // nicely spreads markers when tapping a cluster
          animationEnabled          // animate cluster expansion
          clusterColor="#FF8A00"    // cluster bubble color
          clusterTextColor="#fff"
          tracksViewChanges={false} // perf if your markers are static images
          initialRegion={DEFAULT_REGION}
          showsUserLocation={true}
          mapPadding={{top: 60, right: 5, bottom: 0, left: 0}}
        >

                 {/* Header buttons */}
          <View style={styles.headerButtonsContainer}>
            <TouchableOpacity style={styles.headerButton}>
              <Image style={styles.headerIcon} source={require('../assets/icons/shared/premiumCrown.png')} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.headerButton} onPress={navigateToUserScreen}>
              <Image style={styles.headerIcon} source={require('../assets/icons/shared/userIcon.png')} />
            </TouchableOpacity>
          </View>

          {/* Zoom buttons */}
          <View style={styles.plusAndMinusButtonsContainer}>
            <TouchableOpacity style={styles.plusButton}>
              <Image style={styles.plusAndMinusIcon} source={require('../assets/icons/mapScreen/plusLocation.png')} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.minusButton}>
              <Image style={styles.plusAndMinusIcon} source={require('../assets/icons/mapScreen/minusLocation.png')} />
            </TouchableOpacity>
          </View>

          {/* Filter + add buttons */}
          <View style={styles.filterAndAddButtonsContainer}>
            <TouchableOpacity style={styles.filterAndAddButton}>
              <Image style={styles.filterAndAddIcon} source={require('../assets/icons/mapScreen/filterIcon.png')} />
            </TouchableOpacity>
            {isLocationAllowed ? 
              <TouchableOpacity style={styles.filterAndAddButton} onPress={openBottomSheet}>
                <Image style={styles.filterAndAddIcon} source={require('../assets/icons/mapScreen/plusLocation.png')} />
              </TouchableOpacity>
            : null}

          </View> 

          {/* Dynamically render markers */}
          {catches.map((fish) => (
            <Marker
              key={fish.fishId}
              coordinate={{ latitude: fish.lat, longitude: fish.lng }}
              tracksViewChanges={false}
            >
              <FishPulseMarker />
            </Marker>
          ))}

          {/* You can render many markers from an array: */}
          {/* {data.map(p => (
            <Marker key={p.id} coordinate={{ latitude: p.lat, longitude: p.lng }}>
              <CustomPin />
            </Marker>
          ))} */}
        </ClusterMapView>


        <BottomSheetModal
          ref={bottomSheetModalRef}
          index={0}
          snapPoints={snapPoints}
          backgroundStyle={{ backgroundColor: appColors.global.primaryBlackColor }}
        >
          <BottomSheetView>
            <RegisterFishCaughtModal coords={coords} close={closeBottomSheet}/>
          </BottomSheetView>
        </BottomSheetModal>
      </View>
    </BottomSheetModalProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { width: '100%', height: '100%' },

  headerButtonsContainer: {
    position: 'absolute',
    top: 50,
    right: appMetrics.mapScreen.absolutePositionHorizontal,
    zIndex: 5,
    flexDirection: 'row',
    gap: 15,
  },
  headerButton: {
    backgroundColor: appColors.global.primaryBlackColor,
    borderRadius: appMetrics.mapScreen.circularButtonDimensionBorderRadius,
    height: appMetrics.mapScreen.circularButtonDimension,
    width: appMetrics.mapScreen.circularButtonDimension,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerIcon: {
    width: appMetrics.mapScreen.iconSize,
    height: appMetrics.mapScreen.iconSize,
  },

  plusAndMinusButtonsContainer: {
    position: 'absolute',
    bottom: 150,
    left: appMetrics.mapScreen.absolutePositionHorizontal,
    zIndex: 5,
  },
  plusButton: {
    backgroundColor: appColors.global.primaryBlackColor,
    height: appMetrics.mapScreen.circularButtonDimension,
    width: appMetrics.mapScreen.circularButtonDimension,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: appColors.mapScreen.plusAndMinusDividerColor,
    borderBottomWidth: 0.5,
  },
  minusButton: {
    backgroundColor: appColors.global.primaryBlackColor,
    height: appMetrics.mapScreen.circularButtonDimension,
    width: appMetrics.mapScreen.circularButtonDimension,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: appColors.mapScreen.plusAndMinusDividerColor,
    borderTopWidth: 0.5,
  },
  plusAndMinusIcon: {
    height: appMetrics.mapScreen.iconSize,
    width: appMetrics.mapScreen.iconSize,
  },

  filterAndAddButtonsContainer: {
    zIndex: 5,
    position: 'absolute',
    bottom: 50,
    right: appMetrics.mapScreen.absolutePositionHorizontal,
    gap: 15,
  },
  filterAndAddButton: {
    backgroundColor: appColors.global.primaryBlackColor,
    height: appMetrics.mapScreen.circularButtonDimension,
    width: appMetrics.mapScreen.circularButtonDimension,
    borderRadius: appMetrics.mapScreen.circularButtonDimensionBorderRadius,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterAndAddIcon: {
    height: appMetrics.mapScreen.iconSize,
    width: appMetrics.mapScreen.iconSize,
  },
});
