import axios from "axios";
import { API_KEY } from "../config/env";
import { getCache, setCache } from "../utils/cache";

const BASE_URL = "https://api.openweathermap.org/data/2.5/forecast";

export const getForecast = async (city: string) => {
  const cacheKey = `forecast_${city.toLowerCase()}`;

  const cached = getCache(cacheKey);
  if (cached) return cached;

  try {
    const response = await axios.get(BASE_URL, {
      params: {
        q: city,
        appid: API_KEY,
        units: "metric",
      },
    });

    const data = response.data.list;

    const daily: Record<string, number[]> = {};

    for (const item of data) {
      const date = item.dt_txt.split(" ")[0];

      if (!daily[date]) daily[date] = [];
      daily[date].push(item.main.temp);
    }

    const result = Object.keys(daily)
      .slice(0, 5)
      .map((date) => ({
        date,
        temp: Math.max(...daily[date]),
      }));

    setCache(cacheKey, result, 10 * 60 * 1000);

    return result;
  } catch (error: any) {
    if (error.response?.status === 404) {
      throw new Error("City not found");
    }
    throw new Error("Failed to fetch weather data");
  }
};