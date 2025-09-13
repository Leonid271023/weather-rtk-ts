import {configureStore} from "@reduxjs/toolkit";
import city from "../features/city/citySlice";
import {weatherAPI} from "../features/api/weatherAPI.ts";


export const store = configureStore({
    reducer: {
        city,
        [weatherAPI.reducerPath]: weatherAPI.reducer,
    },
    middleware: getDefaultMiddleware => getDefaultMiddleware().concat(weatherAPI.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch