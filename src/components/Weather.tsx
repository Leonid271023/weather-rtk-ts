import {useAppSelector} from "../app/hooks.ts";



const Weather = () => {
    const { loading, message, country, city, temp, pressure, sunset } = useAppSelector(state => state.weather);

    return (
        <div className="infoWeath">
            {loading && <p>Loading...</p>}
            {!loading && message && <p>{message}</p>}
            {!loading && !message && (
                <>
                    <p>Location: {country}, {city}</p>
                    <p>Temp: {temp}°C</p>
                    <p>Pressure: {pressure} hPa</p>
                    <p>Sunset: {sunset}</p>
                </>
            )}
        </div>
    );
};


export default Weather;