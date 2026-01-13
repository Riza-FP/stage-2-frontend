
import type { WeatherData } from "../services/weatherService";

interface WeatherDisplayProps {
    weather: WeatherData | null;
}

function WeatherDisplay({ weather }: WeatherDisplayProps) {
    if (!weather) return null;

    return (
        <div>
            <h2>{weather.city}</h2>
            <div>
                {weather.temp}°C
            </div>
        </div>
    );
}

export default WeatherDisplay;
