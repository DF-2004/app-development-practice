import {IWeatherData, WEEKDAY} from "@/components/types";
import {useLocation} from "@/hooks/useLocation";
import {ILocation} from "@/hooks/types";
import buildUrl from "build-url-ts";
import {useEffect, useState} from "react";


/**
 * This function provides an object with weather data.
 * Currently, mock data is provided, this will be changed later on.
 */
export function useWeatherData() {
    const location = useLocation();
    const [weatherData, setWeatherData] = useState<IWeatherData|null>(null);

    const fetchWeatherData = async(location:ILocation)=> {
        const apiUrl =  getWeatherDataUrl(location);
        console.log(apiUrl);
        const response = await fetch(apiUrl)
        if(response.ok){
            const apiData = await response.json();
            console.log(apiData);
            const data = transformApiDataToWeatherData(apiData)
            setWeatherData(data);
        }
    }

    useEffect(() => {
        if (location) {
            fetchWeatherData(location);
        }
    }, [location]);

    return weatherData;
}

function transformApiDataToWeatherData(apiData: any):IWeatherData {
return  {
    cityName: "Düsseldorf",
    isCurrentLocation: true,
    forecast: [{
        description: "Sunny",
        iconUrl: "http://openweathermap.org/img/wn/01d@2x.png",
        temperature: 20,
        weekDay: WEEKDAY.MO
    },{
        description: "Sunny",
        iconUrl: "http://openweathermap.org/img/wn/01d@2x.png",
        temperature: 22,
        weekDay: WEEKDAY.DI
    },{
        description: "Rain",
        iconUrl: "http://openweathermap.org/img/wn/10d@2x.png",
        temperature: 19,
        weekDay: WEEKDAY.MI
    },{
        description: "Cloudy",
        iconUrl: "http://openweathermap.org/img/wn/03d@2x.png",
        temperature: 16,
        weekDay: WEEKDAY.DO
    }]

}
}

function getWeatherDataUrl(location: ILocation): string {
    return buildUrl('https://api.open-meteo.com', {
            path: 'v1/forecast',
            queryParams: {
                latitude: location.latitude,
                longitude: location.longitude,
                daily: ['weather_code', 'temperature_2m_max', 'temperature_2m_min'],
                models: 'icon_seamless',
                timezone: 'Europe/Berlin'
            }
        });
}