import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleUnit } from "../redux/weatherSlice";

export default function UnitToggle() {
  const dispatch = useDispatch();
  const unit = useSelector((state) => state.weather.unit);

  return (
    <button
      onClick={() => dispatch(toggleUnit())}
      className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition"
    >
      Switch to °{unit === "metric" ? "F" : "C"}
    </button>
  );
}
