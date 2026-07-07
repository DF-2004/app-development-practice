import {ILocation} from "@/hooks/types";
import buildUrl from "build-url-ts";

function getGeoSearchUrl(searchTerm: string): string {
    return buildUrl('https://geocoding-api.open-meteo.com', {
        path: 'v1/search',
        queryParams: {
            language: 'en',
            name: searchTerm,
            format: 'json',
        }
    });
}

function transformApiDataToLocations(apiData: any):ILocation[] {
    return apiData.results.map( (item: any)=> { return {
        cityName: item.name + ', ' + item.country,
        latitude: item.latitude,
        longitude: item.longitude,
        isCurrentLocation: false
    }})
}

export function useGeoSearch() {

    const fetchGeoResults
        = async (query:string ) => {
        const apiUrl = getGeoSearchUrl(query);
        console.log(apiUrl);
        const response = await fetch(apiUrl)
        if (response.ok) {
            const apiData = await response.json();
            const data = transformApiDataToLocations(apiData);
            console.log(data)
            return data;
        }
        return []
    }


    return fetchGeoResults;
}