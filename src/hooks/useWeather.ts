import { useState } from "react";
import axios from "axios";
import type { WeatherData } from "@/interfaces/Weather";

const API_KEY = "98d62e9e8de145a094a132910252608";
const BASE_URL = "http://api.weatherapi.com/v1";

const useWeather = () => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<null | string>(null);
  const [city, setCity] = useState("");

  const cleanError = () => setError(null);

  const searchByCity = async (cityName: string) => {
    if (!cityName.trim()) return;

    setLoading(true);
    setError(null);
    setCity(cityName);

    try {
      const response = await axios.get<WeatherData>(
        `${BASE_URL}/current.json?key=${API_KEY}&q=${encodeURIComponent(
          cityName,
        )}&aqi=no`,
      );
      setWeatherData(response.data);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.error?.message ||
            "Error al obtener los datos del clima",
        );
      } else {
        setError("Error al obtener los datos del clima");
      }
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  return {
    weatherData,
    loading,
    error,
    city,
    searchByCity,
    cleanError,
  };
};

export default useWeather;
