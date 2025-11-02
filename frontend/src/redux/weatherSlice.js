// src/redux/weatherSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../utils/api";

// fetch current weather by city (backend handles API key)
export const fetchCurrentWeather = createAsyncThunk(
  "weather/fetchCurrent",
  async ({ city, unit }, { rejectWithValue }) => {
    try {
      const res = await api.get(`/weather/current/${encodeURIComponent(city)}?units=${unit}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);

// fetch forecast (5-day / 3-hour) by city
export const fetchForecast = createAsyncThunk(
  "weather/fetchForecast",
  async ({ city, unit }, { rejectWithValue }) => {
    try {
      const res = await api.get(`/weather/forecast/${encodeURIComponent(city)}?units=${unit}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);

const weatherSlice = createSlice({
  name: "weather",
  initialState: {
    current: {},        // keyed by cityName
    forecast: {},       // keyed by cityName
    status: "idle",
    error: null,
    unit: "metric",     // 🌡 Add this line (Celsius default
  },
  reducers: {
    clearWeather(state) {
      state.current = {};
      state.forecast = {};
      state.status = "idle";
      state.error = null;
    },
    toggleUnit(state) {
      state.unit = state.unit === "metric" ? "imperial" : "metric";
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCurrentWeather.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchCurrentWeather.fulfilled, (state, action) => {
        const city = action.payload.name || action.meta.arg;
        state.current[city.toLowerCase()] = action.payload;
        state.status = "succeeded";
      })
      .addCase(fetchCurrentWeather.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload?.message || action.error.message;
      })
      .addCase(fetchForecast.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchForecast.fulfilled, (state, action) => {
        const city = action.payload.city?.name || action.meta.arg;
        state.forecast[city?.toLowerCase() || action.meta.arg.toLowerCase()] = action.payload;
        state.status = "succeeded";
      })
      .addCase(fetchForecast.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload?.message || action.error.message;
      });
  },
});

export const { clearWeather, toggleUnit } = weatherSlice.actions;
export default weatherSlice.reducer;
