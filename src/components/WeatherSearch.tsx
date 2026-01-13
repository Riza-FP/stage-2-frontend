
interface WeatherSearchProps {
    city: string;
    setCity: (city: string) => void;
}

function WeatherSearch({ city, setCity }: WeatherSearchProps) {
    return (
        <div>
            <input
                type="text"
                placeholder="Enter city..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
            />
        </div>
    );
}

export default WeatherSearch;
