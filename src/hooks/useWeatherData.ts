import {IDailyWeatherInfo, IWeatherData, WEEKDAY} from "@/components/types";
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
    const [weatherData, setWeatherData] = useState<IWeatherData | null>(null);

    const fetchWeatherData = async (location: ILocation) => {
        const apiUrl = getWeatherDataUrl(location);
        console.log(apiUrl);
        const response = await fetch(apiUrl)
        if (response.ok) {
            const apiData = await response.json();
            console.log(apiData);
            const data = transformApiDataToWeatherData(apiData, location)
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

interface IOpenMeteoDailyForecast {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
}

interface IOpenMeteoForecast {
    daily: IOpenMeteoDailyForecast
}

function transformApiDataToWeatherData(apiData: IOpenMeteoForecast, location: ILocation): IWeatherData {
    const dailyData = apiData.daily;
    const dailyForecasts: IDailyWeatherInfo[] =
        dailyData?.time.map((date, index) => ({
            temperature: dailyData.temperature_2m_max[index],
            weekDay: getWeekDayForDate(date),
            iconUrl: '',
            description: ''
        }));
    return {
        cityName: location.cityName, forecast: dailyForecasts, isCurrentLocation: true
    }
}

function getWeekDayForDate(dateStr: string) {
    const date = new Date(dateStr);
    return date.getDay();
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