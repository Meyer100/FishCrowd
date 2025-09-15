import React, { useEffect } from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NavigationContainer } from '@react-navigation/native';
import MapScreen from '../screens/MapScreen';
import UserScreen from '../screens/UserScreen';
import { RootStackParamList } from '../types/navigation';
import {appColors} from '../constants/appTheme';
import OnBoarding from '../screens/OnBoarding';
import { useUser } from '../contexts/UserContext';
import * as SecureStore from 'expo-secure-store';
const Stack = createNativeStackNavigator<RootStackParamList>();
const Auth = createNativeStackNavigator();


export default function AppNavigator() {

  const {user} = useUser();

  useEffect(() => {
    if(__DEV__) {
      console.log("User:", user);
    }
    // Clear user on app reload (for testing only)
    /*
    const removeUser = async () => {
      await SecureStore.deleteItemAsync("userData");
    }

    removeUser();
    */
  }, [])

  return (
    <NavigationContainer>
      {user ? (
        <Stack.Navigator screenOptions={{ headerShown: false, contentStyle:{ backgroundColor: appColors.global.backgroundColor } }}>
          <Stack.Screen name="Map" component={MapScreen} />
          <Stack.Screen name="User" component={UserScreen} />
        </Stack.Navigator>
      ) : (
        <Auth.Navigator screenOptions={{ headerShown: false, contentStyle:{ backgroundColor: appColors.global.backgroundColor } }}>
          <Auth.Screen name="OnBoarding" component={OnBoarding} />
        </Auth.Navigator>
      )}
    </NavigationContainer>
  );
}