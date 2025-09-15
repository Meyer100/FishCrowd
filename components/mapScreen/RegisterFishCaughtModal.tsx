import { Keyboard, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useMemo, useState } from 'react'
import RegisterTile from './RegisterTile'
import { appColors, appFonts } from '../../constants/appTheme'
import appMetrics from '../../constants/appMetrics'
import FishListComp from './FishListComp'
import { AddFishRequest } from '../../models/Models'
import { FishType } from '../../enums/FishType'
import { fishList, getFishByType } from '../../data/fishList'
import { getBaitByType } from '../../data/baitList'
import BaitListComp from './BaitListComp'
import FishMetricsComp from './FishMetricsComp'
import { TouchableWithoutFeedback } from '@gorhom/bottom-sheet'
import * as Location from "expo-location";
import FishService from '../../services/FishService'
import { ErrorCode } from '../../enums/ErrorCode'
import { useToast } from '../../contexts/ToastProvider'
import { errorMessages } from '../../constants/errorMessages'
import { useUser } from '../../contexts/UserContext'

type RegisterFishCaughtModalProps = {
  coords: { lat: number; lng: number } | null;
  close: () => void;
};

const RegisterFishCaughtModal = ({ coords, close }: RegisterFishCaughtModalProps) => {

  const [expandedFish, setExpandedFish] = useState(false);
  const [expandedBait, setExpandedBait] = useState(false);
  const [fishSearch, setFishSearch] = useState('');
  const [baitSearch, setBaitSearch] = useState('');
  const [noFishSelectedError, setNoFishSelectedError] = useState(false);
  const { show } = useToast();
  const { user } = useUser();

  const [fish, setFish] = useState<AddFishRequest>({
    isPublic: true,
  });
  const selectedFish = useMemo(() => getFishByType(fish?.fishType), [fish?.fishType]);
  const selectedBait = useMemo(() => getBaitByType(fish?.baitType), [fish?.baitType]);

  // Func for adding fish to db
  const registerFishCaughtAsync = async () => {

    var fishForDB : AddFishRequest = fish;

    await Location.reverseGeocodeAsync({
      latitude: fish.lat ?? 0,
      longitude: fish.lng ?? 0,
    }).then((res) => {
      fishForDB.cityName = res[0]?.city ?? res[0]?.region ?? 'Ukendt';
    }).catch(() => {
      fishForDB.cityName = 'Ukendt';
    });

    if(fishForDB.fishType === undefined) {
      setNoFishSelectedError(true);
      return;
    }

    // fetching user access token
    fishForDB.accessCode = user?.accessToken;

    // Db call
    const response = await FishService.addFish(fishForDB);
    if(response.errorCode !== ErrorCode.None) {
      const message = errorMessages[response.errorCode] ?? 'Ukendt fejl';
      show(message, 'error');
    }

    // handle fish now with response
    // Remember to add fish to the context fish list
    show('Fangst gemt', 'success');
    close();
  }

  const toNumber = (s: string): number | undefined => {
    const n = Number(s.replace(',', '.'));
    return Number.isFinite(n) ? n : undefined;
  };

  useEffect(() => {
    if (coords) {
      setFish(prev => ({
        ...prev,
        lat: coords.lat,
        lng: coords.lng,
      }));
    }
  }, [coords])

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
    <View style={styles.container}>
      <View style={styles.tileContainer}>
        <Text style={styles.title}>Vælg Fisk | Påkrævet</Text>
        <RegisterTile imageSource={selectedFish?.image ?? require('../../assets/icons/shared/fish.png')} 
          text={selectedFish?.name ?? 'Ingen valgt'}
          nothingSelectedError={noFishSelectedError} 
          placeholderSearch='Ørred...' 
          expanded={expandedFish} 
          onPress={() => setExpandedFish((p) => !p)}
          searchValue={fishSearch}
          onChangeSearch={setFishSearch}>  
          <FishListComp 
              searchTerm={fishSearch}
              onSelect={(type: FishType) => {
              setFish((prev) => ({ ...prev, fishType: type }));
              setExpandedFish(false);
              setFishSearch('');
              }} />
        </RegisterTile>
      </View>

      <View style={styles.tileContainer}>
        <Text style={styles.title}>Vælg spinner | Valgfri</Text>
        <RegisterTile imageSource={selectedBait?.image ?? require('../../assets/icons/shared/lureIcon.png')} 
          text={selectedBait?.name ?? 'Ingen valgt'}
          nothingSelectedError={false}
          placeholderSearch='Spinner...' 
          expanded={expandedBait} 
          onPress={() => setExpandedBait((p) => !p)}
          onChangeSearch={setBaitSearch}>
            <BaitListComp 
              searchTerm={baitSearch}
              onSelect={(type) => {
                setFish((prev) => ({ ...prev, baitType: type }));
                setExpandedBait(false);
                setBaitSearch('');
              }} />
        </RegisterTile>
      </View>

      <View style={styles.tileContainer}>
        <Text style={styles.title}>Vægt | Valgfri</Text>
        <FishMetricsComp 
        image={require('../../assets/icons/shared/fishWeightIcon.png')} 
        placeholder='50' 
        metric='Kg' 
        value={fish?.weight !== undefined ? String(fish.weight) : ''}
        onChangeValue={(v) => setFish(prev => ({ ...(prev ?? {}), weight: toNumber(v) }))}
        />
      </View>

      <View style={styles.tileContainer}>
        <Text style={styles.title}>Mål | Valgfri</Text>
        <FishMetricsComp 
        image={require('../../assets/icons/shared/fishHeightIcon.png')} 
        placeholder='120' 
        metric='Cm' 
        value={fish?.height !== undefined ? String(fish.height) : ''}
        onChangeValue={(v) => setFish(prev => ({ ...(prev ?? {}), height: toNumber(v) }))}
        />
      </View>

      <View style={styles.tileContainer}>
        <Text style={styles.title}>Del fangst på kortet?</Text>
        <View style={styles.switchContainer}>
          <Switch 
            value={fish?.isPublic} 
            onValueChange={(val) => setFish(prev => ({ ...(prev ?? {}), isPublic: val }))} 
            thumbColor={fish?.isPublic ? appColors.global.textWhite : appColors.global.textGray}
            trackColor={{ false: appColors.global.secondaryBlackColor, true: appColors.global.accentBlueColor }}
          />
          <Text style={styles.switchText}>{fish?.isPublic ? 'Du deler nu din fangst' : null}</Text>
        </View>
      </View>

      <View style={styles.saveButtonContainer}>
        <TouchableOpacity style={styles.saveButton} onPress={registerFishCaughtAsync}>
          <Text style={styles.saveText}>Gem fangst</Text>
        </TouchableOpacity>
      </View>
    </View>
    </TouchableWithoutFeedback>
  )
}

export default RegisterFishCaughtModal

const styles = StyleSheet.create({
  container: {
    gap: 15,
    marginHorizontal: appMetrics.mapScreen.horizontalMargin,
    marginBottom: 20,
  },
  tileContainer: {
    gap: 5,
  },
  title: {
    color: appColors.global.textGray,
    fontSize: 12,
    fontFamily: appFonts.regular,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  switchText: {
    color: appColors.global.textGray,
  },
  saveButtonContainer: {},
  saveButton: {
    height: 60,
    backgroundColor: appColors.global.accentBlueColor,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
  },
  saveText: {
    color: appColors.global.textWhite,
    fontFamily: appFonts.semiBold,
    fontSize: 16,
  },
})