export interface CountryDetailsResponse {
    id: number;
    name: string;
    regionId: number;
}

export interface RegionDetailsResponse {
    id: number;
    name: string;
    countries: CountryDetailsResponse[];
}
