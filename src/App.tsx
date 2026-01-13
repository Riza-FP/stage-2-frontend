
import { useState, useEffect } from "react";
import WeatherSearch from "./components/WeatherSearch";
import WeatherDisplay from "./components/WeatherDisplay";
import { fetchWeather, type WeatherData } from "./services/weatherService";
import useDebounce from "./hooks/useDebounce";
import "./App.css";

function App() {
  const [city, setCity] = useState<string>("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const debouncedCity = useDebounce(city, 1000);

  useEffect(() => {
    // Effect now depends on debouncedCity, which only updates after 1 second of inactivity
    if (!debouncedCity) {
      setWeather(null);
      setError(null);
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      setWeather(null);

      try {
        const data = await fetchWeather(debouncedCity);
        setWeather(data);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("An unknown error occurred");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [debouncedCity]);

  return (
    <div className="weather-app-container">
      <h1>Simple Weather App</h1>
      <WeatherSearch city={city} setCity={setCity} />

      {loading && <div className="loading">Loading weather data...</div>}

      {error && <div className="error">{error}</div>}

      {!loading && !error && <WeatherDisplay weather={weather} />}
    </div>
  );
}

export default App;
