import {IDailyWeatherInfo, WEEKDAY} from "@/components/types";
import {View, Text} from "react-native";
import {Image} from "expo-image";
import {styles} from './SmallWeatherItem.styles'
interface SmallWeatherItemProps {
    weatherData: IDailyWeatherInfo
}

export function SmallWeatherItem(props: SmallWeatherItemProps) {
    const { weatherData } = props;

    return (
        <View style={styles.card}>
            <Text style={styles.weekDay}>
                {WEEKDAY[weatherData.weekDay]}
            </Text>

            <Text style={styles.description}>
                {weatherData.description}
            </Text>

            <View style={styles.temperatureContainer}>
                <Image
                    contentFit="contain"
                    style={styles.icon}
                    source={weatherData.iconUrl}
                />

                <Text style={styles.temperature}>
                    {Math.round(weatherData.temperature)}°
                </Text>
            </View>
        </View>
    );
}