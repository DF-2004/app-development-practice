import { ILocation } from "@/hooks/types";
import * as Device from 'expo-device';
import { useState, useEffect } from 'react';
import { Platform } from 'react-native';
import { getCurrentPositionAsync, requestForegroundPermissionsAsync, } from "expo-location";

export function useLocation(): ILocation | null {
    const [location, setLocation] = useState<ILocation | null>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const getCurrentLocation = async () => {
        if (Platform.OS === 'android' && !Device.isDevice) {
            setErrorMsg(
                'This will not work on Snack in an Android Emulator. Try it on your device!'
            );
            return;
        }
        let { status } = await requestForegroundPermissionsAsync();
        if (status !== 'granted') {
            setErrorMsg('Permission to access location was denied');
            return;
        }
        try {
            let location = await getCurrentPositionAsync({});
            const locationFormatted: ILocation = {
                longitude: location.coords.longitude,
                latitude: location.coords.latitude,
                cityName: 'Düsseldorf',
                isCurrentLocation: true
            }
            setLocation(locationFormatted);
        } catch (e: any) {
            setErrorMsg("Location couldn't be determined");
            return;
        }
    }
    useEffect(() => {
        getCurrentLocation();
        console.log(errorMsg);
    }, []);

    return location;
}

