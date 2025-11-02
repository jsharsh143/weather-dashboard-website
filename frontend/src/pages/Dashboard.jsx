// src/pages/Dashboard.jsx
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import SearchBar from "../components/SearchBar";
import CityCard from "../components/CityCard";
import UnitToggle from "../components/UnitToggle"; // 🌡 added
import { fetchCurrentWeather } from "../redux/weatherSlice";

export default function Dashboard() {
  const dispatch = useDispatch();

  const favorites = useSelector((s) => s.favorites.cities);
  const weatherMap = useSelector((s) => s.weather.current);
  const status = useSelector((s) => s.weather.status);
  const error = useSelector((s) => s.weather.error);
  const unit = useSelector((s) => s.weather.unit); // 🌡 unit from Redux

  // Default cities to display initially
  const defaultCities = ["Delhi", "Mumbai", "Bengaluru"];

  // Fetch all cities initially & when unit changes
  useEffect(() => {
    // 🌡 When unit changes, refetch all cities
    const allCities = Array.from(new Set([...defaultCities, ...favorites]));
    allCities.forEach((city) =>
      dispatch(fetchCurrentWeather({ city, unit }))
    );
    // eslint-disable-next-line
  }, [unit]); // 🌡 add unit dependency

  
  // ⏱ Auto-refresh every 60s for all cities
  useEffect(() => {
    const interval = setInterval(() => {
      const allCities = Array.from(new Set([...defaultCities, ...favorites]));
      console.log("⏱ Auto-refreshing dashboard cities:", allCities);
      allCities.forEach((city) => dispatch(fetchCurrentWeather({ city, unit })));
    }, 60000); // 1 minute

    return () => clearInterval(interval);
  }, [favorites, unit, dispatch]);


  const onSearch = (city) => {
    dispatch(fetchCurrentWeather({ city, unit }));
  };

  const displayCities = Array.from(new Set([...favorites, ...defaultCities]));

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold">Weather Analytics Dashboard</h1>
        <div className="flex items-center gap-3">
          <SearchBar onSearch={onSearch} />
          <UnitToggle /> {/* 🌡 Added toggle button */}
        </div>
      </header>

      {/* Status messages */}
      {status === "loading" && (
        <p className="text-sm text-slate-600">Loading...</p>
      )}
      {error && (
        <p className="text-sm text-red-600">
          Error: {error.message || error}
        </p>
      )}

      {/* City weather cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {displayCities.map((city) => {
          const key = city.toLowerCase();
          return <CityCard key={city} data={weatherMap[key]} />;
        })}
      </section>
    </div>
  );
}
