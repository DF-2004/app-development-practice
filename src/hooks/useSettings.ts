import {ISettings} from "@/hooks/types";
import {useEffect, useState} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const SETTINGS_STORAGE = 'settings';
const DEFAULT_SETTINGS: ISettings = {
    additionalLocations: []
}

export function useSettings(): [ISettings, (newSettings: ISettings) => Promise<void>] {
    const [settings, setSettings] = useState<ISettings>(DEFAULT_SETTINGS);
    const saveSettings = async (newSettings: ISettings) => {
        console.log("Saving settings in async storage");
        console.log(newSettings);
        setSettings(newSettings);
        await storeData(newSettings, SETTINGS_STORAGE);
    }

    useEffect(() => {
        getData(SETTINGS_STORAGE).then(results => {
            if (results != null) setSettings(results)
        });
    }, []);

    return [settings, saveSettings];
}

const storeData = async (value: ISettings, key: string) => {
    try {
        const jsonValue = JSON.stringify(value);
        await AsyncStorage.setItem(key, jsonValue);
    } catch (e) {
        console.error(e);
    }
};

const getData = async (key: string): Promise<ISettings | null> => {
    try {
        const jsonValue = await AsyncStorage.getItem(key);
        return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (e) {
        console.error(e)
        return null;
    }
};