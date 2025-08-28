export interface Country {
    country: string;
    region: string;
}
export interface CountriesResponse {
    status: string;
    data: Record<string, Country>;
}