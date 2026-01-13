
export interface WeatherData {
    temp: number;
    city: string;
}

export const fetchWeather = async (city: string): Promise<WeatherData> => {
    return new Promise((resolve) => {
        console.log(`Fetching random weather for: ${city}...`);

        setTimeout(() => {
            // Logic: Any city is valid, temperature is random (15°C to 35°C)
            const randomTemp = Math.floor(Math.random() * (35 - 15 + 1)) + 15;

            resolve({
                city: city,
                temp: randomTemp,
            });
        }, 1000); // Reduced delay slightly to 1s
    });
};
