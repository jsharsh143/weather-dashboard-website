import { fetchWeatherData, fetchForecastData } from "../utils/fetchWeather.js";

export const getWeatherByCity = async (req, res, cityParam, unitsParam) => {
  try {
    const city = cityParam || req.params.city;
    const units = unitsParam || req.query.units || "metric";
    const data = await fetchWeatherData(city, units);
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch current weather" });
  }
};

export const getForecastByCity = async (req, res, cityParam, unitsParam) => {
  try {
    const city = cityParam || req.params.city;
    const units = unitsParam || req.query.units || "metric";
    const data = await fetchForecastData(city, units);
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch forecast" });
  }
};
