export interface  WeatherInfo{
    country: string;
    city: string;
    temp: number | null;
    pressure: number | null;
    sunset: string;
    loading: boolean;
    message: string;
}