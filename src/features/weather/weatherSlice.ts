import {createSlice} from "@reduxjs/toolkit";
import type { WeatherInfo} from "../../utils/types";
import {fetchWeather} from "../api/actionWeather.ts";


const initialState: WeatherInfo = {
    country: "",
    city: "",
    temp: null,
    pressure: null,
    sunset: "",
    loading: false,
    message: "",
};

const weatherSlice = createSlice({
    name: "weather",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchWeather.pending, (state) => {
                state.loading = true;
                state.message = "Loading...";
            })
            .addCase(fetchWeather.fulfilled, (state, action) => {
                state.loading = false;
                state.message = "";
                Object.assign(state, action.payload);
            })
            .addCase(fetchWeather.rejected, (state, action) => {
                state.loading = false;
                state.message = action.error.message || "Something went wrong";
            });
    },
});

export default weatherSlice.reducer;