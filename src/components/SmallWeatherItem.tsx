import {IDailyWeatherInfo, WEEKDAY} from "@/components/types";
import {View, Text} from "react-native";
import {Image} from "expo-image";
import {styles} from "@/app/index.styles";

interface SmallWeatherItemProps {
    weatherData: IDailyWeatherInfo
}

export function SmallWeatherItem(props:SmallWeatherItemProps){
    const {weatherData} = props;

    return(
        <View style={styles.gridRow}>
            <Text >{WEEKDAY[weatherData.weekDay]}</Text>
            <Image
                contentFit="contain"
                style={{height:50, width:50}}
                source={weatherData.iconUrl}
            />
            <Text >{weatherData.temperature}</Text>
        </View>
    );

}