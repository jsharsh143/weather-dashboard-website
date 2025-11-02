import dotenv from "dotenv";
dotenv.config({ path: "./.env" });

import axios from "axios";
import NodeCache from "node-cache";

const cache = new NodeCache({ stdTTL: 60 }); // cache for 60 seconds
const API_KEY = process.env.WEATHER_API_KEY;
const BASE_URL = process.env.BASE_URL;

console.log("🔍 Testing Weather API Fetch Function...");
console.log("🌐 BASE_URL:", BASE_URL);
console.log("🔑 API_KEY:", API_KEY);

// Fetch current weather
export const fetchWeatherData = async (city) => {
  const cacheKey = `weather_${city}`;
  const cached = cache.get(cacheKey);
  if (cached) return cached;

  const url = `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`;
  const response = await axios.get(url);

  cache.set(cacheKey, response.data);
  return response.data;
};

// Fetch 5-day forecast
export const fetchForecastData = async (city) => {
  const cacheKey = `forecast_${city}`;
  const cached = cache.get(cacheKey);
  if (cached) return cached;

  const url = `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`;
  const response = await axios.get(url);

  cache.set(cacheKey, response.data);
  return response.data;
};
