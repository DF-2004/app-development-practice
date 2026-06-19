export interface ILocation {
    latitude: number;
    longitude: number;
    cityName: string;
}

export interface IWeatherCodeInfo {
    day: {
        description: string;
        image: string;
    };
    night: {
        description: string;
        image: string;
    };
}

export type WeatherCodeMap = Record<number, IWeatherCodeInfo>;