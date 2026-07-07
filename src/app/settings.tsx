import {SafeAreaView} from "react-native-safe-area-context";
import {Button, FlatList, Pressable, ScrollView, Text, TextInput, View} from "react-native";
import {useSettings} from "@/hooks/useSettings";
import {useState} from "react";
import {ILocation} from "@/hooks/types";
import styles from "@/app/settings.style";
import {useGeoSearch} from "@/hooks/useGeoSearch";

export default function Settings() {
    const [settings, setSettings] = useSettings();
    const [search, setSearch] = useState("");
    const [results, setResults] = useState<ILocation[]>([]);
    const getLocations = useGeoSearch();

    const addCity = (city: ILocation) => {
        const exists = settings.additionalLocations.some(
            (item) =>
                item.cityName === city.cityName &&
                item.longitude === city.longitude &&
                item.latitude === city.latitude
        );
        if (exists) return;

        setSettings({
            ...settings,
            additionalLocations: [...settings.additionalLocations, city],
        });

        setSearch("");
        setResults([]);
    };

    const searchCities = async () => {
        if (search && search.length > 2) {
            const searchResults = await getLocations(search);
            setResults(searchResults);
        }
    }

    return (
        (<SafeAreaView style={styles.container}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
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

            {/* Suche */}
            <View style={styles.searchCard}>
                <Text style={styles.sectionTitle}>Add Location</Text>

                <TextInput
                    style={styles.searchInput}
                    value={search}
                    onChangeText={setSearch}
                    placeholder="Search for a city..."
                    placeholderTextColor="#999"
                />

                <Pressable style={styles.searchButton} onPress={searchCities}>
                    <Text style={styles.searchButtonText}>Search</Text>
                </Pressable>

                {results.length > 0 && (
                    <FlatList
                        style={styles.resultsList}
                        data={results}
                        keyExtractor={(_, index) => `result-${index}`}
                        renderItem={({ item }) => (
                            <Pressable
                                style={styles.resultCard}
                                onPress={() => addCity(item)}
                            >
                                <View>
                                    <Text style={styles.locationText}>{item.cityName}</Text>
                                </View>

                                <Text style={styles.addText}>＋</Text>
                            </Pressable>
                        )}
                    />
                )}
            </View>
            </ScrollView>
        </SafeAreaView>)
    );
}
