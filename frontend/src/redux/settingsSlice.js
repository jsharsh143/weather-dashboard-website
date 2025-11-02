// src/redux/settingsSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialSettings = {
  unit: localStorage.getItem("tempUnit") || "metric", // "metric" or "imperial"
};

const settingsSlice = createSlice({
  name: "settings",
  initialState: initialSettings,
  reducers: {
    setUnit(state, action) {
      state.unit = action.payload;
      localStorage.setItem("tempUnit", action.payload);
    },
  },
});

export const { setUnit } = settingsSlice.actions;
export default settingsSlice.reducer;
