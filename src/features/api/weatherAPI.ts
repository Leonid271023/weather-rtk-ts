import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";
import {api_key, base_url} from "../../utils/constans.ts";
import type {WeatherInfo, WeatherInfoResponse} from "../../utils/types";

//todo homework 3 propose ideas: how refetch weather info after user defined timeout
export const weatherAPI = createApi({
    reducerPath: 'weatherAPI',
    baseQuery: fetchBaseQuery({baseUrl: base_url}),
    //todo homework 2 learn refetchOnMountOrArgChange
    refetchOnMountOrArgChange: 300,

    endpoints: builder => ({
        getWeatherByCity: builder.query<WeatherInfo, string>({
            query: city => `?q=${city}&appid=${api_key}&units=metric`,
            //todo homework 1 learn keepUnusedDataFor
            // keepUnusedDataFor:
            keepUnusedDataFor:60,
            transformResponse: (data: WeatherInfoResponse) => ({
                city: data.name,
                temp: data.main.temp,
                pressure: data.main.pressure,
                country: data.sys.country,
                sunset: new Date(data.sys.sunset * 1000).toLocaleTimeString()
            })

        })
    })
})


export const {useGetWeatherByCityQuery} = weatherAPI;


//
// import {createAsyncThunk} from "@reduxjs/toolkit";
// import {api_key, base_url} from "../../utils/constans.ts";
//
// export const fetchWeather = createAsyncThunk(
//     'fetch/weather',
//     async (city: string) => {
//         const response = await fetch(`${base_url}?q=${city}&appid=${api_key}&units=metric`)
//         if (!response.ok) {
//             throw new Error('Enter correct city name');
//         }
//         const data = await response.json();
//         return {
//             city: data.name,
//             country: data.sys.country,
//             temp: data.main.temp,
//             pressure: data.main.pressure,
//             sunset: (new Date(data.sys.sunset * 1000)).toLocaleTimeString()
//         }
//     }
// )