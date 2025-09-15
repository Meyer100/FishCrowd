import { NativeStackScreenProps } from "@react-navigation/native-stack";

export type RootStackParamList = {
    Map: undefined;
    User: undefined;
    OnBoarding: undefined;
};

export type MapScreenProps = NativeStackScreenProps<RootStackParamList, 'Map'>;
export type UserScreenProps = NativeStackScreenProps<RootStackParamList, 'User'>;
export type OnBoarding = NativeStackScreenProps<RootStackParamList, 'OnBoarding'>;
