import {useAppSelector} from "../app/hooks.ts";
import {useGetWeatherByCityQuery} from "../features/api/weatherAPI.ts";
import {useEffect} from "react";

const Weather = () => {
   const city = useAppSelector(state => state.city);
   const {data,error,isLoading} = useGetWeatherByCityQuery(city,{
       pollingInterval: 300000
   });

    useEffect(() => {
        if (data) {
            localStorage.setItem('weather_' + city, JSON.stringify({ ...data, timestamp: Date.now() }));
        }
    }, [data, city]);
    const savedData = localStorage.getItem('weather_' + city);
    const initialData = savedData ? JSON.parse(savedData) : undefined;
    const weatherData = data || initialData;

    if(!city){
       return <div className={'infoWeath'}>Enter city name</div>
   }

    if (isLoading && !weatherData) return <div className={'infoWeath'}>Loading...</div>;
    if (error && !weatherData) return <div className={'infoWeath'}>Enter correct city name</div>;
    return (
        <div className={'infoWeath'}>
            {!!data &&
                <>
                    <p>Location: {weatherData.country}, {weatherData.city}</p>
                    <p>Temp: {weatherData.temp}</p>
                    <p>Pressure: {weatherData.pressure}</p>
                    <p>Sunset: {weatherData.sunset}</p>
                </>
            }
        </div>
    )

}

export default Weather;