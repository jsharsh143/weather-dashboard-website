import express from "express";
import { getWeatherByCity, getForecastByCity } from "../controllers/weatherController.js";

const router = express.Router();

// Current weather route
router.get("/current/:city", (req, res) => {
  const { city } = req.params;
  const { units = "metric" } = req.query; // 🌡 added
  getWeatherByCity(req, res, city, units);
});

// Forecast route
router.get("/forecast/:city", (req, res) => {
  const { city } = req.params;
  const { units = "metric" } = req.query; // 🌡 added
  getForecastByCity(req, res, city, units);
});

export default router;
