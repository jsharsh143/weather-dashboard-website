// src/pages/CityDetails.jsx
import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchCurrentWeather, fetchForecast } from "../redux/weatherSlice";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function CityDetails() {
  const { name } = useParams();
  const cityName = decodeURIComponent(name);
  const dispatch = useDispatch();

  const current = useSelector((s) => s.weather.current[cityName?.toLowerCase()]);
  const forecast = useSelector((s) => s.weather.forecast[cityName?.toLowerCase()]);
  const status = useSelector((s) => s.weather.status);

  // Initial Fetch
  useEffect(() => {
    if (cityName) {
      dispatch(fetchCurrentWeather({ city: cityName, unit: "metric" }));
      dispatch(fetchForecast({ city: cityName, unit: "metric" }));
    }
    // eslint-disable-next-line
  }, [cityName]);

  // ⏱ Auto-refresh every 60 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      console.log("⏱ Auto-refreshing weather for", cityName);
      dispatch(fetchCurrentWeather(cityName));
      dispatch(fetchForecast(cityName));
    }, 60000); // 60 seconds

    return () => clearInterval(interval); // cleanup
  }, [cityName, dispatch]);

  // Prepare hourly chart data from forecast (if available)
  const chartData = (forecast && forecast.list)
    ? forecast.list.slice(0, 12).map((item) => ({
        time: new Date(item.dt * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        temp: item.main.temp,
        precip: item.pop ? Math.round(item.pop * 100) : 0
      }))
    : [];

  return (
    <div className="container mx-auto px-4 py-6">
      <h2 className="text-2xl font-semibold mb-4">{cityName} — Details</h2>

      {status === "loading" && <p>Loading...</p>}
      {!current && <p>No data available yet.</p>}
      {current && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white shadow-md rounded-xl p-4 text-center hover:scale-105 transition-transform duration-300 cursor-pointer">
            <h3 className="text-lg font-semibold">{current.name}</h3>
            <p className="text-4xl font-bold">{Math.round(current.main.temp)}°</p>
            <p className="text-sm text-slate-600">{current.weather?.[0]?.description}</p>
            <ul className="mt-4 text-sm text-slate-700">
              <li>Humidity: {current.main.humidity}%</li>
              <li>Pressure: {current.main.pressure} hPa</li>
              <li>Wind: {current.wind.speed} m/s</li>
            </ul>
          </div>

          <div className="lg:col-span-2 bg-white p-4 rounded-xl shadow">
            <h4 className="font-semibold mb-2">Hourly (next 12 intervals)</h4>
            <div style={{ width: "100%", minheight: 240 }}>
              <ResponsiveContainer width="99%" height={240}>
                <LineChart data={chartData}>
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="temp" stroke="#3b82f6" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* 5-day overview simple list (if forecast exists) */}
      {forecast && forecast.list && (
        <div className="mt-6 bg-white p-4 rounded-xl shadow">
          <h4 className="font-semibold mb-3">Five-day forecast (3-hour steps)</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {forecast.list.slice(0, 9).map((f, i) => (
              <div key={i} className="p-3 border rounded">
                <div className="text-sm">{new Date(f.dt * 1000).toLocaleString()}</div>
                <div className="font-bold">{Math.round(f.main.temp)}°</div>
                <div className="text-xs text-slate-500">{f.weather?.[0]?.description}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
