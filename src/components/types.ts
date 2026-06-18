
export interface IDailyWeatherInfo {
    description: string,
    iconUrl: string,
    temperature: number,
    weekDay: WEEKDAY
}

export interface IWeatherData {
    cityName: string,
    isCurrentLocation: boolean,
    forecast: IDailyWeatherInfo[]
}

export enum WEEKDAY {
    MO,
    DI,
    MI,
    DO,
    FR,
    SA,
    SO
}
