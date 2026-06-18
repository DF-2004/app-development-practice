import {  Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useWeatherData } from "@/hooks/useWeatherData";
import { Image } from "expo-image";
import { WEEKDAY } from "@/components/types";
import {styles} from "@/app/index.styles";

export default function Index() {
    const weatherData = useWeatherData();

    return (
        <SafeAreaView style={styles.gridColumn}>
            <View style={styles.gridItem1}>
                <Text style={styles.cityText}>
                    {weatherData.cityName}
                </Text>

                <Text style={styles.descriptionText}>
                    {weatherData.forecast[0].description}
                </Text>

                <View style={styles.gridRow}>
                    <View style={styles.gridItem1}>
                        <Image
                            contentFit="contain"
                            style={styles.weatherIcon}
                            source={weatherData.forecast[0].iconUrl}
                        />
                    </View>

                    <View style={styles.gridItem1}>
                        <Text style={styles.temperatureText}>
                            {Math.round(weatherData.forecast[0].temperature)}°
                        </Text>
                    </View>
                </View>

                <Text style={styles.weekDayText}>
                    {WEEKDAY[weatherData.forecast[0].weekDay]}
                </Text>
            </View>

            <View style={styles.gridItem1} />
        </SafeAreaView>
    );
}
