import {ILocation} from "@/hooks/types";

export function useGeoSearch() {
    return (q: string): ILocation[] => {
        return [{
            "cityName": "Berlin",
            "latitude": 52.52437,
            "longitude": 13.41053,
            isCurrentLocation: false
        }, {
            "cityName": "Duisburg",
            "latitude": 51.43247,
            "longitude": 6.76516,
            isCurrentLocation: false
        }];
    };
}