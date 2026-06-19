import {ILocation} from "@/hooks/types";
const DEFAULT_LOCATION: ILocation = {
    cityName: "Düsseldorf",
    latitude: 51.2232,
    longitude: 6.7793
};

export function useLocation(): ILocation {
    return DEFAULT_LOCATION;
}