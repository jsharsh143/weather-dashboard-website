// src/redux/favoritesSlice.js
import { createSlice } from "@reduxjs/toolkit";

const loadFavorites = () => {
  try {
    const data = localStorage.getItem("favCities");
    return data ? JSON.parse(data) : [];
  } catch (err) {
    console.error("❌ Failed to load favorites:", err);
    return [];
  }
};

const saveFavorites = (favorites) => {
  try {
    localStorage.setItem("favCities", JSON.stringify(favorites));
  } catch (err) {
    console.error("❌ Failed to save favorites:", err);
  }
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState: {
    cities: loadFavorites(),
  },
  reducers: {
    addFavorite(state, action) {
      const city = action.payload;
      if (!state.cities.includes(city)) {
        state.cities.push(city);
        saveFavorites(state.cities);
      }
    },
    removeFavorite(state, action) {
      state.cities = state.cities.filter(
        (c) => c.toLowerCase() !== action.payload.toLowerCase()
      );
      saveFavorites(state.cities);
    },
    clearFavorites(state) {
      state.cities = [];
      saveFavorites([]);
    },
  },
});

export const { addFavorite, removeFavorite, clearFavorites } =
  favoritesSlice.actions;
export default favoritesSlice.reducer;
