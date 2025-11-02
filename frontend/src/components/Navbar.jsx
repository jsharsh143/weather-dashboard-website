import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleUnit } from "../redux/weatherSlice";

const Navbar = () => {
  const unit = useSelector((state) => state.weather.unit);
  const dispatch = useDispatch();

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-semibold">🌦 Weather Analytics Dashboard</h1>
      <button
        onClick={() => dispatch(toggleUnit())}
        className="bg-white text-blue-600 font-medium px-3 py-1 rounded-lg hover:bg-gray-100 transition"
      >
        Switch to °{unit === "metric" ? "F" : "C"}
      </button>
    </nav>
  );
};

export default Navbar;
