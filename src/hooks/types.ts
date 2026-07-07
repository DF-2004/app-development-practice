export interface ILocation {
    latitude: number;
    longitude: number;
    cityName: string;
    isCurrentLocation: boolean;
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

export interface ISettings {
    additionalLocations: ILocation[] ;
}
