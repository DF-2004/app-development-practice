import {IWeatherData, WEEKDAY} from "@/components/types";

/**
 * This function provides an object with weather data.
 * Currently, mock data is provided, this will be changed later on.
 */
export function useWeatherData() : IWeatherData{
    return {
        cityName: "Düsseldorf",
        forecast: [{
            description: "Sunny",
            iconUrl: "tbd",
            temperature: 20,
            weekDay: WEEKDAY.MO
        },{
            description: "Sunny",
            iconUrl: "tbd",
            temperature: 22,
            weekDay: WEEKDAY.DI
        },{
            description: "Rain",
            iconUrl: "tbd",
            temperature: 19,
            weekDay: WEEKDAY.MI
        },{
            description: "Cloudy",
            iconUrl: "tbd",
            temperature: 16,
            weekDay: WEEKDAY.DO
        }]

    }
}