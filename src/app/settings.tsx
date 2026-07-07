import {SafeAreaView} from "react-native-safe-area-context";
import {Button, Text, TextInput} from "react-native";
import {useSettings} from "@/hooks/useSettings";
import {useState} from "react";
import {ILocation} from "@/hooks/types";

export default function Settings() {
    const [settings, setSettings] = useSettings();
    const [newCity, setCity] = useState<string>("");
    const addCityToSettings = async () => {
        const newLocation: ILocation = {
            cityName: newCity,
            longitude: 0,
            latitude: 0,
            isCurrentLocation: false,
        }
        await setSettings({additionalLocations: [...settings.additionalLocations, newLocation]});
        setCity("")
    }
    return (
        (<SafeAreaView>
            <Text>Current Location</Text>
            {settings.additionalLocations.map((location, index) => <Text key={index}>{location.cityName}</Text>)}
            <TextInput
                onChangeText={(newCityName) => setCity(newCityName)}
                value={newCity}
            />
            <Button title="Add city" onPress={addCityToSettings}/>
        </SafeAreaView>)
    );
}
