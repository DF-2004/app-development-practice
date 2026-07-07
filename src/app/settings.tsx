import {SafeAreaView} from "react-native-safe-area-context";
import {Button, Text, TextInput, View} from "react-native";
import {useSettings} from "@/hooks/useSettings";
import {useState} from "react";
import {ILocation} from "@/hooks/types";
import styles from "@/app/settings.style";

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
        (<SafeAreaView style={styles.container}>
            <Text style={styles.title}>Locations</Text>
            <View style={styles.locationsContainer}>
                <View key={'current'} style={styles.locationCard}>
                    <Text style={styles.locationText}>Current Location</Text>
                </View>
                {settings.additionalLocations.map((location, index) => (
                    <View key={index} style={styles.locationCard}>
                        <Text style={styles.locationText}>{location.cityName}</Text>
                    </View>
                ))}
            </View>

            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Enter city"
                    value={newCity}
                    onChangeText={setCity}
                />
            </View>

            <View style={styles.buttonContainer}>
                <Button
                    title="Add City"
                    onPress={addCityToSettings}
                />
            </View>
        </SafeAreaView>)
    );
}
