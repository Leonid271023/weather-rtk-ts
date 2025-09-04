import {createAsyncThunk} from "@reduxjs/toolkit";
import {api_key, base_url} from "../../utils/constans.ts";

export const fetchWeather = createAsyncThunk(
    'weather/fetchWeather',
    async(city:string)=>{
        const res = await fetch(`${base_url}?q=${city}&appid=${api_key}&units=metric`);
        const data = await res.json()
        if (!res.ok) throw new Error("Enter correct city name");
        return {
            country: data.sys.country,
            city: data.name,
            temp: data.main.temp,
            pressure: data.main.pressure,
            sunset: new Date(data.sys.sunset * 1000).toLocaleTimeString(),
        }
    }
)