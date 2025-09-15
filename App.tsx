import 'react-native-reanimated';
import 'react-native-gesture-handler';
import AppNavigator from "./navigation/AppNavigator";
import { useFonts } from "expo-font";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { UserProvider } from './contexts/UserContext';
import { ToastProvider } from './contexts/ToastProvider';

export default function App() {

  const [fontsLoaded] = useFonts({
    'Poppins-Regular': require('./assets/fonts/Poppins-Regular.ttf'),
    'Poppins-SemiBold': require('./assets/fonts/Poppins-SemiBold.ttf'),
  })

  if(!fontsLoaded) {
    return null;
  }

  return(
    <GestureHandlerRootView>
      <UserProvider>
        <ToastProvider>
          <AppNavigator />
        </ToastProvider>
      </UserProvider>
    </GestureHandlerRootView>
  ) 
}
