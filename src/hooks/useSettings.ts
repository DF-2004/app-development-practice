import {ISettings} from "@/hooks/types";
import {useState} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = 'settings';
const DEFAULT_SETTINGS : ISettings = {
    additionalLocations: []
}
export function useSettings() {
    const [settings, setSettings] = useState<ISettings>(DEFAULT_SETTINGS);
    return [settings, setSettings];
}

const storeData = async (value:ISettings, key: string) => {
    try {
        const jsonValue = JSON.stringify(value);
        await AsyncStorage.setItem(key, jsonValue);
    } catch (e) {
        console.error(e);
    }
};

const getData = async (key:string): Promise<ISettings | null>  => {
    try {
        const jsonValue = await AsyncStorage.getItem(key);
        return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (e) {
        console.error(e)
        return null;
    }
};