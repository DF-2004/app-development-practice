
export interface IDailyWeatherInfo {
    description: string,
    iconUrl: string,
    temperature: number,
    weekDay: WEEKDAY
}

export interface IWeatherData {
    cityName: string,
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
