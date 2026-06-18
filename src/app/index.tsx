import {Text, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import {useWeatherData} from "@/hooks/useWeatherData";
import {Image} from 'expo-image';
import {WEEKDAY} from "@/components/types";

export default function Index() {
    const weatherData = useWeatherData();

    return (
        <SafeAreaView>
            <Text>{weatherData.cityName}</Text>
            <Text>{weatherData.forecast[0].description}</Text>
            <Image
                contentFit="cover"
                style={{width:100, height:100}}
                source={weatherData.forecast[0].iconUrl}
            />
            <Text>{weatherData.forecast[0].temperature}</Text>
            <Text>{WEEKDAY[weatherData.forecast[0].weekDay]}</Text>
        </SafeAreaView>
    );
}