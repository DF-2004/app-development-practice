import {FlatList, Text, View} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useWeatherData } from "@/hooks/useWeatherData";
import { Image } from "expo-image";
import { WEEKDAY } from "@/components/types";
import {styles} from "@/app/index.styles";
import {SmallWeatherItem} from "@/components/SmallWeatherItem";

export default function Index() {
    const weatherData = useWeatherData();
    if (!weatherData) {return <></>}

    return (
       (<SafeAreaView style={styles.gridColumn}>
            <View style={styles.gridItem1}>
                <View style={styles.gridRow}>
                    {weatherData.isCurrentLocation &&
                        <Image
                            source={require("@/assets/icons/location.svg")}
                            contentFit="contain"
                            style={styles.locationIcon}
                        />}

                    <Text style={styles.cityText}>
                        {weatherData.cityName}
                    </Text>
                </View>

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

            <View style={{...styles.gridItem1, alignItems: 'stretch'}}>
                <FlatList
                    data={weatherData.forecast.slice(1)}
                    renderItem={({item}) => <SmallWeatherItem weatherData={item}/>}
                    keyExtractor={item => item.weekDay + 'forecast'}
                    contentContainerStyle={styles.forecastList}
                    showsVerticalScrollIndicator={false}
                />
            </View>
        </SafeAreaView>)
    );
}
