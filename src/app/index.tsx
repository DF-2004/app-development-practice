import {Text, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import {useWeatherData} from "@/hooks/useWeatherData";
import {Image} from 'expo-image';
import {WEEKDAY} from "@/components/types";

export default function Index() {
    const weatherData = useWeatherData();

    return (
        <SafeAreaView style={{flexDirection: 'column', flex: 1}}>
            <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'greenyellow'}}>
                <Text>{weatherData.cityName}</Text>
                <Text>{weatherData.forecast[0].description}</Text>
                <View style={{flexDirection: 'row', width:'100%', justifyContent: 'center', alignItems: 'center'}}>
                    <View
                        style={{
                            flex: 1,
                            justifyContent: 'center',
                            alignItems: 'center'
                        }}
                    >
                        <Image
                            contentFit="cover"
                            style={{width: 100, height: 100}}
                            source={weatherData.forecast[0].iconUrl}
                        />
                    </View>
                    <View
                        style={{
                            flex: 1,
                            justifyContent: 'center',
                            alignItems: 'center'
                        }}
                    >
                        <Text>{weatherData.forecast[0].temperature}</Text>
                    </View>
                </View>
                <Text>{WEEKDAY[weatherData.forecast[0].weekDay]}</Text>
            </View>
            <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'blue'}}>
            </View>
        </SafeAreaView>
    );
}