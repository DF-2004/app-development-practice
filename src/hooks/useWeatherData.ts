import {IWeatherData, WEEKDAY} from "@/components/types";

/**
 * This function provides an object with weather data.
 * Currently, mock data is provided, this will be changed later on.
 */
export function useWeatherData() : IWeatherData{
    return {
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