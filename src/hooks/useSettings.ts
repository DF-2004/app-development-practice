import {ISettings} from "@/hooks/types";
import {useState} from "react";

const DEFAULT_SETTINGS : ISettings = {
    additionalLocations: []
}
export function useSettings() {
    const [settings, setSettings] = useState<ISettings>(DEFAULT_SETTINGS);
    return [settings, setSettings];
}