import {Text, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import {useWeatherData} from "@/hooks/useWeatherData";

export default function Index() {
    const weatherData = useWeatherData();

    return (
        <SafeAreaView>
            <Text>{weatherData.cityName}</Text>
            <Text>{weatherData.forecast[0].description}</Text>
            <Text>{weatherData.forecast[0].temperature}</Text>
            <Text>{weatherData.forecast[0].weekDay}</Text>
        </SafeAreaView>
    );
}